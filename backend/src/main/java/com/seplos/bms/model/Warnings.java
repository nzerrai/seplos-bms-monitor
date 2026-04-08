package com.seplos.bms.model;

/**
 * Alarmes (warnings) du système BMS
 * Représente les 19 types d'alarmes possibles
 */
public class Warnings {
    private Boolean batteryHighVoltageAlarm;
    private Boolean dischargeLowTemperatureAlarm;
    private Boolean lowAmbientTemperatureAlarm;
    private Boolean cellLowVoltageAlarm;
    private Boolean chargeLowTemperatureAlarm;
    private Boolean chargeCurrentAlarm;
    private Boolean dischargeHighTemperatureAlarm;
    private Boolean cellHighVoltageAlarm;
    private Boolean cellTemperatureLowHeating;
    private Boolean staticEquilibriumOvertime;
    private Boolean batteryLowVoltageAlarm;
    private Boolean cellFailureAlarm;
    private Boolean socAlarm;
    private Boolean dischargeCurrentAlarm;
    private Boolean zeroPointUncalibrated;
    private Boolean cellDiffAlarm;
    private Boolean highAmbientTemperatureAlarm;
    private Boolean chargeHighTemperatureAlarm;
    private Boolean highPowerTemperatureAlarm;

    public Warnings() {}

    // Getters et Setters
    public Boolean getBatteryHighVoltageAlarm() { return batteryHighVoltageAlarm; }
    public void setBatteryHighVoltageAlarm(Boolean batteryHighVoltageAlarm) { this.batteryHighVoltageAlarm = batteryHighVoltageAlarm; }

    public Boolean getDischargeLowTemperatureAlarm() { return dischargeLowTemperatureAlarm; }
    public void setDischargeLowTemperatureAlarm(Boolean dischargeLowTemperatureAlarm) { this.dischargeLowTemperatureAlarm = dischargeLowTemperatureAlarm; }

    public Boolean getLowAmbientTemperatureAlarm() { return lowAmbientTemperatureAlarm; }
    public void setLowAmbientTemperatureAlarm(Boolean lowAmbientTemperatureAlarm) { this.lowAmbientTemperatureAlarm = lowAmbientTemperatureAlarm; }

    public Boolean getCellLowVoltageAlarm() { return cellLowVoltageAlarm; }
    public void setCellLowVoltageAlarm(Boolean cellLowVoltageAlarm) { this.cellLowVoltageAlarm = cellLowVoltageAlarm; }

    public Boolean getChargeLowTemperatureAlarm() { return chargeLowTemperatureAlarm; }
    public void setChargeLowTemperatureAlarm(Boolean chargeLowTemperatureAlarm) { this.chargeLowTemperatureAlarm = chargeLowTemperatureAlarm; }

    public Boolean getChargeCurrentAlarm() { return chargeCurrentAlarm; }
    public void setChargeCurrentAlarm(Boolean chargeCurrentAlarm) { this.chargeCurrentAlarm = chargeCurrentAlarm; }

    public Boolean getDischargeHighTemperatureAlarm() { return dischargeHighTemperatureAlarm; }
    public void setDischargeHighTemperatureAlarm(Boolean dischargeHighTemperatureAlarm) { this.dischargeHighTemperatureAlarm = dischargeHighTemperatureAlarm; }

    public Boolean getCellHighVoltageAlarm() { return cellHighVoltageAlarm; }
    public void setCellHighVoltageAlarm(Boolean cellHighVoltageAlarm) { this.cellHighVoltageAlarm = cellHighVoltageAlarm; }

    public Boolean getCellTemperatureLowHeating() { return cellTemperatureLowHeating; }
    public void setCellTemperatureLowHeating(Boolean cellTemperatureLowHeating) { this.cellTemperatureLowHeating = cellTemperatureLowHeating; }

    public Boolean getStaticEquilibriumOvertime() { return staticEquilibriumOvertime; }
    public void setStaticEquilibriumOvertime(Boolean staticEquilibriumOvertime) { this.staticEquilibriumOvertime = staticEquilibriumOvertime; }

    public Boolean getBatteryLowVoltageAlarm() { return batteryLowVoltageAlarm; }
    public void setBatteryLowVoltageAlarm(Boolean batteryLowVoltageAlarm) { this.batteryLowVoltageAlarm = batteryLowVoltageAlarm; }

    public Boolean getCellFailureAlarm() { return cellFailureAlarm; }
    public void setCellFailureAlarm(Boolean cellFailureAlarm) { this.cellFailureAlarm = cellFailureAlarm; }

    public Boolean getSocAlarm() { return socAlarm; }
    public void setSocAlarm(Boolean socAlarm) { this.socAlarm = socAlarm; }

    public Boolean getDischargeCurrentAlarm() { return dischargeCurrentAlarm; }
    public void setDischargeCurrentAlarm(Boolean dischargeCurrentAlarm) { this.dischargeCurrentAlarm = dischargeCurrentAlarm; }

    public Boolean getZeroPointUncalibrated() { return zeroPointUncalibrated; }
    public void setZeroPointUncalibrated(Boolean zeroPointUncalibrated) { this.zeroPointUncalibrated = zeroPointUncalibrated; }

    public Boolean getCellDiffAlarm() { return cellDiffAlarm; }
    public void setCellDiffAlarm(Boolean cellDiffAlarm) { this.cellDiffAlarm = cellDiffAlarm; }

    public Boolean getHighAmbientTemperatureAlarm() { return highAmbientTemperatureAlarm; }
    public void setHighAmbientTemperatureAlarm(Boolean highAmbientTemperatureAlarm) { this.highAmbientTemperatureAlarm = highAmbientTemperatureAlarm; }

    public Boolean getChargeHighTemperatureAlarm() { return chargeHighTemperatureAlarm; }
    public void setChargeHighTemperatureAlarm(Boolean chargeHighTemperatureAlarm) { this.chargeHighTemperatureAlarm = chargeHighTemperatureAlarm; }

    public Boolean getHighPowerTemperatureAlarm() { return highPowerTemperatureAlarm; }
    public void setHighPowerTemperatureAlarm(Boolean highPowerTemperatureAlarm) { this.highPowerTemperatureAlarm = highPowerTemperatureAlarm; }
}
