# COMPONENT-INVENTORY.md - Frontend Components Status

**Status:** AUDIT ALIGNED
**Last Updated:** 2026-03-06
**Framework:** React 18.2.0 + Material-UI 5.15.0

---

## 🎯 Quick Reference

**Primary Active Route:** `/v2` → ModernAppLayout
- ✅ Use ONLY the components in `src/components/v2/`
- ⚠️ Legacy components in base folder still functional but not primary
- 🗑️ Components in `src/components/modern/` are DEPRECATED

---

## ✅ ACTIVE COMPONENTS (In Production Use)

### Root & Layout

| Component | File | Purpose | Status |
|-----------|------|---------|--------|
| **ModernAppLayout** | `v2/ModernAppLayout.js` | Root container, routing | ✅ ACTIVE |
| **ThemeProvider** | `contexts/ThemeContext.js` | Dark/Light mode | ✅ ACTIVE |

### Dashboard Views (5 Tabs)

| Tab | Component | File | Purpose | Status |
|-----|-----------|------|---------|--------|
| 1️⃣ **System Monitor** | `SystemMonitorView` | `v2/SystemMonitorView.js` | System status, 3-column layout | ✅ WORKING |
| 2️⃣ **Parameter Management** | `ParameterManagementView` | `components/ParameterManagementView.js` | Configuration panel | ✅ WORKING |
| 3️⃣ **Real-Time Data** | `RealTimeDataView` | `components/RealTimeDataView.js` | 6 live charts, 2s refresh | ✅ WORKING |
| 4️⃣ **History Data** | `HistoryDataView` | `components/HistoryDataView.js` | Historical charts | ⚠️ **WIREFRAME** |
| 5️⃣ **Network Settings** | `NetworkSettingsView` | `components/NetworkSettingsView.js` | Connection config | ✅ WORKING |

### Custom Hooks (Data Management)

| Hook | File | Purpose | Status |
|------|------|---------|--------|
| `useBmsSnapshot` | `hooks/useBmsSnapshot.js` | Fetch latest BMS data | ✅ ACTIVE |
| `useBmsDataWithRefresh` | `hooks/useBmsDataWithRefresh.js` | Data + refresh control | ✅ ACTIVE |

### Material-UI Integration

| Component | Used For | Status |
|-----------|----------|--------|
| `Box`, `Paper`, `Card` | Layout containers | ✅ |
| `Typography` | Text/headings | ✅ |
| `Grid` | Responsive grid | ✅ |
| `Button`, `IconButton` | Actions | ✅ |
| `TextField` | Input fields | ✅ |
| `Chip` | Status indicators | ✅ |

---

## ⚠️ SEMI-ACTIVE COMPONENTS (Functional but Not Primary)

### Alternative UI Routes

| Component | File | Route | Purpose | Status | Notes |
|-----------|------|-------|---------|--------|-------|
| **TabbedSystemView** | `components/TabbedSystemView.js` | `/system` | Original tabbed interface | ✅ Working | Legacy, kept for compatibility |
| **BatteryPackCard** | `components/BatteryPackCard.js` | `/cards` | Card-based layout | ✅ Working | Legacy cards view |
| **OriginalView** | `AppMain.js` | `/cards` | Root for cards view | ✅ Working | Renders 5 cards |

**Decision:** Keep these routes but don't extend them. Focus new features on `/v2/`.

---

## 🗑️ DEPRECATED COMPONENTS (Remove - Phase 3)

### Modern Folder (DO NOT USE)

| Component | File | Status | Reason |
|-----------|------|--------|--------|
| `AdvancedAnalytics` | `modern/AdvancedAnalytics.js` | 🗑️ DEPRECATED | Replaced by v2/AdvancedChartsView |
| `AlarmCenter` | `modern/AlarmCenter.js` | 🗑️ DEPRECATED | Replaced by v2/AlarmCenterView |
| `CellVisualization3D` | `modern/CellVisualization3D.js` | 🗑️ DEPRECATED | Not used in v2 |
| `ControlCenter` | `modern/ControlCenter.js` | 🗑️ DEPRECATED | Replaced by v2/ControlPanelView |
| `LiveMonitoring` | `modern/LiveMonitoring.js` | 🗑️ DEPRECATED | Functionality in v2 |
| `MainDashboard` | `modern/MainDashboard.js` | 🗑️ DEPRECATED | Replaced by ModernAppLayout |

### Old Version Files (DO NOT USE)

| File Pattern | Status | Action |
|-------------|--------|--------|
| `*.v2.js` (e.g., `BatteryPackCard.v2.js`) | 🗑️ DEPRECATED | Delete - confusing naming |
| `BatteryPackCard.js` (base) | ⚠️ REVIEW | Keep for `/cards` route only |
| `AlarmsWarningsCard.v2.js` | 🗑️ DEPRECATED | Delete |
| `SystemInfoCard.v2.js` | 🗑️ DEPRECATED | Delete |
| `TemperatureCard.v2.js` | 🗑️ DEPRECATED | Delete |
| `CellsChart.v2.js` | 🗑️ DEPRECATED | Delete |

---

## 📊 Component Hierarchy (Active Path)

```
AppMain.js
└── ThemeProvider
    └── Router
        └── Route /v2/*
            └── ModernV2Wrapper
                └── ModernAppLayout
                    ├── SystemMonitorView
                    ├── ParameterManagementView
                    ├── RealTimeDataView
                    │   └── 6 × Recharts (Line, Area, Bar, Composed)
                    ├── HistoryDataView ⚠️ (WIREFRAME)
                    │   └── generateHistoryData() [MOCK DATA]
                    └── NetworkSettingsView
```

---

## ⚠️ Known Issues by Component

### 1. HistoryDataView.js - CRITICAL

**Issue:** Uses mock data instead of calling API

```javascript
// CURRENT (BAD):
const generateHistoryData = () => {
  const data = [];
  for (let i = 0; i < 50; i++) {
    data.push({
      timestamp: dayjs().subtract(i * 2, 'hour').format(...),
      voltage: (53.0 + Math.random() * 2).toFixed(2),
      // ... more mock data
    });
  }
  return data;
};

const historyData = generateHistoryData(); // ❌ NEVER CALLED API
```

**Fix Required:**
```javascript
// EXPECTED (GOOD):
const [startDate, setStartDate] = useState(dayjs().subtract(7, 'days'));
const [endDate, setEndDate] = useState(dayjs());
const [historyData, setHistoryData] = useState([]);
const [loading, setLoading] = useState(false);

const fetchHistoricalData = async () => {
  setLoading(true);
  try {
    const start = startDate.toISOString();
    const end = endDate.toISOString();
    const response = await fetch(
      `/api/bms/device/SEPLOS-001/range?start=${start}&end=${end}`
    );
    const snapshots = await response.json();
    setHistoryData(snapshots);
  } catch (error) {
    console.error('Failed to fetch history:', error);
  } finally {
    setLoading(false);
  }
};

// Call on mount and when date range changes
useEffect(() => {
  fetchHistoricalData();
}, [startDate, endDate]);
```

**Timeline:** Phase 2 (Week 2)
**Effort:** 2-3 hours
**Blocker for MVP:** YES

---

### 2. Component Naming Confusion (.v2.js files)

**Issue:** Multiple versions of same component
```
BatteryPackCard.js       ← Which one is current?
BatteryPackCard.v2.js    ← Or this one?
```

**Fix Required (Phase 3):**
- [ ] Keep only ONE version of each component
- [ ] Delete `.v2.js` files (use base or move to v2 folder)
- [ ] Standardize naming

---

### 3. Missing Notification Settings UI

**Issue:** No `NotificationSettingsView` component exists

**Required (Feature #2):**
```
Create: src/components/v2/NotificationSettingsView.js

Should include:
- Email address input
- Alert threshold configuration
- Toggle enable/disable
- Test email button
- Delivery status display
```

**Timeline:** Phase 1 (Week 1)
**Effort:** 3-4 hours

---

## 🔗 Data Flow (How Components Get Data)

```
Real-Time Flow (WebSocket):
┌─────────────────┐
│ MQTT Data       │
│ (BMS Hardware)  │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│ Backend                     │
│ - MqttRealtimeService       │
│ - WebSocket broadcaster     │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│ Frontend                    │
│ - useBmsSnapshot hook       │
│ - Real-time components      │
│   (RealTimeDataView)        │
└─────────────────────────────┘


Historical Data Flow (REST API):
┌──────────────────┐
│ User selects     │
│ date range       │
└────────┬─────────┘
         │
         ▼
┌────────────────────────────────────┐
│ HistoryDataView.js                 │
│ - Should call:                     │
│   GET /api/bms/device/{id}/range   │
│   ?start=...&end=...               │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Backend                    │
│ - BmsController.range()    │
│ - BmsSnapshotRepository    │
│ - H2 Database query        │
└────────┬───────────────────┘
         │
         ▼
┌────────────────────────────┐
│ Frontend                   │
│ - Display graph with data  │
│ - (Currently: MOCK DATA!)  │
└────────────────────────────┘
```

---

## 📝 Component Development Rules

### When Adding New Components:

1. **Location:** Always in `src/components/v2/` for new features
2. **Naming:** `{Feature}View.js` (e.g., `NotificationSettingsView.js`)
3. **Structure:**
   ```javascript
   import React, { useState, useEffect } from 'react';
   import { Box, Paper, Typography, ... } from '@mui/material';

   const MyNewComponent = ({ prop1, prop2 }) => {
     const [state, setState] = useState(null);

     useEffect(() => {
       // Data fetching or setup
     }, []);

     return (
       <Box sx={{ /* styling */ }}>
         {/* JSX */}
       </Box>
     );
   };

   export default MyNewComponent;
   ```

4. **Data Fetching:** Use custom hooks from `src/hooks/`
5. **Styling:** Use Material-UI theme via `useTheme()` hook
6. **Theme Support:** Apply dark mode via theme context

---

## 🧪 Component Testing Checklist

Before committing any component:
- [ ] Component renders without errors
- [ ] Props interface is documented
- [ ] Handles loading state
- [ ] Handles error state
- [ ] Works in light and dark mode
- [ ] Responsive on mobile (xs, sm, md, lg, xl)
- [ ] Data fetching uses correct API endpoints
- [ ] No console errors or warnings

---

## 📊 Component Inventory Summary

```
Total Components: 33
├─ Active (/v2/): 9 ✅
├─ Legacy (base folder): 18 ⚠️
├─ Deprecated (modern/): 6 🗑️
└─ Duplicates (.v2.js): ? 🗑️

Recommendation:
├─ Keep 9 /v2/ components
├─ Archive 18 base components
├─ Delete 6 deprecated components
├─ Consolidate duplicates
└─ Target: 12-15 total components (lean)
```

---

## 🎯 Phase-by-Phase Cleanup

### Phase 1: Add Missing Components (Week 1)
- [ ] Create `NotificationSettingsView.js`

### Phase 2: Fix Existing Components (Week 2)
- [ ] Wire `HistoryDataView` to API
- [ ] Remove mock data generators
- [ ] Fix any RealTimeDataView issues

### Phase 3: Remove Deprecated (Week 3)
- [ ] Delete `modern/` folder entirely
- [ ] Delete all `.v2.js` files
- [ ] Remove legacy `/system` and `/cards` routes (optional)

---

## 📚 Related Documents

- [PROJECT-CONTEXT.md](./PROJECT-CONTEXT.md) - Architecture overview
- [API-CONTRACTS.md](./API-CONTRACTS.md) - Backend endpoints
- [Architecture Decisions](./planning-artifacts/architecture.md) - Design rationale
