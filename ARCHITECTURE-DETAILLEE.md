# Document d’Architecture Détaillé – seplos-bms-monitor

## 1. Vue d’ensemble

seplos-bms-monitor est une plateforme de supervision de batteries lithium, composée d’un backend Java/Spring Boot et d’un frontend React. Elle permet la collecte, le stockage, l’analyse et la visualisation en temps réel des données issues de BMS Seplos via MQTT, REST et WebSocket.

---

## 2. Architecture Logique

```
[Seplos BMS] --MQTT--> [Backend Spring Boot] --WebSocket--> [Frontend React]
                              ↑                    ↓
                              └──── REST API ──────┘
```

- **Backend** : API REST, WebSocket, MQTT, persistance H2, logique métier, sérialisation JSON
- **Frontend** : React, Material-UI, visualisation, WebSocket, Axios
- **Scripts** : simulation et injection de données

---

## 3. Backend (Spring Boot)

### 3.1 Technologies
- Java 17, Spring Boot 3.2.1, Maven
- H2 Database (fichier), JPA/Hibernate
- MQTT (Eclipse Paho), WebSocket (STOMP)
- Jackson (JSON), Lombok

### 3.2 Structure des modules
- `controller/` : endpoints REST (BmsController)
- `service/` : logique métier (BmsSnapshotService)
- `repository/` : accès DB (BmsSnapshotRepository)
- `model/` : entités JPA (BmsSnapshot, SystemData, etc.)
- `mqtt/` : ingestion MQTT (MqttRealtimeService, MqttConfig)
- `config/` : WebSocket, sécurité

### 3.3 Flux de données
- **MQTT** : ingestion des mesures BMS, parsing, stockage
- **REST** : endpoints `/api/bms/*` pour snapshots, historiques, composants individuels
- **WebSocket** : notifications temps réel vers le frontend

### 3.4 Persistance
- Table principale : `bms_snapshots` (voir schéma SQL)
- Colonnes JSON pour chaque sous-ensemble de données (SystemData, CapacityData, etc.)
- Sérialisation/désérialisation automatique via hooks JPA

### 3.5 Sécurité & Configuration
- CORS ouvert (`@CrossOrigin("*")`)
- application.properties : ports, DB, MQTT, logging
- Reconnexion automatique au broker MQTT

---

## 4. Modélisation des données (Backend)

### 4.1 Schéma SQL principal
```sql
CREATE TABLE bms_snapshots (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    device_id VARCHAR(255) NOT NULL,
    timestamp TIMESTAMP NOT NULL,
    system_data_json TEXT,
    capacity_data_json TEXT,
    voltage_data_json TEXT,
    current_data_json TEXT,
    temperature_data_json TEXT,
    cells_data_json TEXT,
    cell_temperature_data_json TEXT,
    pic_data_json TEXT,
    info_data_json TEXT,
    settings_data_json TEXT,
    function_data_json TEXT
);
```

### 4.2 Entités principales
- **BmsSnapshot** : identifiant, deviceId, timestamp, 11 champs JSON (SystemData, CapacityData, ...)
- **SystemData** : voltage, courant, SOC, SOH, cycles
- **CapacityData** : capacité restante, totale, décharge cumulée
- **VoltageData** : stats tension cellules (moyenne, max, min)
- **CurrentData** : limites courant (max charge/décharge)
- **TemperatureData** : stats température (moyenne, max, min)
- **CellsData** : map 16 cellules → tension
- **CellTemperatureData** : capteurs température cellules
- **PicData, InfoData, SettingsData, FunctionData** : statuts, infos, configuration, flags

---

## 5. API Backend

### 5.1 Endpoints principaux
- `GET /api/bms/latest/{deviceId}` : dernier snapshot
- `GET /api/bms/device/{deviceId}` : historique complet
- `GET /api/bms/device/{deviceId}/range` : plage temporelle
- `GET /api/bms/recent?hours=N` : snapshots récents
- `DELETE /api/bms/cleanup?daysToKeep=N` : purge ancienne data

### 5.2 Endpoints composants individuels
- `GET /api/bms/system/{deviceId}` : SystemData
- `GET /api/bms/capacity/{deviceId}` : CapacityData
- `GET /api/bms/voltage/{deviceId}` : VoltageData
- `GET /api/bms/current/{deviceId}` : CurrentData
- `GET /api/bms/temperature/{deviceId}` : TemperatureData

### 5.3 Sécurité
- CORS ouvert, JSON only, logs DEBUG pour MQTT et intégration

---

## 6. Frontend (React)

### 6.1 Technologies
- React 18.2, Material-UI 5, Emotion, Framer Motion
- Axios (REST), STOMP.js/SockJS (WebSocket)
- Recharts, React Gauge Chart, Day.js

### 6.2 Structure
- **Entrées** : App.js, AppMain.js, AppMonitor.js
- **Composants** :
  - Dashboard (BmsDashboard, MainDashboard, UnifiedDashboard, ModernDashboard)
  - Cartes (BatteryPackCard, TemperatureCard, SystemInfoCard, ...)
  - Visualisation (CellsChart, CellVisualization3D, LiveMonitoring, AdvancedAnalytics, ...)
  - Alertes (AlarmsWarningsCard, AlarmCenter, ...)
  - Contrôle (ControlCenter, ParameterManagementView, ...)
  - Layout (ModernAppLayout, TabbedSystemView, ...)
- **Hooks** : useBmsData, useBmsSnapshot, useBmsDataWithRefresh
- **Services** : gestion API, WebSocket
- **Contexts** : gestion thème, état global

### 6.3 Patterns
- Architecture à composants, hooks personnalisés, support thème clair/sombre, animations avancées
- Données en temps réel via WebSocket, fallback polling, rafraîchissement manuel

---

## 7. Visualisation & UX
- Cartes, graphiques (barres, lignes, radar, heatmap, jauges)
- Tableaux, vues historiques, navigation par onglets ou tiroir
- Thème sombre/clair, glassmorphism, animations fluides

---

## 8. Scripts & Automatisation
- `simulate-bms-data.sh` : simulation de flux BMS
- `inject-test-data.sh` : injection de jeux de données
- `inject-via-api.sh` : injection via API REST

---

## 9. Configuration & Déploiement
- **Backend** :
  - Port 8081, DB H2 fichier, MQTT configurable
  - application.properties pour tous les paramètres
- **Frontend** :
  - Port 3000 (dev), proxy vers backend
  - npm scripts pour build, test, start
- **MQTT** : reconnexion automatique, topics dynamiques

---

## 10. Sécurité & Extensibilité
- CORS ouvert (dev), à restreindre en prod
- Authentification possible via Spring Security (non activée par défaut)
- Extensible pour d’autres types de BMS ou protocoles

---

## 11. Références & Documentation
- docs/technology-stack.md : stack technique
- docs/data-models-backend.md : modèles de données
- docs/api-contracts-backend.md : API détaillée
- docs/ui-component-inventory-frontend.md : inventaire UI

---

> Ce document a été généré automatiquement à partir de la structure et des fichiers du projet (hors _bmad). Pour toute extension, se référer aux fichiers de documentation et à la structure du code.
