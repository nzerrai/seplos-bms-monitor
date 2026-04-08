# Refactoring du modèle PicData

## Résumé des changements

Le modèle `PicData` a été refactorisé pour remplacer les `Map<K,V>` par des sous-modèles avec des attributs explicites.

## Structure avant

```java
public class PicData {
    private Map<Integer, Boolean> cellStatusUnder;
    private Map<Integer, Boolean> cellStatusOver;
    private Map<Integer, Boolean> cellStatusEqualization;
    private Map<Integer, Boolean> temperatureStatusUnder;
    private Map<Integer, Boolean> temperatureStatusOver;
    private Map<String, Boolean> warnings;
    private Map<String, Boolean> protections;
    // + attributs individuels pour modes et contrôles
}
```

## Structure après

```java
public class PicData {
    private CellStatus cellStatus;
    private TemperatureStatus temperatureStatus;
    private OperationMode operationMode;
    private Warnings warnings;
    private Protections protections;
    private ControlStatus controlStatus;
}
```

## Nouveaux sous-modèles créés

### 1. CellStatus.java (48 attributs)
**Statuts des 16 cellules**
- `cell1Under` à `cell16Under` : États de sous-tension
- `cell1Over` à `cell16Over` : États de surtension
- `cell1Equalization` à `cell16Equalization` : États d'équilibrage

### 2. TemperatureStatus.java (16 attributs)
**Statuts des 8 capteurs de température**
- `temp1Under` à `temp8Under` : États de sous-température
- `temp1Over` à `temp8Over` : États de sur-température

### 3. OperationMode.java (7 attributs)
**Modes de fonctionnement**
- `discharge` : Mode décharge
- `charge` : Mode charge
- `floatingCharge` : Charge flottante
- `fullCharge` : Charge complète
- `standbyMode` : Mode veille
- `turnOff` : Arrêt
- `reservation` : Réservé

### 4. Warnings.java (19 attributs)
**Alarmes du système**
- `batteryHighVoltageAlarm` : Alarme haute tension batterie
- `cellLowVoltageAlarm` : Alarme basse tension cellule
- `chargeCurrentAlarm` : Alarme courant de charge
- `dischargeCurrentAlarm` : Alarme courant de décharge
- `cellDiffAlarm` : Alarme différence entre cellules
- `socAlarm` : Alarme SOC
- Et 13 autres alarmes de température, tension, etc.

### 5. Protections.java (29 attributs)
**Protections du système**
- `batteryOverVoltageProtection` : Protection surtension batterie
- `cellOverVoltageProtection` : Protection surtension cellule
- `chargeOverCurrentProtection` : Protection surintensité charge
- `dischargeOverCurrentProtection` : Protection surintensité décharge
- `chargeOverTemperatureProtection` : Protection sur-température charge
- `outputShortCircuitProtection` : Protection court-circuit sortie
- `afeFailure` : Défaillance AFE
- `chargeMosfetsFailure` : Défaillance MOSFET charge
- Et 21 autres protections

### 6. ControlStatus.java (7 attributs)
**Statuts des contrôles FET et modules**
- `dischargeFetOn` : FET décharge activé
- `chargeFetOn` : FET charge activé
- `currentLimitingFetOn` : FET limitation courant activé
- `tempRegulateFetOn` : FET régulation température activé
- `equilibriumModuleToOpen` : Module d'équilibrage ouvert
- `staticEquilibriumIndicate` : Indication équilibre statique
- `equalizationTemperatureLimit` : Limite température équilibrage

## Modifications dans MqttRealtimeService

Ajout de méthodes helper pour mapper les données MQTT vers les attributs :

```java
private void setCellStatusUnder(CellStatus cellStatus, int cellIndex, Boolean value)
private void setCellStatusOver(CellStatus cellStatus, int cellIndex, Boolean value)
private void setCellStatusEqualization(CellStatus cellStatus, int cellIndex, Boolean value)
private void setTemperatureStatusUnder(TemperatureStatus tempStatus, int tempIndex, Boolean value)
private void setTemperatureStatusOver(TemperatureStatus tempStatus, int tempIndex, Boolean value)
```

Ces méthodes utilisent des `switch` pour mapper les index (1-16 pour cellules, 1-8 pour températures) vers les attributs correspondants (`cell1Under`, `cell2Under`, etc.).

## Format JSON de l'API

### Avant
```json
{
  "picData": {
    "cellStatusUnder": {"1": false, "2": false, ...},
    "cellStatusOver": {"1": false, "2": false, ...},
    "warnings": {"battery_high_voltage_alarm": false, ...},
    "protections": {"soc_protection": false, ...}
  }
}
```

### Après
```json
{
  "picData": {
    "cellStatus": {
      "cell1Under": false,
      "cell2Under": false,
      ...
      "cell1Over": false,
      ...
      "cell1Equalization": false,
      ...
    },
    "temperatureStatus": {
      "temp1Under": false,
      ...
      "temp1Over": false,
      ...
    },
    "operationMode": {
      "discharge": false,
      "charge": false,
      "standbyMode": true,
      ...
    },
    "warnings": {
      "batteryHighVoltageAlarm": false,
      "cellLowVoltageAlarm": false,
      ...
    },
    "protections": {
      "socProtection": false,
      "chargeOverCurrentProtection": false,
      ...
    },
    "controlStatus": {
      "dischargeFetOn": true,
      "chargeFetOn": true,
      ...
    }
  }
}
```

## Avantages

1. **Typage fort** : Chaque alarme/protection a son propre attribut typé
2. **Documentation** : Les noms d'attributs sont auto-documentés
3. **Validation** : Le compilateur vérifie l'existence des attributs
4. **IDE** : Autocomplétion disponible pour tous les attributs
5. **Maintenance** : Plus facile de suivre quelles alarmes/protections existent
6. **Sérialisation JSON** : Structure claire et hiérarchique

## Fichiers modifiés

- `backend/src/main/java/com/seplos/bms/model/PicData.java` (refactorisé)
- `backend/src/main/java/com/seplos/bms/mqtt/MqttRealtimeService.java` (logique de mapping mise à jour)

## Fichiers créés

- `backend/src/main/java/com/seplos/bms/model/CellStatus.java`
- `backend/src/main/java/com/seplos/bms/model/TemperatureStatus.java`
- `backend/src/main/java/com/seplos/bms/model/OperationMode.java`
- `backend/src/main/java/com/seplos/bms/model/Warnings.java`
- `backend/src/main/java/com/seplos/bms/model/Protections.java`
- `backend/src/main/java/com/seplos/bms/model/ControlStatus.java`

## Tests

✅ Compilation réussie
✅ Backend démarré sans erreur
✅ API retourne la nouvelle structure JSON
✅ Toutes les données MQTT sont correctement mappées
✅ Les 19 warnings sont présents
✅ Les 29 protections sont présentes
✅ Les 48 statuts de cellules sont présents
✅ Les 16 statuts de température sont présents

## Commandes de test

```bash
# Vérifier la structure globale
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData | keys'

# Vérifier les cellules
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData.cellStatus'

# Vérifier les températures
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData.temperatureStatus'

# Vérifier les warnings
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData.warnings'

# Vérifier les protections
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData.protections'

# Vérifier les contrôles
curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.picData.controlStatus'
```
