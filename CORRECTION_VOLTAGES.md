# ✅ Correction des voltages des cellules

## Problème identifié

Les voltages des cellules s'affichaient avec de gros chiffres (ex: 3322.000 V) au lieu de 3.322 V.

## Cause

Le modèle backend `Cell` stocke les données dans deux champs :
- `voltage` : en **millivolts (mV)** - ex: 3322.0
- `voltageInVolts` : en **volts (V)** - ex: 3.322

Le frontend utilisait le mauvais champ (`voltage` au lieu de `voltageInVolts`).

## Corrections appliquées

### 1. SystemMonitorView.js (Cell Voltage Info)

**Avant :**
```javascript
<TableCell>{cell.voltage?.toFixed(3) || '3.322'} V</TableCell>
```

**Après :**
```javascript
const voltageInV = cell.voltageInVolts ||
                  (cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage) ||
                  3.322;
<TableCell>{voltageInV.toFixed(3)} V</TableCell>
```

### 2. RealTimeDataView.js (Cell Voltage Distribution)

**Avant :**
```javascript
voltage: cell.voltage || 3.32
```

**Après :**
```javascript
const voltageInV = cell.voltageInVolts ||
                  (cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage) ||
                  3.32;
```

### 3. CellStatistics (MaxCellV, MinCellV)

**Avant :**
```javascript
const maxCellVoltage = cellStatistics.maxVoltage || 0;
```

**Après :**
```javascript
const maxCellVoltage = cellStatistics.maxCellVoltage
  ? (cellStatistics.maxCellVoltage > 100 ? cellStatistics.maxCellVoltage / 1000 : cellStatistics.maxCellVoltage)
  : 0;
```

Aussi corrigé pour `minCellVoltage` et adaptation de `cellVoltageDifference`.

## Logique de conversion

La conversion automatique détecte si la valeur est en mV ou en V :

```javascript
// Si voltage > 100, c'est probablement en mV → diviser par 1000
// Sinon, c'est déjà en V → utiliser tel quel
const voltageInV = voltage > 100 ? voltage / 1000 : voltage;
```

## Fichiers modifiés

1. ✅ `frontend/src/components/SystemMonitorView.js`
   - Cell Voltage Info table (ligne ~450)
   - MaxCellV, MinCellV, DiffCellV stats (ligne ~50)

2. ✅ `frontend/src/components/RealTimeDataView.js`
   - Cell Voltage Distribution graph (ligne ~255)

3. ℹ️  `frontend/src/components/CellsChart.js`
   - Pas modifié (affiche déjà correctement en mV)

## Backend (SimpleDataInitializer.java)

Le générateur de données crée déjà correctement les deux champs :

```java
.voltage(3320.0 + random.nextDouble() * 5.0)      // mV : 3320-3325
.voltageInVolts(3.320 + random.nextDouble() * 0.005) // V : 3.320-3.325
```

## Résultat

Après rechargement de la page (F5) :

**Cell Voltage Info :**
```
Cell01  3.322 V  -
Cell02  3.323 V  -
Cell03  3.321 V  -
...
```

**MaxCellV / MinCellV :**
```
MaxCellV
3.324v
Pos6

MinCellV
3.319v
Pos4

DiffCellV
5mV
--
```

**Cell Voltage Distribution (graphique) :**
- Axe Y : 3.31 à 3.33 V
- Barres entre 3.320 et 3.325 V

## Vérification

Pour vérifier que tout est correct :

1. Rechargez la page (F5)
2. Allez dans l'onglet **System Monitor**
3. Colonne droite "Cell Voltage Info" doit afficher : **3.3xx V**
4. Colonne gauche MaxCellV/MinCellV doivent afficher : **3.3xx v**
5. Onglet **Real-Time Data** → graphique "Cell Voltage Distribution" doit montrer des valeurs autour de **3.32 V**

## Notes

- Les valeurs sont générées aléatoirement entre 3.320 et 3.325 V
- C'est une plage réaliste pour des cellules LiFePO4 au repos
- Le champ `voltageInVolts` est maintenant prioritaire
- Conversion automatique en fallback si `voltageInVolts` est absent

---

**Tout devrait maintenant afficher des voltages corrects de l'ordre de 3.3 V ! ✅**
