package com.seplos.bms.model;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.*;

import java.time.LocalDateTime;

/**
 * Classe modèle principale qui agrège toutes les données BMS provenant des topics MQTT seplos/bms/*
 * Cette classe contient 11 sous-objets correspondant aux 11 topics de premier niveau
 */
@Entity
@Table(name = "bms_snapshots")
public class BmsSnapshot {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String deviceId;
    
    @Column(nullable = false)
    private LocalDateTime timestamp;

    // Les 11 classes modèle stockées comme JSON dans la base
    @Column(columnDefinition = "TEXT")
    private String systemDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String capacityDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String voltageDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String currentDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String temperatureDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String cellsDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String cellTemperatureDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String picDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String infoDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String settingsDataJson;
    
    @Column(columnDefinition = "TEXT")
    private String functionDataJson;

    // Objets transitoires (non persistés directement)
    @Transient
    private SystemData systemData;
    @Transient
    private CapacityData capacityData;
    @Transient
    private VoltageData voltageData;
    @Transient
    private CurrentData currentData;
    @Transient
    private TemperatureData temperatureData;
    @Transient
    private CellsData cellsData;
    @Transient
    private CellTemperatureData cellTemperatureData;
    @Transient
    private PicData picData;
    @Transient
    private InfoData infoData;
    @Transient
    private SettingsData settingsData;
    @Transient
    private FunctionData functionData;

    @Transient
    private static final ObjectMapper objectMapper = new ObjectMapper();

    public BmsSnapshot() {
        this.timestamp = LocalDateTime.now();
        this.systemData = new SystemData();
        this.capacityData = new CapacityData();
        this.voltageData = new VoltageData();
        this.currentData = new CurrentData();
        this.temperatureData = new TemperatureData();
        this.cellsData = new CellsData();
        this.cellTemperatureData = new CellTemperatureData();
        this.picData = new PicData();
        this.infoData = new InfoData();
        this.settingsData = new SettingsData();
        this.functionData = new FunctionData();
    }

    public BmsSnapshot(String deviceId) {
        this();
        this.deviceId = deviceId;
    }

    // Hooks JPA pour sérialiser/désérialiser avant persistence
    @PrePersist
    @PreUpdate
    private void serializeToJson() {
        try {
            if (systemData != null) systemDataJson = objectMapper.writeValueAsString(systemData);
            if (capacityData != null) capacityDataJson = objectMapper.writeValueAsString(capacityData);
            if (voltageData != null) voltageDataJson = objectMapper.writeValueAsString(voltageData);
            if (currentData != null) currentDataJson = objectMapper.writeValueAsString(currentData);
            if (temperatureData != null) temperatureDataJson = objectMapper.writeValueAsString(temperatureData);
            if (cellsData != null) cellsDataJson = objectMapper.writeValueAsString(cellsData);
            if (cellTemperatureData != null) cellTemperatureDataJson = objectMapper.writeValueAsString(cellTemperatureData);
            if (picData != null) picDataJson = objectMapper.writeValueAsString(picData);
            if (infoData != null) infoDataJson = objectMapper.writeValueAsString(infoData);
            if (settingsData != null) settingsDataJson = objectMapper.writeValueAsString(settingsData);
            if (functionData != null) functionDataJson = objectMapper.writeValueAsString(functionData);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Erreur lors de la sérialisation JSON", e);
        }
    }

    @PostLoad
    private void deserializeFromJson() {
        try {
            if (systemDataJson != null) systemData = objectMapper.readValue(systemDataJson, SystemData.class);
            if (capacityDataJson != null) capacityData = objectMapper.readValue(capacityDataJson, CapacityData.class);
            if (voltageDataJson != null) voltageData = objectMapper.readValue(voltageDataJson, VoltageData.class);
            if (currentDataJson != null) currentData = objectMapper.readValue(currentDataJson, CurrentData.class);
            if (temperatureDataJson != null) temperatureData = objectMapper.readValue(temperatureDataJson, TemperatureData.class);
            if (cellsDataJson != null) cellsData = objectMapper.readValue(cellsDataJson, CellsData.class);
            if (cellTemperatureDataJson != null) cellTemperatureData = objectMapper.readValue(cellTemperatureDataJson, CellTemperatureData.class);
            if (picDataJson != null) picData = objectMapper.readValue(picDataJson, PicData.class);
            if (infoDataJson != null) infoData = objectMapper.readValue(infoDataJson, InfoData.class);
            if (settingsDataJson != null) settingsData = objectMapper.readValue(settingsDataJson, SettingsData.class);
            if (functionDataJson != null) functionData = objectMapper.readValue(functionDataJson, FunctionData.class);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Erreur lors de la désérialisation JSON", e);
        }
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
    public String getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(String deviceId) {
        this.deviceId = deviceId;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public SystemData getSystemData() {
        return systemData;
    }

    public void setSystemData(SystemData systemData) {
        this.systemData = systemData;
    }

    public CapacityData getCapacityData() {
        return capacityData;
    }

    public void setCapacityData(CapacityData capacityData) {
        this.capacityData = capacityData;
    }

    public VoltageData getVoltageData() {
        return voltageData;
    }

    public void setVoltageData(VoltageData voltageData) {
        this.voltageData = voltageData;
    }

    public CurrentData getCurrentData() {
        return currentData;
    }

    public void setCurrentData(CurrentData currentData) {
        this.currentData = currentData;
    }

    public TemperatureData getTemperatureData() {
        return temperatureData;
    }

    public void setTemperatureData(TemperatureData temperatureData) {
        this.temperatureData = temperatureData;
    }

    public CellsData getCellsData() {
        return cellsData;
    }

    public void setCellsData(CellsData cellsData) {
        this.cellsData = cellsData;
    }

    public CellTemperatureData getCellTemperatureData() {
        return cellTemperatureData;
    }

    public void setCellTemperatureData(CellTemperatureData cellTemperatureData) {
        this.cellTemperatureData = cellTemperatureData;
    }

    public PicData getPicData() {
        return picData;
    }

    public void setPicData(PicData picData) {
        this.picData = picData;
    }

    public InfoData getInfoData() {
        return infoData;
    }

    public void setInfoData(InfoData infoData) {
        this.infoData = infoData;
    }

    public SettingsData getSettingsData() {
        return settingsData;
    }

    public void setSettingsData(SettingsData settingsData) {
        this.settingsData = settingsData;
    }

    public FunctionData getFunctionData() {
        return functionData;
    }

    public void setFunctionData(FunctionData functionData) {
        this.functionData = functionData;
    }
}
