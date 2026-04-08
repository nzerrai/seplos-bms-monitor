package com.seplos.bms.model;

/**
 * Classe modèle pour les données de courant du topic MQTT: seplos/bms/current/*
 */
public class CurrentData {
    private Integer maxDischarge;   // seplos/bms/current/max_discharge
    private Integer maxCharge;      // seplos/bms/current/max_charge

    public CurrentData() {}

    public CurrentData(Integer maxDischarge, Integer maxCharge) {
        this.maxDischarge = maxDischarge;
        this.maxCharge = maxCharge;
    }

    public Integer getMaxDischarge() {
        return maxDischarge;
    }

    public void setMaxDischarge(Integer maxDischarge) {
        this.maxDischarge = maxDischarge;
    }

    public Integer getMaxCharge() {
        return maxCharge;
    }

    public void setMaxCharge(Integer maxCharge) {
        this.maxCharge = maxCharge;
    }
}
