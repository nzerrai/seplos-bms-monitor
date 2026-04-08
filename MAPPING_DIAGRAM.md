# 🎯 Mapping Visuel : Classes Modèle ↔ Topics MQTT

```
┌─────────────────────────────────────────────────────────────────┐
│  Topic Principal: seplos/bms                                    │
│  Format: JSON structuré complet                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BmsSnapshot (Aggrégateur)                    │
│            (Reçoit l'intégralité du JSON du topic)              │
└─────────────────────────────────────────────────────────────────┘
                              │
         ┌────────────────────┼────────────────────┬────────────────┐
         │                    │                    │                │
         ▼                    ▼                    ▼                ▼
    ┌─────────────┐   ┌──────────────────┐  ┌──────────────┐  ┌─────────────┐
    │ SystemData  │   │ CapacityData ❌  │  │ VoltageData  │  │ CurrentData │
    │ (26 champs) │   │ (10 champs)      │  │ (9 champs)   │  │ (7 champs)  │
    ├─────────────┤   ├──────────────────┤  ├──────────────┤  ├─────────────┤
    │ bmsModel    │   │ ⚠️ soc: null     │  │ totalVoltage │  │ current     │
    │ firmware    │   │ ⚠️ soh: null     │  │ maxCellVolt  │  │ power       │
    │ hardware    │   │ totalCapacity    │  │ minCellVolt  │  │ maxChgCurr  │
    │ serialNum   │   │ nominalCapacity  │  │ avgCellVolt  │  │ mode        │
    │ uptime      │   │ totalCycles      │  │ cellDiffVolt │  │ isCharging  │
    │ ...         │   │ ...              │  │ ...          │  │ ...         │
    └─────────────┘   └──────────────────┘  └──────────────┘  └─────────────┘
         │                    │                    │                │
    systemInfo          batteryPack          batteryPack        batteryPack
         
         ▼                    ▼                    ▼                ▼
    ┌─────────────┐   ┌──────────────────┐  ┌──────────────┐  ┌─────────────┐
    │Temperature  │   │ CellsData        │  │ CellTempData │  │ PicData     │
    │ Data        │   │ (entités reliées)│  │ (listes)     │  │ (15 alarmes)│
    │ (10 champs) │   ├──────────────────┤  ├──────────────┤  ├─────────────┤
    ├─────────────┤   │ numCellsSeries   │  │ sensors[]    │  │ cellOvVolt  │
    │ avgCellTemp │   │ numCellsParallel │  │ → sensorNum  │  │ cellUnVolt  │
    │ maxCellTemp │   │ chemistry        │  │ → value      │  │ cellDiffHigh│
    │ minCellTemp │   │ cells[]          │  │              │  │ packOverV   │
    │ ambientTemp │   │ → cellNumber     │  │ *(6 capteurs)│  │ packUnderV  │
    │ ...         │   │ → voltage        │  │              │  │ chgOverCurr │
    └─────────────┘   │ → isBalancing    │  └──────────────┘  │ discOvrCurr │
         │            │ → resistance     │                    │ shortCircuit│
    temperatures      │ → capacity       │                    │ chgOvrTemp  │
         │            │ → soc            │                    │ ...         │
         ▼            └──────────────────┘                    └─────────────┘
    [Capteurs]                                                    │
    4 éléments         (16 cellules possibles)              alarms (JSON)
                            cells[]
                              
         ▼                                ▼                      ▼
    ┌─────────────┐            ┌──────────────────┐  ┌──────────────────┐
    │ InfoData    │            │ SettingsData     │  │ FunctionData     │
    │ (7 champs)  │            │ (15 paramètres)  │  │ (10 états)       │
    ├─────────────┤            ├──────────────────┤  ├──────────────────┤
    │ status      │            │ cellOvVoltProt   │  │ chargeFetOn      │
    │ connStatus  │            │ cellUnVoltProt   │  │ dischargeFetOn   │
    │ alarmCount  │            │ packOvVoltProt   │  │ preChargeFetOn   │
    │ warningCount│            │ chargeOvrCurProt │  │ heatingActive    │
    │ lastAlarm   │            │ dischOvrCurProt  │  │ coolingActive    │
    │ ...         │            │ balancingEnabled │  │ balancingActive  │
    └─────────────┘            │ socWarningThresh │  │ emergencyShutdown│
         │                      │ ...              │  │ operatingMode    │
      info (JSON)               └──────────────────┘  └──────────────────┘
                                    │                        │
                               settings (JSON)          functions (JSON)
```

---

## 📊 Flux de Données

```
┌──────────────────────────────────────────────────────────────────┐
│ 1. BROKER MQTT publie sur: seplos/bms                           │
│    Format: JSON complet (126 champs)                            │
└──────────────────────────────────────────────────────────────────┘
                              │
                              │ MQTT Message
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. MqttConfig.java reçoit et configure la connexion            │
│    - Broker: vzbenslimane.servehttp.com:1883 ✅                │
│    - Username: seplos                                           │
│    - Topics: [seplos/bms, seplos/bms/capacity/total]           │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ 3. MqttBmsParser.java traite le message                        │
│    - Parse le JSON reçu                                         │
│    - Instantie les 11 entités                                   │
│    - Peuple les 126 champs (si présents dans JSON)             │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ 4. BmsSnapshotService.java sauvegarde                          │
│    - Save en base de données H2                                 │
│    - Envoie via WebSocket pour UI temps réel                   │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ 5. Frontend/API affiche les données                            │
│    GET /api/bms/latest/{deviceId}                             │
│    → Retourne le BmsSnapshot complet en JSON                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## ⚠️ Problème Actuel

```
┌──────────────────────────────────────────────────────────────────┐
│ Broker MQTT envoie:                                             │
│ - Topic: seplos/bms/capacity/total ❌                          │
│ - Format: Nombre simple "290.000"  ❌                          │
│ - Contenu: PAS DE JSON STRUCTURÉ   ❌                          │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ Topic principal seplos/bms: ❌ SILENCIEUX - AUCUNE DONNÉE       │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ Résultat: BmsSnapshot avec champs NULL                         │
│ - systemData: null                                              │
│ - capacityData.soc: null ⚠️                                     │
│ - capacityData.soh: null ⚠️                                     │
│ - voltageData: null                                             │
│ - ... tous les autres: null                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## ✅ Solution: Publier sur seplos/bms

```
┌──────────────────────────────────────────────────────────────────┐
│ Broker MQTT DOIT publier sur: seplos/bms                       │
│ Format: JSON structuré (voir mqtt-complete-data.json)          │
│ Contenant:                                                       │
│  {                                                               │
│    "deviceId": "SEPLOS-001",                                   │
│    "systemInfo": { ... 26 champs ... },                        │
│    "batteryPack": { ... 23 champs + SOC, SOH ... },           │
│    "cells": [ ... 16 cellules ... ],                           │
│    "temperatures": [ ... capteurs ... ],                       │
│    "alarms": { ... 15 alarmes ... },                           │
│    "info": { ... status ... },                                 │
│    "settings": { ... limites ... },                            │
│    "functions": { ... états FETs ... }                         │
│  }                                                               │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼ (Réception + Parse)
                              
         ┌────────────────────────────────────────────┐
         │ BmsSnapshot Complètement Peuplé            │
         ├────────────────────────────────────────────┤
         │ ✅ systemData.bmsModel: "BMS-LV-200"      │
         │ ✅ capacityData.soc: 93.5%                │
         │ ✅ capacityData.soh: 98.2%                │
         │ ✅ voltageData.totalVoltage: 52.48V       │
         │ ✅ currentData.mode: "CHARGING"           │
         │ ✅ temperatureData.avgCellTemp: 28.6°C   │
         │ ✅ cellsData: 16 cellules                │
         │ ✅ picData: 0 alarmes                     │
         │ ... et 110+ autres champs peuplés         │
         └────────────────────────────────────────────┘
```

---

## 📋 Checklist d'Intégration

- [ ] **Broker MQTT** configuré pour publier sur `seplos/bms`
- [ ] **Format JSON** conforme au schéma (voir [mqtt-complete-data.json](mqtt-complete-data.json))
- [ ] **Champs obligatoires** présents:
  - [ ] `deviceId`
  - [ ] `systemInfo` (min)
  - [ ] `batteryPack` avec `soc` et `soh`
  - [ ] `cells[]` ou au moins structure attendue
- [ ] **Fréquence** : Au moins 1x par 10 secondes
- [ ] **Vérification** : 
  ```bash
  curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.capacityData | {soc, soh}'
  # Attendu: {"soc": 93.5, "soh": 98.2}
  ```

---

## 📚 Fichiers de Référence

| Fichier | Purpose |
|---------|---------|
| [MQTT_TOPICS_MAPPING.md](MQTT_TOPICS_MAPPING.md) | Documentation exhaustive du mapping |
| [mqtt-complete-data.json](mqtt-complete-data.json) | Exemple JSON pour tests |
| [inject-complete-data.sh](inject-complete-data.sh) | Script d'injection via API REST |
| [backend/src/main/java/com/seplos/bms/mqtt/MqttBmsParser.java](backend/src/main/java/com/seplos/bms/mqtt/MqttBmsParser.java) | Parser MQTT |
| [backend/src/main/java/com/seplos/bms/model/BmsSnapshot.java](backend/src/main/java/com/seplos/bms/model/BmsSnapshot.java) | Modèle agrégateur |
