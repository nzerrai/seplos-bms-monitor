package com.seplos.bms.model;

/**
 * Classe modèle pour les données de tension du topic MQTT: seplos/bms/voltage/*
 */
public class VoltageData {
    private Double averageCell;   // seplos/bms/voltage/average_cell
    private Double maxCell;       // seplos/bms/voltage/max_cell
    private Double minCell;       // seplos/bms/voltage/min_cell

    public VoltageData() {}

    public VoltageData(Double averageCell, Double maxCell, Double minCell) {
        this.averageCell = averageCell;
        this.maxCell = maxCell;
        this.minCell = minCell;
    }

    public Double getAverageCell() {
        return averageCell;
    }

    public void setAverageCell(Double averageCell) {
        this.averageCell = averageCell;
    }

    public Double getMaxCell() {
        return maxCell;
    }

    public void setMaxCell(Double maxCell) {
        this.maxCell = maxCell;
    }

    public Double getMinCell() {
        return minCell;
    }

    public void setMinCell(Double minCell) {
        this.minCell = minCell;
    }
}
