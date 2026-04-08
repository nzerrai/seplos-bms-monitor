package com.seplos.bms.model;

/**
 * Statut des contrôles FET et modules
 */
public class ControlStatus {
    private Boolean dischargeFetOn;
    private Boolean chargeFetOn;
    private Boolean currentLimitingFetOn;
    private Boolean tempRegulateFetOn;
    private Boolean equilibriumModuleToOpen;
    private Boolean staticEquilibriumIndicate;
    private Boolean equalizationTemperatureLimit;

    public ControlStatus() {}

    // Getters et Setters
    public Boolean getDischargeFetOn() { return dischargeFetOn; }
    public void setDischargeFetOn(Boolean dischargeFetOn) { this.dischargeFetOn = dischargeFetOn; }

    public Boolean getChargeFetOn() { return chargeFetOn; }
    public void setChargeFetOn(Boolean chargeFetOn) { this.chargeFetOn = chargeFetOn; }

    public Boolean getCurrentLimitingFetOn() { return currentLimitingFetOn; }
    public void setCurrentLimitingFetOn(Boolean currentLimitingFetOn) { this.currentLimitingFetOn = currentLimitingFetOn; }

    public Boolean getTempRegulateFetOn() { return tempRegulateFetOn; }
    public void setTempRegulateFetOn(Boolean tempRegulateFetOn) { this.tempRegulateFetOn = tempRegulateFetOn; }

    public Boolean getEquilibriumModuleToOpen() { return equilibriumModuleToOpen; }
    public void setEquilibriumModuleToOpen(Boolean equilibriumModuleToOpen) { this.equilibriumModuleToOpen = equilibriumModuleToOpen; }

    public Boolean getStaticEquilibriumIndicate() { return staticEquilibriumIndicate; }
    public void setStaticEquilibriumIndicate(Boolean staticEquilibriumIndicate) { this.staticEquilibriumIndicate = staticEquilibriumIndicate; }

    public Boolean getEqualizationTemperatureLimit() { return equalizationTemperatureLimit; }
    public void setEqualizationTemperatureLimit(Boolean equalizationTemperatureLimit) { this.equalizationTemperatureLimit = equalizationTemperatureLimit; }
}
