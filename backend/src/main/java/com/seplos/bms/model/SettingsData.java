package com.seplos.bms.model;

/**
 * Classe modèle pour les paramètres du topic MQTT: seplos/bms/settings/*
 * Contient tous les paramètres de configuration du BMS (106 attributs)
 */
public class SettingsData {
    
    // === Configuration batterie ===
    private Integer ntcNumber;
    private Integer serialBatteryNumber;
    private Double ratedBatteryCapacity;
    private Double totalBatteryCapacity;
    private Double batteryRemainingCapacity;
    
    // === Protections tension cellule ===
    private Double cellOverVoltageProtection;
    private Double cellOverVoltageRecovery;
    private Double cellUnderVoltageProtection;
    private Double cellUnderVoltageRecovery;
    private Double cellUnderVoltageFailure;
    
    // === Alarmes tension cellule ===
    private Double cellHighVoltageAlarm;
    private Double cellHighVoltageRecovery;
    private Double cellLowVoltageAlarm;
    private Double cellLowVoltageRecovery;
    
    // === Protections tension batterie ===
    private Double batteryOverVoltageProtection;
    private Double batteryOverVoltageRecovery;
    private Double batteryUnderVoltageProtection;
    private Double batteryUnderVoltageRecovery;
    
    // === Alarmes tension batterie ===
    private Double batteryHighVoltageAlarm;
    private Double batteryHighVoltageRecovery;
    private Double batteryLowVoltageAlarm;
    private Double batteryLowVoltageRecovery;
    
    // === Différence de pression cellules ===
    private Double cellDiffPressureProtection;
    private Double diffPressureProtectionRecovery;
    private Double cellDiffPressureAlarm;
    private Double diffPressureAlarmRecovery;
    
    // === Protections température charge ===
    private Double chargeOverTemperatureProtection;
    private Double chargeOverTemperatureRecovery;
    private Double chargeUnderTemperatureProtection;
    private Double chargeUnderTemperatureRecovery;
    
    // === Alarmes température charge ===
    private Double chargeHighTemperatureAlarm;
    private Double chargeHighTemperatureRecovery;
    private Double chargeLowTemperatureAlarm;
    private Double chargeLowTemperatureRecovery;
    
    // === Protections température décharge ===
    private Double dischargeOverTemperatureProtection;
    private Double dischargeOverTemperatureRecovery;
    private Double dischargeUnderTemperatureProtection;
    private Double dischargeUnderTemperatureRecovery;
    
    // === Alarmes température décharge ===
    private Double dischargeHighTemperatureAlarm;
    private Double dischargeHighTemperatureRecovery;
    private Double dischargeLowTemperatureAlarm;
    private Double dischargeLowTemperatureRecovery;
    
    // === Protections température ambiante ===
    private Double overAmbientTemperatureProtection;
    private Double overAmbientTemperatureRecovery;
    private Double underAmbientTemperatureProtection;
    private Double underAmbientTemperatureRecovery;
    
    // === Alarmes température ambiante ===
    private Double highAmbientTemperatureAlarm;
    private Double highAmbientTemperatureRecovery;
    private Double lowAmbientTemperatureAlarm;
    private Double lowAmbientTemperatureRecovery;
    
    // === Protections température puissance ===
    private Double powerOverTemperatureProtection;
    private Double powerOverTemperatureRecovery;
    private Double powerHighTemperatureAlarm;
    private Double powerHighTemperatureRecovery;
    
    // === Protections surintensité charge ===
    private Integer chargeOverCurrentProtection;
    private Integer chargeOverCurrentRecovery;
    private Double chargeOverCurrentDelay;
    private Integer secondaryChargeOverCurrentProtection;
    private Integer secondaryChargeOverCurrentDelay;
    
    // === Alarmes courant charge ===
    private Integer chargeOverCurrentAlarm;
    private Double chargeCurrentLimitDuration;
    
    // === Protections surintensité décharge ===
    private Integer dischargeOverCurrentProtection;
    private Integer dischargeOverCurrentRecovery;
    private Double dischargeOverCurrentDelay;
    private Integer secondaryDischargeOverCurrentProtection;
    private Integer secondaryDischargeOverCurrentDelay;
    
    // === Alarmes courant décharge ===
    private Integer dischargeOverCurrentAlarm;
    
    // === Protection court-circuit ===
    private Integer outputShortCircuitProtection;
    private Integer outputShortCircuitDelay;
    
    // === Limitation courant ===
    private Integer pluseCurrentLimitingCurrent;
    private Double pluseCurrentLimitingTime;
    private Double overCurrentRecoveryDelay;
    private Integer numberOfOverCurrentLockTimes;
    
    // === Protections SOC ===
    private Double socLowProtection;
    private Double socProtectionRecovery;
    private Double socLowAlarm;
    private Double socLowRecovery;
    
    // === Équilibrage ===
    private Double equalizationOpenVoltage;
    private Double equalizationOpenDifferencePressure;
    private Double equalizationStopDifferencePressure;
    private Double equalizationLowTemperatureProhibition;
    private Double equalizationHighTemperatureProhibition;
    private Integer staticEqualizationTiming;
    
    // === Charge flottante ===
    private Double floatChargeLockingVoltage;
    private Integer floatChargeLockingCurrent;
    private Double floatChargeReleaseVoltage;
    
    // === Régulation température ===
    private Double temperatureRegulateOpen;
    private Double temperatureRegulateStop;
    
    // === Précharge ===
    private Double prechargeOverTime;
    private Double normalPrechargeCompletionRate;
    private Double abnormalPrechargeCompletionRate;
    private Double shortCircuitPrechargeCompletionRate;
    
    // === Requêtes charge/décharge ===
    private Integer chargingRequestVoltage;
    private Integer chargingRequestCurrent;
    private Integer dischargeRequestCurrent;
    
    // === Sortie forcée ===
    private Integer numberOfForcedOutput;
    private Double forcedOutputDelay;
    private Integer forcedOutputSplite;
    
    // === Compensation ===
    private Integer compensationSite1;
    private Integer compensationSite1Resistance;
    private Integer compensatingSite2;
    private Integer compensationSite2Resistance;
    
    // === Autres paramètres ===
    private Double currentDetectorCorrectionFactor;
    private Integer pcsProtocol;
    private Integer standByTime;
    private Double powerSupplySoc;

    public SettingsData() {}

    // === Getters et Setters ===
    
    // Configuration batterie
    public Integer getNtcNumber() { return ntcNumber; }
    public void setNtcNumber(Integer ntcNumber) { this.ntcNumber = ntcNumber; }

    public Integer getSerialBatteryNumber() { return serialBatteryNumber; }
    public void setSerialBatteryNumber(Integer serialBatteryNumber) { this.serialBatteryNumber = serialBatteryNumber; }

    public Double getRatedBatteryCapacity() { return ratedBatteryCapacity; }
    public void setRatedBatteryCapacity(Double ratedBatteryCapacity) { this.ratedBatteryCapacity = ratedBatteryCapacity; }

    public Double getTotalBatteryCapacity() { return totalBatteryCapacity; }
    public void setTotalBatteryCapacity(Double totalBatteryCapacity) { this.totalBatteryCapacity = totalBatteryCapacity; }

    public Double getBatteryRemainingCapacity() { return batteryRemainingCapacity; }
    public void setBatteryRemainingCapacity(Double batteryRemainingCapacity) { this.batteryRemainingCapacity = batteryRemainingCapacity; }

    // Protections tension cellule
    public Double getCellOverVoltageProtection() { return cellOverVoltageProtection; }
    public void setCellOverVoltageProtection(Double cellOverVoltageProtection) { this.cellOverVoltageProtection = cellOverVoltageProtection; }

    public Double getCellOverVoltageRecovery() { return cellOverVoltageRecovery; }
    public void setCellOverVoltageRecovery(Double cellOverVoltageRecovery) { this.cellOverVoltageRecovery = cellOverVoltageRecovery; }

    public Double getCellUnderVoltageProtection() { return cellUnderVoltageProtection; }
    public void setCellUnderVoltageProtection(Double cellUnderVoltageProtection) { this.cellUnderVoltageProtection = cellUnderVoltageProtection; }

    public Double getCellUnderVoltageRecovery() { return cellUnderVoltageRecovery; }
    public void setCellUnderVoltageRecovery(Double cellUnderVoltageRecovery) { this.cellUnderVoltageRecovery = cellUnderVoltageRecovery; }

    public Double getCellUnderVoltageFailure() { return cellUnderVoltageFailure; }
    public void setCellUnderVoltageFailure(Double cellUnderVoltageFailure) { this.cellUnderVoltageFailure = cellUnderVoltageFailure; }

    // Alarmes tension cellule
    public Double getCellHighVoltageAlarm() { return cellHighVoltageAlarm; }
    public void setCellHighVoltageAlarm(Double cellHighVoltageAlarm) { this.cellHighVoltageAlarm = cellHighVoltageAlarm; }

    public Double getCellHighVoltageRecovery() { return cellHighVoltageRecovery; }
    public void setCellHighVoltageRecovery(Double cellHighVoltageRecovery) { this.cellHighVoltageRecovery = cellHighVoltageRecovery; }

    public Double getCellLowVoltageAlarm() { return cellLowVoltageAlarm; }
    public void setCellLowVoltageAlarm(Double cellLowVoltageAlarm) { this.cellLowVoltageAlarm = cellLowVoltageAlarm; }

    public Double getCellLowVoltageRecovery() { return cellLowVoltageRecovery; }
    public void setCellLowVoltageRecovery(Double cellLowVoltageRecovery) { this.cellLowVoltageRecovery = cellLowVoltageRecovery; }

    // Protections tension batterie
    public Double getBatteryOverVoltageProtection() { return batteryOverVoltageProtection; }
    public void setBatteryOverVoltageProtection(Double batteryOverVoltageProtection) { this.batteryOverVoltageProtection = batteryOverVoltageProtection; }

    public Double getBatteryOverVoltageRecovery() { return batteryOverVoltageRecovery; }
    public void setBatteryOverVoltageRecovery(Double batteryOverVoltageRecovery) { this.batteryOverVoltageRecovery = batteryOverVoltageRecovery; }

    public Double getBatteryUnderVoltageProtection() { return batteryUnderVoltageProtection; }
    public void setBatteryUnderVoltageProtection(Double batteryUnderVoltageProtection) { this.batteryUnderVoltageProtection = batteryUnderVoltageProtection; }

    public Double getBatteryUnderVoltageRecovery() { return batteryUnderVoltageRecovery; }
    public void setBatteryUnderVoltageRecovery(Double batteryUnderVoltageRecovery) { this.batteryUnderVoltageRecovery = batteryUnderVoltageRecovery; }

    // Alarmes tension batterie
    public Double getBatteryHighVoltageAlarm() { return batteryHighVoltageAlarm; }
    public void setBatteryHighVoltageAlarm(Double batteryHighVoltageAlarm) { this.batteryHighVoltageAlarm = batteryHighVoltageAlarm; }

    public Double getBatteryHighVoltageRecovery() { return batteryHighVoltageRecovery; }
    public void setBatteryHighVoltageRecovery(Double batteryHighVoltageRecovery) { this.batteryHighVoltageRecovery = batteryHighVoltageRecovery; }

    public Double getBatteryLowVoltageAlarm() { return batteryLowVoltageAlarm; }
    public void setBatteryLowVoltageAlarm(Double batteryLowVoltageAlarm) { this.batteryLowVoltageAlarm = batteryLowVoltageAlarm; }

    public Double getBatteryLowVoltageRecovery() { return batteryLowVoltageRecovery; }
    public void setBatteryLowVoltageRecovery(Double batteryLowVoltageRecovery) { this.batteryLowVoltageRecovery = batteryLowVoltageRecovery; }

    // Différence de pression
    public Double getCellDiffPressureProtection() { return cellDiffPressureProtection; }
    public void setCellDiffPressureProtection(Double cellDiffPressureProtection) { this.cellDiffPressureProtection = cellDiffPressureProtection; }

    public Double getDiffPressureProtectionRecovery() { return diffPressureProtectionRecovery; }
    public void setDiffPressureProtectionRecovery(Double diffPressureProtectionRecovery) { this.diffPressureProtectionRecovery = diffPressureProtectionRecovery; }

    public Double getCellDiffPressureAlarm() { return cellDiffPressureAlarm; }
    public void setCellDiffPressureAlarm(Double cellDiffPressureAlarm) { this.cellDiffPressureAlarm = cellDiffPressureAlarm; }

    public Double getDiffPressureAlarmRecovery() { return diffPressureAlarmRecovery; }
    public void setDiffPressureAlarmRecovery(Double diffPressureAlarmRecovery) { this.diffPressureAlarmRecovery = diffPressureAlarmRecovery; }

    // Protections température charge
    public Double getChargeOverTemperatureProtection() { return chargeOverTemperatureProtection; }
    public void setChargeOverTemperatureProtection(Double chargeOverTemperatureProtection) { this.chargeOverTemperatureProtection = chargeOverTemperatureProtection; }

    public Double getChargeOverTemperatureRecovery() { return chargeOverTemperatureRecovery; }
    public void setChargeOverTemperatureRecovery(Double chargeOverTemperatureRecovery) { this.chargeOverTemperatureRecovery = chargeOverTemperatureRecovery; }

    public Double getChargeUnderTemperatureProtection() { return chargeUnderTemperatureProtection; }
    public void setChargeUnderTemperatureProtection(Double chargeUnderTemperatureProtection) { this.chargeUnderTemperatureProtection = chargeUnderTemperatureProtection; }

    public Double getChargeUnderTemperatureRecovery() { return chargeUnderTemperatureRecovery; }
    public void setChargeUnderTemperatureRecovery(Double chargeUnderTemperatureRecovery) { this.chargeUnderTemperatureRecovery = chargeUnderTemperatureRecovery; }

    // Alarmes température charge
    public Double getChargeHighTemperatureAlarm() { return chargeHighTemperatureAlarm; }
    public void setChargeHighTemperatureAlarm(Double chargeHighTemperatureAlarm) { this.chargeHighTemperatureAlarm = chargeHighTemperatureAlarm; }

    public Double getChargeHighTemperatureRecovery() { return chargeHighTemperatureRecovery; }
    public void setChargeHighTemperatureRecovery(Double chargeHighTemperatureRecovery) { this.chargeHighTemperatureRecovery = chargeHighTemperatureRecovery; }

    public Double getChargeLowTemperatureAlarm() { return chargeLowTemperatureAlarm; }
    public void setChargeLowTemperatureAlarm(Double chargeLowTemperatureAlarm) { this.chargeLowTemperatureAlarm = chargeLowTemperatureAlarm; }

    public Double getChargeLowTemperatureRecovery() { return chargeLowTemperatureRecovery; }
    public void setChargeLowTemperatureRecovery(Double chargeLowTemperatureRecovery) { this.chargeLowTemperatureRecovery = chargeLowTemperatureRecovery; }

    // Protections température décharge
    public Double getDischargeOverTemperatureProtection() { return dischargeOverTemperatureProtection; }
    public void setDischargeOverTemperatureProtection(Double dischargeOverTemperatureProtection) { this.dischargeOverTemperatureProtection = dischargeOverTemperatureProtection; }

    public Double getDischargeOverTemperatureRecovery() { return dischargeOverTemperatureRecovery; }
    public void setDischargeOverTemperatureRecovery(Double dischargeOverTemperatureRecovery) { this.dischargeOverTemperatureRecovery = dischargeOverTemperatureRecovery; }

    public Double getDischargeUnderTemperatureProtection() { return dischargeUnderTemperatureProtection; }
    public void setDischargeUnderTemperatureProtection(Double dischargeUnderTemperatureProtection) { this.dischargeUnderTemperatureProtection = dischargeUnderTemperatureProtection; }

    public Double getDischargeUnderTemperatureRecovery() { return dischargeUnderTemperatureRecovery; }
    public void setDischargeUnderTemperatureRecovery(Double dischargeUnderTemperatureRecovery) { this.dischargeUnderTemperatureRecovery = dischargeUnderTemperatureRecovery; }

    // Alarmes température décharge
    public Double getDischargeHighTemperatureAlarm() { return dischargeHighTemperatureAlarm; }
    public void setDischargeHighTemperatureAlarm(Double dischargeHighTemperatureAlarm) { this.dischargeHighTemperatureAlarm = dischargeHighTemperatureAlarm; }

    public Double getDischargeHighTemperatureRecovery() { return dischargeHighTemperatureRecovery; }
    public void setDischargeHighTemperatureRecovery(Double dischargeHighTemperatureRecovery) { this.dischargeHighTemperatureRecovery = dischargeHighTemperatureRecovery; }

    public Double getDischargeLowTemperatureAlarm() { return dischargeLowTemperatureAlarm; }
    public void setDischargeLowTemperatureAlarm(Double dischargeLowTemperatureAlarm) { this.dischargeLowTemperatureAlarm = dischargeLowTemperatureAlarm; }

    public Double getDischargeLowTemperatureRecovery() { return dischargeLowTemperatureRecovery; }
    public void setDischargeLowTemperatureRecovery(Double dischargeLowTemperatureRecovery) { this.dischargeLowTemperatureRecovery = dischargeLowTemperatureRecovery; }

    // Protections température ambiante
    public Double getOverAmbientTemperatureProtection() { return overAmbientTemperatureProtection; }
    public void setOverAmbientTemperatureProtection(Double overAmbientTemperatureProtection) { this.overAmbientTemperatureProtection = overAmbientTemperatureProtection; }

    public Double getOverAmbientTemperatureRecovery() { return overAmbientTemperatureRecovery; }
    public void setOverAmbientTemperatureRecovery(Double overAmbientTemperatureRecovery) { this.overAmbientTemperatureRecovery = overAmbientTemperatureRecovery; }

    public Double getUnderAmbientTemperatureProtection() { return underAmbientTemperatureProtection; }
    public void setUnderAmbientTemperatureProtection(Double underAmbientTemperatureProtection) { this.underAmbientTemperatureProtection = underAmbientTemperatureProtection; }

    public Double getUnderAmbientTemperatureRecovery() { return underAmbientTemperatureRecovery; }
    public void setUnderAmbientTemperatureRecovery(Double underAmbientTemperatureRecovery) { this.underAmbientTemperatureRecovery = underAmbientTemperatureRecovery; }

    // Alarmes température ambiante
    public Double getHighAmbientTemperatureAlarm() { return highAmbientTemperatureAlarm; }
    public void setHighAmbientTemperatureAlarm(Double highAmbientTemperatureAlarm) { this.highAmbientTemperatureAlarm = highAmbientTemperatureAlarm; }

    public Double getHighAmbientTemperatureRecovery() { return highAmbientTemperatureRecovery; }
    public void setHighAmbientTemperatureRecovery(Double highAmbientTemperatureRecovery) { this.highAmbientTemperatureRecovery = highAmbientTemperatureRecovery; }

    public Double getLowAmbientTemperatureAlarm() { return lowAmbientTemperatureAlarm; }
    public void setLowAmbientTemperatureAlarm(Double lowAmbientTemperatureAlarm) { this.lowAmbientTemperatureAlarm = lowAmbientTemperatureAlarm; }

    public Double getLowAmbientTemperatureRecovery() { return lowAmbientTemperatureRecovery; }
    public void setLowAmbientTemperatureRecovery(Double lowAmbientTemperatureRecovery) { this.lowAmbientTemperatureRecovery = lowAmbientTemperatureRecovery; }

    // Protections température puissance
    public Double getPowerOverTemperatureProtection() { return powerOverTemperatureProtection; }
    public void setPowerOverTemperatureProtection(Double powerOverTemperatureProtection) { this.powerOverTemperatureProtection = powerOverTemperatureProtection; }

    public Double getPowerOverTemperatureRecovery() { return powerOverTemperatureRecovery; }
    public void setPowerOverTemperatureRecovery(Double powerOverTemperatureRecovery) { this.powerOverTemperatureRecovery = powerOverTemperatureRecovery; }

    public Double getPowerHighTemperatureAlarm() { return powerHighTemperatureAlarm; }
    public void setPowerHighTemperatureAlarm(Double powerHighTemperatureAlarm) { this.powerHighTemperatureAlarm = powerHighTemperatureAlarm; }

    public Double getPowerHighTemperatureRecovery() { return powerHighTemperatureRecovery; }
    public void setPowerHighTemperatureRecovery(Double powerHighTemperatureRecovery) { this.powerHighTemperatureRecovery = powerHighTemperatureRecovery; }

    // Protections surintensité charge
    public Integer getChargeOverCurrentProtection() { return chargeOverCurrentProtection; }
    public void setChargeOverCurrentProtection(Integer chargeOverCurrentProtection) { this.chargeOverCurrentProtection = chargeOverCurrentProtection; }

    public Integer getChargeOverCurrentRecovery() { return chargeOverCurrentRecovery; }
    public void setChargeOverCurrentRecovery(Integer chargeOverCurrentRecovery) { this.chargeOverCurrentRecovery = chargeOverCurrentRecovery; }

    public Double getChargeOverCurrentDelay() { return chargeOverCurrentDelay; }
    public void setChargeOverCurrentDelay(Double chargeOverCurrentDelay) { this.chargeOverCurrentDelay = chargeOverCurrentDelay; }

    public Integer getSecondaryChargeOverCurrentProtection() { return secondaryChargeOverCurrentProtection; }
    public void setSecondaryChargeOverCurrentProtection(Integer secondaryChargeOverCurrentProtection) { this.secondaryChargeOverCurrentProtection = secondaryChargeOverCurrentProtection; }

    public Integer getSecondaryChargeOverCurrentDelay() { return secondaryChargeOverCurrentDelay; }
    public void setSecondaryChargeOverCurrentDelay(Integer secondaryChargeOverCurrentDelay) { this.secondaryChargeOverCurrentDelay = secondaryChargeOverCurrentDelay; }

    // Alarmes courant charge
    public Integer getChargeOverCurrentAlarm() { return chargeOverCurrentAlarm; }
    public void setChargeOverCurrentAlarm(Integer chargeOverCurrentAlarm) { this.chargeOverCurrentAlarm = chargeOverCurrentAlarm; }

    public Double getChargeCurrentLimitDuration() { return chargeCurrentLimitDuration; }
    public void setChargeCurrentLimitDuration(Double chargeCurrentLimitDuration) { this.chargeCurrentLimitDuration = chargeCurrentLimitDuration; }

    // Protections surintensité décharge
    public Integer getDischargeOverCurrentProtection() { return dischargeOverCurrentProtection; }
    public void setDischargeOverCurrentProtection(Integer dischargeOverCurrentProtection) { this.dischargeOverCurrentProtection = dischargeOverCurrentProtection; }

    public Integer getDischargeOverCurrentRecovery() { return dischargeOverCurrentRecovery; }
    public void setDischargeOverCurrentRecovery(Integer dischargeOverCurrentRecovery) { this.dischargeOverCurrentRecovery = dischargeOverCurrentRecovery; }

    public Double getDischargeOverCurrentDelay() { return dischargeOverCurrentDelay; }
    public void setDischargeOverCurrentDelay(Double dischargeOverCurrentDelay) { this.dischargeOverCurrentDelay = dischargeOverCurrentDelay; }

    public Integer getSecondaryDischargeOverCurrentProtection() { return secondaryDischargeOverCurrentProtection; }
    public void setSecondaryDischargeOverCurrentProtection(Integer secondaryDischargeOverCurrentProtection) { this.secondaryDischargeOverCurrentProtection = secondaryDischargeOverCurrentProtection; }

    public Integer getSecondaryDischargeOverCurrentDelay() { return secondaryDischargeOverCurrentDelay; }
    public void setSecondaryDischargeOverCurrentDelay(Integer secondaryDischargeOverCurrentDelay) { this.secondaryDischargeOverCurrentDelay = secondaryDischargeOverCurrentDelay; }

    // Alarmes courant décharge
    public Integer getDischargeOverCurrentAlarm() { return dischargeOverCurrentAlarm; }
    public void setDischargeOverCurrentAlarm(Integer dischargeOverCurrentAlarm) { this.dischargeOverCurrentAlarm = dischargeOverCurrentAlarm; }

    // Protection court-circuit
    public Integer getOutputShortCircuitProtection() { return outputShortCircuitProtection; }
    public void setOutputShortCircuitProtection(Integer outputShortCircuitProtection) { this.outputShortCircuitProtection = outputShortCircuitProtection; }

    public Integer getOutputShortCircuitDelay() { return outputShortCircuitDelay; }
    public void setOutputShortCircuitDelay(Integer outputShortCircuitDelay) { this.outputShortCircuitDelay = outputShortCircuitDelay; }

    // Limitation courant
    public Integer getPluseCurrentLimitingCurrent() { return pluseCurrentLimitingCurrent; }
    public void setPluseCurrentLimitingCurrent(Integer pluseCurrentLimitingCurrent) { this.pluseCurrentLimitingCurrent = pluseCurrentLimitingCurrent; }

    public Double getPluseCurrentLimitingTime() { return pluseCurrentLimitingTime; }
    public void setPluseCurrentLimitingTime(Double pluseCurrentLimitingTime) { this.pluseCurrentLimitingTime = pluseCurrentLimitingTime; }

    public Double getOverCurrentRecoveryDelay() { return overCurrentRecoveryDelay; }
    public void setOverCurrentRecoveryDelay(Double overCurrentRecoveryDelay) { this.overCurrentRecoveryDelay = overCurrentRecoveryDelay; }

    public Integer getNumberOfOverCurrentLockTimes() { return numberOfOverCurrentLockTimes; }
    public void setNumberOfOverCurrentLockTimes(Integer numberOfOverCurrentLockTimes) { this.numberOfOverCurrentLockTimes = numberOfOverCurrentLockTimes; }

    // Protections SOC
    public Double getSocLowProtection() { return socLowProtection; }
    public void setSocLowProtection(Double socLowProtection) { this.socLowProtection = socLowProtection; }

    public Double getSocProtectionRecovery() { return socProtectionRecovery; }
    public void setSocProtectionRecovery(Double socProtectionRecovery) { this.socProtectionRecovery = socProtectionRecovery; }

    public Double getSocLowAlarm() { return socLowAlarm; }
    public void setSocLowAlarm(Double socLowAlarm) { this.socLowAlarm = socLowAlarm; }

    public Double getSocLowRecovery() { return socLowRecovery; }
    public void setSocLowRecovery(Double socLowRecovery) { this.socLowRecovery = socLowRecovery; }

    // Équilibrage
    public Double getEqualizationOpenVoltage() { return equalizationOpenVoltage; }
    public void setEqualizationOpenVoltage(Double equalizationOpenVoltage) { this.equalizationOpenVoltage = equalizationOpenVoltage; }

    public Double getEqualizationOpenDifferencePressure() { return equalizationOpenDifferencePressure; }
    public void setEqualizationOpenDifferencePressure(Double equalizationOpenDifferencePressure) { this.equalizationOpenDifferencePressure = equalizationOpenDifferencePressure; }

    public Double getEqualizationStopDifferencePressure() { return equalizationStopDifferencePressure; }
    public void setEqualizationStopDifferencePressure(Double equalizationStopDifferencePressure) { this.equalizationStopDifferencePressure = equalizationStopDifferencePressure; }

    public Double getEqualizationLowTemperatureProhibition() { return equalizationLowTemperatureProhibition; }
    public void setEqualizationLowTemperatureProhibition(Double equalizationLowTemperatureProhibition) { this.equalizationLowTemperatureProhibition = equalizationLowTemperatureProhibition; }

    public Double getEqualizationHighTemperatureProhibition() { return equalizationHighTemperatureProhibition; }
    public void setEqualizationHighTemperatureProhibition(Double equalizationHighTemperatureProhibition) { this.equalizationHighTemperatureProhibition = equalizationHighTemperatureProhibition; }

    public Integer getStaticEqualizationTiming() { return staticEqualizationTiming; }
    public void setStaticEqualizationTiming(Integer staticEqualizationTiming) { this.staticEqualizationTiming = staticEqualizationTiming; }

    // Charge flottante
    public Double getFloatChargeLockingVoltage() { return floatChargeLockingVoltage; }
    public void setFloatChargeLockingVoltage(Double floatChargeLockingVoltage) { this.floatChargeLockingVoltage = floatChargeLockingVoltage; }

    public Integer getFloatChargeLockingCurrent() { return floatChargeLockingCurrent; }
    public void setFloatChargeLockingCurrent(Integer floatChargeLockingCurrent) { this.floatChargeLockingCurrent = floatChargeLockingCurrent; }

    public Double getFloatChargeReleaseVoltage() { return floatChargeReleaseVoltage; }
    public void setFloatChargeReleaseVoltage(Double floatChargeReleaseVoltage) { this.floatChargeReleaseVoltage = floatChargeReleaseVoltage; }

    // Régulation température
    public Double getTemperatureRegulateOpen() { return temperatureRegulateOpen; }
    public void setTemperatureRegulateOpen(Double temperatureRegulateOpen) { this.temperatureRegulateOpen = temperatureRegulateOpen; }

    public Double getTemperatureRegulateStop() { return temperatureRegulateStop; }
    public void setTemperatureRegulateStop(Double temperatureRegulateStop) { this.temperatureRegulateStop = temperatureRegulateStop; }

    // Précharge
    public Double getPrechargeOverTime() { return prechargeOverTime; }
    public void setPrechargeOverTime(Double prechargeOverTime) { this.prechargeOverTime = prechargeOverTime; }

    public Double getNormalPrechargeCompletionRate() { return normalPrechargeCompletionRate; }
    public void setNormalPrechargeCompletionRate(Double normalPrechargeCompletionRate) { this.normalPrechargeCompletionRate = normalPrechargeCompletionRate; }

    public Double getAbnormalPrechargeCompletionRate() { return abnormalPrechargeCompletionRate; }
    public void setAbnormalPrechargeCompletionRate(Double abnormalPrechargeCompletionRate) { this.abnormalPrechargeCompletionRate = abnormalPrechargeCompletionRate; }

    public Double getShortCircuitPrechargeCompletionRate() { return shortCircuitPrechargeCompletionRate; }
    public void setShortCircuitPrechargeCompletionRate(Double shortCircuitPrechargeCompletionRate) { this.shortCircuitPrechargeCompletionRate = shortCircuitPrechargeCompletionRate; }

    // Requêtes charge/décharge
    public Integer getChargingRequestVoltage() { return chargingRequestVoltage; }
    public void setChargingRequestVoltage(Integer chargingRequestVoltage) { this.chargingRequestVoltage = chargingRequestVoltage; }

    public Integer getChargingRequestCurrent() { return chargingRequestCurrent; }
    public void setChargingRequestCurrent(Integer chargingRequestCurrent) { this.chargingRequestCurrent = chargingRequestCurrent; }

    public Integer getDischargeRequestCurrent() { return dischargeRequestCurrent; }
    public void setDischargeRequestCurrent(Integer dischargeRequestCurrent) { this.dischargeRequestCurrent = dischargeRequestCurrent; }

    // Sortie forcée
    public Integer getNumberOfForcedOutput() { return numberOfForcedOutput; }
    public void setNumberOfForcedOutput(Integer numberOfForcedOutput) { this.numberOfForcedOutput = numberOfForcedOutput; }

    public Double getForcedOutputDelay() { return forcedOutputDelay; }
    public void setForcedOutputDelay(Double forcedOutputDelay) { this.forcedOutputDelay = forcedOutputDelay; }

    public Integer getForcedOutputSplite() { return forcedOutputSplite; }
    public void setForcedOutputSplite(Integer forcedOutputSplite) { this.forcedOutputSplite = forcedOutputSplite; }

    // Compensation
    public Integer getCompensationSite1() { return compensationSite1; }
    public void setCompensationSite1(Integer compensationSite1) { this.compensationSite1 = compensationSite1; }

    public Integer getCompensationSite1Resistance() { return compensationSite1Resistance; }
    public void setCompensationSite1Resistance(Integer compensationSite1Resistance) { this.compensationSite1Resistance = compensationSite1Resistance; }

    public Integer getCompensatingSite2() { return compensatingSite2; }
    public void setCompensatingSite2(Integer compensatingSite2) { this.compensatingSite2 = compensatingSite2; }

    public Integer getCompensationSite2Resistance() { return compensationSite2Resistance; }
    public void setCompensationSite2Resistance(Integer compensationSite2Resistance) { this.compensationSite2Resistance = compensationSite2Resistance; }

    // Autres paramètres
    public Double getCurrentDetectorCorrectionFactor() { return currentDetectorCorrectionFactor; }
    public void setCurrentDetectorCorrectionFactor(Double currentDetectorCorrectionFactor) { this.currentDetectorCorrectionFactor = currentDetectorCorrectionFactor; }

    public Integer getPcsProtocol() { return pcsProtocol; }
    public void setPcsProtocol(Integer pcsProtocol) { this.pcsProtocol = pcsProtocol; }

    public Integer getStandByTime() { return standByTime; }
    public void setStandByTime(Integer standByTime) { this.standByTime = standByTime; }

    public Double getPowerSupplySoc() { return powerSupplySoc; }
    public void setPowerSupplySoc(Double powerSupplySoc) { this.powerSupplySoc = powerSupplySoc; }
}