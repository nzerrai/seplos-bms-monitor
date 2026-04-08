# PROJECT-CONTEXT.md - Single Source of Truth

**Version:** 2.0
**Last Updated:** 2026-03-06
**Status:** AUDIT ALIGNED (Phase 1/3)

---

## 🎯 Executive Summary

**seplos-bms-monitor** = Battery Management System real-time monitoring webapp.

### Current Implementation Status

| Feature | Status | Notes |
|---------|--------|-------|
| **Real-time Monitoring** | ✅ **COMPLETE** | MQTT + WebSocket + REST, fully working |
| **Historical Charts** | ⚠️ **WIREFRAME** | Endpoint `/device/{deviceId}/range` exists, UI uses mock data |
| **Email Notifications** | 🔴 **NOT STARTED** | Zero implementation (BLOCKER for MVP v2.0) |
| **SMS Notifications** | 🔴 **DEFERRED** | Post-MVP (Phase 2) |
| **Dashboard UI (Tabbed)** | ✅ **COMPLETE** | 5 onglets, Material-UI, responsive |
| **Dark Mode** | ✅ **COMPLETE** | Light/Dark theme toggle working |
| **Data Models** | ✅ **COMPLETE** | 14 JPA entities covering all BMS metrics |

---

## 📊 Architecture Overview

### Technology Stack (LOCKED)

**Backend:**
- Java 17 + Spring Boot 3.2.1
- Maven build
- H2 Database (embedded, file-based)
- Spring Data JPA + Hibernate
- MQTT (Eclipse Paho 1.2.5)
- WebSocket (Spring STOMP)
- REST API + CORS enabled

**Frontend:**
- React 18.2.0
- Material-UI 5.15.0
- Recharts 2.10.3 (data visualization)
- React Router 7.12.0
- STOMP.js 2.3.3 (WebSocket client)
- Axios 1.6.2 (HTTP client)
- Day.js 1.11.10 (date utilities)

### Communication Architecture

```
┌─────────────┐
│ BMS Hardware│
└──────┬──────┘
       │ MQTT (topic: seplos/bms/#)
       ▼
┌──────────────────────────────┐
│ Backend (Spring Boot)        │
│ ├─ MQTT Listener            │
│ ├─ H2 Database              │
│ ├─ REST API (/api/bms/...)  │
│ └─ WebSocket Server         │
└──────┬──────────────────────┘
       │ REST + WebSocket
       ▼
┌──────────────────────────────┐
│ Frontend (React)             │
│ ├─ Real-time Dashboard       │
│ ├─ Historical Charts (UI)    │
│ └─ Notification Settings     │
└──────────────────────────────┘
```

---

## 🔌 API Endpoints (CURRENT STATE)

### ⚠️ Known Issue: 20 Specialized GET Endpoints

**Current Design Problem:**
```
GET /api/bms/voltage/{deviceId}      ❌ Inefficient
GET /api/bms/current/{deviceId}      ❌ Inefficient
GET /api/bms/capacity/{deviceId}     ❌ Inefficient
GET /api/bms/temperature/{deviceId}  ❌ Inefficient
... (14 more similar endpoints)
```

**Why Bad:**
- N+1 problem: Need 20 requests to get all data
- Copy-paste endpoints (same `.getLatest()` + `.map()` pattern)
- No flexible field selection
- Non-RESTful API design

### ✅ Good Endpoints (WORKING)

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/bms/latest/{deviceId}` | GET | Get latest snapshot (all fields) | ✅ Working |
| `/api/bms/device/{deviceId}/range` | GET | Historical data (start/end params) | ✅ Working |
| `/api/bms/recent?hours=24` | GET | Last N hours of data | ✅ Working |
| `/api/bms/summary/{deviceId}` | GET | Summary metrics | ✅ Working |
| `/api/bms/status` | GET | Backend health check | ✅ Working |

### 🔴 Missing Endpoints (NOT IMPLEMENTED)

| Endpoint | Purpose | MVP? | Notes |
|----------|---------|------|-------|
| `POST /api/notifications/settings/{deviceId}` | Configure email alerts | **YES** | BLOCKER |
| `GET /api/notifications/settings/{deviceId}` | Retrieve alert config | **YES** | BLOCKER |
| `POST /api/notifications/test` | Send test email | **YES** | BLOCKER |
| `GET /api/notifications/status/{deviceId}` | Delivery status | Optional | Phase 2 |

---

## 📁 Frontend Architecture

### Active Components (In Use)

**Primary Route: `/v2` (ModernAppLayout)**
```
src/components/v2/
├── ModernAppLayout.js          ← ROOT container
├── UnifiedDashboard.js         ← Main dashboard
├── SystemMonitorView.js        ← System metrics
├── RealTimeDataView.js         ← Live graphs (2s refresh)
├── HistoryDataView.js          ← Historical data (WIREFRAME)
├── ParameterManagementView.js  ← Configuration
├── NetworkSettingsView.js      ← Connection settings
├── AdvancedChartsView.js       ← Detailed charting
└── AlarmCenterView.js          ← Alarm management
```

### Legacy Components (Still Functional, Not Primary)

**Routes: `/system` (TabbedSystemView) + `/cards` (OriginalView)**
- TabbedSystemView.js - Original tabbed interface
- BatteryPackCard.js, CellsChart.js, TemperatureCard.js - Card-based layout

**Why Kept:** Backward compatibility, might be useful as alternate views

### Component Status Issue

| Category | Count | Issue |
|----------|-------|-------|
| Base components | 18 | Some old, some new |
| v2 components | 9 | **ACTIVE - Use these** |
| modern components | 6 | **DEPRECATED** - Remove |
| .v2.js files | ? | Versioning mess |

**Action:** Consolidate on `/v2/` components only (Phase 3)

---

## 📝 Key Data Models

### BmsSnapshot (Main Entity)

Represents a single snapshot of BMS data at a point in time.

```java
BmsSnapshot {
  id: UUID
  deviceId: String (unique per device)
  timestamp: LocalDateTime

  // Data sections (nested objects):
  systemData: SystemData
  capacityData: CapacityData
  voltageData: VoltageData
  currentData: CurrentData
  temperatureData: TemperatureData
  cellsData: CellsData
  cellTemperatureData: CellTemperatureData
  picData: PicData (alarms/protections)
  infoData: InfoData
  settingsData: SettingsData
  functionData: FunctionData
}
```

**Database:** H2 (embedded)
- **Table:** bms_snapshot
- **Indexes needed:** (deviceId, timestamp) for range queries
- **Retention:** No auto-cleanup yet (needs implementation)

---

## 🔐 Security & Configuration

### MQTT Connection
```
Broker: vzbenslimane.servehttp.com:1883
Topic: seplos/bms/#
Username: seplos
Password: seplos
Port: 8081 (backend)
```

### Frontend API Base URL
```
Development: http://localhost:8081/api
Production: (to be configured)
```

### CORS
- Currently: All origins allowed (`*`)
- Action: Restrict in production

### Email Configuration (NOT YET IMPLEMENTED)
```
Needs to be added to application.properties:
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=<your-email>
spring.mail.password=<app-password>
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

## 🎯 MVP Features Checklist

### Feature #1: Real-time Monitoring ✅
- [x] MQTT data ingestion
- [x] WebSocket broadcast
- [x] Dashboard with 5 onglets
- [x] Real-time graphs (2s refresh)
- [x] Dark mode
- [x] REST API endpoints

### Feature #2: Historical Charts ⚠️
- [x] Backend endpoint `/device/{deviceId}/range`
- [ ] Frontend UI integration (currently using mock data)
- [ ] Date range selector (UI exists, not wired)
- [ ] Performance optimization (10k+ data points)
- [ ] Export to CSV (button exists, not implemented)

### Feature #3: Email Notifications 🔴
- [ ] EmailService implementation
- [ ] SMTP configuration
- [ ] REST endpoints for alert management
- [ ] Email template system
- [ ] Alert triggering logic
- [ ] Frontend settings UI

---

## 📋 Development Rules & Patterns

### Backend Patterns

**Naming:**
- Controllers: `{Resource}Controller` (e.g., `BmsController`)
- Services: `{Resource}Service` (e.g., `BmsSnapshotService`)
- Repositories: `{Entity}Repository` (e.g., `BmsSnapshotRepository`)
- Models: Use `@Data`, `@Slf4j` from Lombok

**REST Conventions:**
- Base path: `/api/bms`
- All responses: `ResponseEntity<T>`
- Error handling: Use `ResponseEntity.notFound()`, `.ok()`, `.status()`

**WebSocket Topics:**
- Real-time: `/topic/bms/{deviceId}` for broadcast

### Frontend Patterns

**Component Structure:**
- Functional components with hooks only
- Props interface defined (TypeScript when possible)
- Use Material-UI components
- Theme context for dark/light mode

**API Calls:**
- Prefer `fetch()` or create service functions in `src/services/`
- Handle loading/error/success states
- Always cleanup subscriptions in useEffect

**Hooks Convention:**
- Custom hooks in `src/hooks/` (e.g., `useBmsSnapshot`)
- Follow React hooks rules

---

## 🚀 Next Phase Actions (Priority Order)

### Phase 1: Implement Email Notifications (BLOCKING)
1. Add Spring Mail to backend
2. Create `EmailNotificationService`
3. Add REST endpoints for alert config
4. Frontend: Create `NotificationSettingsView`

### Phase 2: Wire Historical Charts
1. Update `HistoryDataView.js` to call `/device/{deviceId}/range`
2. Remove `generateHistoryData()` mock
3. Add date range picker logic
4. Performance tuning for large datasets

### Phase 3: Refactor API Endpoints
1. Consolidate 20 GET endpoints into 2-3 smart endpoints
2. Add OpenAPI/Swagger documentation
3. Update frontend API calls

### Phase 4: Documentation & Cleanup
1. Update all README files
2. Remove deprecated components
3. Create developer onboarding guide

---

## 📚 Documentation Files

| File | Purpose | Status |
|------|---------|--------|
| `_bmad-output/planning-artifacts/architecture.md` | Design decisions | ✅ Comprehensive |
| `_bmad-output/planning-artifacts/prd.md` | Product requirements | ✅ Complete |
| `_bmad-output/planning-artifacts/epics.md` | Work breakdown | ✅ Detailed |
| `frontend/README.md` | Frontend guide | ⚠️ Needs v2 update |
| `backend/README.md` | Backend guide | ❌ Doesn't exist |
| **This file** | **Source of truth** | ✅ **START HERE** |

---

## 👥 Team Contacts & Ownership

- **Project Lead:** Nouredine
- **Architecture Review:** Winston (architect)
- **Implementation:** Amelia (dev)
- **Requirements/Docs:** Mary (analyst)

---

## ❓ Common Questions

**Q: Which frontend components should I edit?**
A: Only the `/v2/` components. Legacy components are deprecated.

**Q: How do I add a new API endpoint?**
A: Create method in `BmsController` with `@GetMapping`/`@PostMapping`, implement in service, test locally.

**Q: How do I fix the HistoryDataView?**
A: Remove `generateHistoryData()`, call `/api/bms/device/{deviceId}/range?start=X&end=Y` instead.

**Q: Why no email notifications yet?**
A: Requires SMTP setup (config) + Spring Mail dependency + service implementation. Not started.

**Q: Can I query historical data right now?**
A: Yes! Use `GET /api/bms/device/{deviceId}/range?start=2026-03-01T00:00:00&end=2026-03-06T23:59:59`

---

## 🔗 Related Documents

- [API Contracts & Endpoints](./API-CONTRACTS.md) - Detailed endpoint specifications
- [Component Inventory](./COMPONENT-INVENTORY.md) - All components + status
- [Architecture Decisions](./planning-artifacts/architecture.md) - Design rationale
