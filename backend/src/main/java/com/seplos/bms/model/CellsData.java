package com.seplos.bms.model;

import java.util.HashMap;
import java.util.Map;

/**
 * Classe modèle pour les tensions des cellules du topic MQTT: seplos/bms/cells/*
 */
public class CellsData {
    private Map<Integer, Double> cellVoltages = new HashMap<>();  // seplos/bms/cells/01-16

    public CellsData() {}

    public Map<Integer, Double> getCellVoltages() {
        return cellVoltages;
    }

    public void setCellVoltages(Map<Integer, Double> cellVoltages) {
        this.cellVoltages = cellVoltages;
    }

    public void addCellVoltage(Integer cellNumber, Double voltage) {
        this.cellVoltages.put(cellNumber, voltage);
    }

    public Double getCellVoltage(Integer cellNumber) {
        return this.cellVoltages.get(cellNumber);
    }
}
