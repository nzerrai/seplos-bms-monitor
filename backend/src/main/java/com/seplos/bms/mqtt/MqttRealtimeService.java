package com.seplos.bms.mqtt;

import com.seplos.bms.model.*;
import com.seplos.bms.service.BmsSnapshotService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageHandler;
import org.springframework.messaging.MessagingException;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Service MQTT qui écoute tous les topics individuels et agrège les données en temps réel
 * Publie un snapshot complet toutes les secondes
 */
@Slf4j
@Component
public class MqttRealtimeService implements MessageHandler {

    private final BmsSnapshotService snapshotService;
    private final ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor();
    
    // Stockage temporaire des dernières valeurs reçues pour chaque topic
    private final Map<String, Object> latestValues = new ConcurrentHashMap<>();
    private volatile boolean dataReceived = false;

    public MqttRealtimeService(BmsSnapshotService snapshotService) {
        this.snapshotService = snapshotService;
        startPeriodicUpdate();
    }

    /**
     * Lance une tâche périodique qui publie un snapshot complet toutes les secondes
     */
    private void startPeriodicUpdate() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                if (dataReceived) {
                    BmsSnapshot snapshot = buildSnapshot();
                    snapshotService.saveSnapshot(snapshot);
                    log.debug("📊 Snapshot temps réel publié à {}", snapshot.getTimestamp());
                }
            } catch (Exception e) {
                log.error("❌ Erreur lors de la publication périodique", e);
            }
        }, 1, 1, TimeUnit.SECONDS);
        
        log.info("✅ Service MQTT temps réel démarré - fréquence: 1 seconde");
    }

    @Override
    public void handleMessage(Message<?> message) throws MessagingException {
        try {
            String topic = (String) message.getHeaders().get("mqtt_receivedTopic");
            String payload = message.getPayload().toString().trim();
            
            if (topic == null || payload.isEmpty()) {
                return;
            }

            // Marquer qu'on a reçu des données
            dataReceived = true;
            
            // Parser et stocker la valeur selon le topic
            parseAndStore(topic, payload);
            
        } catch (Exception e) {
            log.error("❌ Erreur lors du traitement du message MQTT: {}", e.getMessage());
        }
    }

    /**
     * Parse et stocke la valeur selon le topic MQTT
     */
    private void parseAndStore(String topic, String payload) {
        try {
            // Retirer le préfixe seplos/bms/
            String key = topic.replace("seplos/bms/", "");
            
            // Parser la valeur selon le type
            Object value;
            if (payload.equalsIgnoreCase("true") || payload.equalsIgnoreCase("false")) {
                value = Boolean.parseBoolean(payload);
            } else {
                try {
                    if (payload.contains(".")) {
                        value = Double.parseDouble(payload);
                    } else {
                        value = Integer.parseInt(payload);
                    }
                } catch (NumberFormatException e) {
                    value = payload; // String
                }
            }
            
            latestValues.put(key, value);
            log.trace("📝 Valeur stockée: {} = {}", key, value);
            
        } catch (Exception e) {
            log.warn("⚠️ Impossible de parser: {} = {}", topic, payload);
        }
    }

    /**
     * Construit un BmsSnapshot à partir des dernières valeurs reçues
     */
    private BmsSnapshot buildSnapshot() {
        BmsSnapshot snapshot = new BmsSnapshot("SEPLOS-001");
        snapshot.setTimestamp(LocalDateTime.now());

        // SystemData
        SystemData systemData = new SystemData();
        systemData.setBatteryVoltage(getDouble("system/battery_voltage"));
        systemData.setCurrent(getDouble("system/current"));
        systemData.setSoc(getDouble("system/soc"));
        systemData.setSoh(getDouble("system/soh"));
        systemData.setCycle(getInteger("system/cycle"));
        snapshot.setSystemData(systemData);

        // CapacityData
        CapacityData capacityData = new CapacityData();
        capacityData.setRemaining(getDouble("capacity/remaining"));
        capacityData.setTotal(getDouble("capacity/total"));
        capacityData.setTotalDischarge(getDouble("capacity/total_discharge"));
        snapshot.setCapacityData(capacityData);

        // VoltageData
        VoltageData voltageData = new VoltageData();
        voltageData.setAverageCell(getDouble("voltage/average_cell"));
        voltageData.setMaxCell(getDouble("voltage/max_cell"));
        voltageData.setMinCell(getDouble("voltage/min_cell"));
        snapshot.setVoltageData(voltageData);

        // CurrentData
        CurrentData currentData = new CurrentData();
        currentData.setMaxDischarge(getInteger("current/max_discharge"));
        currentData.setMaxCharge(getInteger("current/max_charge"));
        snapshot.setCurrentData(currentData);

        // TemperatureData
        TemperatureData temperatureData = new TemperatureData();
        temperatureData.setAverageCell(getDouble("temperature/average_cell"));
        temperatureData.setMaxCell(getDouble("temperature/max_cell"));
        temperatureData.setMinCell(getDouble("temperature/min_cell"));
        snapshot.setTemperatureData(temperatureData);

        // CellsData
        CellsData cellsData = new CellsData();
        for (int i = 1; i <= 16; i++) {
            String cellKey = String.format("cells/%02d", i);
            Double voltage = getDouble(cellKey);
            if (voltage != null) {
                cellsData.addCellVoltage(i, voltage);
            }
        }
        snapshot.setCellsData(cellsData);

        // CellTemperatureData
        CellTemperatureData cellTempData = new CellTemperatureData();
        for (int i = 1; i <= 8; i++) {
            String tempKey = String.format("cell_temperature/%02d", i);
            Double temp = getDouble(tempKey);
            if (temp != null) {
                cellTempData.addCellTemperature(i, temp);
            }
        }
        cellTempData.setAmbient(getDouble("cell_temperature/ambient"));
        cellTempData.setPower(getDouble("cell_temperature/power"));
        snapshot.setCellTemperatureData(cellTempData);

        // PicData
        PicData picData = new PicData();
        
        // Cell status under/over/equalization
        CellStatus cellStatus = new CellStatus();
        for (int i = 1; i <= 16; i++) {
            String underKey = String.format("pic/cell_status/under/cells_voltage_%02d_low_alarm_state", i);
            String overKey = String.format("pic/cell_status/over/cells_voltage_%02d_high_alarm_state", i);
            String eqKey = String.format("pic/cell_status/normal/cell_%02d_equalization_event_code", i);
            
            Boolean under = getBoolean(underKey);
            Boolean over = getBoolean(overKey);
            Boolean eq = getBoolean(eqKey);
            
            // Mapper vers les attributs du sous-modèle CellStatus
            if (under != null) setCellStatusUnder(cellStatus, i, under);
            if (over != null) setCellStatusOver(cellStatus, i, over);
            if (eq != null) setCellStatusEqualization(cellStatus, i, eq);
        }
        picData.setCellStatus(cellStatus);
        
        // Temperature status
        TemperatureStatus temperatureStatus = new TemperatureStatus();
        for (int i = 1; i <= 8; i++) {
            String underKey = String.format("pic/temperature_status/under/cell_temperature_%02d_low_alarm_state", i);
            String overKey = String.format("pic/temperature_status/over/cell_temperature_%02d_high_alarm_state", i);
            
            Boolean under = getBoolean(underKey);
            Boolean over = getBoolean(overKey);
            
            if (under != null) setTemperatureStatusUnder(temperatureStatus, i, under);
            if (over != null) setTemperatureStatusOver(temperatureStatus, i, over);
        }
        picData.setTemperatureStatus(temperatureStatus);
        
        // Modes
        OperationMode operationMode = new OperationMode();
        operationMode.setDischarge(getBoolean("pic/mode/normal/discharge"));
        operationMode.setCharge(getBoolean("pic/mode/normal/charge"));
        operationMode.setFloatingCharge(getBoolean("pic/mode/normal/floating_charge"));
        operationMode.setFullCharge(getBoolean("pic/mode/normal/full_charge"));
        operationMode.setStandbyMode(getBoolean("pic/mode/normal/standby_mode"));
        operationMode.setTurnOff(getBoolean("pic/mode/normal/turn_off"));
        operationMode.setReservation(getBoolean("pic/mode/normal/reservation"));
        picData.setOperationMode(operationMode);
        
        // Warnings
        Warnings warnings = new Warnings();
        warnings.setBatteryHighVoltageAlarm(getBoolean("pic/other_status/warn/battery_high_voltage_alarm"));
        warnings.setDischargeLowTemperatureAlarm(getBoolean("pic/other_status/warn/discharge_low_temperature_alarm"));
        warnings.setLowAmbientTemperatureAlarm(getBoolean("pic/other_status/warn/low_ambient_temperature_alarm"));
        warnings.setCellLowVoltageAlarm(getBoolean("pic/other_status/warn/cell_low_voltage_alarm"));
        warnings.setChargeLowTemperatureAlarm(getBoolean("pic/other_status/warn/charge_low_temperature_alarm"));
        warnings.setChargeCurrentAlarm(getBoolean("pic/other_status/warn/charge_current_alarm"));
        warnings.setDischargeHighTemperatureAlarm(getBoolean("pic/other_status/warn/discharge_high_temperature_alarm"));
        warnings.setCellHighVoltageAlarm(getBoolean("pic/other_status/warn/cell_high_voltage_alarm"));
        warnings.setCellTemperatureLowHeating(getBoolean("pic/other_status/warn/cell_temperature_low_heating"));
        warnings.setStaticEquilibriumOvertime(getBoolean("pic/other_status/warn/static_equilibrium_overtime"));
        warnings.setBatteryLowVoltageAlarm(getBoolean("pic/other_status/warn/battery_low_voltage_alarm"));
        warnings.setCellFailureAlarm(getBoolean("pic/other_status/warn/cell_failure_alarm"));
        warnings.setSocAlarm(getBoolean("pic/other_status/warn/soc_alarm"));
        warnings.setDischargeCurrentAlarm(getBoolean("pic/other_status/warn/discharge_current_alarm"));
        warnings.setZeroPointUncalibrated(getBoolean("pic/other_status/warn/zero_point_uncalibrated"));
        warnings.setCellDiffAlarm(getBoolean("pic/other_status/warn/cell_diff_alarm"));
        warnings.setHighAmbientTemperatureAlarm(getBoolean("pic/other_status/warn/high_ambient_temperature_alarm"));
        warnings.setChargeHighTemperatureAlarm(getBoolean("pic/other_status/warn/charge_high_temperature_alarm"));
        warnings.setHighPowerTemperatureAlarm(getBoolean("pic/other_status/warn/high_power_temperature_alarm"));
        picData.setWarnings(warnings);
        
        // Protections
        Protections protections = new Protections();
        protections.setSocProtection(getBoolean("pic/other_status/protect/soc_protection"));
        protections.setChargeOverCurrentProtection(getBoolean("pic/other_status/protect/charge_over_current_protection"));
        protections.setSecondaryDischargeOverCurrentProtection(getBoolean("pic/other_status/protect/secondary_discharge_over_current_protection"));
        protections.setBatteryUnderVoltageProtection(getBoolean("pic/other_status/protect/battery_under_voltage_protection"));
        protections.setSecondaryChargeOverCurrentProtection(getBoolean("pic/other_status/protect/secondary_charge_over_current_protection"));
        protections.setUnderAmbientTemperatureProtection(getBoolean("pic/other_status/protect/under_ambient_temperature_protection"));
        protections.setDischargeOverCurrentProtection(getBoolean("pic/other_status/protect/discharge_over_current_protection"));
        protections.setDischargeOverTemperatureProtection(getBoolean("pic/other_status/protect/discharge_over_temperature_protection"));
        protections.setAfeFailure(getBoolean("pic/other_status/protect/afe_failure"));
        protections.setKeyFailure(getBoolean("pic/other_status/protect/key_failure"));
        protections.setChargeUnderTemperatureProtection(getBoolean("pic/other_status/protect/charge_under_temperature_protection"));
        protections.setCelldiffFailure(getBoolean("pic/other_status/protect/celldiff_failure"));
        protections.setChargeMosfetsFailure(getBoolean("pic/other_status/protect/charge_mosfets_failure"));
        protections.setOverAmbientTemperatureProtection(getBoolean("pic/other_status/protect/over_ambient_temperature_protection"));
        protections.setNtcFailure(getBoolean("pic/other_status/protect/ntc_failure"));
        protections.setBreakLineFailure(getBoolean("pic/other_status/protect/break_line_failure"));
        protections.setCellUnderVoltageProtection(getBoolean("pic/other_status/protect/cell_under_voltage_protection"));
        protections.setDischargeMosfetsFailure(getBoolean("pic/other_status/protect/discharge_mosfets_failure"));
        protections.setSecondaryChargeOverCurrentLock(getBoolean("pic/other_status/protect/secondary_charge_over_current_lock"));
        protections.setChargeOverTemperatureProtection(getBoolean("pic/other_status/protect/charge_over_temperature_protection"));
        protections.setCellOverVoltageProtection(getBoolean("pic/other_status/protect/cell_over_voltage_protection"));
        protections.setAerosolAlarm(getBoolean("pic/other_status/protect/aerosol_alarm"));
        protections.setOutputShortCircuitProtection(getBoolean("pic/other_status/protect/output_short_circuit_protection"));
        protections.setInverseCurrentProtection(getBoolean("pic/other_status/protect/inverse_current_protection"));
        protections.setOutputShortCircuitLock(getBoolean("pic/other_status/protect/output_short_circuit_lock"));
        protections.setDischargeUnderTemperatureProtection(getBoolean("pic/other_status/protect/discharge_under_temperature_protection"));
        protections.setBatteryOverVoltageProtection(getBoolean("pic/other_status/protect/battery_over_voltage_protection"));
        protections.setSecondaryDischargeOverCurrentLock(getBoolean("pic/other_status/protect/secondary_discharge_over_current_lock"));
        protections.setOverPowerTemperatureProtection(getBoolean("pic/other_status/protect/over_power_temperature_protection"));
        picData.setProtections(protections);
        
        // Controls
        ControlStatus controlStatus = new ControlStatus();
        controlStatus.setDischargeFetOn(getBoolean("pic/control/normal/discharge_fet_on"));
        controlStatus.setChargeFetOn(getBoolean("pic/control/normal/charge_fet_on"));
        controlStatus.setCurrentLimitingFetOn(getBoolean("pic/control/normal/current_limiting_fet_on"));
        controlStatus.setTempRegulateFetOn(getBoolean("pic/control/normal/temp_regulate_fet_on"));
        controlStatus.setEquilibriumModuleToOpen(getBoolean("pic/control/normal/equilibrium_module_to_open"));
        controlStatus.setStaticEquilibriumIndicate(getBoolean("pic/control/normal/static_equilibrium_indicate"));
        controlStatus.setEqualizationTemperatureLimit(getBoolean("pic/control/normal/equalization_temperature_limit"));
        picData.setControlStatus(controlStatus);
        
        snapshot.setPicData(picData);

        // InfoData
        InfoData infoData = new InfoData();
        infoData.setManufacturer(getString("info/manufacturer"));
        infoData.setDeviceName(getString("info/device_name"));
        infoData.setFirmwareVersion(getString("info/firmware_version"));
        infoData.setSerialNumber(getString("info/serial_number"));
        snapshot.setInfoData(infoData);

        // SettingsData - mapper tous les paramètres de configuration
        SettingsData settingsData = new SettingsData();
        
        // Configuration batterie
        settingsData.setNtcNumber(getInteger("settings/ntc_number"));
        settingsData.setSerialBatteryNumber(getInteger("settings/serial_battery_number"));
        settingsData.setRatedBatteryCapacity(getDouble("settings/rated_battery_capacity"));
        settingsData.setTotalBatteryCapacity(getDouble("settings/total_battery_capacity"));
        settingsData.setBatteryRemainingCapacity(getDouble("settings/battery_remaining_capacity"));
        
        // Protections tension cellule
        settingsData.setCellOverVoltageProtection(getDouble("settings/cell_over_voltage_protection"));
        settingsData.setCellOverVoltageRecovery(getDouble("settings/cell_over_voltage_recovery"));
        settingsData.setCellUnderVoltageProtection(getDouble("settings/cell_under_voltage_protection"));
        settingsData.setCellUnderVoltageRecovery(getDouble("settings/cell_under_voltage_recovery"));
        settingsData.setCellUnderVoltageFailure(getDouble("settings/cell_under_voltage_failure"));
        
        // Alarmes tension cellule
        settingsData.setCellHighVoltageAlarm(getDouble("settings/cell_high_voltage_alarm"));
        settingsData.setCellHighVoltageRecovery(getDouble("settings/cell_high_voltage_recovery"));
        settingsData.setCellLowVoltageAlarm(getDouble("settings/cell_low_voltage_alarm"));
        settingsData.setCellLowVoltageRecovery(getDouble("settings/cell_low_voltage_recovery"));
        
        // Protections tension batterie
        settingsData.setBatteryOverVoltageProtection(getDouble("settings/battery_over_voltage_protection"));
        settingsData.setBatteryOverVoltageRecovery(getDouble("settings/battery_over_voltage_recovery"));
        settingsData.setBatteryUnderVoltageProtection(getDouble("settings/battery_under_voltage_protection"));
        settingsData.setBatteryUnderVoltageRecovery(getDouble("settings/battery_under_voltage_recovery"));
        
        // Alarmes tension batterie
        settingsData.setBatteryHighVoltageAlarm(getDouble("settings/battery_high_voltage_alarm"));
        settingsData.setBatteryHighVoltageRecovery(getDouble("settings/battery_high_voltage_recovery"));
        settingsData.setBatteryLowVoltageAlarm(getDouble("settings/battery_low_voltage_alarm"));
        settingsData.setBatteryLowVoltageRecovery(getDouble("settings/battery_low_voltage_recovery"));
        
        // Différence de pression
        settingsData.setCellDiffPressureProtection(getDouble("settings/cell_diff_pressure_protection"));
        settingsData.setDiffPressureProtectionRecovery(getDouble("settings/diff_pressure_protection_recovery"));
        settingsData.setCellDiffPressureAlarm(getDouble("settings/cell_diff_pressure_alarm"));
        settingsData.setDiffPressureAlarmRecovery(getDouble("settings/diff_pressure_alarm_recovery"));
        
        // Protections température charge
        settingsData.setChargeOverTemperatureProtection(getDouble("settings/charge_over_temperature_protection"));
        settingsData.setChargeOverTemperatureRecovery(getDouble("settings/charge_over_temperature_recovery"));
        settingsData.setChargeUnderTemperatureProtection(getDouble("settings/charge_under_temperature_protection"));
        settingsData.setChargeUnderTemperatureRecovery(getDouble("settings/charge_under_temperature_recovery"));
        
        // Alarmes température charge
        settingsData.setChargeHighTemperatureAlarm(getDouble("settings/charge_high_temperature_alarm"));
        settingsData.setChargeHighTemperatureRecovery(getDouble("settings/charge_high_temperature_recovery"));
        settingsData.setChargeLowTemperatureAlarm(getDouble("settings/charge_low_temperature_alarm"));
        settingsData.setChargeLowTemperatureRecovery(getDouble("settings/charge_low_temperature_recovery"));
        
        // Protections température décharge
        settingsData.setDischargeOverTemperatureProtection(getDouble("settings/discharge_over_temperature_protection"));
        settingsData.setDischargeOverTemperatureRecovery(getDouble("settings/discharge_over_temperature_recovery"));
        settingsData.setDischargeUnderTemperatureProtection(getDouble("settings/discharge_under_temperature_protection"));
        settingsData.setDischargeUnderTemperatureRecovery(getDouble("settings/discharge_under_temperature_recovery"));
        
        // Alarmes température décharge
        settingsData.setDischargeHighTemperatureAlarm(getDouble("settings/discharge_high_temperature_alarm"));
        settingsData.setDischargeHighTemperatureRecovery(getDouble("settings/discharge_high_temperature_recovery"));
        settingsData.setDischargeLowTemperatureAlarm(getDouble("settings/discharge_low_temperature_alarm"));
        settingsData.setDischargeLowTemperatureRecovery(getDouble("settings/discharge_low_temperature_recovery"));
        
        // Protections température ambiante
        settingsData.setOverAmbientTemperatureProtection(getDouble("settings/over_ambient_temperature_protection"));
        settingsData.setOverAmbientTemperatureRecovery(getDouble("settings/over_ambient_temperature_recovery"));
        settingsData.setUnderAmbientTemperatureProtection(getDouble("settings/under_ambient_temperature_protection"));
        settingsData.setUnderAmbientTemperatureRecovery(getDouble("settings/under_ambient_temperature_recovery"));
        
        // Alarmes température ambiante
        settingsData.setHighAmbientTemperatureAlarm(getDouble("settings/high_ambient_temperature_alarm"));
        settingsData.setHighAmbientTemperatureRecovery(getDouble("settings/high_ambient_temperature_recovery"));
        settingsData.setLowAmbientTemperatureAlarm(getDouble("settings/low_ambient_temperature_alarm"));
        settingsData.setLowAmbientTemperatureRecovery(getDouble("settings/low_ambient_temperature_recovery"));
        
        // Protections température puissance
        settingsData.setPowerOverTemperatureProtection(getDouble("settings/power_over_temperature_protection"));
        settingsData.setPowerOverTemperatureRecovery(getDouble("settings/power_over_temperature_recovery"));
        settingsData.setPowerHighTemperatureAlarm(getDouble("settings/power_high_temperature_alarm"));
        settingsData.setPowerHighTemperatureRecovery(getDouble("settings/power_high_temperature_recovery"));
        
        // Protections surintensité charge
        settingsData.setChargeOverCurrentProtection(getInteger("settings/charge_over_current_protection"));
        settingsData.setChargeOverCurrentRecovery(getInteger("settings/charge_over_current_recovery"));
        settingsData.setChargeOverCurrentDelay(getDouble("settings/charge_over_current_delay"));
        settingsData.setSecondaryChargeOverCurrentProtection(getInteger("settings/secondary_charge_over_current_protection"));
        settingsData.setSecondaryChargeOverCurrentDelay(getInteger("settings/secondary_charge_over_current_delay"));
        
        // Alarmes courant charge
        settingsData.setChargeOverCurrentAlarm(getInteger("settings/charge_over_current_alarm"));
        settingsData.setChargeCurrentLimitDuration(getDouble("settings/charge_current_limit_duration"));
        
        // Protections surintensité décharge
        settingsData.setDischargeOverCurrentProtection(getInteger("settings/discharge_over_current_protection"));
        settingsData.setDischargeOverCurrentRecovery(getInteger("settings/discharge_over_current_recovery"));
        settingsData.setDischargeOverCurrentDelay(getDouble("settings/discharge_over_current_delay"));
        settingsData.setSecondaryDischargeOverCurrentProtection(getInteger("settings/secondary_discharge_over_current_protection"));
        settingsData.setSecondaryDischargeOverCurrentDelay(getInteger("settings/secondary_discharge_over_current_delay"));
        
        // Alarmes courant décharge
        settingsData.setDischargeOverCurrentAlarm(getInteger("settings/discharge_over_current_alarm"));
        
        // Protection court-circuit
        settingsData.setOutputShortCircuitProtection(getInteger("settings/output_short_circuit_protection"));
        settingsData.setOutputShortCircuitDelay(getInteger("settings/output_short_circuit_delay"));
        
        // Limitation courant
        settingsData.setPluseCurrentLimitingCurrent(getInteger("settings/pluse_current_limiting_current"));
        settingsData.setPluseCurrentLimitingTime(getDouble("settings/pluse_current_limiting_time"));
        settingsData.setOverCurrentRecoveryDelay(getDouble("settings/over_current_recovery_delay"));
        settingsData.setNumberOfOverCurrentLockTimes(getInteger("settings/number_of_over_current_lock_times"));
        
        // Protections SOC
        settingsData.setSocLowProtection(getDouble("settings/soc_low_protection"));
        settingsData.setSocProtectionRecovery(getDouble("settings/soc_protection_recovery"));
        settingsData.setSocLowAlarm(getDouble("settings/soc_low_alarm"));
        settingsData.setSocLowRecovery(getDouble("settings/soc_low_recovery"));
        
        // Équilibrage
        settingsData.setEqualizationOpenVoltage(getDouble("settings/equalization_open_voltage"));
        settingsData.setEqualizationOpenDifferencePressure(getDouble("settings/equalization_open_difference_pressure"));
        settingsData.setEqualizationStopDifferencePressure(getDouble("settings/equalization_stop_difference_pressure"));
        settingsData.setEqualizationLowTemperatureProhibition(getDouble("settings/equalization_low_temperature_prohibition"));
        settingsData.setEqualizationHighTemperatureProhibition(getDouble("settings/equalization_high_temperature_prohibition"));
        settingsData.setStaticEqualizationTiming(getInteger("settings/static_equalization_timing"));
        
        // Charge flottante
        settingsData.setFloatChargeLockingVoltage(getDouble("settings/float_charge_locking_voltage"));
        settingsData.setFloatChargeLockingCurrent(getInteger("settings/float_charge_locking_current"));
        settingsData.setFloatChargeReleaseVoltage(getDouble("settings/float_charge_release_voltage"));
        
        // Régulation température
        settingsData.setTemperatureRegulateOpen(getDouble("settings/temperature_regulate_open"));
        settingsData.setTemperatureRegulateStop(getDouble("settings/temperature_regulate_stop"));
        
        // Précharge
        settingsData.setPrechargeOverTime(getDouble("settings/precharge_over_time"));
        settingsData.setNormalPrechargeCompletionRate(getDouble("settings/normal_precharge_completion_rate"));
        settingsData.setAbnormalPrechargeCompletionRate(getDouble("settings/abnormal_precharge_completion_rate"));
        settingsData.setShortCircuitPrechargeCompletionRate(getDouble("settings/short_circuit_precharge_completion_rate"));
        
        // Requêtes charge/décharge
        settingsData.setChargingRequestVoltage(getInteger("settings/charging_request_voltage"));
        settingsData.setChargingRequestCurrent(getInteger("settings/charging_request_current"));
        settingsData.setDischargeRequestCurrent(getInteger("settings/discharge_request_current"));
        
        // Sortie forcée
        settingsData.setNumberOfForcedOutput(getInteger("settings/number_of_forced_output"));
        settingsData.setForcedOutputDelay(getDouble("settings/forced_output_delay"));
        settingsData.setForcedOutputSplite(getInteger("settings/forced_output_splite"));
        
        // Compensation
        settingsData.setCompensationSite1(getInteger("settings/compensation_site_1"));
        settingsData.setCompensationSite1Resistance(getInteger("settings/compensation_site_1_resistance"));
        settingsData.setCompensatingSite2(getInteger("settings/compensating_site_2"));
        settingsData.setCompensationSite2Resistance(getInteger("settings/compensation_site_2_resistance"));
        
        // Autres paramètres
        settingsData.setCurrentDetectorCorrectionFactor(getDouble("settings/current_detector_correction_factor"));
        settingsData.setPcsProtocol(getInteger("settings/pcs_protocol"));
        settingsData.setStandByTime(getInteger("settings/stand_by_time"));
        settingsData.setPowerSupplySoc(getDouble("settings/power_supply_soc"));
        
        snapshot.setSettingsData(settingsData);

        // FunctionData - récupérer toutes les functions dynamiquement
        FunctionData functionData = new FunctionData();
        latestValues.keySet().stream()
            .filter(k -> k.startsWith("functions/"))
            .forEach(k -> {
                String funcKey = k.replace("functions/", "");
                Boolean value = getBoolean(k);
                if (value != null) functionData.addFunction(funcKey, value);
            });
        snapshot.setFunctionData(functionData);

        return snapshot;
    }

    // Méthodes helper pour mapper les cellules vers les attributs des sous-modèles
    private void setCellStatusUnder(CellStatus cellStatus, int cellIndex, Boolean value) {
        switch (cellIndex) {
            case 1: cellStatus.setCell1Under(value); break;
            case 2: cellStatus.setCell2Under(value); break;
            case 3: cellStatus.setCell3Under(value); break;
            case 4: cellStatus.setCell4Under(value); break;
            case 5: cellStatus.setCell5Under(value); break;
            case 6: cellStatus.setCell6Under(value); break;
            case 7: cellStatus.setCell7Under(value); break;
            case 8: cellStatus.setCell8Under(value); break;
            case 9: cellStatus.setCell9Under(value); break;
            case 10: cellStatus.setCell10Under(value); break;
            case 11: cellStatus.setCell11Under(value); break;
            case 12: cellStatus.setCell12Under(value); break;
            case 13: cellStatus.setCell13Under(value); break;
            case 14: cellStatus.setCell14Under(value); break;
            case 15: cellStatus.setCell15Under(value); break;
            case 16: cellStatus.setCell16Under(value); break;
        }
    }

    private void setCellStatusOver(CellStatus cellStatus, int cellIndex, Boolean value) {
        switch (cellIndex) {
            case 1: cellStatus.setCell1Over(value); break;
            case 2: cellStatus.setCell2Over(value); break;
            case 3: cellStatus.setCell3Over(value); break;
            case 4: cellStatus.setCell4Over(value); break;
            case 5: cellStatus.setCell5Over(value); break;
            case 6: cellStatus.setCell6Over(value); break;
            case 7: cellStatus.setCell7Over(value); break;
            case 8: cellStatus.setCell8Over(value); break;
            case 9: cellStatus.setCell9Over(value); break;
            case 10: cellStatus.setCell10Over(value); break;
            case 11: cellStatus.setCell11Over(value); break;
            case 12: cellStatus.setCell12Over(value); break;
            case 13: cellStatus.setCell13Over(value); break;
            case 14: cellStatus.setCell14Over(value); break;
            case 15: cellStatus.setCell15Over(value); break;
            case 16: cellStatus.setCell16Over(value); break;
        }
    }

    private void setCellStatusEqualization(CellStatus cellStatus, int cellIndex, Boolean value) {
        switch (cellIndex) {
            case 1: cellStatus.setCell1Equalization(value); break;
            case 2: cellStatus.setCell2Equalization(value); break;
            case 3: cellStatus.setCell3Equalization(value); break;
            case 4: cellStatus.setCell4Equalization(value); break;
            case 5: cellStatus.setCell5Equalization(value); break;
            case 6: cellStatus.setCell6Equalization(value); break;
            case 7: cellStatus.setCell7Equalization(value); break;
            case 8: cellStatus.setCell8Equalization(value); break;
            case 9: cellStatus.setCell9Equalization(value); break;
            case 10: cellStatus.setCell10Equalization(value); break;
            case 11: cellStatus.setCell11Equalization(value); break;
            case 12: cellStatus.setCell12Equalization(value); break;
            case 13: cellStatus.setCell13Equalization(value); break;
            case 14: cellStatus.setCell14Equalization(value); break;
            case 15: cellStatus.setCell15Equalization(value); break;
            case 16: cellStatus.setCell16Equalization(value); break;
        }
    }

    private void setTemperatureStatusUnder(TemperatureStatus tempStatus, int tempIndex, Boolean value) {
        switch (tempIndex) {
            case 1: tempStatus.setTemp1Under(value); break;
            case 2: tempStatus.setTemp2Under(value); break;
            case 3: tempStatus.setTemp3Under(value); break;
            case 4: tempStatus.setTemp4Under(value); break;
            case 5: tempStatus.setTemp5Under(value); break;
            case 6: tempStatus.setTemp6Under(value); break;
            case 7: tempStatus.setTemp7Under(value); break;
            case 8: tempStatus.setTemp8Under(value); break;
        }
    }

    private void setTemperatureStatusOver(TemperatureStatus tempStatus, int tempIndex, Boolean value) {
        switch (tempIndex) {
            case 1: tempStatus.setTemp1Over(value); break;
            case 2: tempStatus.setTemp2Over(value); break;
            case 3: tempStatus.setTemp3Over(value); break;
            case 4: tempStatus.setTemp4Over(value); break;
            case 5: tempStatus.setTemp5Over(value); break;
            case 6: tempStatus.setTemp6Over(value); break;
            case 7: tempStatus.setTemp7Over(value); break;
            case 8: tempStatus.setTemp8Over(value); break;
        }
    }

    // Méthodes utilitaires pour récupérer les valeurs typées
    private Double getDouble(String key) {
        Object value = latestValues.get(key);
        if (value == null) return null;
        if (value instanceof Number) {
            return ((Number) value).doubleValue();
        }
        return null;
    }

    private Integer getInteger(String key) {
        Object value = latestValues.get(key);
        if (value == null) return null;
        if (value instanceof Number) {
            return ((Number) value).intValue();
        }
        return null;
    }

    private Boolean getBoolean(String key) {
        Object value = latestValues.get(key);
        if (value instanceof Boolean) {
            return (Boolean) value;
        }
        return null;
    }

    private String getString(String key) {
        Object value = latestValues.get(key);
        return value != null ? value.toString() : null;
    }

    public void shutdown() {
        scheduler.shutdown();
        log.info("🛑 Service MQTT temps réel arrêté");
    }
}
