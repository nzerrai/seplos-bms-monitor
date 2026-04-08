# UI Component Inventory - Frontend

Generated: 2026-01-25
Project: seplosbms
Part: Frontend (React Web Application)

## Overview

The frontend contains **40+ React functional components** organized into multiple layers:
- Main dashboard shells (App.js, AppMain.js)
- Card-based views (original design)
- Modern dashboard components
- V2 unified layout system

---

## 1. Application Entry Points

| Component | File | Type | Purpose |
|-----------|------|------|---------|
| App.js | src/App.js | Shell | Modern dashboard with drawer navigation, dark theme |
| AppMain.js | src/AppMain.js | Shell | Router-based multi-view application |
| AppMonitor.js | src/AppMonitor.js | Shell | Simple monitoring interface |

---

## 2. Dashboard & View Components

### Original Card-Based Views

| Component | File | Category | Key Features |
|-----------|------|----------|--------------|
| BmsDashboard | BmsDashboard.js | Dashboard | Main dashboard combining all cards |
| BatteryPackCard | BatteryPackCard.js | Display | SOC/SOH progress, voltage, current, power, capacity |
| AlarmsWarningsCard | AlarmsWarningsCard.js | Alert | Active alarms and warnings display |
| CellsChart | CellsChart.js | Chart | Bar chart of 16 cell voltages with statistics |
| TemperatureCard | TemperatureCard.js | Display | Temperature sensors grid with status indicators |
| SystemInfoCard | SystemInfoCard.js | Info | Device info, health status, firmware version |
| RefreshControl | RefreshControl.js | Control | Auto-refresh toggle, interval slider, manual refresh |

### V2 Enhanced Versions

| Component | File | Improvements |
|-----------|------|--------------|
| BatteryPackCard.v2 | BatteryPackCard.v2.js | Enhanced snapshot format support |
| CellsChart.v2 | CellsChart.v2.js | Optimized cell voltage visualization |
| TemperatureCard.v2 | TemperatureCard.v2.js | Lightweight temperature display |
| AlarmsWarningsCard.v2 | AlarmsWarningsCard.v2.js | Filtering and better UX |
| SystemInfoCard.v2 | SystemInfoCard.v2.js | Streamlined information display |

---

## 3. Advanced View Components

| Component | File | Purpose |
|-----------|------|---------|
| RealTimeDataView | RealTimeDataView.js | Real-time charts (voltage, current, temp, SOC) |
| HistoryDataView | HistoryDataView.js | Historical data with time-range filtering |
| SystemMonitorView | SystemMonitorView.js (25.5 KB) | Comprehensive system monitoring with table views |
| ParameterManagementView | ParameterManagementView.js | BMS parameter configuration interface |
| TabbedSystemView | TabbedSystemView.js | Tabbed navigation of system data |
| NetworkSettingsView | NetworkSettingsView.js (15.4 KB) | MQTT and device settings |

---

## 4. Modern Dashboard Components (modern/)

| Component | Purpose | Technologies |
|-----------|---------|--------------|
| MainDashboard | Modern SOC gauge, stats cards, cell grid | react-gauge-chart, recharts |
| CellVisualization3D | 3D visualization of cell voltages | recharts, framer-motion |
| LiveMonitoring | Real-time line/area charts with history | recharts, animations |
| AdvancedAnalytics | Radar charts, pie charts, trend analysis | recharts |
| AlarmCenter | Timeline view with 50-item alarm history | framer-motion |
| ControlCenter | MOSFET control, balancing, thermal management | MUI sliders, switches |

**Common Features:**
- Gradient backgrounds with glassmorphism
- Smooth animations via framer-motion
- Real-time data updates
- Dark theme optimized

---

## 5. V2 Unified Layout System (v2/)

| Component | File | Purpose |
|-----------|------|---------|
| ModernAppLayout | ModernAppLayout.js | Main layout with drawer navigation, theme toggle |
| UnifiedDashboard | UnifiedDashboard.js | Unified data display combining all views |
| ModernDashboard | ModernDashboard.js | Enhanced dashboard with improved UX |
| AdvancedChartsView | AdvancedChartsView.js | Multiple chart types for analysis |
| CellHeatmapView | CellHeatmapView.js | Heatmap visualization of cell data |
| AlarmCenterView | AlarmCenterView.js | Alarm management interface |
| ControlPanelView | ControlPanelView.js | System control interface |
| SystemAnalyticsView | SystemAnalyticsView.js | Performance and health analytics |

---

## 6. Component Categories

### Display/Status Cards (7)
- BatteryPackCard, TemperatureCard, SystemInfoCard
- BatteryPackCard.v2, TemperatureCard.v2, SystemInfoCard.v2
- RefreshControl

### Charts/Visualization (8)
- CellsChart, CellsChart.v2
- RealTimeDataView
- CellVisualization3D
- LiveMonitoring
- AdvancedAnalytics
- AdvancedChartsView
- CellHeatmapView

### Alert/Status (3)
- AlarmsWarningsCard, AlarmsWarningsCard.v2
- AlarmCenter, AlarmCenterView

### Control/Settings (4)
- ParameterManagementView
- NetworkSettingsView
- ControlCenter
- ControlPanelView

### Dashboard/Layout (7)
- BmsDashboard
- MainDashboard
- UnifiedDashboard
- ModernDashboard
- SystemAnalyticsView
- SystemMonitorView
- TabbedSystemView

### Information/Analytics (2)
- HistoryDataView
- SystemMonitorView

---

## 7. Common Patterns

### Data Fetching Hooks
All components use custom hooks for data:
- `useBmsData(deviceId)` - WebSocket + REST
- `useBmsSnapshot(deviceId, interval)` - Polling
- `useBmsDataWithRefresh(deviceId, interval, autoRefresh)` - Advanced

### Theme Support
All components support light/dark theme via `ThemeContext`:
```javascript
const { mode, toggleTheme } = useThemeMode();
```

### Real-time Updates
Components receive data via:
1. WebSocket subscription (`/topic/bms-data`)
2. Polling (2-5 second intervals)
3. Manual refresh

---

## 8. Component Props Patterns

### Standard Props
Most components accept:
- `snapshot` or `bmsData` - Current BMS data
- `loading` - Loading state
- `error` - Error object
- `connected` - WebSocket connection status

### Card Component Props
```javascript
<BatteryPackCard
  snapshot={snapshot}
  batteryPack={batteryPack}
  cellStatistics={cellStatistics}
/>

<CellsChart
  cells={cells}
  snapshot={snapshot}
/>

<TemperatureCard
  temperatures={temperatures}
  cellStatistics={cellStatistics}
  snapshot={snapshot}
/>
```

---

## 9. UI Libraries & Dependencies

### Core UI
- **@mui/material** (5.15.0) - Material-UI components
- **@mui/icons-material** (5.15.0) - Icons
- **@emotion/react** & **@emotion/styled** (11.11.x) - CSS-in-JS

### Visualization
- **recharts** (2.10.3) - Charts (Bar, Line, Area, Radar, Pie)
- **react-gauge-chart** (0.5.1) - SOC gauge

### Animation
- **framer-motion** (12.26.2) - Smooth transitions and animations

### Date/Time
- **@mui/x-date-pickers** (8.25.0) - Date range selection
- **dayjs** (1.11.10) - Date manipulation

---

## 10. Component Hierarchy

```
App.js (Modern Shell)
├── MainDashboard
├── CellVisualization3D
├── LiveMonitoring
├── AdvancedAnalytics
├── AlarmCenter
└── ControlCenter

AppMain.js (Router-based)
├── ModernAppLayout (V2)
│   ├── UnifiedDashboard
│   ├── ModernDashboard
│   ├── AdvancedChartsView
│   ├── CellHeatmapView
│   ├── AlarmCenterView
│   ├── ControlPanelView
│   └── SystemAnalyticsView
├── Original Cards View
│   ├── BatteryPackCard
│   ├── AlarmsWarningsCard
│   ├── CellsChart
│   ├── TemperatureCard
│   └── SystemInfoCard
└── Tabbed System View
    └── SystemMonitorView
```

---

## 11. File Locations

- **Components:** `/home/seplos/seplos-bms-monitor/frontend/src/components/`
- **Modern:** `/home/seplos/seplos-bms-monitor/frontend/src/components/modern/`
- **V2 Layout:** `/home/seplos/seplos-bms-monitor/frontend/src/components/v2/`
- **Hooks:** `/home/seplos/seplos-bms-monitor/frontend/src/hooks/`
- **Services:** `/home/seplos/seplos-bms-monitor/frontend/src/services/`
- **Contexts:** `/home/seplos/seplos-bms-monitor/frontend/src/contexts/`

---

## Summary

- **40+ React functional components**
- **3 main navigation paradigms** (modern shell, router, tabbed)
- **Multiple visualization types** (cards, charts, 3D, heatmaps, gauges)
- **Real-time and polling** data update strategies
- **Comprehensive theme support** (light/dark with persistence)
- **Advanced animation** with framer-motion
- **Material Design** with MUI 5
- **Modular architecture** with clear component categories
