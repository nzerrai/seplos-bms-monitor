# API Contracts - Backend

Generated: 2026-01-25
Project: seplosbms
Part: Backend (Spring Boot API)

## Base Configuration

**Base URL:** `/api/bms`
**Cross-Origin:** Enabled for all origins (`@CrossOrigin("*")`)
**Content-Type:** `application/json`

---

## 1. Snapshot Management Endpoints

### 1.1 GET /api/bms/latest/{deviceId}

Get the latest complete BMS snapshot for a specific device.

**Path Parameters:**
- `deviceId` (String, required) - Device identifier (e.g., "SEPLOS-001")

**Response:**
- Status: 200 OK
- Body: `BmsSnapshot` object with all data components

**Error Responses:**
- 404 Not Found - No data available for device

**Example Request:**
```
GET /api/bms/latest/SEPLOS-001
```

**Example Response:**
```json
{
  "id": 1234,
  "deviceId": "SEPLOS-001",
  "timestamp": "2026-01-25T19:30:00",
  "systemData": { "batteryVoltage": 48.2, "current": 10.5, "soc": 85.5, ... },
  "capacityData": { ... },
  "voltageData": { ... },
  ...
}
```

---

### 1.2 GET /api/bms/device/{deviceId}

Retrieve all historical snapshots for a device (ordered by timestamp descending).

**Path Parameters:**
- `deviceId` (String, required)

**Response:**
- Status: 200 OK
- Body: `List<BmsSnapshot>`

**Example Request:**
```
GET /api/bms/device/SEPLOS-001
```

---

### 1.3 GET /api/bms/device/{deviceId}/range

Retrieve snapshots within a specified date-time range.

**Path Parameters:**
- `deviceId` (String, required)

**Query Parameters:**
- `start` (LocalDateTime, required) - ISO 8601 format (e.g., "2026-01-20T00:00:00")
- `end` (LocalDateTime, required) - ISO 8601 format (e.g., "2026-01-25T23:59:59")

**Response:**
- Status: 200 OK
- Body: `List<BmsSnapshot>`

**Example Request:**
```
GET /api/bms/device/SEPLOS-001/range?start=2026-01-20T00:00:00&end=2026-01-25T23:59:59
```

---

### 1.4 GET /api/bms/recent

Retrieve snapshots from the last N hours across all devices.

**Query Parameters:**
- `hours` (Integer, optional, default: 24) - Number of hours to look back

**Response:**
- Status: 200 OK
- Body: `List<BmsSnapshot>`

**Example Request:**
```
GET /api/bms/recent?hours=48
```

---

### 1.5 DELETE /api/bms/cleanup

Delete snapshots older than N days (data retention management).

**Query Parameters:**
- `daysToKeep` (Integer, optional, default: 30) - Number of days to retain

**Response:**
- Status: 200 OK
- Body: `String` confirmation message

**Example Request:**
```
DELETE /api/bms/cleanup?daysToKeep=90
```

**Example Response:**
```
"Deleted 1234 old snapshots"
```

---

## 2. Individual Data Component Endpoints

Each endpoint retrieves a specific data component from the latest snapshot for a device.

### 2.1 GET /api/bms/system/{deviceId}

Get system data (voltage, current, SOC, SOH, cycle count).

**Response Type:** `SystemData`

**Fields:**
- `batteryVoltage` (Double) - Pack voltage in volts
- `current` (Double) - Current in amps (+ discharge, - charge)
- `soc` (Double) - State of Charge (%)
- `soh` (Double) - State of Health (%)
- `cycle` (Integer) - Charge/discharge cycle count

---

### 2.2 GET /api/bms/capacity/{deviceId}

Get capacity data (remaining, total, total discharge).

**Response Type:** `CapacityData`

**Fields:**
- `remaining` (Double) - Remaining capacity (Ah)
- `total` (Double) - Total capacity (Ah)
- `totalDischarge` (Double) - Total discharge capacity (Ah)

---

### 2.3 GET /api/bms/voltage/{deviceId}

Get voltage data (average, max, min cell voltages).

**Response Type:** `VoltageData`

**Fields:**
- `averageCell` (Double) - Average cell voltage (V)
- `maxCell` (Double) - Maximum cell voltage (V)
- `minCell` (Double) - Minimum cell voltage (V)

---

### 2.4 GET /api/bms/current/{deviceId}

Get current limits (max discharge, max charge).

**Response Type:** `CurrentData`

**Fields:**
- `maxDischarge` (Integer) - Max discharge current (A)
- `maxCharge` (Integer) - Max charge current (A)

---

### 2.5 GET /api/bms/temperature/{deviceId}

Get temperature data (average, max, min cell temperatures).

**Response Type:** `TemperatureData`

**Fields:**
- `averageCell` (Double) - Average cell temperature (°C)
- `maxCell` (Double) - Maximum cell temperature (°C)
- `minCell` (Double) - Minimum cell temperature (°C)

---

### 2.6 GET /api/bms/cells/{deviceId}

Get individual cell voltages for all 16 cells.

**Response Type:** `CellsData`

**Fields:**
- `cellVoltages` (Map<Integer, Double>) - Key: cell number (1-16), Value: voltage (V)

**Example Response:**
```json
{
  "cellVoltages": {
    "1": 3.301,
    "2": 3.299,
    ...
    "16": 3.305
  }
}
```

---

### 2.7 GET /api/bms/cell-temperature/{deviceId}

Get cell temperature sensor readings.

**Response Type:** `CellTemperatureData`

**Fields:**
- `cellTemperatures` (Map<Integer, Double>) - Temperature sensors 1-8 (°C)
- `ambient` (Double) - Ambient temperature (°C)
- `power` (Double) - Power temperature (°C)

---

### 2.8 GET /api/bms/pic/{deviceId}

Get PIC data (cell status, temperature status, operation mode, warnings, protections, control status).

**Response Type:** `PicData` (composite object)

**Nested Objects:**
- `cellStatus` - Per-cell voltage status (16 cells)
- `temperatureStatus` - Per-sensor temperature status (8 sensors)
- `operationMode` - Current operating mode (discharge, charge, standby, etc.)
- `warnings` - Active alarms (19 types)
- `protections` - Active protections (29 types)
- `controlStatus` - FET and module control states

---

### 2.9 GET /api/bms/info/{deviceId}

Get device information (manufacturer, device name, firmware, serial number).

**Response Type:** `InfoData`

**Fields:**
- `manufacturer` (String)
- `deviceName` (String)
- `firmwareVersion` (String)
- `serialNumber` (String)

---

### 2.10 GET /api/bms/settings/{deviceId}

Get BMS configuration settings (106+ parameters).

**Response Type:** `SettingsData`

**Categories:**
- Battery configuration (NTC count, cell count, capacity)
- Cell voltage protections and alarms (over/under voltage thresholds)
- Battery voltage protections and alarms
- Temperature protections (charge/discharge/ambient/power)
- Temperature alarms
- Current protections (over-current, short-circuit)
- Current alarms
- Additional settings (SOC protection, equalization, pre-charge, etc.)

---

### 2.11 GET /api/bms/function/{deviceId}

Get function flags (generic key-value configuration).

**Response Type:** `FunctionData`

**Fields:**
- `functions` (Map<String, Boolean>) - Generic function flags

---

## 3. Summary & Statistics Endpoints

### 3.1 GET /api/bms/summary/{deviceId}

Get a quick summary of key metrics.

**Response Type:** `Map<String, Object>`

**Example Response:**
```json
{
  "deviceId": "SEPLOS-001",
  "timestamp": "2026-01-25T19:30:00",
  "soc": 85.5,
  "voltage": 48.2,
  "current": 10.5,
  "temperature": 25.3
}
```

---

### 3.2 GET /api/bms/stats/{deviceId}

Get statistics for a specific device.

**Response Type:** `Map<String, Object>`

**Example Response:**
```json
{
  "deviceId": "SEPLOS-001",
  "totalSnapshots": 1240
}
```

---

### 3.3 GET /api/bms/status

Get overall system status.

**Query Parameters:** None

**Response Type:** `Map<String, Object>`

**Example Response:**
```json
{
  "hasData": true,
  "totalSnapshots": 1240,
  "message": "Data available"
}
```

---

## 4. Test Endpoints (Disabled in Production)

### 4.1 POST /api/bms/test-data

**Status:** DISABLED (data should come from MQTT real-time connection)

Test endpoint for injecting BMS data manually.

**Request Body:** JSON string payload

**Response Type:** `String` (confirmation message)

**Note:** Use MQTT broker for production data ingestion.

---

## 5. Authentication & Security

**Current Configuration:**
- No authentication required (development/internal network)
- CORS enabled for all origins
- Recommended: Add Spring Security for production deployment

---

## 6. Error Handling

**Standard Error Responses:**
- 200 OK - Success
- 404 Not Found - Resource not found (e.g., no data for device)
- 400 Bad Request - Invalid parameters
- 500 Internal Server Error - Server error

---

## 7. WebSocket Integration

In addition to REST API, the backend provides real-time updates via WebSocket:

**WebSocket Endpoint:** `/ws`
**Protocol:** STOMP over WebSocket
**Topic:** `/topic/bms/{deviceId}`

**Subscription Example (JavaScript):**
```javascript
const socket = new SockJS('http://localhost:8081/ws');
const stompClient = Stomp.over(socket);

stompClient.connect({}, function(frame) {
  stompClient.subscribe('/topic/bms/SEPLOS-001', function(message) {
    const snapshot = JSON.parse(message.body);
    console.log('New snapshot:', snapshot);
  });
});
```

---

## 8. Data Flow Architecture

```
[MQTT Broker] --MQTT Topics--> [MqttRealtimeService]
                                        ↓
                                 [BmsSnapshotService] ←→ [H2 Database]
                                        ↓
                          ┌─────────────┴──────────────┐
                          ↓                            ↓
                   [REST API Endpoints]         [WebSocket Topic]
                          ↓                            ↓
                     [Frontend]                  [Frontend]
```

---

## 9. File Locations

- **Controller:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/controller/BmsController.java`
- **Service:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/service/BmsSnapshotService.java`
- **Repository:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/repository/BmsSnapshotRepository.java`
- **Models:** `/home/seplos/seplos-bms-monitor/backend/src/main/java/com/seplos/bms/model/`
