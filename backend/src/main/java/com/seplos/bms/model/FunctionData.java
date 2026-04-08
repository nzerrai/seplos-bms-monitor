package com.seplos.bms.model;

import java.util.HashMap;
import java.util.Map;

/**
 * Classe modèle pour les fonctions du topic MQTT: seplos/bms/functions/*
 */
public class FunctionData {
    // Stockage générique pour toutes les fonctions
    private Map<String, Boolean> functions = new HashMap<>();

    public FunctionData() {}

    public Map<String, Boolean> getFunctions() {
        return functions;
    }

    public void setFunctions(Map<String, Boolean> functions) {
        this.functions = functions;
    }

    public void addFunction(String key, Boolean value) {
        this.functions.put(key, value);
    }

    public Boolean getFunction(String key) {
        return this.functions.get(key);
    }

    // Accès pratique pour la fonction la plus courante
    public Boolean getCellHighVoltageAlarm() {
        return functions.get("cell_high_voltage_alarm");
    }

    public void setCellHighVoltageAlarm(Boolean value) {
        functions.put("cell_high_voltage_alarm", value);
    }
}
