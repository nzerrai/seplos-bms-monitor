package com.seplos.bms.model;

/**
 * Classe modèle pour les données de capacité du topic MQTT: seplos/bms/capacity/*
 */
public class CapacityData {
    private Double remaining;        // seplos/bms/capacity/remaining
    private Double total;            // seplos/bms/capacity/total
    private Double totalDischarge;   // seplos/bms/capacity/total_discharge

    public CapacityData() {}

    public CapacityData(Double remaining, Double total, Double totalDischarge) {
        this.remaining = remaining;
        this.total = total;
        this.totalDischarge = totalDischarge;
    }

    public Double getRemaining() {
        return remaining;
    }

    public void setRemaining(Double remaining) {
        this.remaining = remaining;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Double getTotalDischarge() {
        return totalDischarge;
    }

    public void setTotalDischarge(Double totalDischarge) {
        this.totalDischarge = totalDischarge;
    }
}
