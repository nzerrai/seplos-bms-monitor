# Nouveau Modèle de Données BMS

## Architecture

Le nouveau modèle est basé sur **11 classes** modulaires qui représentent les différentes facettes des données BMS reçues via MQTT sous le topic `seplos/bms`.

### Classes du Modèle

1. **SystemData** - Informations système
   - Modèle BMS, firmware, hardware
   - Temps de fonctionnement, cycles
   - Communication (MQTT, CAN, RS485)

2. **CapacityData** - Capacités et état de charge
   - SOC (State of Charge), SOH (State of Health)
   - Capacités: restante, totale, nominale
   - Cycles de charge/décharge
   - Énergie chargée/déchargée

3. **VoltageData** - Tensions
   - Tension totale du pack
   - Statistiques des cellules (min, max, moyenne, différence)

4. **CurrentData** - Courant et puissance
   - Courant actuel, puissance
   - Limites de charge/décharge
   - Mode opératoire (CHARGING, DISCHARGING, IDLE)

5. **TemperatureData** - Températures du pack
   - Températures moyennes des cellules
   - Températures MOSFET
   - Températures environnement

6. **CellsData** - Collection des cellules
   - Configuration (nombre en série/parallèle, chimie)
   - Liste des cellules avec leurs tensions

7. **CellTemperatureData** - Températures individuelles
   - Liste des capteurs de température

8. **PicData** - Protection et alarmes
   - Alarmes (surtension, sous-tension, surcourant, etc.)
   - Avertissements (warnings)

9. **InfoData** - Informations générales
   - État global du système
   - Compteurs d'alarmes

10. **SettingsData** - Paramètres de configuration
    - Limites de protection
    - Configuration de l'équilibrage

11. **FunctionData** - Fonctions et contrôles
    - État des MOSFET
    - Fonctions actives (chauffage, refroidissement)
    - Mode opératoire

### Classe Principale

**BmsSnapshot** - Agrège toutes les données dans un snapshot horodaté

## API REST

### Endpoints disponibles

#### Snapshot complet
```
GET /api/bms/latest/{deviceId}
```
Retourne le snapshot complet avec toutes les données.

#### Sections individuelles
```
GET /api/bms/system/{deviceId}       # Données système
GET /api/bms/capacity/{deviceId}     # Capacités
GET /api/bms/voltage/{deviceId}      # Tensions
GET /api/bms/current/{deviceId}      # Courant
GET /api/bms/temperature/{deviceId}  # Températures
GET /api/bms/cells/{deviceId}        # Cellules
GET /api/bms/cell-temperature/{deviceId}  # Températures cellules
GET /api/bms/pic/{deviceId}          # Protection/Alarmes
GET /api/bms/info/{deviceId}         # Informations
GET /api/bms/settings/{deviceId}     # Paramètres
GET /api/bms/function/{deviceId}     # Fonctions
```

#### Résumé
```
GET /api/bms/summary/{deviceId}
```
Retourne un résumé avec les données essentielles (SOC, tension, courant, température, mode).

#### Historique
```
GET /api/bms/device/{deviceId}                    # Tous les snapshots
GET /api/bms/device/{deviceId}/range?start=...&end=...  # Par plage de dates
GET /api/bms/recent?hours=24                      # Snapshots récents
```

#### Maintenance
```
DELETE /api/bms/cleanup?daysToKeep=30  # Supprime les anciennes données
GET /api/bms/stats/{deviceId}          # Statistiques
```

## Frontend

### Hook React

```javascript
import { useBmsSnapshot } from './hooks/useBmsSnapshot';

function MyComponent() {
  const { snapshot, loading, error } = useBmsSnapshot('SEPLOS-001', 2000);
  
  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;
  
  return (
    <div>
      <h2>SOC: {snapshot.capacityData.soc}%</h2>
      <p>Tension: {snapshot.voltageData.totalVoltage}V</p>
      <p>Courant: {snapshot.currentData.current}A</p>
    </div>
  );
}
```

### Composant Dashboard

Un composant complet `BmsDashboard` est disponible dans `frontend/src/components/BmsDashboard.js`.

## Topics MQTT

Le système écoute les topics MQTT suivants:

- `seplos/bms` - Topic principal pour les données complètes
- `seplos/bms/capacity/total` - Capacité totale du système

## Migration depuis l'ancien modèle

### Anciennes classes supprimées
- ❌ BmsData
- ❌ BatteryPack
- ❌ Cell
- ❌ CellStatistics
- ❌ Temperature
- ❌ Alarms
- ❌ Warnings
- ❌ SystemInfo

### Nouvelles classes
- ✅ BmsSnapshot (classe principale)
- ✅ 11 classes de données spécialisées

### Avantages du nouveau modèle

1. **Modularité** - Chaque aspect des données BMS est isolé
2. **Extensibilité** - Facile d'ajouter de nouveaux types de données
3. **Performance** - Possibilité de requêter uniquement les sections nécessaires
4. **Clarté** - Structure plus claire et alignée sur les topics MQTT
5. **Maintenabilité** - Code plus facile à maintenir et tester

## Test

Exécutez le script de test :

```bash
./test-new-api.sh
```

Cela testera tous les endpoints de l'API avec votre device.
