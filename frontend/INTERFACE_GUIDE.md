# Guide de l'Interface Seplos BMS Monitor

## Vue d'ensemble

Le système dispose maintenant de **deux interfaces complètes** avec support du **mode sombre** et **navigation par routing**.

## Accès aux vues

### Vue Système (System View) - `/system`
Interface inspirée du logiciel DEVBMSSTUDIOCCUS avec 5 onglets fonctionnels :

1. **System Monitor** - Surveillance système complète
2. **Parameter Management** - Gestion des paramètres de protection
3. **Real-Time Data** - Graphiques temps réel
4. **History Data** - Historique et analyse
5. **Network Settings** - Configuration réseau

### Vue Cards (Cards View) - `/cards`
Interface originale avec cartes Material-UI :
- Battery Pack Card
- Alarms & Warnings Card
- Cells Chart
- Temperature Card
- System Info Card

## Fonctionnalités

### 1. Système d'onglets complet

#### System Monitor
- Jauge circulaire SOC avec pourcentage
- Statistiques cellules (MaxCellV, MinCellV, DiffCellV, MaxCellT)
- Indicateurs TotalV et TotalCur
- Informations basiques (capacités)
- Switch Status Info (FET états)
- Alarm Protect Info
- Tables détaillées de paramètres
- Cell Voltage Info (toutes les cellules)
- Device Manufacture Info

#### Parameter Management
- Paramètres de tension (Over/Under Voltage Protection)
- Paramètres de courant (Charge/Discharge Over Current)
- Paramètres de température (Over/Under Temperature)
- Paramètres d'équilibrage (Balance Start Voltage, Voltage Difference)
- Validation min/max pour chaque paramètre
- Export/Import de configuration
- Boutons Save/Reset

#### Real-Time Data
**4 cartes de statistiques en direct :**
- SOC (%)
- Voltage (V)
- Current (A)
- Temperature (°C)

**6 graphiques temps réel (mise à jour toutes les 2s) :**
1. **Voltage Evolution** - LineChart avec Pack Voltage, Max Cell, Min Cell
2. **Current & Power** - ComposedChart avec Current (Bar) et Power (Line)
3. **Temperature Monitoring** - AreaChart avec Cell, Ambient, Power temp
4. **SOC & Capacity** - LineChart avec SOC et Capacity
5. **Cell Voltage Distribution** - BarChart de toutes les cellules

Utilise **Recharts** avec :
- CartesianGrid
- XAxis/YAxis configurables
- Tooltips
- Legends
- Couleurs différenciées par métrique

#### History Data
**Mode Table :**
- Tableau paginé (5/10/25/50 lignes)
- Colonnes : Timestamp, Voltage, Current, SOC, Temperature, Max/Min Cell V, Alarms
- Export CSV/Excel
- Génération de rapports

**Mode Chart :**
- Graphique Voltage & Current History
- Graphique SOC History
- Graphique Temperature History

**Filtres de recherche :**
- DateTimePicker start/end avec @mui/x-date-pickers
- Data Type filter (All/Voltage/Current/Temperature/Alarms)
- View Mode switch (Table/Chart)

#### Network Settings
**4 cartes de statut de connexion :**
- MQTT Broker (avec test de connexion)
- WebSocket (avec test de connexion)
- REST API (avec test de connexion)
- Network (avec test de connexion)

**Configuration MQTT complète :**
- Broker address, port, QoS
- Username/password
- Topic, Client ID
- Retain Messages, Clean Session

**Configuration WebSocket :**
- Port, Path
- Endpoint preview

**Configuration REST API :**
- Port, Base Path
- CORS enable/disable
- Endpoint preview

**Configuration réseau :**
- Static IP / DHCP toggle
- IP Address, Subnet, Gateway
- DNS primaire/secondaire

### 2. Graphiques temps réel

Utilise **Recharts 2.10.3** :

**Types de graphiques :**
- LineChart - Courbes temps réel
- AreaChart - Zones empilées
- BarChart - Barres de distribution
- ComposedChart - Combinaison Bar + Line

**Fonctionnalités :**
- Mise à jour automatique toutes les 2 secondes
- Buffer de 20 points de données
- ResponsiveContainer pour adaptation mobile
- Axes Y multiples (left/right) pour différentes unités
- Tooltips interactifs
- Legends cliquables
- Couleurs thématiques

**Métriques suivies :**
- Tension pack et cellules (V)
- Courant et puissance (A, kW)
- Températures multiples (°C)
- SOC et capacité (%, Ah)
- Distribution cellules

### 3. Mode sombre

**Implémentation :**
- Context API React (`ThemeContext.js`)
- Persistance dans localStorage
- Toggle via icône Brightness4/Brightness7
- Transition fluide entre thèmes

**Palettes personnalisées :**

**Light Mode :**
- Background: #f5f5f5
- Paper: #ffffff
- Primary: #2196f3
- Success: #4caf50
- Warning: #ff9800
- Error: #f44336

**Dark Mode :**
- Background: #121212
- Paper: #1e1e1e
- Primary: #90caf9
- Success: #66bb6a
- Warning: #ffa726
- Error: #ef5350

**Composants stylisés :**
- Papers sans backgroundImage
- Chips avec fontWeight 500
- Buttons sans textTransform
- Typography avec weights adaptés

### 4. Routing et navigation

**React Router DOM 7.12.0 :**

**Routes disponibles :**
- `/` - Redirige vers `/system`
- `/system` - Vue système avec onglets
- `/cards` - Vue cards originale

**Navigation :**
- Bouton flottant en haut à droite
- "Cards View" - Vue originale
- "System View" - Nouvelle interface

**Features :**
- Navigation sans rechargement (SPA)
- Préservation de l'état
- URLs bookmarkables
- Browser history support

## Architecture technique

### Structure des fichiers
```
frontend/src/
├── AppMain.js                     # Point d'entrée avec routing
├── contexts/
│   └── ThemeContext.js            # Context mode sombre
├── components/
│   ├── TabbedSystemView.js        # Vue principale avec onglets
│   ├── SystemMonitorView.js       # Onglet System Monitor
│   ├── ParameterManagementView.js # Onglet Parameter Management
│   ├── RealTimeDataView.js        # Onglet Real-Time Data
│   ├── HistoryDataView.js         # Onglet History Data
│   └── NetworkSettingsView.js     # Onglet Network Settings
└── hooks/
    └── useBmsData.js              # Hook pour données BMS
```

### Dépendances ajoutées
```json
{
  "react-router-dom": "^7.12.0",      // Routing
  "@mui/x-date-pickers": "^7.x.x",    // DateTimePicker
  "recharts": "^2.10.3"               // Graphiques (déjà présent)
}
```

### État global
- **ThemeContext** - Mode clair/sombre
- **useBmsData** - Données BMS en temps réel
- **useState local** - État des onglets et filtres

## Utilisation

### Démarrage
```bash
cd frontend
npm install
npm start
```

### Navigation
1. Par défaut, l'app démarre sur `/system`
2. Cliquez sur "Cards View" pour la vue originale
3. Cliquez sur "System View" pour revenir

### Mode sombre
Cliquez sur l'icône 🌙/☀️ en haut à droite

### Changement d'onglet
Cliquez sur les onglets dans la barre supérieure :
- System Monitor
- Parameter Management
- Real-Time Data
- History Data
- Network Settings

## Données affichées

### Données réelles du BMS
- Tension pack et cellules
- Courant charge/décharge
- SOC et capacités
- Températures multiples
- Alarmes et warnings
- Infos système

### Données simulées (pour démo)
- Historique (50 entrées)
- Paramètres de configuration
- Statuts de connexion réseau

## Personnalisation

### Modifier les couleurs du thème
Éditez `/src/contexts/ThemeContext.js`

### Ajouter un onglet
1. Créez le composant dans `/src/components/`
2. Ajoutez-le dans le tableau `tabs` de `TabbedSystemView.js`
3. Importez le composant nécessaire

### Modifier la fréquence de mise à jour
Dans `RealTimeDataView.js`, ligne 22 :
```javascript
}, 2000); // Modifier ici (en millisecondes)
```

## Performance

- **Bundle optimisé** avec code splitting
- **Lazy loading** des composants lourds possible
- **Memoization** avec React.useMemo pour les graphiques
- **Throttling** des mises à jour graphiques
- **Buffer limité** à 20 points pour éviter surcharge mémoire

## Compatibilité

- React 18.2.0
- Material-UI 5.15.0
- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Responsive design (desktop, tablet, mobile)

## Troubleshooting

### Les graphiques ne s'affichent pas
Vérifiez que recharts est installé :
```bash
npm install recharts
```

### Le mode sombre ne persiste pas
Vérifiez localStorage dans DevTools

### Les onglets ne changent pas
Vérifiez la console pour les erreurs d'import

### DatePicker ne fonctionne pas
Assurez-vous que @mui/x-date-pickers est installé :
```bash
npm install @mui/x-date-pickers
```

## Améliorations futures possibles

- Persistence des paramètres modifiés
- Export/Import réel de configuration
- Connexion MQTT réelle depuis l'UI
- Notifications push pour les alarmes
- Multi-langue (i18n)
- WebSocket temps réel pour les graphiques
- PWA (Progressive Web App)
- Tests unitaires et E2E
