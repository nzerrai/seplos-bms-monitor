# 🗺️ Guide de Navigation - Interface BMS Seplos

## Structure de Navigation

```
┌─────────────────────────────────────────────────────────────────┐
│                     http://localhost:3000                        │
│                              ↓                                   │
│                        Redirect to /system                       │
└─────────────────────────────────────────────────────────────────┘
                                 │
                ┌────────────────┴────────────────┐
                │                                 │
                ↓                                 ↓
         ┌─────────────┐                  ┌──────────────┐
         │  /system    │                  │   /cards     │
         │ (nouvelle)  │                  │  (originale) │
         └─────────────┘                  └──────────────┘
```

## Vue System (/system)

### Layout Principal

```
┌────────────────────────────────────────────────────────────────────┐
│ 🏠 SEPLOS BMS MONITOR V2.0              🌙 💬 Message  🔴 Stop    │
│ Battery Management System                                          │
├────────────────────────────────────────────────────────────────────┤
│ [System Monitor] [Parameter Management] [Real-Time] [History] ... │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│                   CONTENU DE L'ONGLET ACTIF                        │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│ Seplos BMS - MQTT: vzbenslimane...  Last: 16/01/2026  [Standalone]│
└────────────────────────────────────────────────────────────────────┘
```

### Onglet 1: System Monitor

```
┌──────────┬─────────────────────────────────┬───────────────┐
│          │                                 │               │
│  ┌───┐   │  TotalV      TotalCur           │ Cell Voltage  │
│  │ 95│%  │  53.16v      -3.78A             │ Info          │
│  └───┘   │                                 │               │
│          │  Basic Info                     │ Cell01 3.322V │
│ MaxCellV │  Remaining capacity: 275.5 Ah   │ Cell02 3.323V │
│ 3.324v   │  Total capacity: 290.0 Ah       │ Cell03 3.322V │
│  Pos6    │                                 │ ...           │
│          │  Switch Status Info             │               │
│ MinCellV │  [Discharge FET] [Charge FET]   │               │
│ 3.319v   │  [Current limit] [Temp reg]     │ Device Info   │
│  Pos4    │                                 │               │
│          │  Alarm Protect Info             │ Manufacturer: │
│ DiffCellV│  ⚠ 0 alarms active              │ ------        │
│  5mV     │                                 │ Device Name:  │
│  --      │  Tables de données:             │ BMS16S200A    │
│          │  - Temperatures                 │ BMS-SN:       │
│ MaxCellT │  - Currents                     │ SP1128240...  │
│  13°C    │  - Cycles                       │ Firmware: 1.5 │
│  Pos1    │                                 │               │
└──────────┴─────────────────────────────────┴───────────────┘
```

### Onglet 2: Parameter Management

```
┌────────────────────────────────────────────────────────────────┐
│ Parameter Management        [Export] [Import] [Reset] [💾Save] │
├────────────────────────────────────────────────────────────────┤
│ ⚠ Warning: Modify carefully - affects battery protection       │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ ⚡ Voltage Parameters                                          │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Parameter                    │ Value │ Min │ Max │ Unit  │  │
│ │ Cell Over Voltage Protection │ [3.65]│ 3.00│ 4.00│  V   │  │
│ │ Cell Under Voltage Protect   │ [2.50]│ 2.00│ 3.00│  V   │  │
│ │ Pack Over Voltage Protection │[58.40]│48.00│64.00│  V   │  │
│ │ Pack Under Voltage Protect   │[40.00]│32.00│48.00│  V   │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ 🔌 Current Parameters                                          │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Charge Over Current Prot     │ [180] │  0  │ 300 │  A   │  │
│ │ Discharge Over Current Prot  │ [180] │  0  │ 300 │  A   │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ 🌡️ Temperature Parameters  ...                                │
│ ⚖️ Balance Parameters       ...                                │
└────────────────────────────────────────────────────────────────┘
```

### Onglet 3: Real-Time Data

```
┌────────────────────────────────────────────────────────────────┐
│ Real-Time Data Monitoring                                      │
├────────────────────────────────────────────────────────────────┤
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                   │
│ │ 🔋 SOC │ │⚡Volt  │ │⚡Curr  │ │🌡️Temp │                   │
│ │  95.0% │ │ 53.16V │ │ -3.78A │ │ 13.1°C │                   │
│ └────────┘ └────────┘ └────────┘ └────────┘                   │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ Voltage Evolution              Current & Power                │
│ ┌────────────────────┐         ┌────────────────────┐         │
│ │     📈 Line        │         │   📊 Bar + Line    │         │
│ │ Pack │ Max │ Min   │         │ Current │ Power    │         │
│ │      │     │       │         │         │          │         │
│ └────────────────────┘         └────────────────────┘         │
│                                                                │
│ Temperature Monitoring         SOC & Capacity                 │
│ ┌────────────────────┐         ┌────────────────────┐         │
│ │  📊 Area Stacked   │         │     📈 Line        │         │
│ │ Cell│Amb│Power     │         │  SOC  │ Capacity  │         │
│ │     │   │          │         │       │           │         │
│ └────────────────────┘         └────────────────────┘         │
│                                                                │
│ Cell Voltage Distribution                                     │
│ ┌──────────────────────────────────────────────────┐          │
│ │           📊 Bar Chart - All Cells               │          │
│ │ ████ ████ ████ ████ ████ ████ ████ ████          │          │
│ │ C1   C2   C3   C4   C5   C6   C7   C8   ...      │          │
│ └──────────────────────────────────────────────────┘          │
└────────────────────────────────────────────────────────────────┘
```

### Onglet 4: History Data

```
┌────────────────────────────────────────────────────────────────┐
│ History Data                                                   │
├────────────────────────────────────────────────────────────────┤
│ Search Filters:                                                │
│ [📅 Start Date] [📅 End Date] [Type▼] [View▼] [🔍 Search]    │
│ [📥 CSV] [📥 Excel] [📊 Report]                               │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ MODE TABLE:                                                    │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Time     │ V    │ A    │ SOC │ Temp │ MaxV │ MinV │ Alarm│  │
│ │ 16:30:00 │ 53.2 │ -3.5 │ 95  │ 13.2 │ 3.32 │ 3.31 │ None │  │
│ │ 16:28:00 │ 53.1 │ -3.8 │ 94  │ 13.1 │ 3.32 │ 3.30 │ None │  │
│ │ ...                                                       │  │
│ └──────────────────────────────────────────────────────────┘  │
│ [< Prev] Page 1 of 5  [10 per page ▼]  [Next >]              │
│                                                                │
│ MODE CHART:                                                    │
│ Voltage & Current History    SOC History    Temp History      │
│ ┌─────────┐  ┌─────────┐  ┌─────────┐                        │
│ │ 📈 Line │  │ 📈 Line │  │ 📈 Line │                        │
│ └─────────┘  └─────────┘  └─────────┘                        │
└────────────────────────────────────────────────────────────────┘
```

### Onglet 5: Network Settings

```
┌────────────────────────────────────────────────────────────────┐
│ Network Settings                           [Reset] [💾 Save]   │
├────────────────────────────────────────────────────────────────┤
│ Connection Status:                                             │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│ │ ☁️ MQTT  │ │ 📡 WS   │ │ 🔌 API  │ │ 🛡️ NET  │          │
│ │ Connected│ │Connected│ │Connected│ │Connected│          │
│ │ [Test]   │ │ [Test]  │ │ [Test]  │ │ [Test]  │          │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
├────────────────────────────────────────────────────────────────┤
│ MQTT Configuration                    [Enable ✓]              │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Broker: [vzbenslimane.serveuttp.com]  Port: [1883]      │  │
│ │ QoS: [1 - At least once ▼]                              │  │
│ │ Username: [seplos]    Password: [********]              │  │
│ │ Topic: [seplos/bms/data]                                │  │
│ │ Client ID: [seplos-bms-001]                             │  │
│ │ [✓] Retain Messages  [✓] Clean Session                 │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ WebSocket Configuration               [Enable ✓]              │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Port: [8080]    Path: [/ws]                             │  │
│ │ ℹ️ Endpoint: ws://localhost:8080/ws                      │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ REST API Configuration                [Enable ✓]              │
│ Network Configuration                 [Static IP ✗]           │
└────────────────────────────────────────────────────────────────┘
```

## Vue Cards (/cards)

```
┌────────────────────────────────────────────────────────────────┐
│ 📊 Seplos BMS Monitor                       🟢 Connecté        │
│ Surveillance en temps réel                  Device: SEPLOS-001 │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ 🔋 Battery Pack Card                                       ││
│ │ Pack Stats | Cell Statistics | Status                     ││
│ │ 53.16V  -3.78A  95% SOC                                    ││
│ └────────────────────────────────────────────────────────────┘│
│                                                                │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ ⚠️ Alarms & Warnings Card                                  ││
│ │ Active Alarms: 0  |  Active Warnings: 0                   ││
│ └────────────────────────────────────────────────────────────┘│
│                                                                │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ 📈 Cells Chart                                             ││
│ │ Voltage distribution for all cells                        ││
│ │ [Bar chart with 16 cells]                                 ││
│ └────────────────────────────────────────────────────────────┘│
│                                                                │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ 🌡️ Temperature Card                                        ││
│ │ Cell temps | Ambient | Power                              ││
│ └────────────────────────────────────────────────────────────┘│
│                                                                │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ ℹ️ System Info Card                                        ││
│ │ Device info | Firmware | Cycles                           ││
│ └────────────────────────────────────────────────────────────┘│
└────────────────────────────────────────────────────────────────┘
```

## Navigation entre vues

### ViewSelector (Boutons flottants - top right)

```
┌─────────────────────────────────────┐
│ Position: Fixed, Top: 20, Right: 20 │
│ ┌─────────────────────────────────┐ │
│ │ [📊 Cards View] [🖥️ System View]│ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Sur /system** :
- Cards View (outlined) → Click → Navigate to /cards
- System View (outlined, current)

**Sur /cards** :
- Cards View (outlined, current)
- System View (outlined) → Click → Navigate to /system

## Raccourcis clavier (à implémenter)

```
Alt + 1  →  System Monitor
Alt + 2  →  Parameter Management
Alt + 3  →  Real-Time Data
Alt + 4  →  History Data
Alt + 5  →  Network Settings
Alt + V  →  Toggle View (Cards ↔ System)
Alt + D  →  Toggle Dark Mode
```

## Flow de navigation complet

```
User arrives at /
        ↓
    Redirect to /system
        ↓
    TabbedSystemView loads
        ↓
    System Monitor tab active (default)
        ↓
    User clicks "Real-Time Data" tab
        ↓
    RealTimeDataView loads
    Graphs start updating (2s interval)
        ↓
    User clicks "Cards View" button
        ↓
    Navigate to /cards
        ↓
    OriginalView loads with cards
        ↓
    User clicks "System View" button
        ↓
    Navigate back to /system
        ↓
    Previous tab state preserved (Real-Time Data)
```

## État de l'application

### Global State (Context)
- **ThemeMode** : 'light' | 'dark'

### Local State (Components)
- **currentTab** : 0-4 (System, Params, RealTime, History, Network)
- **bmsData** : Latest BMS data from useBmsData hook
- **connected** : Boolean connection status

### URL State (Router)
- **pathname** : '/system' | '/cards'

## Responsive Breakpoints

```
Mobile  (xs): 0-599px    → 1 column, stacked layout
Tablet  (sm): 600-959px  → 2 columns
Desktop (md): 960-1279px → 3 columns
Large   (lg): 1280+px    → Full 3 columns with optimal spacing
```

---

**Navigation fluide et intuitive pour une meilleure expérience utilisateur! 🚀**
