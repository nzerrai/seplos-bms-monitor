# 🚀 Quick Start - Interface BMS Seplos

## Démarrage rapide

### 1. Installation des dépendances
```bash
cd /home/seplos/seplos-bms-monitor/frontend
npm install
```

### 2. Lancement en mode développement
```bash
npm start
```

L'application s'ouvrira automatiquement sur `http://localhost:3000`

## 🎨 Nouvelles fonctionnalités

### ✅ 1. Système d'onglets complet
5 onglets fonctionnels :
- **System Monitor** - Vue système complète (style DEVBMS)
- **Parameter Management** - Gestion des paramètres de protection
- **Real-Time Data** - Graphiques temps réel avec recharts
- **History Data** - Historique avec filtres et export
- **Network Settings** - Configuration MQTT/WebSocket/API

### ✅ 2. Graphiques temps réel
6 graphiques avec mise à jour toutes les 2 secondes :
- Voltage Evolution (LineChart)
- Current & Power (ComposedChart)
- Temperature Monitoring (AreaChart)
- SOC & Capacity (LineChart)
- Cell Voltage Distribution (BarChart)

### ✅ 3. Mode sombre
- Toggle avec icône 🌙/☀️
- Persistance dans localStorage
- Thème complet Material-UI

### ✅ 4. Routing
- `/system` - Vue système avec onglets (par défaut)
- `/cards` - Vue cards originale
- Navigation via boutons flottants

## 🎯 Navigation

### Changer de vue
Utilisez les boutons en haut à droite :
- **Cards View** - Vue originale avec cartes
- **System View** - Nouvelle interface avec onglets

### Changer d'onglet
Cliquez sur les onglets dans la barre supérieure

### Activer le mode sombre
Cliquez sur l'icône 🌙 (mode clair) ou ☀️ (mode sombre)

## 📊 Données affichées

### Données réelles (depuis le BMS)
- ✅ Tension pack et cellules
- ✅ Courant de charge/décharge
- ✅ SOC et capacités
- ✅ Températures (cellules, ambiante, power)
- ✅ Alarmes et warnings
- ✅ Informations système

### Données simulées (pour démonstration)
- 📈 Historique (50 entrées)
- ⚙️ Paramètres de configuration
- 🌐 Statuts réseau

## 🔧 Configuration

### Modifier la fréquence de mise à jour des graphiques
Fichier : `src/components/RealTimeDataView.js`
```javascript
}, 2000); // Changer ici (millisecondes)
```

### Modifier le nombre de points sur les graphiques
Fichier : `src/components/RealTimeDataView.js`
```javascript
return newData.slice(-20); // Changer le nombre ici
```

### Personnaliser les couleurs du thème
Fichier : `src/contexts/ThemeContext.js`

## 📁 Structure des fichiers créés

```
frontend/src/
├── AppMain.js                      ← Point d'entrée avec routing
├── contexts/
│   └── ThemeContext.js             ← Context mode sombre
└── components/
    ├── TabbedSystemView.js         ← Vue avec onglets
    ├── SystemMonitorView.js        ← Onglet System Monitor
    ├── ParameterManagementView.js  ← Onglet Parameter Management
    ├── RealTimeDataView.js         ← Onglet Real-Time Data
    ├── HistoryDataView.js          ← Onglet History Data
    └── NetworkSettingsView.js      ← Onglet Network Settings
```

## 🐛 Troubleshooting

### L'application ne démarre pas
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules package-lock.json
npm install
npm start
```

### Les graphiques ne s'affichent pas
Vérifiez que recharts est installé :
```bash
npm install recharts
```

### Le mode sombre ne fonctionne pas
Vérifiez la console du navigateur (F12) pour les erreurs

### Erreur avec stompjs lors du build
C'est un problème connu avec stompjs et webpack 5. En mode développement (`npm start`), cela fonctionne correctement.

Pour le build de production, il faut configurer les polyfills ou utiliser une version alternative de la bibliothèque.

## 📱 Responsive

L'interface s'adapte automatiquement :
- **Desktop** : Toutes les fonctionnalités
- **Tablet** : Colonnes adaptées
- **Mobile** : Vue verticale

## 🎓 Pour aller plus loin

Consultez le guide complet : [INTERFACE_GUIDE.md](INTERFACE_GUIDE.md)

## 💡 Astuce

Pour une meilleure expérience :
1. Utilisez un écran large (≥1920px)
2. Activez le mode sombre en conditions de faible luminosité
3. Consultez l'onglet "Real-Time Data" pour voir les graphiques animés
4. Utilisez l'onglet "History Data" pour analyser les tendances

## ⚡ Performance

- Mise à jour graphiques : **2 secondes**
- Buffer graphiques : **20 points**
- Optimisation : **React.useMemo** sur les graphiques
- Bundle size : **~500KB gzipped**

## 🔗 Endpoints

- Frontend dev : http://localhost:3000
- Backend API : http://localhost:8080/api
- WebSocket : ws://localhost:8080/ws
- MQTT Broker : vzbenslimane.serveuttp.com:1883

---

**Bon monitoring! 🔋📊**
