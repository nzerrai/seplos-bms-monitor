# Modèle de Données Détaillé - Seplos BMS Monitor

## Vue d'Ensemble des Entités

Le système utilise un modèle de données riche et détaillé pour capturer toutes les informations du BMS Seplos.

```
┌─────────────────────────────────────────────────────────────────────┐
│                            BmsData                                   │
├─────────────────────────────────────────────────────────────────────┤
│ + id: Long                                                           │
│ + timestamp: LocalDateTime                                           │
│ + deviceId: String                                                   │
│ + status: BmsStatus                                                  │
│ + connectionStatus: ConnectionStatus                                 │
├─────────────────────────────────────────────────────────────────────┤
│ Références:                                                          │
│ ├─> batteryPack: BatteryPack (1:1)                                  │
│ ├─> cells: List<Cell> (1:N)                                         │
│ ├─> temperatures: List<Temperature> (1:N)                           │
│ ├─> alarms: Alarms (1:1)                                            │
│ ├─> warnings: Warnings (1:1)                                        │
│ ├─> systemInfo: SystemInfo (1:1)                                    │
│ └─> cellStatistics: CellStatistics (Embedded)                       │
└─────────────────────────────────────────────────────────────────────┘
```

## 1. BatteryPack - Pack de Batteries

### Mesures Électriques Principales
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| totalVoltage | Double | V | Tension totale du pack |
| current | Double | A | Courant (+charge, -décharge) |
| power | Double | W | Puissance instantanée |

### État de Charge et Santé
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| soc | Double | % | State of Charge (0-100%) |
| soh | Double | % | State of Health (0-100%) |
| remainingCapacity | Double | Ah | Capacité restante |
| totalCapacity | Double | Ah | Capacité actuelle totale |
| nominalCapacity | Double | Ah | Capacité nominale d'origine |

### Compteurs de Cycles
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| totalCycles | Integer | - | Total de cycles complets |
| chargeCycles | Integer | - | Nombre de cycles de charge |
| dischargeCycles | Integer | - | Nombre de cycles de décharge |

### Limites Opérationnelles
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| maxChargeCurrent | Double | A | Courant de charge maximum autorisé |
| maxDischargeCurrent | Double | A | Courant de décharge maximum autorisé |
| maxChargeVoltage | Double | V | Tension de charge maximale |
| minDischargeVoltage | Double | V | Tension de décharge minimale |

### Énergie Cumulée
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| totalEnergyCharged | Double | kWh | Énergie totale chargée depuis installation |
| totalEnergyDischarged | Double | kWh | Énergie totale déchargée depuis installation |

### Protection et Contrôle
| Attribut | Type | Description |
|----------|------|-------------|
| chargeEnabled | Boolean | Autorisation de charge |
| dischargeEnabled | Boolean | Autorisation de décharge |
| mode | PackMode | IDLE, CHARGING, DISCHARGING, BALANCING, FAULT |

### Configuration Physique
| Attribut | Type | Description |
|----------|------|-------------|
| numberOfCellsInSeries | Integer | Nombre de cellules en série (typiquement 16) |
| numberOfCellsInParallel | Integer | Nombre de cellules en parallèle |
| chemistry | String | Chimie des cellules (LiFePO4, NMC, etc.) |

## 2. Cell - Cellule Individuelle

### Mesures de Base
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| cellNumber | Integer | - | Numéro de la cellule (1-16) |
| voltage | Double | mV | Tension en millivolts |
| voltageInVolts | Double | V | Tension en volts (calculé) |

### État et Santé
| Attribut | Type | Description |
|----------|------|-------------|
| status | CellStatus | NORMAL, WARNING, ALARM, WEAK, FAULT |
| isBalancing | Boolean | Équilibrage actif sur cette cellule |
| isWeakCell | Boolean | Cellule identifiée comme faible |

### Caractéristiques Électriques
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| internalResistance | Double | mΩ | Résistance interne |
| capacity | Double | mAh | Capacité de la cellule |
| soc | Double | % | État de charge individuel |

### Limites et Déviations
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| minVoltage | Double | mV | Tension minimale autorisée |
| maxVoltage | Double | mV | Tension maximale autorisée |
| deviationFromAverage | Double | mV | Écart par rapport à la moyenne |
| deviationPercentage | Double | % | Écart en pourcentage |

### Indicateurs de Défaut
| Attribut | Type | Description |
|----------|------|-------------|
| isOverVoltage | Boolean | Surtension détectée |
| isUnderVoltage | Boolean | Sous-tension détectée |

### Position Physique
| Attribut | Type | Description |
|----------|------|-------------|
| position | String | Position dans le pack (ex: "Pack1-Cell5") |
| moduleNumber | Integer | Numéro du module contenant la cellule |

## 3. Temperature - Capteur de Température

### Mesure de Base
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| sensorNumber | Integer | - | Numéro du capteur (1-6) |
| value | Double | °C | Température mesurée |

### Localisation
| Attribut | Type | Description |
|----------|------|-------------|
| location | TemperatureLocation | CELL_1_4, CELL_5_8, MOSFET, ENVIRONMENT, etc. |
| physicalPosition | String | Position exacte (ex: "Module 1 - Top Left") |
| associatedCellNumber | Integer | Cellule associée si applicable |

### État
| Attribut | Type | Description |
|----------|------|-------------|
| status | TemperatureStatus | NORMAL, WARNING, CRITICAL, TOO_LOW, TOO_HIGH |
| isOverTemperature | Boolean | Surchauffe détectée |
| isUnderTemperature | Boolean | Température trop basse |

### Limites et Statistiques
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| minTemperature | Double | °C | Limite basse |
| maxTemperature | Double | °C | Limite haute |
| deviationFromAverage | Double | °C | Écart par rapport à la moyenne |
| maxRecordedTemperature | Double | °C | Record maximum |
| minRecordedTemperature | Double | °C | Record minimum |

## 4. Alarms - Alarmes Critiques

### Alarmes de Tension Cellules
- `cellOverVoltage`: Surtension cellule
- `cellUnderVoltage`: Sous-tension cellule
- `cellVoltageDifferenceTooHigh`: Déséquilibre excessif

### Alarmes de Tension Pack
- `packOverVoltage`: Surtension pack
- `packUnderVoltage`: Sous-tension pack

### Alarmes de Courant
- `chargeOverCurrent`: Surintensité charge
- `dischargeOverCurrent`: Surintensité décharge
- `shortCircuit`: Court-circuit

### Alarmes de Température - Charge
- `chargeOverTemperature`: Surchauffe en charge
- `chargeUnderTemperature`: Température trop basse en charge

### Alarmes de Température - Décharge
- `dischargeOverTemperature`: Surchauffe en décharge
- `dischargeUnderTemperature`: Température trop basse en décharge

### Alarmes de Température - Environnement
- `environmentOverTemperature`: Surchauffe environnement
- `environmentUnderTemperature`: Environnement trop froid
- `mosOverTemperature`: Surchauffe MOSFETs

### Alarmes Système
- `bmsHardwareFailure`: Défaillance matérielle BMS
- `communicationFailure`: Échec communication
- `cellConnectionFailure`: Échec connexion cellule
- `powerSupplyFailure`: Défaillance alimentation

### Alarmes de Sécurité
- `chargeMosfetFailure`: Défaillance MOSFET charge
- `dischargeMosfetFailure`: Défaillance MOSFET décharge
- `preChargeFailed`: Échec pré-charge

### Alarmes Batterie
- `batteryOverCapacity`: Surcapacité
- `socTooLow`: SOC critique
- `socTooHigh`: SOC trop élevé
- `batteryAging`: Vieillissement avancé

### Méta-données Alarmes
| Attribut | Type | Description |
|----------|------|-------------|
| hasActiveAlarms | Boolean | Au moins une alarme active |
| activeAlarmCount | Integer | Nombre d'alarmes actives |
| highestAlarmLevel | AlarmLevel | NONE, LOW, MEDIUM, HIGH, CRITICAL |
| lastAlarmTime | LocalDateTime | Dernière occurrence |
| lastAlarmDescription | String | Description dernière alarme |

## 5. Warnings - Avertissements

### Avertissements de Tension
- `cellVoltageApproachingHigh`: Tension cellule s'approche du max
- `cellVoltageApproachingLow`: Tension cellule s'approche du min
- `packVoltageApproachingHigh`: Tension pack s'approche du max
- `packVoltageApproachingLow`: Tension pack s'approche du min
- `cellImbalanceDetected`: Déséquilibre détecté

### Avertissements de Courant
- `chargeCurrentHigh`: Courant de charge élevé
- `dischargeCurrentHigh`: Courant de décharge élevé

### Avertissements de Température
- `temperatureApproachingHigh`: Température s'approche du max
- `temperatureApproachingLow`: Température s'approche du min
- `temperatureImbalance`: Déséquilibre thermique

### Avertissements de Capacité
- `socLow`: SOC bas (non critique)
- `capacityDegraded`: Capacité dégradée
- `sohLow`: État de santé bas

### Avertissements de Cycles
- `highCycleCount`: Nombre de cycles élevé
- `deepDischargeDetected`: Décharge profonde détectée

### Avertissements Système
- `communicationUnstable`: Communication instable
- `calibrationNeeded`: Calibration nécessaire
- `firmwareUpdateAvailable`: Mise à jour disponible

### Avertissements de Maintenance
- `maintenanceRequired`: Maintenance requise
- `balancingRecommended`: Équilibrage recommandé
- `inspectionDue`: Inspection due

### Avertissements de Performance
- `performanceDegraded`: Performance dégradée
- `chargingEfficiencyLow`: Efficacité charge basse
- `dischargingEfficiencyLow`: Efficacité décharge basse

### Méta-données Avertissements
| Attribut | Type | Description |
|----------|------|-------------|
| hasActiveWarnings | Boolean | Au moins un avertissement actif |
| activeWarningCount | Integer | Nombre d'avertissements actifs |
| lastWarningTime | LocalDateTime | Dernière occurrence |
| lastWarningDescription | String | Description dernier avertissement |

## 6. SystemInfo - Informations Système

### Identification BMS
| Attribut | Type | Description |
|----------|------|-------------|
| bmsModel | String | Modèle (ex: "Seplos BMS V3") |
| firmwareVersion | String | Version firmware (ex: "3.2.1") |
| hardwareVersion | String | Version hardware (ex: "1.5") |
| serialNumber | String | Numéro de série unique |
| manufacturer | String | Fabricant |

### Dates Importantes
| Attribut | Type | Description |
|----------|------|-------------|
| manufacturingDate | LocalDateTime | Date de fabrication |
| installationDate | LocalDateTime | Date d'installation |
| lastMaintenanceDate | LocalDateTime | Dernière maintenance |
| nextMaintenanceDate | LocalDateTime | Prochaine maintenance prévue |

### Temps de Fonctionnement
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| uptimeSeconds | Long | s | Temps fonctionnement actuel |
| totalOperatingHours | Long | h | Heures totales de fonctionnement |
| chargingHours | Long | h | Heures en mode charge |
| dischargingHours | Long | h | Heures en mode décharge |
| idleHours | Long | h | Heures au repos |

### Compteurs Système
| Attribut | Type | Description |
|----------|------|-------------|
| bootCount | Integer | Nombre de démarrages |
| resetCount | Integer | Nombre de réinitialisations |
| errorCount | Integer | Nombre d'erreurs |

### État Système
| Attribut | Type | Description |
|----------|------|-------------|
| systemHealth | SystemHealth | EXCELLENT, GOOD, FAIR, POOR, CRITICAL |
| cpuUsage | Double | Utilisation CPU (%) |
| memoryUsage | Double | Utilisation mémoire (%) |
| internalTemperature | Double | Température interne BMS (°C) |

### Communication
| Attribut | Type | Description |
|----------|------|-------------|
| communicationProtocol | String | Protocole (RS485, CAN, MQTT) |
| baudRate | Integer | Vitesse communication |
| canCommunication | Boolean | CAN actif |
| rs485Communication | Boolean | RS485 actif |
| bluetoothEnabled | Boolean | Bluetooth actif |
| lastCommunicationTime | LocalDateTime | Dernière communication réussie |
| communicationErrors | Integer | Nombre d'erreurs comm |
| signalStrength | Double | Force du signal (%) |

### Configuration
| Attribut | Type | Description |
|----------|------|-------------|
| configuredCellCount | Integer | Nombre de cellules configurées |
| configuredTempSensors | Integer | Nombre de capteurs température |
| batteryType | String | Type de batterie (LiFePO4, etc.) |

### Journalisation
| Attribut | Type | Description |
|----------|------|-------------|
| totalDataPoints | Integer | Nombre de points enregistrés |
| lastDataLogTime | LocalDateTime | Dernière journalisation |
| loggingEnabled | Boolean | Journalisation active |

## 7. CellStatistics - Statistiques Calculées (Embedded)

### Statistiques de Tension
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| maxCellVoltage | Double | mV | Tension cellule max |
| maxCellVoltageNumber | Integer | - | Numéro cellule max |
| minCellVoltage | Double | mV | Tension cellule min |
| minCellVoltageNumber | Integer | - | Numéro cellule min |
| avgCellVoltage | Double | mV | Tension moyenne |
| cellVoltageDifference | Double | mV | Différence max-min |
| cellVoltageDifferencePercent | Double | % | Différence en % |

### Compteurs Cellules
| Attribut | Type | Description |
|----------|------|-------------|
| cellsInBalancing | Integer | Cellules en équilibrage |
| cellsWithWarnings | Integer | Cellules avec avertissements |
| cellsWithAlarms | Integer | Cellules avec alarmes |

### Statistiques de Température
| Attribut | Type | Unité | Description |
|----------|------|-------|-------------|
| maxTemperature | Double | °C | Température max |
| maxTemperatureSensor | Integer | - | Numéro capteur max |
| minTemperature | Double | °C | Température min |
| minTemperatureSensor | Integer | - | Numéro capteur min |
| avgTemperature | Double | °C | Température moyenne |
| temperatureDifference | Double | °C | Différence max-min |

## Énumérations

### BmsStatus
- `NORMAL`: Fonctionnement normal
- `WARNING`: Avertissement actif
- `ALARM`: Alarme active
- `CRITICAL`: État critique
- `FAULT`: Défaillance
- `MAINTENANCE`: Mode maintenance
- `CALIBRATION`: Mode calibration
- `STANDBY`: En veille
- `SHUTDOWN`: Arrêt
- `UNKNOWN`: État inconnu

### ConnectionStatus
- `CONNECTED`: Connecté
- `DISCONNECTED`: Déconnecté
- `RECONNECTING`: Reconnexion en cours
- `ERROR`: Erreur de connexion

### PackMode
- `IDLE`: Au repos
- `CHARGING`: En charge
- `DISCHARGING`: En décharge
- `BALANCING`: Équilibrage en cours
- `FAULT`: Défaut

### CellStatus
- `NORMAL`: Normal
- `WARNING`: Avertissement
- `ALARM`: Alarme
- `WEAK`: Cellule faible
- `FAULT`: Défaut

### TemperatureLocation
- `CELL_1_4`: Cellules 1-4
- `CELL_5_8`: Cellules 5-8
- `CELL_9_12`: Cellules 9-12
- `CELL_13_16`: Cellules 13-16
- `MOSFET`: MOSFETs
- `ENVIRONMENT`: Environnement
- `BMS_BOARD`: Carte BMS
- `POWER_SUPPLY`: Alimentation
- `CUSTOM`: Personnalisé

### TemperatureStatus
- `NORMAL`: Normal
- `WARNING`: Avertissement
- `CRITICAL`: Critique
- `TOO_LOW`: Trop basse
- `TOO_HIGH`: Trop haute

### AlarmLevel
- `NONE`: Aucune alarme
- `LOW`: Bas
- `MEDIUM`: Moyen
- `HIGH`: Élevé
- `CRITICAL`: Critique

### SystemHealth
- `EXCELLENT`: Excellent
- `GOOD`: Bon
- `FAIR`: Moyen
- `POOR`: Faible
- `CRITICAL`: Critique

## Exemples de Valeurs Typiques

### BMS Seplos 16S 100Ah LiFePO4
```
BatteryPack:
├─ totalVoltage: 52.4V (16 × 3.275V)
├─ current: -15.5A (décharge)
├─ soc: 85.5%
├─ soh: 98.2%
├─ totalCapacity: 100Ah
├─ chemistry: "LiFePO4"
└─ numberOfCellsInSeries: 16

Cells (exemple Cell 1):
├─ voltage: 3275mV (3.275V)
├─ internalResistance: 2.5mΩ
├─ capacity: 100000mAh (100Ah)
└─ isBalancing: false

Temperatures:
├─ Sensor 1 (CELL_1_4): 25.5°C
├─ Sensor 2 (CELL_5_8): 26.2°C
└─ Sensor 6 (MOSFET): 27.1°C
```
