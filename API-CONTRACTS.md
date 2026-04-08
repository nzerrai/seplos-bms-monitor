# API-CONTRACTS.md - REST API Specification

**Status:** AUDIT ALIGNED (Current Implementation)
**Last Updated:** 2026-03-06
**API Base URL:** `http://localhost:8081/api/bms`

---

## 📋 Endpoint Inventory & Status

### ✅ Implemented Endpoints (PRODUCTION READY)

#### 1. Get Latest Snapshot (Full Data)
```http
GET /api/bms/latest/{deviceId}
```

**Purpose:** Retrieve the most recent complete BMS data snapshot

**Parameters:**
- `deviceId` (path) - Device identifier, e.g., "SEPLOS-001"

**Response:** 200 OK
```json
{
  "id": "uuid-here",
  "deviceId": "SEPLOS-001",
  "timestamp": "2026-03-06T14:30:00",
  "systemData": { ... },
  "capacityData": { ... },
  "voltageData": { ... },
  "currentData": { ... },
  "temperatureData": { ... },
  "cellsData": { ... },
  "cellTemperatureData": { ... },
  "picData": { ... },
  "infoData": { ... },
  "settingsData": { ... },
  "functionData": { ... }
}
```

**Error Cases:**
- 404: Device not found
- 500: Internal server error

**Frontend Usage:**
```javascript
const response = await fetch('/api/bms/latest/SEPLOS-001');
const snapshot = await response.json();
```

---

#### 2. Get Historical Data Range
```http
GET /api/bms/device/{deviceId}/range
```

**Purpose:** Retrieve BMS snapshots between two timestamps (for historical charts)

**Parameters:**
- `deviceId` (path) - Device identifier
- `start` (query) - Start timestamp, format: ISO 8601 (e.g., `2026-03-01T00:00:00`)
- `end` (query) - End timestamp, format: ISO 8601

**Response:** 200 OK
```json
[
  {
    "id": "uuid-1",
    "deviceId": "SEPLOS-001",
    "timestamp": "2026-03-01T00:15:00",
    "systemData": { ... },
    ...
  },
  {
    "id": "uuid-2",
    "deviceId": "SEPLOS-001",
    "timestamp": "2026-03-01T00:30:00",
    ...
  }
]
```

**Query Examples:**
```
# Last 7 days
GET /api/bms/device/SEPLOS-001/range?start=2026-02-27T00:00:00&end=2026-03-06T23:59:59

# Last 24 hours
GET /api/bms/device/SEPLOS-001/range?start=2026-03-05T00:00:00&end=2026-03-06T23:59:59

# Custom range
GET /api/bms/device/SEPLOS-001/range?start=2026-02-01T10:30:00&end=2026-02-05T18:45:00
```

**Notes:**
- ✅ **READY FOR PRODUCTION**: Endpoint is implemented and working
- ⚠️ **ISSUE**: Frontend `HistoryDataView.js` doesn't call this endpoint (uses mock data)
- 🔧 **TODO**: Wire frontend to this endpoint, add date picker integration

**Frontend Usage (TO BE IMPLEMENTED):**
```javascript
const [startDate, setStartDate] = useState(dayjs().subtract(7, 'days'));
const [endDate, setEndDate] = useState(dayjs());

const fetchHistoricalData = async () => {
  const start = startDate.toISOString();
  const end = endDate.toISOString();

  const response = await fetch(
    `/api/bms/device/SEPLOS-001/range?start=${start}&end=${end}`
  );
  const data = await response.json();
  return data;
};
```

---

#### 3. Get Recent Snapshots
```http
GET /api/bms/recent
```

**Purpose:** Get snapshots from the last N hours

**Parameters:**
- `hours` (query, optional, default=24) - Number of hours to retrieve

**Response:** 200 OK (array of snapshots, same format as `/range`)

**Examples:**
```
GET /api/bms/recent?hours=24     # Last 24 hours
GET /api/bms/recent?hours=1      # Last 1 hour
GET /api/bms/recent              # Last 24 hours (default)
```

---

#### 4. Get Device Summary
```http
GET /api/bms/summary/{deviceId}
```

**Purpose:** Get a summary of key metrics (subset of full snapshot)

**Response:** 200 OK
```json
{
  "deviceId": "SEPLOS-001",
  "totalVoltage": 53.16,
  "totalCurrent": -3.78,
  "soc": 95.0,
  "temperature": 25.5,
  "timestamp": "2026-03-06T14:30:00"
}
```

---

#### 5. Backend Health Check
```http
GET /api/bms/status
```

**Purpose:** Check backend availability

**Response:** 200 OK
```json
{
  "status": "UP",
  "timestamp": "2026-03-06T14:30:00"
}
```

---

### ⚠️ Problematic Endpoints (ANTI-PATTERN)

**These 15+ endpoints exist but are NOT RECOMMENDED:**

```http
GET /api/bms/voltage/{deviceId}
GET /api/bms/current/{deviceId}
GET /api/bms/capacity/{deviceId}
GET /api/bms/temperature/{deviceId}
GET /api/bms/cells/{deviceId}
GET /api/bms/cell-temperature/{deviceId}
GET /api/bms/pic/{deviceId}
GET /api/bms/info/{deviceId}
GET /api/bms/settings/{deviceId}
GET /api/bms/function/{deviceId}
... (and more)
```

**Problems:**
- ❌ N+1 problem: Need 15+ requests to get all data
- ❌ Redundant: Each just returns a field from `/latest/{deviceId}`
- ❌ Non-RESTful: Too many specialized endpoints
- ❌ Maintenance burden: Copy-paste pattern

**Action (Phase 2):**
```
DELETE these endpoints (after frontend refactored to use /latest/)
CONSOLIDATE into single smart endpoint
```

---

### 🔴 Missing Endpoints (NOT IMPLEMENTED - BLOCKING for MVP)

#### Notification Settings Management

```http
POST /api/notifications/settings/{deviceId}
```

**Purpose:** Configure email notification rules for a device

**Request Body:**
```json
{
  "emailAddress": "user@example.com",
  "enabled": true,
  "rules": [
    {
      "type": "voltage",
      "condition": "BELOW",
      "threshold": 48.0,
      "severity": "CRITICAL"
    },
    {
      "type": "temperature",
      "condition": "ABOVE",
      "threshold": 45.0,
      "severity": "WARNING"
    }
  ]
}
```

**Response:** 201 Created
```json
{
  "id": "settings-uuid",
  "deviceId": "SEPLOS-001",
  "emailAddress": "user@example.com",
  "enabled": true,
  "createdAt": "2026-03-06T14:30:00"
}
```

**Status:** 🔴 **NOT IMPLEMENTED**
- [ ] No Spring Mail dependency
- [ ] No NotificationService
- [ ] No database schema for notification settings
- [ ] No email template system

---

```http
GET /api/notifications/settings/{deviceId}
```

**Purpose:** Retrieve notification configuration

**Response:** 200 OK (same format as POST response)

**Status:** 🔴 **NOT IMPLEMENTED**

---

```http
POST /api/notifications/test
```

**Purpose:** Send test email to verify configuration

**Request Body:**
```json
{
  "deviceId": "SEPLOS-001",
  "emailAddress": "user@example.com",
  "subject": "Test Email from Seplos BMS"
}
```

**Response:** 200 OK
```json
{
  "success": true,
  "message": "Test email sent to user@example.com",
  "sentAt": "2026-03-06T14:30:00"
}
```

**Status:** 🔴 **NOT IMPLEMENTED**

---

```http
GET /api/notifications/status/{deviceId}
```

**Purpose:** Check notification delivery status

**Response:** 200 OK
```json
{
  "deviceId": "SEPLOS-001",
  "lastSent": "2026-03-06T14:00:00",
  "failureCount": 0,
  "successCount": 12,
  "nextRetry": null
}
```

**Status:** 🔴 **NOT IMPLEMENTED** (Phase 2)

---

## 🔍 Data Model Reference

### BmsSnapshot Structure

All endpoints return data using this nested structure:

```json
{
  "id": "UUID",
  "deviceId": "String",
  "timestamp": "LocalDateTime (ISO 8601)",

  "systemData": {
    "systemState": "NORMAL|CHARGING|DISCHARGING|ERROR",
    "operationMode": "NORMAL|TEST|CALIBRATION"
  },

  "capacityData": {
    "totalCapacityAh": 290.0,
    "remainingCapacityAh": 275.5
  },

  "voltageData": {
    "packVoltage": 53.16,
    "maxCellVoltage": 3.324,
    "minCellVoltage": 3.319,
    "deltaVoltage": 5
  },

  "currentData": {
    "chargingCurrent": 0.0,
    "dischargingCurrent": 3.78
  },

  "temperatureData": {
    "cellTemperature": 25.5,
    "ambientTemperature": 22.0,
    "powerTemperature": 28.3
  },

  "cellsData": {
    "cellCount": 16,
    "cellVoltages": [3.322, 3.323, ...]
  },

  "cellTemperatureData": {
    "temp1": 25.2,
    "temp2": 25.3,
    "temp3": 25.1,
    "temp4": 25.4
  },

  "picData": {
    "alarms": ["VOLTAGE_HIGH"],
    "warnings": ["TEMP_ABOVE_THRESHOLD"],
    "protections": []
  },

  "infoData": {
    "manufactureName": "SEPLOS",
    "deviceName": "Battery Pack 1",
    "serialNumber": "SN-12345"
  },

  "settingsData": {
    "lowVoltageAlarm": 45.0,
    "highVoltageAlarm": 58.0
  },

  "functionData": {
    "fetchPairId": true,
    "systemInformationId": true
  }
}
```

---

## 🔌 CORS & Authentication

**CORS Configuration (Current):**
- Allowed origins: `*` (all origins)
- Allowed methods: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`
- Allowed headers: `*` (all headers)

⚠️ **Security Note:** Restrict CORS in production!

**Authentication:** Currently NONE - Add before production

---

## 🧪 Testing Endpoints Locally

### Using cURL:

```bash
# Get latest snapshot
curl http://localhost:8081/api/bms/latest/SEPLOS-001

# Get historical data (last 7 days)
START=$(date -u -d '7 days ago' +'%Y-%m-%dT%H:%M:%S')
END=$(date -u +'%Y-%m-%dT%H:%M:%S')
curl "http://localhost:8081/api/bms/device/SEPLOS-001/range?start=${START}&end=${END}"

# Get recent data
curl "http://localhost:8081/api/bms/recent?hours=24"

# Check status
curl http://localhost:8081/api/bms/status
```

### Using JavaScript/Fetch:

```javascript
// Get latest
const latest = await fetch('/api/bms/latest/SEPLOS-001').then(r => r.json());

// Get historical (last 7 days)
const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
const end = new Date().toISOString();
const historical = await fetch(
  `/api/bms/device/SEPLOS-001/range?start=${start}&end=${end}`
).then(r => r.json());
```

---

## 📈 Performance Expectations

| Endpoint | Typical Response Time | Data Size | Notes |
|----------|----------------------|-----------|-------|
| `/latest/{deviceId}` | < 50ms | ~5KB | Single snapshot |
| `/device/{deviceId}/range` | 100-500ms | 50KB-5MB | Depends on date range |
| `/recent?hours=24` | 100-300ms | 200KB-1MB | ~720 snapshots (2-min intervals) |
| `/summary/{deviceId}` | < 20ms | ~1KB | Minimal data |

⚠️ **Known Issue:** Range queries can be slow on large datasets. Needs optimization (Phase 2).

---

## 🔄 Implementation Timeline

### Phase 1: Notifications (BLOCKING - Week 1)
- [ ] Add Spring Mail dependency
- [ ] Create `EmailNotificationService`
- [ ] Implement 4 notification endpoints
- [ ] Frontend: `NotificationSettingsView`

### Phase 2: Refactor API (Week 2)
- [ ] Consolidate 20 GET endpoints
- [ ] Add field filtering to `/latest`
- [ ] Implement pagination for `/range`
- [ ] Add OpenAPI/Swagger docs

### Phase 3: Frontend Integration (Week 2-3)
- [ ] Wire `HistoryDataView` to `/range`
- [ ] Remove mock data
- [ ] Implement date range picker
- [ ] Performance optimization

---

## 📚 Related Documents

- [PROJECT-CONTEXT.md](./PROJECT-CONTEXT.md) - Overview & architecture
- [COMPONENT-INVENTORY.md](./COMPONENT-INVENTORY.md) - Frontend components status
- [Architecture Decisions](./planning-artifacts/architecture.md) - Design rationale
