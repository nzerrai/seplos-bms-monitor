package com.seplos.bms.model;

/**
 * Protections du système BMS
 * Représente les 29 types de protections possibles
 */
public class Protections {
    private Boolean socProtection;
    private Boolean chargeOverCurrentProtection;
    private Boolean secondaryDischargeOverCurrentProtection;
    private Boolean batteryUnderVoltageProtection;
    private Boolean secondaryChargeOverCurrentProtection;
    private Boolean underAmbientTemperatureProtection;
    private Boolean dischargeOverCurrentProtection;
    private Boolean dischargeOverTemperatureProtection;
    private Boolean afeFailure;
    private Boolean keyFailure;
    private Boolean chargeUnderTemperatureProtection;
    private Boolean celldiffFailure;
    private Boolean chargeMosfetsFailure;
    private Boolean overAmbientTemperatureProtection;
    private Boolean ntcFailure;
    private Boolean breakLineFailure;
    private Boolean cellUnderVoltageProtection;
    private Boolean dischargeMosfetsFailure;
    private Boolean secondaryChargeOverCurrentLock;
    private Boolean chargeOverTemperatureProtection;
    private Boolean cellOverVoltageProtection;
    private Boolean aerosolAlarm;
    private Boolean outputShortCircuitProtection;
    private Boolean inverseCurrentProtection;
    private Boolean outputShortCircuitLock;
    private Boolean dischargeUnderTemperatureProtection;
    private Boolean batteryOverVoltageProtection;
    private Boolean secondaryDischargeOverCurrentLock;
    private Boolean overPowerTemperatureProtection;

    public Protections() {}

    // Getters et Setters
    public Boolean getSocProtection() { return socProtection; }
    public void setSocProtection(Boolean socProtection) { this.socProtection = socProtection; }

    public Boolean getChargeOverCurrentProtection() { return chargeOverCurrentProtection; }
    public void setChargeOverCurrentProtection(Boolean chargeOverCurrentProtection) { this.chargeOverCurrentProtection = chargeOverCurrentProtection; }

    public Boolean getSecondaryDischargeOverCurrentProtection() { return secondaryDischargeOverCurrentProtection; }
    public void setSecondaryDischargeOverCurrentProtection(Boolean secondaryDischargeOverCurrentProtection) { this.secondaryDischargeOverCurrentProtection = secondaryDischargeOverCurrentProtection; }

    public Boolean getBatteryUnderVoltageProtection() { return batteryUnderVoltageProtection; }
    public void setBatteryUnderVoltageProtection(Boolean batteryUnderVoltageProtection) { this.batteryUnderVoltageProtection = batteryUnderVoltageProtection; }

    public Boolean getSecondaryChargeOverCurrentProtection() { return secondaryChargeOverCurrentProtection; }
    public void setSecondaryChargeOverCurrentProtection(Boolean secondaryChargeOverCurrentProtection) { this.secondaryChargeOverCurrentProtection = secondaryChargeOverCurrentProtection; }

    public Boolean getUnderAmbientTemperatureProtection() { return underAmbientTemperatureProtection; }
    public void setUnderAmbientTemperatureProtection(Boolean underAmbientTemperatureProtection) { this.underAmbientTemperatureProtection = underAmbientTemperatureProtection; }

    public Boolean getDischargeOverCurrentProtection() { return dischargeOverCurrentProtection; }
    public void setDischargeOverCurrentProtection(Boolean dischargeOverCurrentProtection) { this.dischargeOverCurrentProtection = dischargeOverCurrentProtection; }

    public Boolean getDischargeOverTemperatureProtection() { return dischargeOverTemperatureProtection; }
    public void setDischargeOverTemperatureProtection(Boolean dischargeOverTemperatureProtection) { this.dischargeOverTemperatureProtection = dischargeOverTemperatureProtection; }

    public Boolean getAfeFailure() { return afeFailure; }
    public void setAfeFailure(Boolean afeFailure) { this.afeFailure = afeFailure; }

    public Boolean getKeyFailure() { return keyFailure; }
    public void setKeyFailure(Boolean keyFailure) { this.keyFailure = keyFailure; }

    public Boolean getChargeUnderTemperatureProtection() { return chargeUnderTemperatureProtection; }
    public void setChargeUnderTemperatureProtection(Boolean chargeUnderTemperatureProtection) { this.chargeUnderTemperatureProtection = chargeUnderTemperatureProtection; }

    public Boolean getCelldiffFailure() { return celldiffFailure; }
    public void setCelldiffFailure(Boolean celldiffFailure) { this.celldiffFailure = celldiffFailure; }

    public Boolean getChargeMosfetsFailure() { return chargeMosfetsFailure; }
    public void setChargeMosfetsFailure(Boolean chargeMosfetsFailure) { this.chargeMosfetsFailure = chargeMosfetsFailure; }

    public Boolean getOverAmbientTemperatureProtection() { return overAmbientTemperatureProtection; }
    public void setOverAmbientTemperatureProtection(Boolean overAmbientTemperatureProtection) { this.overAmbientTemperatureProtection = overAmbientTemperatureProtection; }

    public Boolean getNtcFailure() { return ntcFailure; }
    public void setNtcFailure(Boolean ntcFailure) { this.ntcFailure = ntcFailure; }

    public Boolean getBreakLineFailure() { return breakLineFailure; }
    public void setBreakLineFailure(Boolean breakLineFailure) { this.breakLineFailure = breakLineFailure; }

    public Boolean getCellUnderVoltageProtection() { return cellUnderVoltageProtection; }
    public void setCellUnderVoltageProtection(Boolean cellUnderVoltageProtection) { this.cellUnderVoltageProtection = cellUnderVoltageProtection; }

    public Boolean getDischargeMosfetsFailure() { return dischargeMosfetsFailure; }
    public void setDischargeMosfetsFailure(Boolean dischargeMosfetsFailure) { this.dischargeMosfetsFailure = dischargeMosfetsFailure; }

    public Boolean getSecondaryChargeOverCurrentLock() { return secondaryChargeOverCurrentLock; }
    public void setSecondaryChargeOverCurrentLock(Boolean secondaryChargeOverCurrentLock) { this.secondaryChargeOverCurrentLock = secondaryChargeOverCurrentLock; }

    public Boolean getChargeOverTemperatureProtection() { return chargeOverTemperatureProtection; }
    public void setChargeOverTemperatureProtection(Boolean chargeOverTemperatureProtection) { this.chargeOverTemperatureProtection = chargeOverTemperatureProtection; }

    public Boolean getCellOverVoltageProtection() { return cellOverVoltageProtection; }
    public void setCellOverVoltageProtection(Boolean cellOverVoltageProtection) { this.cellOverVoltageProtection = cellOverVoltageProtection; }

    public Boolean getAerosolAlarm() { return aerosolAlarm; }
    public void setAerosolAlarm(Boolean aerosolAlarm) { this.aerosolAlarm = aerosolAlarm; }

    public Boolean getOutputShortCircuitProtection() { return outputShortCircuitProtection; }
    public void setOutputShortCircuitProtection(Boolean outputShortCircuitProtection) { this.outputShortCircuitProtection = outputShortCircuitProtection; }

    public Boolean getInverseCurrentProtection() { return inverseCurrentProtection; }
    public void setInverseCurrentProtection(Boolean inverseCurrentProtection) { this.inverseCurrentProtection = inverseCurrentProtection; }

    public Boolean getOutputShortCircuitLock() { return outputShortCircuitLock; }
    public void setOutputShortCircuitLock(Boolean outputShortCircuitLock) { this.outputShortCircuitLock = outputShortCircuitLock; }

    public Boolean getDischargeUnderTemperatureProtection() { return dischargeUnderTemperatureProtection; }
    public void setDischargeUnderTemperatureProtection(Boolean dischargeUnderTemperatureProtection) { this.dischargeUnderTemperatureProtection = dischargeUnderTemperatureProtection; }

    public Boolean getBatteryOverVoltageProtection() { return batteryOverVoltageProtection; }
    public void setBatteryOverVoltageProtection(Boolean batteryOverVoltageProtection) { this.batteryOverVoltageProtection = batteryOverVoltageProtection; }

    public Boolean getSecondaryDischargeOverCurrentLock() { return secondaryDischargeOverCurrentLock; }
    public void setSecondaryDischargeOverCurrentLock(Boolean secondaryDischargeOverCurrentLock) { this.secondaryDischargeOverCurrentLock = secondaryDischargeOverCurrentLock; }

    public Boolean getOverPowerTemperatureProtection() { return overPowerTemperatureProtection; }
    public void setOverPowerTemperatureProtection(Boolean overPowerTemperatureProtection) { this.overPowerTemperatureProtection = overPowerTemperatureProtection; }
}
