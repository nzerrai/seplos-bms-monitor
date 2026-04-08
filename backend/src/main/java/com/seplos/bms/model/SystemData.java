package com.seplos.bms.model;

/**
 * Classe modèle pour les données système du topic MQTT: seplos/bms/system/*
 */
public class SystemData {
    private Double batteryVoltage;    // seplos/bms/system/battery_voltage
    private Double current;           // seplos/bms/system/current
    private Double soc;               // seplos/bms/system/soc
    private Double soh;               // seplos/bms/system/soh
    private Integer cycle;            // seplos/bms/system/cycle

    public SystemData() {}

    public SystemData(Double batteryVoltage, Double current, Double soc, Double soh, Integer cycle) {
        this.batteryVoltage = batteryVoltage;
        this.current = current;
        this.soc = soc;
        this.soh = soh;
        this.cycle = cycle;
    }

    public Double getBatteryVoltage() {
        return batteryVoltage;
    }

    public void setBatteryVoltage(Double batteryVoltage) {
        this.batteryVoltage = batteryVoltage;
    }

    public Double getCurrent() {
        return current;
    }

    public void setCurrent(Double current) {
        this.current = current;
    }

    public Double getSoc() {
        return soc;
    }

    public void setSoc(Double soc) {
        this.soc = soc;
    }

    public Double getSoh() {
        return soh;
    }

    public void setSoh(Double soh) {
        this.soh = soh;
    }

    public Integer getCycle() {
        return cycle;
    }

    public void setCycle(Integer cycle) {
        this.cycle = cycle;
    }
}
