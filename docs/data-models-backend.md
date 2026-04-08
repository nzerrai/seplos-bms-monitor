# Data Models - Backend

Generated: 2026-01-25
Project: seplosbms
Part: Backend (Spring Boot API)

## Overview

The backend uses a **JSON Serialization Pattern** where complex data structures are stored as JSON text in database columns and deserialized into Java objects at runtime via JPA lifecycle hooks.

---

## 1. Core Entity: BmsSnapshot

**Package:** `com.seplos.bms.model`
**JPA Annotation:** `@Entity`
**Table Name:** `bms_snapshots`
**Lombok Annotations:** `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder`

### 1.1 Primary Key

| Column | Type | Strategy | Description |
|--------|------|----------|-------------|
| `id` | Long | `@Id @GeneratedValue(strategy = IDENTITY)` | Auto-generated unique identifier |

### 1.2 Core Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `deviceId` | String | NO | Device identifier (e.g., "SEPLOS-001") |
| `timestamp` | LocalDateTime | NO | Snapshot timestamp |

### 1.3 JSON Storage Columns

The entity stores 11 data components as JSON text columns:

| Column | Type | Transient Object | Description |
|--------|------|-----------------|-------------|
| `systemDataJson` | TEXT | `SystemData` | System metrics (voltage, current, SOC, SOH, cycle) |
| `capacityDataJson` | TEXT | `CapacityData` | Capacity information (remaining, total, discharge) |
| `voltageDataJson` | TEXT | `VoltageData` | Cell voltage statistics (avg, max, min) |
| `currentDataJson` | TEXT | `CurrentData` | Current limits (max discharge, max charge) |
| `temperatureDataJson` | TEXT | `TemperatureData` | Temperature statistics (avg, max, min) |
| `cellsDataJson` | TEXT | `CellsData` | Individual cell voltages (16 cells) |
| `cellTemperatureDataJson` | TEXT | `CellTemperatureData` | Cell temperature sensors (8 sensors + ambient + power) |
| `picDataJson` | TEXT | `PicData` | Status data (operation mode, warnings, protections, control) |
| `infoDataJson` | TEXT | `InfoData` | Device information (manufacturer, firmware, serial) |
| `settingsDataJson` | TEXT | `SettingsData` | Configuration (106+ parameters) |
| `functionDataJson` | TEXT | `FunctionData` | Function flags (key-value pairs) |

### 1.4 Transient Fields

Each JSON column has a corresponding `@Transient` Java object field for runtime access:

```java
@Transient private SystemData systemData;
@Transient private CapacityData capacityData;
@Transient private VoltageData voltageData;
@Transient private CurrentData currentData;
@Transient private TemperatureData temperatureData;
@Transient private CellsData cellsData;
@Transient private CellTemperatureData cellTemperatureData;
@Transient private PicData picData;
@Transient private InfoData infoData;
@Transient private SettingsData settingsData;
@Transient private FunctionData functionData;
```

### 1.5 JPA Lifecycle Hooks

#### @PrePersist / @PreUpdate
Serializes transient objects to JSON strings before persisting to database.

```java
@PrePersist
@PreUpdate
private void serializeObjects() {
    ObjectMapper mapper = new ObjectMapper();
    systemDataJson = toJson(mapper, systemData);
    capacityDataJson = toJson(mapper, capacityData);
    // ... (all other fields)
}
```

#### @PostLoad
Deserializes JSON strings back to transient objects after loading from database.

```java
@PostLoad
private void deserializeObjects() {
    ObjectMapper mapper = new ObjectMapper();
    systemData = fromJson(mapper, systemDataJson, SystemData.class);
    capacityData = fromJson(mapper, capacityDataJson, CapacityData.class);
    // ... (all other fields)
}
```

### 1.6 Database Schema

```sql
CREATE TABLE bms_snapshots (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    device_id VARCHAR(255) NOT NULL,
    timestamp TIMESTAMP NOT NULL,
    system_data_json TEXT,
    capacity_data_json TEXT,
    voltage_data_json TEXT,
    current_data_json TEXT,
    temperature_data_json TEXT,
    cells_data_json TEXT,
    cell_temperature_data_json TEXT,
    pic_data_json TEXT,
    info_data_json TEXT,
    settings_data_json TEXT,
    function_data_json TEXT
);
```

---

## 2. Data Model Classes

### 2.1 SystemData

**Purpose:** Core battery system metrics

**Package:** `com.seplos.bms.model`
**Lombok:** `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder`

| Field | Type | MQTT Topic | Unit | Description |
|-------|------|-----------|------|-------------|
| `batteryVoltage` | Double | `seplos/bms/system/battery_voltage` | V | Total pack voltage |
| `current` | Double | `seplos/bms/system/current` | A | Current (+ = discharge, - = charge) |
| `soc` | Double | `seplos/bms/system/soc` | % | State of Charge |
| `soh` | Double | `seplos/bms/system/soh` | % | State of Health |
| `cycle` | Integer | `seplos/bms/system/cycle` | - | Charge/discharge cycle count |

---

### 2.2 CapacityData

**Purpose:** Battery capacity metrics

| Field | Type | MQTT Topic | Unit | Description |
|-------|------|-----------|------|-------------|
| `remaining` | Double | `seplos/bms/capacity/remaining` | Ah | Remaining capacity |
| `total` | Double | `seplos/bms/capacity/total` | Ah | Total rated capacity |
| `totalDischarge` | Double | `seplos/bms/capacity/total_discharge` | Ah | Cumulative discharge |

---

### 2.3 VoltageData

**Purpose:** Cell voltage statistics

| Field | Type | MQTT Topic | Unit | Description |
|-------|------|-----------|------|-------------|
| `averageCell` | Double | `seplos/bms/voltage/average_cell` | V | Average cell voltage across all cells |
| `maxCell` | Double | `seplos/bms/voltage/max_cell` | V | Maximum cell voltage |
| `minCell` | Double | `seplos/bms/voltage/min_cell` | V | Minimum cell voltage |

---

### 2.4 CurrentData

**Purpose:** Current limits

| Field | Type | MQTT Topic | Unit | Description |
|-------|------|-----------|------|-------------|
| `maxDischarge` | Integer | `seplos/bms/current/max_discharge` | A | Maximum discharge current |
| `maxCharge` | Integer | `seplos/bms/current/max_charge` | A | Maximum charge current |

---

### 2.5 TemperatureData

**Purpose:** Cell temperature statistics

| Field | Type | MQTT Topic | Unit | Description |
|-------|------|-----------|------|-------------|
| `averageCell` | Double | `seplos/bms/temperature/average_cell` | °C | Average temperature across all sensors |
| `maxCell` | Double | `seplos/bms/temperature/max_cell` | °C | Maximum temperature |
| `minCell` | Double | `seplos/bms/temperature/min_cell` | °C | Minimum temperature |

---

### 2.6 CellsData

**Purpose:** Individual cell voltages

| Field | Type | MQTT Topics | Description |
|-------|------|------------|-------------|
| `cellVoltages` | Map<Integer, Double> | `seplos/bms/cells/01` through `seplos/bms/cells/16` | Map of cell number (1-16) to voltage (V) |

**Example:**
```json
{
  "cellVoltages": {
    "1": 3.301,
    "2": 3.299,
    "3": 3.305,
    ...
    "16": 3.302
  }
}
```

---

### 2.7 CellTemperatureData

**Purpose:** Temperature sensor readings

| Field | Type | MQTT Topics | Unit | Description |
|-------|------|------------|------|-------------|
| `cellTemperatures` | Map<Integer, Double> | `seplos/bms/cell_temperature/01` through `/08` | °C | Temperature sensors 1-8 |
| `ambient` | Double | `seplos/bms/cell_temperature/ambient` | °C | Ambient temperature |
| `power` | Double | `seplos/bms/cell_temperature/power` | °C | Power electronics temperature |

---

### 2.8 InfoData

**Purpose:** Device identification

| Field | Type | MQTT Topic | Description |
|-------|------|-----------|-------------|
| `manufacturer` | String | `seplos/bms/info/manufacturer` | BMS manufacturer name |
| `deviceName` | String | `seplos/bms/info/device_name` | Device model/name |
| `firmwareVersion` | String | `seplos/bms/info/firmware_version` | Firmware version |
| `serialNumber` | String | `seplos/bms/info/serial_number` | Device serial number |

---

### 2.9 SettingsData

**Purpose:** BMS configuration parameters (106+ fields)

**Package:** `com.seplos.bms.model`

#### Battery Configuration

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `ntcNumber` | Integer | - | Number of temperature sensors |
| `serialBatteryNumber` | Integer | - | Number of batteries in series |
| `ratedBatteryCapacity` | Double | Ah | Rated battery capacity |
| `totalBatteryCapacity` | Double | Ah | Total battery capacity |
| `batteryRemainingCapacity` | Double | Ah | Current remaining capacity |

#### Cell Voltage Protection Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `cellOverVoltageProtection` | Double | V | Over-voltage protection threshold |
| `cellOverVoltageRecovery` | Double | V | Over-voltage recovery threshold |
| `cellUnderVoltageProtection` | Double | V | Under-voltage protection threshold |
| `cellUnderVoltageRecovery` | Double | V | Under-voltage recovery threshold |
| `cellUnderVoltageFailure` | Double | V | Under-voltage failure threshold |

#### Cell Voltage Alarm Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `cellHighVoltageAlarm` | Double | V | High voltage alarm threshold |
| `cellHighVoltageRecovery` | Double | V | High voltage alarm recovery |
| `cellLowVoltageAlarm` | Double | V | Low voltage alarm threshold |
| `cellLowVoltageRecovery` | Double | V | Low voltage alarm recovery |

#### Battery Voltage Protection Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `batteryOverVoltageProtection` | Double | V | Pack over-voltage protection |
| `batteryOverVoltageRecovery` | Double | V | Pack over-voltage recovery |
| `batteryUnderVoltageProtection` | Double | V | Pack under-voltage protection |
| `batteryUnderVoltageRecovery` | Double | V | Pack under-voltage recovery |

#### Battery Voltage Alarm Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `batteryHighVoltageAlarm` | Double | V | Pack high voltage alarm |
| `batteryHighVoltageRecovery` | Double | V | Pack high voltage alarm recovery |
| `batteryLowVoltageAlarm` | Double | V | Pack low voltage alarm |
| `batteryLowVoltageRecovery` | Double | V | Pack low voltage alarm recovery |

#### Temperature Protection Thresholds (Charge)

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `chargeOverTemperatureProtection` | Double | °C | Charge over-temperature protection |
| `chargeOverTemperatureRecovery` | Double | °C | Charge over-temperature recovery |
| `chargeUnderTemperatureProtection` | Double | °C | Charge under-temperature protection |
| `chargeUnderTemperatureRecovery` | Double | °C | Charge under-temperature recovery |

#### Temperature Protection Thresholds (Discharge)

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `dischargeOverTemperatureProtection` | Double | °C | Discharge over-temperature protection |
| `dischargeOverTemperatureRecovery` | Double | °C | Discharge over-temperature recovery |
| `dischargeUnderTemperatureProtection` | Double | °C | Discharge under-temperature protection |
| `dischargeUnderTemperatureRecovery` | Double | °C | Discharge under-temperature recovery |

#### Temperature Protection Thresholds (Ambient & Power)

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `overAmbientTemperatureProtection` | Double | °C | Ambient over-temperature protection |
| `overAmbientTemperatureRecovery` | Double | °C | Ambient over-temperature recovery |
| `underAmbientTemperatureProtection` | Double | °C | Ambient under-temperature protection |
| `underAmbientTemperatureRecovery` | Double | °C | Ambient under-temperature recovery |
| `powerOverTemperatureProtection` | Double | °C | Power over-temperature protection |
| `powerOverTemperatureRecovery` | Double | °C | Power over-temperature recovery |

#### Temperature Alarm Thresholds

Multiple alarm thresholds for charge, discharge, ambient, and power temperatures (similar structure to protections).

#### Current Protection Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `chargeOverCurrentProtection` | Integer | A | Charge over-current protection |
| `chargeOverCurrentRecovery` | Integer | A | Charge over-current recovery |
| `chargeOverCurrentDelay` | Double | s | Charge over-current delay |
| `secondaryChargeOverCurrentProtection` | Integer | A | Secondary charge over-current protection |
| `secondaryChargeOverCurrentDelay` | Integer | s | Secondary charge over-current delay |
| `dischargeOverCurrentProtection` | Integer | A | Discharge over-current protection |
| `dischargeOverCurrentRecovery` | Integer | A | Discharge over-current recovery |
| `dischargeOverCurrentDelay` | Double | s | Discharge over-current delay |
| `secondaryDischargeOverCurrentProtection` | Integer | A | Secondary discharge over-current protection |
| `secondaryDischargeOverCurrentDelay` | Integer | s | Secondary discharge over-current delay |
| `outputShortCircuitProtection` | Integer | A | Short-circuit protection threshold |
| `outputShortCircuitDelay` | Integer | ms | Short-circuit detection delay |

#### Current Alarm Thresholds

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `chargeOverCurrentAlarm` | Integer | A | Charge over-current alarm |
| `chargeCurrentLimitDuration` | Double | s | Charge current limit duration |
| `dischargeOverCurrentAlarm` | Integer | A | Discharge over-current alarm |

#### Additional Settings

| Field | Type | Unit | Description |
|-------|------|------|-------------|
| `cellDiffPressureProtection` | Double | V | Cell voltage difference protection |
| `cellDiffPressureAlarm` | Double | V | Cell voltage difference alarm |
| `socLowProtection` | Double | % | SOC low protection threshold |
| `socProtectionRecovery` | Double | % | SOC protection recovery |
| `socLowAlarm` | Double | % | SOC low alarm threshold |
| `socLowRecovery` | Double | % | SOC low alarm recovery |
| `prechargeOverTime` | Double | s | Pre-charge timeout |
| `standByTime` | Integer | min | Standby time before shutdown |
| `powerSupplySoc` | Double | % | Power supply SOC threshold |

... (96 more configuration parameters)

---

### 2.10 PicData

**Purpose:** Composite status object containing cell status, temperature status, operation mode, warnings, protections, and control status

**Package:** `com.seplos.bms.model`

| Field | Type | Description |
|-------|------|-------------|
| `cellStatus` | `CellStatus` | Per-cell voltage status (16 cells) |
| `temperatureStatus` | `TemperatureStatus` | Per-sensor temperature status (8 sensors) |
| `operationMode` | `OperationMode` | Current operating mode |
| `warnings` | `Warnings` | Active alarms (19 types) |
| `protections` | `Protections` | Active protections (29 types) |
| `controlStatus` | `ControlStatus` | FET and module control states |

---

#### 2.10.1 CellStatus

**Purpose:** Per-cell voltage status flags

**Structure:** 16 cells, each with 3 boolean flags

| Field Pattern | Type | Description |
|--------------|------|-------------|
| `cell1Under`, `cell2Under`, ..., `cell16Under` | Boolean | Under-voltage condition for each cell |
| `cell1Over`, `cell2Over`, ..., `cell16Over` | Boolean | Over-voltage condition for each cell |
| `cell1Equalization`, `cell2Equalization`, ..., `cell16Equalization` | Boolean | Cell balancing active for each cell |

**Total Fields:** 48 boolean flags (16 cells × 3 statuses)

---

#### 2.10.2 TemperatureStatus

**Purpose:** Per-sensor temperature status flags

**Structure:** 8 sensors, each with 2 boolean flags

| Field Pattern | Type | Description |
|--------------|------|-------------|
| `temp1Under`, `temp2Under`, ..., `temp8Under` | Boolean | Under-temperature condition for each sensor |
| `temp1Over`, `temp2Over`, ..., `temp8Over` | Boolean | Over-temperature condition for each sensor |

**Total Fields:** 16 boolean flags (8 sensors × 2 statuses)

---

#### 2.10.3 OperationMode

**Purpose:** Current BMS operating mode

| Field | Type | Description |
|-------|------|-------------|
| `discharge` | Boolean | Discharging mode active |
| `charge` | Boolean | Charging mode active |
| `floatingCharge` | Boolean | Float charging mode |
| `fullCharge` | Boolean | Full charge mode |
| `standbyMode` | Boolean | Standby mode |
| `turnOff` | Boolean | Off state |
| `reservation` | Boolean | Reserved mode |

---

#### 2.10.4 Warnings

**Purpose:** Active alarm flags (19 types)

| Field | Type | Description |
|-------|------|-------------|
| `batteryHighVoltageAlarm` | Boolean | Battery high voltage alarm |
| `batteryLowVoltageAlarm` | Boolean | Battery low voltage alarm |
| `cellHighVoltageAlarm` | Boolean | Cell high voltage alarm |
| `cellLowVoltageAlarm` | Boolean | Cell low voltage alarm |
| `cellFailureAlarm` | Boolean | Cell failure alarm |
| `cellDiffAlarm` | Boolean | Cell voltage difference alarm |
| `cellTemperatureLowHeating` | Boolean | Cell temperature low, heating required |
| `chargeHighTemperatureAlarm` | Boolean | Charge high temperature alarm |
| `chargeLowTemperatureAlarm` | Boolean | Charge low temperature alarm |
| `dischargeHighTemperatureAlarm` | Boolean | Discharge high temperature alarm |
| `dischargeLowTemperatureAlarm` | Boolean | Discharge low temperature alarm |
| `chargeCurrentAlarm` | Boolean | Charge current alarm |
| `dischargeCurrentAlarm` | Boolean | Discharge current alarm |
| `highAmbientTemperatureAlarm` | Boolean | High ambient temperature alarm |
| `lowAmbientTemperatureAlarm` | Boolean | Low ambient temperature alarm |
| `highPowerTemperatureAlarm` | Boolean | High power temperature alarm |
| `socAlarm` | Boolean | State of charge alarm |
| `staticEquilibriumOvertime` | Boolean | Static equilibrium overtime |
| `zeroPointUncalibrated` | Boolean | Zero point uncalibrated |

---

#### 2.10.5 Protections

**Purpose:** Active protection states (29 types)

| Field | Type | Description |
|-------|------|-------------|
| `cellOverVoltageProtection` | Boolean | Cell over-voltage protection triggered |
| `cellUnderVoltageProtection` | Boolean | Cell under-voltage protection triggered |
| `batteryOverVoltageProtection` | Boolean | Battery over-voltage protection triggered |
| `batteryUnderVoltageProtection` | Boolean | Battery under-voltage protection triggered |
| `chargeOverCurrentProtection` | Boolean | Charge over-current protection triggered |
| `dischargeOverCurrentProtection` | Boolean | Discharge over-current protection triggered |
| `chargeOverTemperatureProtection` | Boolean | Charge over-temperature protection triggered |
| `chargeUnderTemperatureProtection` | Boolean | Charge under-temperature protection triggered |
| `dischargeOverTemperatureProtection` | Boolean | Discharge over-temperature protection triggered |
| `dischargeUnderTemperatureProtection` | Boolean | Discharge under-temperature protection triggered |
| `overAmbientTemperatureProtection` | Boolean | Over ambient temperature protection triggered |
| `underAmbientTemperatureProtection` | Boolean | Under ambient temperature protection triggered |
| `powerOverTemperatureProtection` | Boolean | Power over-temperature protection triggered |
| `outputShortCircuitProtection` | Boolean | Output short-circuit protection triggered |
| `softwareAfeProtection` | Boolean | Software AFE protection |
| `hardwareAfeProtection` | Boolean | Hardware AFE protection |
| `cellFailureProtection` | Boolean | Cell failure protection |
| `cellDifferentialPressureProtection` | Boolean | Cell differential pressure protection |
| `socOverLimit` | Boolean | SOC over limit protection |
| `socLowerLimit` | Boolean | SOC lower limit protection |
| `prechargeFailure` | Boolean | Pre-charge failure |
| `electricKeyProtection` | Boolean | Electric key protection |
| `mainNtcFailure` | Boolean | Main NTC failure |
| `afeNtcFailure` | Boolean | AFE NTC failure |
| `mosfetOverTempFailure` | Boolean | MOSFET over-temperature failure |
| `breakLineFailure` | Boolean | Break line failure |
| `staticEquilibriumFailureClose` | Boolean | Static equilibrium failure close |
| `inverseCurrentProtection` | Boolean | Inverse current protection |
| `outputLock` | Boolean | Output locked |
| `aerosolAlarm` | Boolean | Aerosol alarm |

---

#### 2.10.6 ControlStatus

**Purpose:** FET and module control states

| Field | Type | Description |
|-------|------|-------------|
| `dischargeFetOn` | Boolean | Discharge FET enabled |
| `chargeFetOn` | Boolean | Charge FET enabled |
| `currentLimitingFetOn` | Boolean | Current limiting FET enabled |
| `tempRegulateFetOn` | Boolean | Temperature regulating FET enabled |
| `equilibriumModuleToOpen` | Boolean | Balancing module active |
| `staticEquilibriumIndicate` | Boolean | Static equalization in progress |
| `equalizationTemperatureLimit` | Boolean | Equalization temperature limited |

---

### 2.11 FunctionData

**Purpose:** Generic key-value function flags

| Field | Type | Description |
|-------|------|-------------|
| `functions` | Map<String, Boolean> | Generic function flags |

**Methods:**
- `getCellHighVoltageAlarm()` - Access specific function flag
- Generic key-value storage for configurable functions

---

## 3. Repository Layer

### BmsSnapshotRepository

**Package:** `com.seplos.bms.repository`
**Extends:** `JpaRepository<BmsSnapshot, Long>`

#### Custom Query Methods

| Method | Return Type | Query Pattern | Description |
|--------|------------|--------------|-------------|
| `findFirstByDeviceIdOrderByTimestampDesc(deviceId)` | `Optional<BmsSnapshot>` | Device + Latest | Get latest snapshot for device |
| `findByDeviceIdOrderByTimestampDesc(deviceId)` | `List<BmsSnapshot>` | Device + All | Get all snapshots for device |
| `findByDeviceIdAndTimestampBetweenOrderByTimestampDesc(deviceId, start, end)` | `List<BmsSnapshot>` | Device + Range | Get snapshots in date range |
| `findByTimestampAfterOrderByTimestampDesc(since)` | `List<BmsSnapshot>` | Recent | Get recent snapshots |
| `deleteByTimestampBefore(before)` | `void` | Cleanup | Delete old snapshots |
| `countByDeviceId(deviceId)` | `long` | Count | Count snapshots for device |

---

## 4. Data Model Relationships

### Entity Relationship Diagram

```
BmsSnapshot (1)
├── SystemData (1)
├── CapacityData (1)
├── VoltageData (1)
├── CurrentData (1)
├── TemperatureData (1)
├── CellsData (1)
├── CellTemperatureData (1)
├── PicData (1)
│   ├── CellStatus (1)
│   ├── TemperatureStatus (1)
│   ├── OperationMode (1)
│   ├── Warnings (1)
│   ├── Protections (1)
│   └── ControlStatus (1)
├── InfoData (1)
├── SettingsData (1)
└── FunctionData (1)
```

**Note:** All relationships are composition (1:1) stored as JSON within the BmsSnapshot entity.

---

## 5. Persistence Strategy

### JSON Serialization Pattern

**Advantages:**
- Flexible schema (easy to add new fields)
- Single table (no joins required)
- Type-safe Java objects at runtime
- Efficient querying by deviceId and timestamp

**Trade-offs:**
- Cannot query individual JSON fields directly in SQL
- Larger storage footprint than normalized tables
- Serialization/deserialization overhead

### Data Flow

```
MQTT → MqttRealtimeService → BmsSnapshot (Java Objects)
                                    ↓
                              @PrePersist
                                    ↓
                         JSON Serialization
                                    ↓
                          H2 Database (TEXT)
                                    ↓
                               @PostLoad
                                    ↓
                        JSON Deserialization
                                    ↓
                          BmsSnapshot (Java Objects)
                                    ↓
                            REST API / WebSocket
```

---

## 6. File Locations

- **Entity:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/model/BmsSnapshot.java`
- **Data Models:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/model/`
- **Repository:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/repository/BmsSnapshotRepository.java`

---

## Summary

- **Main Entity:** `BmsSnapshot` (stores all data as JSON)
- **Data Components:** 11 nested data model classes
- **Total Fields:** 200+ fields across all models
- **Persistence:** JSON serialization with JPA lifecycle hooks
- **Database:** H2 (in-memory or file-based SQL)
- **Pattern:** Composition over normalization for flexibility
