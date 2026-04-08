package com.seplos.bms.model;

import java.util.HashMap;
import java.util.Map;

/**
 * Classe modèle pour les températures des cellules du topic MQTT: seplos/bms/cell_temperature/*
 */
public class CellTemperatureData {
    private Map<Integer, Double> cellTemperatures = new HashMap<>();  // seplos/bms/cell_temperature/01-08
    private Double ambient;   // seplos/bms/cell_temperature/ambient
    private Double power;     // seplos/bms/cell_temperature/power

    public CellTemperatureData() {}

    public Map<Integer, Double> getCellTemperatures() {
        return cellTemperatures;
    }

    public void setCellTemperatures(Map<Integer, Double> cellTemperatures) {
        this.cellTemperatures = cellTemperatures;
    }

    public void addCellTemperature(Integer sensorNumber, Double temperature) {
        this.cellTemperatures.put(sensorNumber, temperature);
    }

    public Double getCellTemperature(Integer sensorNumber) {
        return this.cellTemperatures.get(sensorNumber);
    }

    public Double getAmbient() {
        return ambient;
    }

    public void setAmbient(Double ambient) {
        this.ambient = ambient;
    }

    public Double getPower() {
        return power;
    }

    public void setPower(Double power) {
        this.power = power;
    }
}
