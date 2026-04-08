# Document d’Architecture – seplos-bms-monitor

## 1. Vue d’ensemble

Le projet seplos-bms-monitor est une solution de supervision de batteries lithium, composée d’un backend Java/Spring Boot et d’un frontend React. Les deux parties communiquent via API REST, WebSocket et MQTT. Les scripts facilitent la simulation et l’injection de données.

## 2. Architecture Générale

```
+-------------------+        REST / WebSocket / MQTT        +-------------------+
|    Frontend (UI)  | <-----------------------------------> |     Backend API   |
|  React, MUI, etc. |                                      |  Spring Boot, JPA |
+-------------------+                                      +-------------------+
        |                                                        |
        |                                                        |
        |<---------------------- Scripts ------------------------>|
```

## 3. Backend (Spring Boot)

- **Langage** : Java 17
- **Framework** : Spring Boot 3.2.1
- **Modules principaux** :
  - `controller` : expose les endpoints REST (ex. BmsController)
  - `service` : logique métier (ex. BmsSnapshotService)
  - `repository` : accès base de données (ex. BmsSnapshotRepository)
  - `model` : entités JPA (ex. BmsSnapshot, SystemData, etc.)
  - `mqtt` : gestion des flux MQTT (ex. MqttRealtimeService)
  - `config` : configuration WebSocket, sécurité, etc.
- **Base de données** : H2 (dev/prod), stockage JSON dans les colonnes
- **API** :
  - `/api/bms/latest/{deviceId}` : dernier snapshot
  - `/api/bms/device/{deviceId}` : historique
  - `/api/bms/device/{deviceId}/range` : plage temporelle
  - `/api/bms/recent` : snapshots récents
- **WebSocket** : notifications temps réel
- **MQTT** : ingestion de données BMS

## 4. Frontend (React)

- **Langage** : JavaScript/TypeScript (ES6+)
- **Framework** : React 18.2.0
- **UI** : Material-UI, Emotion, Framer Motion
- **Visualisation** : Recharts, React Gauge Chart
- **Communication** : Axios (REST), STOMP.js/SockJS (WebSocket)
- **Architecture** :
  - Composants fonctionnels (ex. BmsDashboard, SystemMonitorView)
  - Gestion d’état via hooks/contexts
  - Routage avec React Router

## 5. Scripts

- **simulate-bms-data.sh** : simule des données BMS
- **inject-test-data.sh** : injecte des jeux de données

## 6. Modélisation des données (Backend)

- **Entité principale** : `BmsSnapshot`
  - Stocke les mesures et états d’un BMS à un instant T
  - Colonnes JSON pour chaque sous-ensemble de données (SystemData, CapacityData, etc.)
  - Sérialisation/désérialisation automatique via JPA hooks

## 7. Sécurité & Configuration

- **CORS** : ouvert à tous (`@CrossOrigin("*")`)
- **Propriétés** : `application.properties` pour la config (ports, DB, MQTT, etc.)

## 8. Documentation & Références

- docs/technology-stack.md : stack technique
- docs/data-models-backend.md : modèles de données
- docs/api-contracts-backend.md : contrats d’API

---

> Ce document a été généré automatiquement à partir de la structure et des fichiers du projet (hors _bmad).
