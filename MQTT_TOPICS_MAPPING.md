# 📡 Mapping Topics MQTT ↔ Modèle BmsSnapshot

## 🎯 Vue d'ensemble

Le modèle `BmsSnapshot` est composé de **11 entités principales** correspondant à des domaines de données distincts. Chaque entité devrait recevoir ses données depuis une source MQTT structurée.

---

## 📊 Architecture Proposée

### Topic Principal
```
seplos/bms
└── JSON complet avec toutes les données
```

### Ou Topics par Domaine (Structure Hiérarchique)
```
seplos/bms/system/data
seplos/bms/battery/capacity
seplos/bms/battery/voltage
seplos/bms/battery/current
seplos/bms/temperature/data
seplos/bms/cells/voltage
seplos/bms/cells/temperature
seplos/bms/protection/alarms
seplos/bms/info/status
seplos/bms/settings/parameters
seplos/bms/functions/state
```

---

## 🔗 Mapping Détaillé par Classe

### 1️⃣ **SystemData** 
*Informations système du BMS*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| SystemData | bmsModel | String | - |
| | firmwareVersion | String | - |
| | hardwareVersion | String | - |
| | serialNumber | String | - |
| | manufacturer | String | - |
| | uptimeSeconds | Long | secondes |
| | totalOperatingHours | Long | heures |
| | chargingHours | Long | heures |
| | dischargingHours | Long | heures |
| | idleHours | Long | heures |
| | bootCount | Integer | - |
| | resetCount | Integer | - |
| | errorCount | Integer | - |
| | cpuUsage | Double | % |
| | memoryUsage | Double | % |
| | internalTemperature | Double | °C |
| | communicationProtocol | String | - |
| | baudRate | Integer | baud |
| | canCommunication | Boolean | - |
| | rs485Communication | Boolean | - |
| | bluetoothEnabled | Boolean | - |
| | configuredCellCount | Integer | - |
| | configuredTempSensors | Integer | - |
| | batteryType | String | - |
| | totalDataPoints | Long | - |
| | loggingEnabled | Boolean | - |
| | communicationErrors | Integer | - |
| | signalStrength | Double | dBm |

**Format MQTT attendu :**
```json
{
  "systemInfo": {
    "bmsModel": "BMS-LV-200",
    "firmwareVersion": "v2.4.1",
    "hardwareVersion": "v1.0",
    "serialNumber": "SN20260117001",
    "manufacturer": "SEPLOS",
    "uptimeSeconds": 3456789,
    "totalOperatingHours": 1200,
    "chargingHours": 450,
    "dischargingHours": 350,
    "idleHours": 400,
    "bootCount": 42,
    "resetCount": 3,
    "errorCount": 0,
    "cpuUsage": 25.5,
    "memoryUsage": 45.2,
    "internalTemperature": 32.5,
    "communicationProtocol": "RS485",
    "baudRate": 115200,
    "canCommunication": false,
    "rs485Communication": true,
    "bluetoothEnabled": false,
    "configuredCellCount": 16,
    "configuredTempSensors": 4,
    "batteryType": "LiFePO4",
    "totalDataPoints": 456789,
    "loggingEnabled": true,
    "communicationErrors": 2,
    "signalStrength": -45.5
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/system/data`

---

### 2️⃣ **CapacityData** 
*Capacité et état de charge/santé - 🔴 ACTUELLEMENT NULL*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| CapacityData | remainingCapacity | Double | Ah |
| | totalCapacity | Double | Ah |
| | nominalCapacity | Double | Ah |
| | **soc** | Double | % |
| | **soh** | Double | % |
| | totalCycles | Integer | - |
| | chargeCycles | Integer | - |
| | dischargeCycles | Integer | - |
| | totalEnergyCharged | Double | kWh |
| | totalEnergyDischarged | Double | kWh |

**Format MQTT attendu :**
```json
{
  "batteryPack": {
    "remainingCapacity": 280.5,
    "totalCapacity": 300.0,
    "nominalCapacity": 300.0,
    "soc": 93.5,
    "soh": 98.2,
    "totalCycles": 245,
    "chargeCycles": 235,
    "dischargeCycles": 232,
    "totalEnergyCharged": 1450.5,
    "totalEnergyDischarged": 1420.3
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/battery/capacity`

---

### 3️⃣ **VoltageData**
*Données de tension*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| VoltageData | totalVoltage | Double | V |
| | maxChargeVoltage | Double | V |
| | minDischargeVoltage | Double | V |
| | maxCellVoltage | Double | V |
| | minCellVoltage | Double | V |
| | avgCellVoltage | Double | V |
| | cellVoltageDifference | Double | V |
| | maxCellNumber | Integer | - |
| | minCellNumber | Integer | - |

**Format MQTT attendu :**
```json
{
  "batteryPack": {
    "totalVoltage": 52.48,
    "maxChargeVoltage": 54.0,
    "minDischargeVoltage": 40.0,
    "maxCellVoltage": 3.275,
    "minCellVoltage": 3.265,
    "avgCellVoltage": 3.280,
    "cellVoltageDifference": 0.010,
    "maxCellNumber": 8,
    "minCellNumber": 12
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/battery/voltage`

---

### 4️⃣ **CurrentData**
*Données de courant et puissance*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| CurrentData | current | Double | A |
| | power | Double | W |
| | maxChargeCurrent | Double | A |
| | maxDischargeCurrent | Double | A |
| | chargeEnabled | Boolean | - |
| | dischargeEnabled | Boolean | - |
| | mode | String | CHARGING/DISCHARGING/IDLE |

**Format MQTT attendu :**
```json
{
  "batteryPack": {
    "current": 45.5,
    "power": 2385.0,
    "maxChargeCurrent": 100.0,
    "maxDischargeCurrent": 150.0,
    "chargeEnabled": true,
    "dischargeEnabled": true,
    "mode": "CHARGING"
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/battery/current`

---

### 5️⃣ **TemperatureData**
*Données agrégées de température*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| TemperatureData | avgCellTemperature | Double | °C |
| | maxCellTemperature | Double | °C |
| | minCellTemperature | Double | °C |
| | maxChargeTemperature | Double | °C |
| | maxDischargeTemperature | Double | °C |
| | ambientTemperature | Double | °C |
| | powerTemperature | Double | °C |
| | temperatureDifference | Double | °C |
| | maxTempSensorNumber | Integer | - |
| | minTempSensorNumber | Integer | - |

**Format MQTT attendu :**
```json
{
  "temperatures": [
    {"sensorNumber": 1, "value": 28.5},
    {"sensorNumber": 2, "value": 29.2},
    {"sensorNumber": 3, "value": 28.8},
    {"sensorNumber": 4, "value": 27.9}
  ],
  "ambientTemperature": 25.0,
  "powerTemperature": 35.2
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/temperature/data`

**Note:** Le parser calcule automatiquement avg/max/min depuis le tableau `temperatures`.

---

### 6️⃣ **CellsData** + **CellVoltageData**
*Données des cellules individuelles*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| CellsData | numberOfCellsInSeries | Integer | - |
| | numberOfCellsInParallel | Integer | - |
| | chemistry | String | LiFePO4/NMC |
| | cells | List<CellVoltageData> | - |
| **CellVoltageData** | cellNumber | Integer | - |
| | voltage | Integer | mV |
| | isBalancing | Boolean | - |
| | internalResistance | Double | mΩ |
| | capacity | Integer | mAh |
| | soc | Double | % |

**Format MQTT attendu :**
```json
{
  "batteryPack": {
    "numberOfCellsInSeries": 16,
    "numberOfCellsInParallel": 1,
    "chemistry": "LiFePO4"
  },
  "cells": [
    {
      "cellNumber": 1,
      "voltage": 3275,
      "isBalancing": false,
      "internalResistance": 12.5,
      "capacity": 5000,
      "soc": 93.5
    },
    {
      "cellNumber": 2,
      "voltage": 3280,
      "isBalancing": false,
      "internalResistance": 12.3,
      "capacity": 5000,
      "soc": 94.0
    }
    // ... 14 autres cellules
  ]
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/cells/voltage`

---

### 7️⃣ **CellTemperatureData** + **TemperatureSensor**
*Données de capteurs de température*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| CellTemperatureData | sensors | List<TemperatureSensor> | - |
| **TemperatureSensor** | sensorNumber | Integer | - |
| | value | Double | °C |

**Format MQTT attendu :**
```json
{
  "temperatures": [
    {"sensorNumber": 1, "value": 28.5},
    {"sensorNumber": 2, "value": 29.2},
    {"sensorNumber": 3, "value": 28.8},
    {"sensorNumber": 4, "value": 27.9}
  ]
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/cells/temperature`

---

### 8️⃣ **PicData**
*Protections et Alarmes - Protection Integrated Circuit*

| Classe | Champs | Type | Signification |
|--------|--------|------|----------------|
| PicData | cellOverVoltage | Boolean | Surtension cellule |
| | cellUnderVoltage | Boolean | Sous-tension cellule |
| | cellVoltageDifferenceTooHigh | Boolean | Déséquilibre cellules |
| | packOverVoltage | Boolean | Surtension pack |
| | packUnderVoltage | Boolean | Sous-tension pack |
| | chargeOverCurrent | Boolean | Surcourant charge |
| | dischargeOverCurrent | Boolean | Surcourant décharge |
| | shortCircuit | Boolean | Court-circuit détecté |
| | chargeOverTemperature | Boolean | Surchauffe charge |
| | chargeUnderTemperature | Boolean | Froid charge |
| | dischargeOverTemperature | Boolean | Surchauffe décharge |
| | dischargeUnderTemperature | Boolean | Froid décharge |
| | environmentOverTemperature | Boolean | Surchauffe ambiant |
| | environmentUnderTemperature | Boolean | Froid ambiant |
| | mosOverTemperature | Boolean | Surchauffe FET |

**Format MQTT attendu :**
```json
{
  "alarms": {
    "cellOverVoltage": false,
    "cellUnderVoltage": false,
    "cellVoltageDifferenceTooHigh": false,
    "packOverVoltage": false,
    "packUnderVoltage": false,
    "chargeOverCurrent": false,
    "dischargeOverCurrent": false,
    "shortCircuit": false,
    "chargeOverTemperature": false,
    "chargeUnderTemperature": false,
    "dischargeOverTemperature": false,
    "dischargeUnderTemperature": false,
    "environmentOverTemperature": false,
    "environmentUnderTemperature": false,
    "mosOverTemperature": false
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/protection/alarms`

---

### 9️⃣ **InfoData**
*Informations d'état général*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| InfoData | status | String | NORMAL/WARNING/ALARM/FAULT |
| | connectionStatus | String | CONNECTED/DISCONNECTED |
| | activeAlarmCount | Integer | - |
| | activeWarningCount | Integer | - |
| | lastAlarmDescription | String | - |
| | lastAlarmTime | LocalDateTime | - |
| | lastWarningDescription | String | - |
| | lastWarningTime | LocalDateTime | - |

**Format MQTT attendu :**
```json
{
  "info": {
    "status": "NORMAL",
    "connectionStatus": "CONNECTED",
    "activeAlarmCount": 0,
    "activeWarningCount": 0,
    "lastAlarmDescription": null,
    "lastAlarmTime": null,
    "lastWarningDescription": null,
    "lastWarningTime": null
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/info/status`

---

### 🔟 **SettingsData**
*Paramètres de protection du BMS*

| Classe | Champs | Type | Unité |
|--------|--------|------|-------|
| SettingsData | cellOverVoltageProtection | Double | V |
| | cellUnderVoltageProtection | Double | V |
| | packOverVoltageProtection | Double | V |
| | packUnderVoltageProtection | Double | V |
| | chargeOverCurrentProtection | Double | A |
| | dischargeOverCurrentProtection | Double | A |
| | chargeOverTemperatureProtection | Double | °C |
| | chargeUnderTemperatureProtection | Double | °C |
| | dischargeOverTemperatureProtection | Double | °C |
| | dischargeUnderTemperatureProtection | Double | °C |
| | balancingEnabled | Boolean | - |
| | balancingStartVoltageDifference | Double | V |
| | balancingStopVoltageDifference | Double | V |
| | socWarningThreshold | Integer | % |
| | socAlarmThreshold | Integer | % |

**Format MQTT attendu :**
```json
{
  "settings": {
    "cellOverVoltageProtection": 3.65,
    "cellUnderVoltageProtection": 2.5,
    "packOverVoltageProtection": 58.0,
    "packUnderVoltageProtection": 40.0,
    "chargeOverCurrentProtection": 120.0,
    "dischargeOverCurrentProtection": 180.0,
    "chargeOverTemperatureProtection": 55.0,
    "chargeUnderTemperatureProtection": 0.0,
    "dischargeOverTemperatureProtection": 60.0,
    "dischargeUnderTemperatureProtection": -20.0,
    "balancingEnabled": true,
    "balancingStartVoltageDifference": 0.05,
    "balancingStopVoltageDifference": 0.01,
    "socWarningThreshold": 20,
    "socAlarmThreshold": 5
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/settings/parameters`

---

### 1️⃣1️⃣ **FunctionData**
*État des fonctions et FETs*

| Classe | Champs | Type | Signification |
|--------|--------|------|----------------|
| FunctionData | chargeFetOn | Boolean | FET Charge activé |
| | dischargeFetOn | Boolean | FET Décharge activé |
| | preChargeFetOn | Boolean | FET Pré-charge activé |
| | heatingActive | Boolean | Chauffage actif |
| | coolingActive | Boolean | Refroidissement actif |
| | balancingActive | Boolean | Balancing actif |
| | forceChargeEnabled | Boolean | Charge forcée |
| | forceDischargeEnabled | Boolean | Décharge forcée |
| | emergencyShutdown | Boolean | Arrêt d'urgence |
| | operatingMode | String | AUTO/MANUAL/CALIBRATION |

**Format MQTT attendu :**
```json
{
  "functions": {
    "chargeFetOn": true,
    "dischargeFetOn": true,
    "preChargeFetOn": false,
    "heatingActive": false,
    "coolingActive": false,
    "balancingActive": false,
    "forceChargeEnabled": false,
    "forceDischargeEnabled": false,
    "emergencyShutdown": false,
    "operatingMode": "AUTO"
  }
}
```

**Topic MQTT :** `seplos/bms` ou `seplos/bms/functions/state`

---

## 📋 JSON Complet Recommandé pour `seplos/bms`

```json
{
  "deviceId": "SEPLOS-001",
  "timestamp": "2026-01-17T10:42:54.000Z",
  "systemInfo": {
    "bmsModel": "BMS-LV-200",
    "firmwareVersion": "v2.4.1",
    "hardwareVersion": "v1.0",
    "serialNumber": "SN20260117001",
    "manufacturer": "SEPLOS",
    "uptimeSeconds": 3456789,
    "totalOperatingHours": 1200,
    "chargingHours": 450,
    "dischargingHours": 350,
    "idleHours": 400,
    "bootCount": 42,
    "resetCount": 3,
    "errorCount": 0,
    "cpuUsage": 25.5,
    "memoryUsage": 45.2,
    "internalTemperature": 32.5,
    "communicationProtocol": "RS485",
    "baudRate": 115200,
    "canCommunication": false,
    "rs485Communication": true,
    "bluetoothEnabled": false,
    "configuredCellCount": 16,
    "configuredTempSensors": 4,
    "batteryType": "LiFePO4",
    "totalDataPoints": 456789,
    "loggingEnabled": true,
    "communicationErrors": 2,
    "signalStrength": -45.5
  },
  "batteryPack": {
    "remainingCapacity": 280.5,
    "totalCapacity": 300.0,
    "nominalCapacity": 300.0,
    "soc": 93.5,
    "soh": 98.2,
    "totalCycles": 245,
    "chargeCycles": 235,
    "dischargeCycles": 232,
    "totalEnergyCharged": 1450.5,
    "totalEnergyDischarged": 1420.3,
    "totalVoltage": 52.48,
    "maxChargeVoltage": 54.0,
    "minDischargeVoltage": 40.0,
    "current": 45.5,
    "power": 2385.0,
    "maxChargeCurrent": 100.0,
    "maxDischargeCurrent": 150.0,
    "chargeEnabled": true,
    "dischargeEnabled": true,
    "mode": "CHARGING",
    "numberOfCellsInSeries": 16,
    "numberOfCellsInParallel": 1,
    "chemistry": "LiFePO4"
  },
  "cells": [
    {"cellNumber": 1, "voltage": 3275, "isBalancing": false, "internalResistance": 12.5, "capacity": 5000, "soc": 93.5},
    {"cellNumber": 2, "voltage": 3280, "isBalancing": false, "internalResistance": 12.3, "capacity": 5000, "soc": 94.0},
    {"cellNumber": 3, "voltage": 3278, "isBalancing": false, "internalResistance": 12.4, "capacity": 5000, "soc": 93.8}
  ],
  "temperatures": [
    {"sensorNumber": 1, "value": 28.5},
    {"sensorNumber": 2, "value": 29.2},
    {"sensorNumber": 3, "value": 28.8},
    {"sensorNumber": 4, "value": 27.9}
  ],
  "ambientTemperature": 25.0,
  "powerTemperature": 35.2,
  "alarms": {
    "cellOverVoltage": false,
    "cellUnderVoltage": false,
    "cellVoltageDifferenceTooHigh": false,
    "packOverVoltage": false,
    "packUnderVoltage": false,
    "chargeOverCurrent": false,
    "dischargeOverCurrent": false,
    "shortCircuit": false,
    "chargeOverTemperature": false,
    "chargeUnderTemperature": false,
    "dischargeOverTemperature": false,
    "dischargeUnderTemperature": false,
    "environmentOverTemperature": false,
    "environmentUnderTemperature": false,
    "mosOverTemperature": false
  },
  "info": {
    "status": "NORMAL",
    "connectionStatus": "CONNECTED",
    "activeAlarmCount": 0,
    "activeWarningCount": 0
  },
  "settings": {
    "cellOverVoltageProtection": 3.65,
    "cellUnderVoltageProtection": 2.5,
    "packOverVoltageProtection": 58.0,
    "packUnderVoltageProtection": 40.0,
    "chargeOverCurrentProtection": 120.0,
    "dischargeOverCurrentProtection": 180.0,
    "chargeOverTemperatureProtection": 55.0,
    "chargeUnderTemperatureProtection": 0.0,
    "dischargeOverTemperatureProtection": 60.0,
    "dischargeUnderTemperatureProtection": -20.0,
    "balancingEnabled": true,
    "balancingStartVoltageDifference": 0.05,
    "balancingStopVoltageDifference": 0.01,
    "socWarningThreshold": 20,
    "socAlarmThreshold": 5
  },
  "functions": {
    "chargeFetOn": true,
    "dischargeFetOn": true,
    "preChargeFetOn": false,
    "heatingActive": false,
    "coolingActive": false,
    "balancingActive": false,
    "forceChargeEnabled": false,
    "forceDischargeEnabled": false,
    "emergencyShutdown": false,
    "operatingMode": "AUTO"
  }
}
```

---

## 📊 Résumé du Mapping

| # | Classe Modèle | Topic Recommandé | Champs Clés | Statut |
|---|---|---|---|---|
| 1 | `SystemData` | `seplos/bms/system/data` | bmsModel, firmware, hardware | ✅ Prêt |
| 2 | `CapacityData` | `seplos/bms/battery/capacity` | **soc, soh** | ❌ NULL |
| 3 | `VoltageData` | `seplos/bms/battery/voltage` | totalVoltage, cellVoltages | ✅ Prêt |
| 4 | `CurrentData` | `seplos/bms/battery/current` | current, power, mode | ✅ Prêt |
| 5 | `TemperatureData` | `seplos/bms/temperature/data` | avgTemp, maxTemp, minTemp | ✅ Prêt |
| 6 | `CellsData` | `seplos/bms/cells/voltage` | numberOfCells, chemistry, cells[] | ✅ Prêt |
| 7 | `CellTemperatureData` | `seplos/bms/cells/temperature` | sensors[] | ✅ Prêt |
| 8 | `PicData` | `seplos/bms/protection/alarms` | cellOverVoltage, etc. | ✅ Prêt |
| 9 | `InfoData` | `seplos/bms/info/status` | status, alarmCount | ✅ Prêt |
| 10 | `SettingsData` | `seplos/bms/settings/parameters` | protectionLimits | ✅ Prêt |
| 11 | `FunctionData` | `seplos/bms/functions/state` | chargeFetOn, balancingActive | ✅ Prêt |

---

## ⚠️ Problème Actuel

**Actuellement, seul le topic `seplos/bms/capacity/total` envoie des données :**
- Format : Nombre simple `290.000`
- Contenu : Juste une valeur (pas de structure JSON)
- **Résultat :** SOC, SOH et toutes autres données restent `null`

**Le topic `seplos/bms` n'envoie RIEN**

---

## ✅ Solution

Configurer le broker MQTT pour publier sur `seplos/bms` avec la structure JSON complète ci-dessus, ou utiliser les topics individuels par domaine.
