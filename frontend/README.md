# 🔋 Seplos BMS Monitor - Interface React

> Interface web moderne pour la surveillance en temps réel du Battery Management System Seplos

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)](https://react.dev/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5.15.0-007FFF?logo=mui)](https://mui.com/)
[![Recharts](https://img.shields.io/badge/Recharts-2.10.3-22B5BF)](https://recharts.org/)
[![Router](https://img.shields.io/badge/React_Router-7.12.0-CA4245?logo=react-router)](https://reactrouter.com/)

---

## ✨ Fonctionnalités

### 🎯 4 Fonctionnalités Principales

| Fonctionnalité | Description | Status |
|----------------|-------------|--------|
| 📑 **Système d'onglets** | 5 onglets fonctionnels pour navigation complète | ✅ |
| 📊 **Graphiques temps réel** | 6 graphiques animés avec Recharts (2s refresh) | ✅ |
| 🌓 **Mode sombre** | Thème clair/sombre avec persistance localStorage | ✅ |
| 🛣️ **Routing** | Navigation entre vues System et Cards | ✅ |

---

## 🚀 Démarrage rapide

### Installation
```bash
cd frontend
npm install
```

### Lancement (dev)
```bash
npm start
```
L'application s'ouvre sur http://localhost:3000

### Build (production)
```bash
npm run build
```

---

## 🗺️ Navigation

### Routes disponibles

```
/              → Redirige vers /system
/system        → Vue système avec 5 onglets
/cards         → Vue cards originale
```

### 5 Onglets de la vue System

| Onglet | Icône | Description |
|--------|-------|-------------|
| **System Monitor** | 🖥️ | Vue système complète style DEVBMS |
| **Parameter Management** | ⚙️ | Configuration des paramètres de protection |
| **Real-Time Data** | 📊 | 6 graphiques temps réel animés |
| **History Data** | 📈 | Historique avec filtres et exports |
| **Network Settings** | 🌐 | Configuration MQTT/WebSocket/API |

---

## 📊 Graphiques temps réel

### RealTimeDataView - 6 graphiques Recharts

1. **Voltage Evolution** (LineChart)
   - Pack Voltage, Max Cell, Min Cell

2. **Current & Power** (ComposedChart)
   - Current (Bar) + Power (Line)

3. **Temperature Monitoring** (AreaChart)
   - Cell, Ambient, Power temperature

4. **SOC & Capacity** (LineChart)
   - State of Charge + Remaining Capacity

5. **Cell Voltage Distribution** (BarChart)
   - Toutes les cellules individuelles

6. **Plus**: Graphiques historiques dans History Data

**Caractéristiques:**
- ⏱️ Mise à jour: **2 secondes**
- 📦 Buffer: **20 points**
- 📱 Responsive
- 🎨 Couleurs thématiques
- 🖱️ Tooltips interactifs

---

## 🌓 Mode sombre

### Toggle facile
Cliquez sur l'icône 🌙 (light) ou ☀️ (dark) en haut à droite

### Persistance
Le choix est sauvegardé dans localStorage

### Palettes

| Élément | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Background | #f5f5f5 | #121212 |
| Paper | #ffffff | #1e1e1e |
| Primary | #2196f3 | #90caf9 |
| Success | #4caf50 | #66bb6a |

---

## 🎨 Interface System Monitor

Reproduction fidèle du logiciel DEVBMSSTUDIOCCUS:

### Layout 3 colonnes

**Colonne gauche:**
- Jauge circulaire SOC (avec gradient CSS)
- MaxCellV, MinCellV, DiffCellV
- MaxCellT

**Colonne centrale:**
- Indicateurs TotalV et TotalCur
- Basic Info (capacités)
- Switch Status Info (FET)
- Alarm Protect Info
- Tables de données détaillées

**Colonne droite:**
- Cell Voltage Info (toutes cellules)
- Device Manufacture Info

---

## 📁 Structure du projet

```
frontend/
├── public/
├── src/
│   ├── AppMain.js                    ← Point d'entrée avec Router
│   ├── index.js                      ← Mis à jour
│   │
│   ├── contexts/
│   │   └── ThemeContext.js           ← Mode sombre
│   │
│   ├── components/
│   │   ├── TabbedSystemView.js       ← Container onglets
│   │   ├── SystemMonitorView.js      ← Onglet 1
│   │   ├── ParameterManagementView.js← Onglet 2
│   │   ├── RealTimeDataView.js       ← Onglet 3
│   │   ├── HistoryDataView.js        ← Onglet 4
│   │   ├── NetworkSettingsView.js    ← Onglet 5
│   │   ├── BatteryPackCard.js        ← Vue cards
│   │   ├── AlarmsWarningsCard.js     ← Vue cards
│   │   ├── CellsChart.js             ← Vue cards
│   │   ├── TemperatureCard.js        ← Vue cards
│   │   └── SystemInfoCard.js         ← Vue cards
│   │
│   ├── hooks/
│   │   └── useBmsData.js             ← Hook données BMS
│   │
│   └── services/
│       └── ...                        ← Services API
│
├── .env                               ← Config build
├── package.json
├── README.md                          ← Ce fichier
├── QUICKSTART.md                      ← Guide rapide
├── INTERFACE_GUIDE.md                 ← Guide complet
├── COMPONENTS_OVERVIEW.md             ← Vue technique
├── NAVIGATION.md                      ← Guide navigation
└── COMMANDES.md                       ← Commandes utiles
```

---

## 🛠️ Technologies utilisées

| Tech | Version | Usage |
|------|---------|-------|
| React | 18.2.0 | Framework UI |
| Material-UI | 5.15.0 | Composants UI |
| Recharts | 2.10.3 | Graphiques |
| React Router | 7.12.0 | Routing |
| Axios | 1.6.2 | HTTP client |
| Day.js | 1.11.10 | Dates |
| STOMP.js | 2.3.3 | WebSocket |

---

## 📚 Documentation

| Fichier | Description |
|---------|-------------|
| [QUICKSTART.md](QUICKSTART.md) | Guide démarrage rapide |
| [INTERFACE_GUIDE.md](INTERFACE_GUIDE.md) | Documentation complète |
| [COMPONENTS_OVERVIEW.md](COMPONENTS_OVERVIEW.md) | Vue technique détaillée |
| [NAVIGATION.md](NAVIGATION.md) | Guide de navigation |
| [COMMANDES.md](COMMANDES.md) | Commandes npm utiles |

---

## 🎯 Données BMS affichées

### Données réelles (depuis le backend)
- ✅ Tension pack et cellules (V)
- ✅ Courant charge/décharge (A)
- ✅ State of Charge - SOC (%)
- ✅ Capacités (Ah)
- ✅ Températures multiples (°C)
- ✅ Alarmes et warnings
- ✅ Informations système
- ✅ États FET

### Structure BmsData
```javascript
{
  deviceId: "SEPLOS-001",
  timestamp: "2026-01-16T21:30:00",
  batteryPack: {
    totalVoltage: 53.16,
    totalCurrent: -3.78,
    soc: 95.0,
    remainingCapacityAh: 275.5,
    totalCapacityAh: 290.0
  },
  cellStatistics: {
    maxVoltage: 3.324,
    minVoltage: 3.319,
    deltaVoltage: 5
  },
  cells: [
    { voltage: 3.322, balancing: false },
    // ... 16 cellules
  ],
  temperatures: { ... },
  systemInfo: { ... },
  alarms: [],
  warnings: []
}
```

---

## ⚡ Performance

### Optimisations appliquées
- ✅ React.useMemo pour le thème
- ✅ Buffer limité (20 points) pour graphiques
- ✅ useEffect cleanup pour intervals
- ✅ Conditional rendering
- ✅ Lazy loading (prêt)

### Métriques
- **Bundle size**: ~500KB (estimé)
- **Update frequency**: 2 secondes
- **Data points**: 20 max par graphique

---

## 🌐 Endpoints

### Development
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- WebSocket: ws://localhost:8080/ws

### MQTT
- Broker: vzbenslimane.serveuttp.com:1883
- Topic: seplos/bms/data

---

## 🧪 Tests

```bash
# Lancer les tests
npm test

# Coverage
npm test -- --coverage
```

---

## 🚢 Déploiement

### Build
```bash
npm run build
```

### Servir localement
```bash
npm install -g serve
serve -s build
```

### Nginx config (exemple)
```nginx
server {
    listen 80;
    server_name bms.example.com;

    root /var/www/bms-frontend/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8080;
    }

    location /ws {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

---

## 🐛 Troubleshooting

### Port 3000 occupé
```bash
PORT=3001 npm start
```

### Erreur de build
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### CORS errors
Vérifiez le proxy dans package.json:
```json
"proxy": "http://localhost:8080"
```

---

## 🤝 Contribution

### Ajouter un nouvel onglet
1. Créer le composant dans `src/components/`
2. L'importer dans `TabbedSystemView.js`
3. L'ajouter au tableau `tabs`

### Modifier le thème
Éditer `src/contexts/ThemeContext.js`

---

## 📝 License

Ce projet fait partie du système Seplos BMS Monitor.

---

## 👨‍💻 Développé avec

- ⚛️ React 18
- 🎨 Material-UI 5
- 📊 Recharts
- 🛣️ React Router
- ☕ Beaucoup de café

---

## 📞 Support

Pour toute question ou problème:
1. Consultez [QUICKSTART.md](QUICKSTART.md)
2. Consultez [INTERFACE_GUIDE.md](INTERFACE_GUIDE.md)
3. Vérifiez [COMMANDES.md](COMMANDES.md)

---

**Développé en janvier 2026**
**Version: 2.0**
**Status: Production Ready ✅**
