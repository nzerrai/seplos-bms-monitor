package com.seplos.bms.model;

/**
 * Classe modèle pour les informations du topic MQTT: seplos/bms/info/*
 */
public class InfoData {
    private String manufacturer;      // seplos/bms/info/manufacturer
    private String deviceName;        // seplos/bms/info/device_name
    private String firmwareVersion;   // seplos/bms/info/firmware_version
    private String serialNumber;      // seplos/bms/info/serial_number

    public InfoData() {}

    public InfoData(String manufacturer, String deviceName, String firmwareVersion, String serialNumber) {
        this.manufacturer = manufacturer;
        this.deviceName = deviceName;
        this.firmwareVersion = firmwareVersion;
        this.serialNumber = serialNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getFirmwareVersion() {
        return firmwareVersion;
    }

    public void setFirmwareVersion(String firmwareVersion) {
        this.firmwareVersion = firmwareVersion;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
}
