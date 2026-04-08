# Seplos BMS Monitor

Système de surveillance en temps réel pour le Battery Management System (BMS) Seplos avec connexion MQTT.

## Architecture

### Backend (Spring Boot)
- **Java 17** avec Spring Boot 3.2.1
- **MQTT** avec Eclipse Paho pour la connexion au serveur MQTT
- **JPA/Hibernate** avec base de données H2 embarquée
- **WebSocket** pour les mises à jour en temps réel vers le frontend
- **REST API** pour l'accès aux données historiques

### Frontend (React)
- **React 18** avec Material-UI pour l'interface utilisateur
- **Recharts** pour les graphiques de visualisation
- **WebSocket (SockJS + STOMP)** pour les mises à jour en temps réel
- **Axios** pour les appels API REST

## Modèle de Données Enrichi

### Classes Principales

#### 1. **BmsData** - Données principales du BMS
- `timestamp`: Date/heure de l'enregistrement
- `deviceId`: Identifiant unique du BMS
- `batteryPack`: Informations sur le pack de batteries
- `cells`: Liste des cellules individuelles
- `temperatures`: Liste des capteurs de température
- `alarms`: Alarmes critiques
- `warnings`: Avertissements
- `systemInfo`: Informations système du BMS
- `cellStatistics`: Statistiques calculées sur les cellules
- `status`: État global du BMS
- `connectionStatus`: État de la connexion MQTT

#### 2. **BatteryPack** - Pack de batteries
**Mesures électriques:**
- `totalVoltage`: Tension totale (V)
- `current`: Courant (A)
- `power`: Puissance (W)

**État de charge:**
- `soc`: State of Charge (%)
- `soh`: State of Health (%)
- `remainingCapacity`: Capacité restante (Ah)
- `totalCapacity`: Capacité totale (Ah)
- `nominalCapacity`: Capacité nominale (Ah)

**Cycles:**
- `totalCycles`: Nombre total de cycles
- `chargeCycles`: Cycles de charge
- `dischargeCycles`: Cycles de décharge

**Limites:**
- `maxChargeCurrent`: Courant de charge max (A)
- `maxDischargeCurrent`: Courant de décharge max (A)
- `maxChargeVoltage`: Tension de charge max (V)
- `minDischargeVoltage`: Tension de décharge min (V)

**Énergie:**
- `totalEnergyCharged`: Énergie totale chargée (kWh)
- `totalEnergyDischarged`: Énergie totale déchargée (kWh)

**Protection:**
- `chargeEnabled`: Charge autorisée
- `dischargeEnabled`: Décharge autorisée
- `mode`: Mode du pack (IDLE, CHARGING, DISCHARGING, BALANCING)

#### 3. **Cell** - Cellule individuelle
- `cellNumber`: Numéro de la cellule (1-16)
- `voltage`: Tension (mV)
- `voltageInVolts`: Tension (V)
- `status`: État de la cellule (NORMAL, WARNING, ALARM)
- `isBalancing`: Équilibrage en cours
- `internalResistance`: Résistance interne (mΩ)
- `capacity`: Capacité (mAh)
- `soc`: État de charge (%)
- `deviationFromAverage`: Écart par rapport à la moyenne (mV)
- `isOverVoltage`, `isUnderVoltage`, `isWeakCell`: Indicateurs booléens

#### 4. **Temperature** - Capteur de température
- `sensorNumber`: Numéro du capteur
- `value`: Température (°C)
- `location`: Emplacement (CELL_1_4, MOSFET, ENVIRONMENT, etc.)
- `status`: État (NORMAL, WARNING, CRITICAL)
- `isOverTemperature`, `isUnderTemperature`: Indicateurs booléens
- `maxRecordedTemperature`, `minRecordedTemperature`: Historique

#### 5. **Alarms** - Alarmes critiques
**Tensions:**
- `cellOverVoltage`, `cellUnderVoltage`
- `packOverVoltage`, `packUnderVoltage`
- `cellVoltageDifferenceTooHigh`

**Courants:**
- `chargeOverCurrent`, `dischargeOverCurrent`
- `shortCircuit`

**Températures:**
- `chargeOverTemperature`, `chargeUnderTemperature`
- `dischargeOverTemperature`, `dischargeUnderTemperature`
- `environmentOverTemperature`, `mosOverTemperature`

**Système:**
- `bmsHardwareFailure`, `communicationFailure`
- `cellConnectionFailure`, `powerSupplyFailure`
- `chargeMosfetFailure`, `dischargeMosfetFailure`

**Batterie:**
- `batteryOverCapacity`, `socTooLow`, `socTooHigh`
- `batteryAging`

#### 6. **Warnings** - Avertissements
- Tensions approchant les limites
- Courants élevés
- Températures approchant les limites
- Déséquilibres cellules/températures
- État de charge/santé bas
- Maintenance recommandée
- Performances dégradées

#### 7. **SystemInfo** - Informations système
**Identification:**
- `bmsModel`, `firmwareVersion`, `hardwareVersion`
- `serialNumber`, `manufacturer`

**Temps de fonctionnement:**
- `uptimeSeconds`: Temps de fonctionnement actuel (s)
- `totalOperatingHours`: Heures totales
- `chargingHours`, `dischargingHours`, `idleHours`

**Ressources:**
- `cpuUsage`, `memoryUsage` (%)
- `internalTemperature`: Température interne BMS (°C)

**Communication:**
- `communicationProtocol` (RS485, CAN, MQTT)
- `canCommunication`, `rs485Communication`
- `bluetoothEnabled`

**Configuration:**
- `configuredCellCount`: Nombre de cellules
- `configuredTempSensors`: Nombre de capteurs
- `batteryType`: Type de batterie

#### 8. **CellStatistics** - Statistiques calculées
- `maxCellVoltage`, `minCellVoltage`, `avgCellVoltage`
- `cellVoltageDifference`, `cellVoltageDifferencePercent`
- `cellsInBalancing`, `cellsWithWarnings`, `cellsWithAlarms`
- `maxTemperature`, `minTemperature`, `avgTemperature`
- `temperatureDifference`

## Configuration MQTT

### Serveur MQTT
- **Adresse**: vzbenslimane.serveuttp.com
- **Port**: 1883
- **Username**: seplos
- **Password**: seplos
- **Topic**: seplos/bms

## Installation et Démarrage

### Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Le backend démarre sur http://localhost:8080

### Frontend

```bash
cd frontend
npm install
npm start
```

Le frontend démarre sur http://localhost:3000

## API REST Endpoints

- `GET /api/bms/latest/{deviceId}` - Dernières données
- `GET /api/bms/device/{deviceId}` - Toutes les données d'un device
- `GET /api/bms/device/{deviceId}/range?start=&end=` - Données dans une plage
- `GET /api/bms/alarms` - Données avec alarmes actives
- `GET /api/bms/recent?hours=24` - Données récentes
- `GET /api/bms/count/{deviceId}` - Nombre d'enregistrements
- `DELETE /api/bms/cleanup?daysToKeep=30` - Supprimer anciennes données

## WebSocket

- **Endpoint**: ws://localhost:8080/ws
- **Topic**: /topic/bms-data
- Diffuse les nouvelles données en temps réel dès leur réception via MQTT

## Base de Données

Base de données H2 embarquée:
- **Console H2**: http://localhost:8080/h2-console
- **JDBC URL**: jdbc:h2:file:./data/bmsdb
- **Username**: sa
- **Password**: (vide)

## Fonctionnalités du Frontend

### Dashboard Principal
- Vue d'ensemble du pack de batteries (tension, courant, puissance, SOC, SOH)
- Graphiques des tensions de cellules avec indication d'équilibrage
- Carte des températures avec code couleur
- Alertes d'alarmes et avertissements
- Informations système détaillées
- Indicateur de connexion en temps réel

### Visualisations
- Graphique en barres des tensions de cellules
- Ligne de référence pour la tension moyenne
- Code couleur pour les températures
- Indicateurs visuels pour SOC et SOH
- Chips colorés pour les états et modes

## Technologies Utilisées

### Backend
- Spring Boot 3.2.1
- Spring Integration MQTT
- Eclipse Paho MQTT Client
- Spring Data JPA
- Spring WebSocket
- H2 Database
- Lombok
- Jackson (JSON)

### Frontend
- React 18
- Material-UI (MUI)
- Recharts
- Axios
- SockJS + STOMP
- Day.js

## Structure du Projet

```
seplos-bms-monitor/
├── backend/
│   ├── src/main/java/com/seplos/bms/
│   │   ├── config/          # Configurations (WebSocket)
│   │   ├── controller/      # Contrôleurs REST
│   │   ├── model/          # Entités JPA (BmsData, Cell, etc.)
│   │   ├── mqtt/           # Configuration et handler MQTT
│   │   ├── repository/     # Repositories JPA
│   │   ├── service/        # Services métier
│   │   └── BmsMonitorApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/     # Composants React
    │   ├── hooks/         # Custom hooks
    │   ├── services/      # API et WebSocket
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Format des Données MQTT

Le système attend des données JSON sur le topic `seplos/bms` avec la structure suivante:

```json
{
  "deviceId": "SEPLOS-001",
  "batteryPack": {
    "totalVoltage": 52.4,
    "current": 15.5,
    "power": 812.2,
    "soc": 85.5,
    "soh": 98.2,
    ...
  },
  "cells": [
    {
      "cellNumber": 1,
      "voltage": 3275,
      "isBalancing": false,
      ...
    }
  ],
  "temperatures": [
    {
      "sensorNumber": 1,
      "value": 25.5
    }
  ],
  "alarms": {
    "cellOverVoltage": false,
    "packOverVoltage": false,
    ...
  },
  "warnings": {
    "socLow": false,
    ...
  },
  "systemInfo": {
    "bmsModel": "Seplos BMS V3",
    "firmwareVersion": "1.0.0",
    ...
  }
}
```

## Développement

### Logs
Les logs sont disponibles dans la console du backend avec différents niveaux:
- INFO pour les opérations générales
- DEBUG pour les détails MQTT et JPA
- ERROR pour les erreurs

### Debugging
- Console H2 pour inspecter la base de données
- DevTools React pour inspecter les composants
- Network tab pour voir les WebSocket et API calls

## License

Ce projet est développé pour monitorer les systèmes BMS Seplos.
# seplos-bms-monitor
