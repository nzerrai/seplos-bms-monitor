package com.seplos.bms.model;

/**
 * Classe modèle pour les données PIC du topic MQTT: seplos/bms/pic/*
 * Contient les statuts des cellules, températures, modes, alarmes/protections et contrôles
 */
public class PicData {
    // seplos/bms/pic/cell_status/* - États des cellules (sous-tension, surtension, équilibrage)
    private CellStatus cellStatus;
    
    // seplos/bms/pic/temperature_status/* - États des capteurs de température
    private TemperatureStatus temperatureStatus;
    
    // seplos/bms/pic/mode/normal/* - Modes de fonctionnement
    private OperationMode operationMode;
    
    // seplos/bms/pic/other_status/warn/* - Alarmes (warnings)
    private Warnings warnings;
    
    // seplos/bms/pic/other_status/protect/* - Protections
    private Protections protections;
    
    // seplos/bms/pic/control/normal/* - Contrôles FET et modules
    private ControlStatus controlStatus;

    public PicData() {
        this.cellStatus = new CellStatus();
        this.temperatureStatus = new TemperatureStatus();
        this.operationMode = new OperationMode();
        this.warnings = new Warnings();
        this.protections = new Protections();
        this.controlStatus = new ControlStatus();
    }

    // Getters et Setters
    public CellStatus getCellStatus() {
        return cellStatus;
    }

    public void setCellStatus(CellStatus cellStatus) {
        this.cellStatus = cellStatus;
    }

    public TemperatureStatus getTemperatureStatus() {
        return temperatureStatus;
    }

    public void setTemperatureStatus(TemperatureStatus temperatureStatus) {
        this.temperatureStatus = temperatureStatus;
    }

    public OperationMode getOperationMode() {
        return operationMode;
    }

    public void setOperationMode(OperationMode operationMode) {
        this.operationMode = operationMode;
    }

    public Warnings getWarnings() {
        return warnings;
    }

    public void setWarnings(Warnings warnings) {
        this.warnings = warnings;
    }

    public Protections getProtections() {
        return protections;
    }

    public void setProtections(Protections protections) {
        this.protections = protections;
    }

    public ControlStatus getControlStatus() {
        return controlStatus;
    }

    public void setControlStatus(ControlStatus controlStatus) {
        this.controlStatus = controlStatus;
    }
}
