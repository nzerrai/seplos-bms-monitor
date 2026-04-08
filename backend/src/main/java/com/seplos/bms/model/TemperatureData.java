package com.seplos.bms.model;

/**
 * Classe modèle pour les données de température du topic MQTT: seplos/bms/temperature/*
 */
public class TemperatureData {
    private Double averageCell;   // seplos/bms/temperature/average_cell
    private Double maxCell;       // seplos/bms/temperature/max_cell
    private Double minCell;       // seplos/bms/temperature/min_cell

    public TemperatureData() {}

    public TemperatureData(Double averageCell, Double maxCell, Double minCell) {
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
