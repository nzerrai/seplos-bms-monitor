# 🚀 Interface Ultra Moderne - SEPLOS BMS PRO

## 🎨 Vue d'ensemble

Une interface de monitoring BMS **futuriste et immersive** inspirée des dashboards Tesla et gaming, avec un design dark mode cyberpunk utilisant des dégradés néon cyan/magenta.

## 🌟 Caractéristiques

### Thème Dark Mode Premium
- **Couleurs principales**: Cyan (#00d9ff) et Magenta (#ff00ff)
- **Fond**: Gradient sombre (#0a0e27 → #141b3d)
- **Effets**: Backdrop blur, glassmorphism, animations fluides
- **Typographie**: Inter, police moderne et lisible

### Architecture Modulaire
6 vues spécialisées accessibles via navigation latérale animée :

---

## 📊 1. Dashboard Principal (MainDashboard)

**Vue d'ensemble immersive avec visualisations en temps réel**

### Composants :
- **Jauge SOC circulaire** (react-gauge-chart)
  - Gradient de couleurs (rouge → orange → vert)
  - Animation de l'aiguille
  - Affichage du pourcentage en grand format
  
- **Cartes de statistiques animées** (StatCard)
  - Voltage du pack avec barre de progression
  - Courant avec icône animée
  - Puissance instantanée
  - Température moyenne
  - Chaque carte avec gradient de couleur unique et icône flottante en arrière-plan

- **Grille de cellules interactive**
  - Chaque cellule représentée par une carte colorée selon la tension
  - Indicateur de balancement pulsant (point bleu clignotant)
  - Animation hover avec zoom
  - Code couleur : Vert (>3.30V), Orange (3.20-3.30V), Rouge (<3.20V)

- **En-tête dynamique**
  - Nom du device
  - Horodatage en temps réel
  - Badge de statut de connexion

### Technologies :
- Material-UI avec customisation avancée
- Framer Motion pour animations
- GaugeChart pour jauge SOC
- Hooks personnalisés (useBmsSnapshot)

---

## 🧊 2. Visualisation 3D des Cellules (CellVisualization3D)

**Représentation 3D des cellules avec rotation et heatmap**

### Fonctionnalités :
- **Vue 3D en CSS**
  - Perspective 3D avec rotation automatique (360° en 20s)
  - Transform 3D sur chaque cellule (translateZ selon la ligne)
  - Ombres portées dynamiques
  
- **3 Modes d'affichage** (ToggleButtonGroup)
  1. **Voltage** : Code couleur selon tension (vert/orange/rouge)
  2. **Temperature** : Code couleur selon température des sondes
  3. **Balancing** : Cyan pour cellules en équilibrage, gris pour inactives

- **Interaction**
  - Hover : Zoom 1.2x + translation Z 50px
  - Animation d'apparition en cascade (délai 0.05s par cellule)
  - Rotation initiale de -180° à 0° avec effet spring

- **Légende dynamique**
  - Affichage des seuils selon le mode sélectionné
  - Carrés de couleurs avec explications

### Technologies :
- CSS 3D Transforms (transformStyle: preserve-3d)
- Framer Motion pour animations complexes
- Material-UI Toggle Buttons

---

## 📈 3. Monitoring Live (LiveMonitoring)

**Graphiques temps réel avec historique de 30 secondes**

### Graphiques :
1. **Voltage & Current** (double axe Y)
   - Voltage (axe gauche, cyan)
   - Current (axe droit, magenta)
   
2. **Power** (zone remplie verte)
   
3. **SOC** (zone remplie orange)
   - Domaine fixe 0-100%
   
4. **Temperature** (ligne rouge avec points)
   - Épaisseur 3px, points de 4px

### Modes d'affichage :
- **Line Chart** : Lignes continues
- **Area Chart** : Zones remplies avec opacité
- **Bar Chart** : Barres verticales

### Tooltip personnalisé :
- Paper avec bordure cyan
- Affichage de toutes les valeurs avec unités
- Horodatage

### Données :
- Mise à jour automatique toutes les 2 secondes
- Historique limité à 30 points
- Auto-scroll horizontal

### Technologies :
- Recharts (LineChart, AreaChart, BarChart)
- Hook useEffect pour accumulation des données
- ResponsiveContainer pour adaptation responsive

---

## ⚠️ 4. Centre d'Alertes (AlarmCenter)

**Monitoring des alarmes et warnings avec timeline**

### Vue d'ensemble :
- **4 Cartes de résumé**
  1. Alarmes actives (rouge)
  2. Warnings actifs (orange)
  3. Total événements (vert)
  4. Statut système (cyan) : NORMAL / CRITICAL

### Alertes critiques :
- Alert Material-UI avec severity="error"
- AnimatePresence pour animations d'entrée/sortie
- Horodatage pour chaque alerte

### Timeline des événements :
- Material-UI Timeline avec position alternée
- TimelineDot coloré selon la sévérité
- Connecteurs entre les événements
- Affichage des 20 derniers événements
- Chaque événement dans un Paper avec gradient

### Détection automatique :
- Scan de l'objet `snapshot.pic`
- Distinction alarme/warning selon le nom de la clé
- Historique conservé (50 derniers items)
- Mise à jour du badge de l'AppBar

### État vide :
- Icône CheckCircle verte
- Message "No Events"
- "System is operating normally"

### Technologies :
- Material-UI Timeline
- Framer Motion AnimatePresence
- useEffect pour détection des alarmes

---

## 📊 5. Analytics Avancées (AdvancedAnalytics)

**Analyse de performance et santé du système**

### Métriques clés (4 cartes) :
1. **State of Health** (SOH) - Vert
2. **Total Cycles** - Cyan
3. **Energy Charged** (kWh) - Magenta
4. **Energy Discharged** (kWh) - Orange

### Graphiques d'analyse :

#### Radar Chart - Health Score
- 5 métriques : SOH, Cell Balance, Temperature, Voltage, Cycles
- Domaine 0-100 pour toutes les métriques
- Remplissage cyan avec opacité 0.6

#### Pie Chart - Capacity Distribution
- 2 segments : Used (rouge), Available (vert)
- Labels avec pourcentages
- Légende sous le graphique

### Statistiques des cellules :
- **Max Voltage** avec barre verte
- **Min Voltage** avec barre orange
- **Average Voltage** avec barre cyan
- **Balancing Active** avec barre magenta
- Chaque stat avec LinearProgress coloré

### Indicateurs de performance :
- Efficiency : 95%
- Balance Quality : 88%
- Thermal Management : 92%
- Barres de progression avec hauteur 10px et bordure arrondie

### Technologies :
- Recharts (RadarChart, PieChart)
- Calculs statistiques sur les cellules
- Material-UI LinearProgress

---

## 🎮 6. Centre de Contrôle (ControlCenter)

**Contrôle en temps réel des fonctions BMS**

### Contrôles MOSFET :
- **Switch Charge FET** avec icône TrendingUp
- **Switch Discharge FET** avec icône TrendingDown
- Indicateurs de statut avec LED pulsantes
- Code couleur : Vert (ON), Rouge (OFF)

### Contrôle d'équilibrage :
- Switch Enable Balancing
- Affichage du seuil de balancement
- Box avec fond foncé pour le statut
- Note : Mode automatique selon le seuil

### Limites de courant :
- **Slider 0-100A** avec marques à 0, 50, 100A
- Couleur verte
- Thumb de 20x20px
- Affichage du courant de charge/décharge actuel
- Bouton "Apply Settings"

### Gestion thermique :
- Switch Heating
- Switch Cooling
- Affichage des limites de température (min/max)
- Couleurs : Warning (chauffage), Info (refroidissement)

### Statut système :
- **4 Chips** : Operating Mode, Charge Enabled, Discharge Enabled, Current Mode
- Couleurs selon l'état
- Centré avec typography

### Feedback utilisateur :
- Alert "success" temporaire (3 secondes)
- Animation d'apparition/disparition
- Confirmation pour chaque action

### Technologies :
- Material-UI Switch, Slider, Chip
- Hook useState pour état local
- Animation Framer Motion

---

## 🎨 Design System

### Palette de couleurs :
```javascript
primary: {
  main: '#00d9ff',    // Cyan électrique
  light: '#5dffff',   // Cyan clair
  dark: '#00a7cc',    // Cyan foncé
}
secondary: {
  main: '#ff00ff',    // Magenta
  light: '#ff5dff',   // Magenta clair
  dark: '#cc00cc',    // Magenta foncé
}
success: '#00ff88',   // Vert néon
warning: '#ffaa00',   // Orange
error: '#ff3366',     // Rouge
background: {
  default: '#0a0e27', // Bleu marine très foncé
  paper: '#141b3d',   // Bleu marine foncé
}
```

### Effets visuels :
- **Glassmorphism** : backdrop-filter: blur(10px)
- **Gradients** : linear-gradient avec alpha pour profondeur
- **Borders néon** : 1px solid rgba(0,217,255,0.2)
- **Shadows** : box-shadow avec glow pour éléments importants
- **Animations** : transitions smooth 0.3-0.6s

### Animations Framer Motion :
```javascript
// Fade in from bottom
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}

// Scale in
initial={{ scale: 0.9, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}

// Rotation continue
animate={{ rotateY: [0, 360] }}
transition={{ duration: 20, repeat: Infinity }}
```

---

## 🏗️ Architecture Technique

### Structure des fichiers :
```
frontend/src/
├── App.js (Navigation principale + Drawer)
└── components/modern/
    ├── MainDashboard.js
    ├── CellVisualization3D.js
    ├── LiveMonitoring.js
    ├── AlarmCenter.js
    ├── AdvancedAnalytics.js
    └── ControlCenter.js
```

### Hooks personnalisés :
- **useBmsSnapshot(deviceId)** : Données complètes du snapshot
- **useBmsSummary(deviceId)** : Résumé (SOC, voltage, current, temp, mode)
- **useBmsSection(deviceId, section)** : Section spécifique

### Props communes :
- `onAlarmCountChange` : Callback pour mettre à jour le badge d'alarmes

### Dépendances :
```json
{
  "framer-motion": "^11.x",          // Animations
  "react-gauge-chart": "^0.4.x",     // Jauge SOC
  "@mui/material": "^5.15.0",        // UI Components
  "@mui/icons-material": "^5.15.0",  // Icônes
  "recharts": "^2.10.3"              // Graphiques
}
```

---

## 🚀 Démarrage

### Backend (port 8081) :
```bash
cd backend
mvn spring-boot:run
```

### Frontend (port 3000) :
```bash
cd frontend
npm start
```

### Injection de données de test :
```bash
curl -X POST http://localhost:8081/api/bms/test-data \
  -H "Content-Type: application/json" \
  -d @mqtt-test-data.json
```

### URLs :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8081
- **API Summary** : http://localhost:8081/api/bms/summary/SEPLOS-001
- **API Latest** : http://localhost:8081/api/bms/latest/SEPLOS-001

---

## 📱 Navigation

### Menu principal (Drawer) :
1. 🎛️ **Dashboard** - Vue d'ensemble
2. 🧊 **3D Cells** - Visualisation 3D
3. 📈 **Live Monitoring** - Graphiques temps réel
4. ⚠️ **Alarm Center** - Centre d'alertes
5. 📊 **Analytics** - Analyses avancées
6. 🎮 **Control Center** - Contrôles

### AppBar :
- Logo "SEPLOS BMS **PRO**" (PRO en cyan)
- Badge d'alarmes (rouge si actif)
- Bouton menu pour ouvrir le Drawer

---

## ✨ Points forts

1. **Design ultra moderne** : Dark mode cyberpunk avec néons cyan/magenta
2. **Animations fluides** : Framer Motion partout pour une expérience premium
3. **3D CSS** : Visualisation 3D sans WebGL, compatible tous navigateurs
4. **Temps réel** : Mise à jour automatique toutes les 2 secondes
5. **Responsive** : Grid Material-UI s'adapte à tous les écrans
6. **Modularité** : 6 vues spécialisées, chacune dans son fichier
7. **Performance** : Optimisations React (hooks, memo, lazy loading potentiel)
8. **Feedback visuel** : Toutes les actions ont un retour visuel
9. **Accessibilité** : Couleurs contrastées, icônes explicites
10. **Extensibilité** : Architecture prête pour de nouvelles fonctionnalités

---

## 🎯 Prochaines étapes possibles

- [ ] WebSocket pour push temps réel (actuellement polling)
- [ ] Export PDF des rapports
- [ ] Historique sur 24h/7j/30j
- [ ] Comparaison de périodes
- [ ] Alertes par email/SMS
- [ ] Mode maintenance avec logs détaillés
- [ ] Configuration des seuils via UI
- [ ] Multi-device simultané
- [ ] Dark/Light mode toggle
- [ ] Personnalisation des couleurs

---

## 📝 Notes

- Tous les composants utilisent le hook `useBmsSnapshot` pour récupérer les données
- Le backend doit être démarré avant le frontend
- Les warnings ESLint sont normaux (variables inutilisées dans anciens composants)
- La 3D utilise CSS Transforms, pas WebGL, pour compatibilité maximale
- Le gauge nécessite `react-gauge-chart` installé via npm

---

**Créé pour SEPLOS BMS Monitor v2.0**  
*Interface ultra moderne inspirée Tesla/Gaming*  
🚀 Propulsé par React 18 + Material-UI 5 + Framer Motion
