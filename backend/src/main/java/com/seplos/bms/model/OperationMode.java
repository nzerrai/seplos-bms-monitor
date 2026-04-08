package com.seplos.bms.model;

/**
 * Modes de fonctionnement du BMS
 */
public class OperationMode {
    private Boolean discharge;
    private Boolean charge;
    private Boolean floatingCharge;
    private Boolean fullCharge;
    private Boolean standbyMode;
    private Boolean turnOff;
    private Boolean reservation;

    public OperationMode() {}

    // Getters et Setters
    public Boolean getDischarge() { return discharge; }
    public void setDischarge(Boolean discharge) { this.discharge = discharge; }

    public Boolean getCharge() { return charge; }
    public void setCharge(Boolean charge) { this.charge = charge; }

    public Boolean getFloatingCharge() { return floatingCharge; }
    public void setFloatingCharge(Boolean floatingCharge) { this.floatingCharge = floatingCharge; }

    public Boolean getFullCharge() { return fullCharge; }
    public void setFullCharge(Boolean fullCharge) { this.fullCharge = fullCharge; }

    public Boolean getStandbyMode() { return standbyMode; }
    public void setStandbyMode(Boolean standbyMode) { this.standbyMode = standbyMode; }

    public Boolean getTurnOff() { return turnOff; }
    public void setTurnOff(Boolean turnOff) { this.turnOff = turnOff; }

    public Boolean getReservation() { return reservation; }
    public void setReservation(Boolean reservation) { this.reservation = reservation; }
}
