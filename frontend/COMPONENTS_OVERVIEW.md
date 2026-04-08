# 📦 Vue d'ensemble des composants

## Fichiers créés

### 🎯 Composants principaux

#### 1. **AppMain.js** - Application principale avec routing
- **Rôle** : Point d'entrée de l'application
- **Features** :
  - Router avec React Router DOM
  - Deux routes principales (/system, /cards)
  - ViewSelector flottant pour navigation
  - Gestion du chargement et des erreurs
  - Integration du ThemeProvider

#### 2. **TabbedSystemView.js** - Vue système avec onglets
- **Rôle** : Container principal des 5 onglets
- **Features** :
  - Barre d'onglets Material-UI
  - En-tête avec infos device et contrôles
  - Toggle mode sombre intégré
  - Boutons Stop/Message
  - Pied de page avec infos connexion
  - Gestion de l'état de l'onglet actif

### 📊 Onglets (Views)

#### 3. **SystemMonitorView.js** - Vue système complète
**Style** : Reproduction du logiciel DEVBMSSTUDIOCCUS

**Layout en 3 colonnes** :
- **Colonne gauche** :
  - Jauge circulaire SOC (conic-gradient CSS)
  - MaxCellV, MinCellV, DiffCellV, MaxCellT

- **Colonne centrale** :
  - Indicateurs TotalV et TotalCur
  - Basic Info (capacités)
  - Switch Status Info (6 chips pour FET)
  - Alarm Protect Info
  - Tableaux de données (températures, courants)

- **Colonne droite** :
  - Cell Voltage Info (table scrollable)
  - Device Manufacture Info

**Composants utilisés** :
- Grid, Paper, Box, Typography
- Chip (success/default pour statuts)
- Table, TableContainer
- Conditional rendering pour alarmes

#### 4. **ParameterManagementView.js** - Gestion paramètres
**Rôle** : Configuration des seuils de protection

**Catégories de paramètres** :
1. **Voltage** (4 paramètres)
   - Cell Over/Under Voltage Protection
   - Pack Over/Under Voltage Protection

2. **Current** (2 paramètres)
   - Charge/Discharge Over Current Protection

3. **Temperature** (4 paramètres)
   - Charge/Discharge Over/Under Temperature Protection

4. **Balance** (2 paramètres)
   - Balance Start Voltage
   - Balance Voltage Difference

**Features** :
- TextField avec type="number"
- Validation min/max
- Boutons Export/Import/Reset/Save
- Snackbar pour confirmations
- Alert d'avertissement
- Groupement par catégorie

#### 5. **RealTimeDataView.js** - Graphiques temps réel
**Rôle** : Visualisation en temps réel avec Recharts

**4 StatCards** :
- SOC (%) - Fond bleu
- Voltage (V) - Fond vert
- Current (A) - Fond orange
- Temperature (°C) - Fond rose

**6 Graphiques animés** :

1. **Voltage Evolution** (LineChart)
   - Pack Voltage (bleu)
   - Max Cell (vert)
   - Min Cell (rouge)

2. **Current & Power** (ComposedChart)
   - Current en Bar (orange)
   - Power en Line (violet)
   - Double axe Y

3. **Temperature Monitoring** (AreaChart)
   - Cell temp (rouge)
   - Ambient temp (bleu)
   - Power temp (orange)
   - Zones empilées

4. **SOC & Capacity** (LineChart)
   - SOC % (vert)
   - Capacity Ah (cyan)
   - Double axe Y

5. **Cell Voltage Distribution** (BarChart)
   - Barres pour chaque cellule
   - Détection automatique du nombre de cellules

**Mécanisme de mise à jour** :
```javascript
useEffect(() => {
  const interval = setInterval(() => {
    // Ajout de nouvelles données
    setVoltageData(prev => [...prev, newData].slice(-20));
  }, 2000);
  return () => clearInterval(interval);
}, [bmsData]);
```

**Composants Recharts** :
- ResponsiveContainer (adaptation taille)
- CartesianGrid (grille)
- XAxis/YAxis (axes configurables)
- Tooltip (info au survol)
- Legend (légende cliquable)
- Line, Bar, Area (types de graphiques)

#### 6. **HistoryDataView.js** - Historique et analyse
**Rôle** : Consultation et export de l'historique

**Filtres de recherche** :
- Start/End Date (datetime-local input)
- Data Type select (All/Voltage/Current/Temperature/Alarms)
- View Mode select (Table/Chart)
- Bouton Search

**Boutons d'export** :
- Export CSV
- Export Excel
- Generate Report

**Mode Table** :
- TablePagination (5/10/25/50 lignes)
- 8 colonnes de données
- Couleur conditionnelle pour alarmes
- Tri possible

**Mode Chart** :
- 3 graphiques historiques
- Données inversées (chronologique)
- Même style que Real-Time Data

**Données simulées** :
```javascript
const generateHistoryData = () => {
  const data = [];
  for (let i = 0; i < 50; i++) {
    data.push({
      timestamp, voltage, current, soc, temperature,
      maxCellV, minCellV, alarms
    });
  }
  return data;
};
```

#### 7. **NetworkSettingsView.js** - Configuration réseau
**Rôle** : Configuration des connexions réseau

**4 StatusCards** :
- MQTT Broker (avec icône Cloud)
- WebSocket (avec icône Wifi)
- REST API (avec icône Router)
- Network (avec icône Security)

Chaque carte :
- Chip de statut (Connected/Disconnected)
- Bouton "Test Connection"

**Sections de configuration** :

1. **MQTT Configuration**
   - Broker, Port, QoS select
   - Username, Password
   - Topic, Client ID
   - Switches : Retain Messages, Clean Session
   - Enable/Disable global

2. **WebSocket Configuration**
   - Port, Path
   - Alert avec endpoint preview
   - Enable/Disable

3. **REST API Configuration**
   - Port, Base Path
   - CORS Enable switch
   - Alert avec endpoint preview
   - Enable/Disable

4. **Network Configuration**
   - Static IP switch
   - IP, Subnet, Gateway, DNS
   - Alert pour mode DHCP

**Features** :
- Sauvegarde avec Snackbar
- Tests de connexion simulés
- Validation des inputs
- Disable conditionnel

### 🎨 Context & Utilitaires

#### 8. **ThemeContext.js** - Gestion du thème
**Rôle** : Provider pour mode clair/sombre

**API** :
```javascript
const { mode, toggleTheme } = useThemeMode();
```

**Features** :
- Persistance localStorage
- createTheme Material-UI
- Palettes light/dark complètes
- Components styleOverrides
- CssBaseline pour reset CSS

**Palettes** :
- Primary, Secondary, Success, Warning, Error, Info
- Background (default, paper)
- Text (primary, secondary)

**Overrides** :
- MuiPaper : backgroundImage none
- MuiCard : backgroundImage none
- MuiChip : fontWeight 500
- MuiButton : textTransform none

## 🔗 Dépendances entre composants

```
AppMain
  └── ThemeProvider
      ├── Router
      │   ├── ViewSelector (floating)
      │   └── Routes
      │       ├── /cards → OriginalView
      │       │   ├── BatteryPackCard
      │       │   ├── AlarmsWarningsCard
      │       │   ├── CellsChart
      │       │   ├── TemperatureCard
      │       │   └── SystemInfoCard
      │       └── /system → TabbedSystemView
      │           ├── SystemMonitorView
      │           ├── ParameterManagementView
      │           ├── RealTimeDataView
      │           ├── HistoryDataView
      │           └── NetworkSettingsView
      └── useBmsData (hook)
```

## 📊 Props utilisées

### Tous les onglets reçoivent :
```javascript
{ bmsData, connected }
```

### Structure bmsData :
```javascript
{
  deviceId: string,
  timestamp: string,
  batteryPack: {
    totalVoltage, totalCurrent, soc,
    remainingCapacityAh, totalCapacityAh
  },
  cellStatistics: {
    maxVoltage, minVoltage, deltaVoltage,
    maxTemperature
  },
  cells: [
    { voltage, balancing }
  ],
  temperatures: {
    avgCellTemperature, maxCellTemperature,
    minCellTemperature, ambientTemperature,
    powerTemperature
  },
  systemInfo: {
    deviceName, serialNumber, firmwareVersion,
    cycles, dischargeFetOn, chargeFetOn
  },
  alarms: [],
  warnings: []
}
```

## 🎨 Styles et thèmes

### Couleurs principales (Light Mode)
```javascript
primary: '#2196f3'    // Bleu
success: '#4caf50'    // Vert
warning: '#ff9800'    // Orange
error: '#f44336'      // Rouge
background: '#f5f5f5' // Gris clair
```

### Couleurs principales (Dark Mode)
```javascript
primary: '#90caf9'    // Bleu clair
success: '#66bb6a'    // Vert clair
warning: '#ffa726'    // Orange clair
error: '#ef5350'      // Rouge clair
background: '#121212' // Noir
paper: '#1e1e1e'      // Gris foncé
```

### Espacements utilisés
- p: 2, 3 (padding)
- m: 2, 3 (margin)
- gap: 1, 2, 3
- spacing dans Grid: 2, 3

## 📐 Layout patterns

### 3 colonnes (System Monitor)
```javascript
<Grid container spacing={2}>
  <Grid item xs={12} md={2}>  // Gauche
  <Grid item xs={12} md={7}>  // Centre
  <Grid item xs={12} md={3}>  // Droite
</Grid>
```

### 2 colonnes égales
```javascript
<Grid item xs={12} md={6}>  // 50% chacune
```

### Pleine largeur
```javascript
<Grid item xs={12}>  // 100%
```

## 🚀 Performance

### Optimisations appliquées
1. **React.useMemo** pour le thème
2. **slice(-20)** pour limiter les données graphiques
3. **useEffect cleanup** pour les intervals
4. **Conditional rendering** pour les tableaux vides
5. **Lazy evaluation** des données simulées

### Métriques
- **Bundle size** : ~500KB (estimé)
- **Update frequency** : 2 secondes
- **Data points** : 20 max par graphique
- **Components** : 8 principaux + 5 originaux

## 🔄 Cycle de vie

### Montage
1. AppMain monte
2. ThemeProvider initialise (lit localStorage)
3. useBmsData lance la connexion
4. Router affiche /system par défaut
5. TabbedSystemView affiche System Monitor
6. RealTimeDataView lance les intervals

### Mise à jour
1. Nouvelles données BMS arrivent
2. useBmsData update state
3. Props propagées aux composants
4. Re-render des vues concernées
5. Graphiques ajoutent nouveaux points

### Démontage
1. Cleanup des intervals
2. Sauvegarde thème dans localStorage
3. Fermeture connexions

---

**Total : 8 nouveaux composants + 1 context + 3 fichiers de documentation**
