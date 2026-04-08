# Synchronisation IHM - Nouvelles APIs

## Résumé des Modifications

L'interface utilisateur (IHM) a été mise à jour pour fonctionner avec la nouvelle structure des APIs basées sur les topics MQTT.

## Changements Effectués

### 1. Nouveaux Composants Créés (Version V2)

Tous les composants ont été mis à jour pour utiliser la nouvelle structure de données `snapshot` au lieu de l'ancienne structure `bmsData`:

- **BatteryPackCard.v2.js** - Affiche les informations de la batterie (SOC, SOH, tension, courant, puissance)
- **TemperatureCard.v2.js** - Affiche les températures des capteurs
- **SystemInfoCard.v2.js** - Affiche les informations système et BMS
- **AlarmsWarningsCard.v2.js** - Affiche les alarmes et avertissements
- **CellsChart.v2.js** - Affiche le graphique des tensions des cellules

### 2. Hook Mis à Jour

Le hook `useBmsSnapshot` est maintenant utilisé dans **AppMain.js** au lieu de `useBmsDataWithRefresh`:
- Fréquence de rafraîchissement: 2 secondes (alignée avec le service MQTT en temps réel)
- Retourne un objet `snapshot` avec la nouvelle structure

### 3. Nouvelle Structure de Données

#### Ancien Format (bmsData)
```javascript
{
  batteryPack: { soc, totalVoltage, current, power, ... },
  cellStatistics: { ... },
  temperatures: [ ... ],
  systemInfo: { ... }
}
```

#### Nouveau Format (snapshot)
```javascript
{
  deviceId: "SEPLOS-001",
  timestamp: "2026-01-17T...",
  systemData: {
    batteryVoltage: 53.78,
    current: 8.09,
    soc: 89.3,
    soh: 99.9,
    cycle: 5
  },
  capacityData: {
    remaining: 258.97,
    total: 290.0,
    totalDischarge: 1370.0
  },
  voltageData: {
    averageCell: 3.361,
    maxCell: 3.364,
    minCell: 3.36
  },
  currentData: {
    maxDischarge: 180,
    maxCharge: 180
  },
  temperatureData: {
    averageCell: 12.1,
    maxCell: 12.2,
    minCell: 12.0
  },
  cellsData: {
    cellVoltages: {
      "1": 3.36,
      "2": 3.36,
      ...
    }
  },
  cellTemperatureData: {
    cellTemperatures: {
      "1": 12.0,
      "2": 12.1,
      ...
    }
  },
  picData: {
    charge: true,
    discharge: true,
    balancing: false,
    warnings: {},
    protections: {}
  },
  infoData: {
    model: "SEPLOS",
    serialNumber: "...",
    chemistry: "LiFePO4",
    ...
  },
  settingsData: {
    cellsInSeries: 16,
    nominalVoltage: 51.2,
    nominalCapacity: 280,
    ...
  }
}
```

## Mapping des Données

| Ancien Chemin | Nouveau Chemin |
|---------------|----------------|
| `batteryPack.soc` | `systemData.soc` |
| `batteryPack.totalVoltage` | `systemData.batteryVoltage` |
| `batteryPack.current` | `systemData.current` |
| `batteryPack.power` | `systemData.batteryVoltage * systemData.current` (calculé) |
| `batteryPack.remainingCapacity` | `capacityData.remaining` |
| `batteryPack.totalCapacity` | `capacityData.total` |
| `cellStatistics.maxCellVoltage` | `voltageData.maxCell * 1000` (en mV) |
| `cellStatistics.minCellVoltage` | `voltageData.minCell * 1000` (en mV) |
| `cellStatistics.maxTemperature` | `temperatureData.maxCell` |
| `cellStatistics.minTemperature` | `temperatureData.minCell` |
| `temperatures[i].value` | `cellTemperatureData.cellTemperatures[i]` |
| `cells[i].voltage` | `cellsData.cellVoltages[i]` |
| `alarms` | `picData.protections` (Map<String, Boolean>) |
| `warnings` | `picData.warnings` (Map<String, Boolean>) |

## Test de l'Interface

### 1. Démarrer le Backend
```bash
cd /home/seplos/seplos-bms-monitor/backend
mvn spring-boot:run
```

### 2. Démarrer le Frontend
```bash
cd /home/seplos/seplos-bms-monitor/frontend
npm start
```

### 3. Accéder à l'Interface
- **Vue Cards**: http://localhost:3000/cards
- **Vue System**: http://localhost:3000/system
- **Vue V2 (Modern)**: http://localhost:3000/v2 (par défaut)

## Vérification du Fonctionnement

### Backend
```bash
# Vérifier que l'API retourne les bonnes données
curl http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.'
```

### Frontend
1. Ouvrir http://localhost:3000/cards
2. Vérifier que toutes les cartes affichent des données:
   - ✅ Pack de Batteries (SOC, tension, courant, puissance)
   - ✅ Alarmes et Avertissements
   - ✅ Graphique des Cellules
   - ✅ Températures
   - ✅ Informations Système

## Fréquence de Rafraîchissement

- **Backend MQTT**: Agrégation des données toutes les **1 seconde**
- **Frontend**: Rafraîchissement de l'API toutes les **2 secondes**
- **WebSocket**: Mise à jour en temps réel (si activé)

## Compilation

Le frontend compile avec succès:
```
✅ Build successful
⚠️  Quelques avertissements ESLint (imports non utilisés) - sans impact
```

## Prochaines Étapes (Optionnel)

1. **Nettoyer les imports non utilisés** dans AppMain.js et les composants V2
2. **Tester la vue V2 (Modern)** pour s'assurer qu'elle fonctionne aussi
3. **Mettre à jour TabbedSystemView** si nécessaire
4. **Activer le WebSocket** pour des mises à jour encore plus réactives

## Notes Importantes

- Les anciens composants (sans .v2) sont toujours présents mais ne sont plus utilisés
- Le système utilise maintenant **directement MQTT** au lieu de fichiers JSON
- Toutes les données sont stockées en base H2 avec sérialisation JSON
- La fréquence d'1 seconde permet un monitoring temps réel très réactif
