# Architecture du Système Seplos BMS Monitor

## Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Seplos BMS Monitor                            │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────┐      MQTT      ┌──────────────┐    WebSocket   ┌─────────────┐
│   BMS Seplos │ ─────────────> │   Backend    │ ────────────> │   Frontend  │
│  (Hardware)  │  seplos/bms    │ Spring Boot  │   Real-time    │    React    │
└──────────────┘                └──────────────┘                 └─────────────┘
                                       │                                │
                                       │                                │
                                       v                                v
                                ┌──────────┐                    ┌──────────┐
                                │ Database │                    │ Browser  │
                                │    H2    │                    │  Client  │
                                └──────────┘                    └──────────┘
```

## Composants Principaux

### 1. BMS Seplos (Source des Données)
- **Type**: Matériel physique
- **Rôle**: Système de gestion de batterie qui surveille et contrôle le pack de batteries
- **Communication**: Publie les données sur MQTT

### 2. Serveur MQTT (Broker)
- **Adresse**: vzbenslimane.serveuttp.com:1883
- **Rôle**: Courtier de messages entre le BMS et l'application
- **Topic**: seplos/bms
- **Sécurité**: Authentification par username/password

### 3. Backend Spring Boot

#### 3.1 Couche MQTT
```
MqttConfig.java
├── Connexion au broker MQTT
├── Configuration Eclipse Paho
├── Souscription au topic seplos/bms
└── Reconnexion automatique

MqttMessageHandler.java
├── Réception des messages MQTT
├── Parsing JSON vers objets Java
├── Validation des données
├── Calcul des statistiques
└── Persistance en base de données
```

#### 3.2 Couche Service
```
BmsDataService.java
├── Logique métier
├── Sauvegarde en base de données
├── Diffusion WebSocket temps réel
└── Requêtes de données historiques
```

#### 3.3 Couche Repository
```
BmsDataRepository.java (JPA)
├── CRUD opérations
├── Requêtes personnalisées
├── Recherche par date/alarmes
└── Gestion du cycle de vie des données
```

#### 3.4 Couche Contrôleur
```
BmsDataController.java (REST API)
├── GET /api/bms/latest/{deviceId}
├── GET /api/bms/device/{deviceId}
├── GET /api/bms/recent?hours=24
├── GET /api/bms/alarms
└── DELETE /api/bms/cleanup
```

#### 3.5 Couche WebSocket
```
WebSocketConfig.java
├── Configuration STOMP
├── Endpoints /ws
├── Topic /topic/bms-data
└── SockJS fallback
```

### 4. Base de Données H2
```
Tables:
├── bms_data (table principale)
├── battery_pack
├── cell (1-16 cellules)
├── temperature (capteurs)
├── alarms
├── warnings
└── system_info
```

### 5. Frontend React

#### 5.1 Services
```
api.js
└── Axios HTTP client pour REST API

websocket.js
├── SockJS + STOMP client
├── Connexion WebSocket
├── Callbacks pour messages temps réel
└── Reconnexion automatique
```

#### 5.2 Hooks
```
useBmsData.js
├── Charge données initiales (REST)
├── Écoute WebSocket temps réel
├── Gestion état (loading, error)
└── Mise à jour automatique interface
```

#### 5.3 Composants
```
App.js (Root)
├── BatteryPackCard
│   ├── SOC/SOH avec barres de progression
│   ├── Tension, courant, puissance
│   └── Statistiques cellules
│
├── CellsChart
│   ├── Graphique en barres (Recharts)
│   ├── Indication équilibrage
│   └── Ligne moyenne
│
├── TemperatureCard
│   ├── Grille de capteurs
│   ├── Code couleur thermique
│   └── Min/Max/Moyenne
│
├── AlarmsWarningsCard
│   ├── Liste alarmes critiques
│   ├── Avertissements
│   └── Expansion/réduction
│
└── SystemInfoCard
    ├── Infos BMS
    ├── Temps fonctionnement
    ├── Utilisation ressources
    └── Configuration
```

## Flux de Données

### Flux Temps Réel (MQTT → WebSocket)

```
1. BMS Seplos
   └─> Mesure données (tension, courant, température)
       └─> Formatage JSON
           └─> Publication MQTT sur seplos/bms

2. Backend reçoit message MQTT
   └─> MqttMessageHandler.handleMessage()
       └─> Parse JSON → objets Java
           └─> Calcul statistiques cellules
               └─> Sauvegarde BmsDataRepository
                   └─> Diffusion WebSocket (/topic/bms-data)

3. Frontend écoute WebSocket
   └─> Réception message
       └─> Mise à jour state React (useBmsData)
           └─> Re-render composants
               └─> Affichage temps réel
```

### Flux Historique (REST API)

```
1. Frontend (au chargement)
   └─> HTTP GET /api/bms/latest/SEPLOS-001
       └─> Backend: BmsDataController
           └─> BmsDataService.getLatestData()
               └─> BmsDataRepository.findFirstBy...()
                   └─> Requête JPA sur H2
                       └─> Retour JSON
                           └─> Affichage dans React
```

## Modèle de Données Détaillé

### Relations JPA

```
BmsData (1)
├─── (1:1) → BatteryPack
├─── (1:N) → Cell (List<Cell>)
├─── (1:N) → Temperature (List<Temperature>)
├─── (1:1) → Alarms
├─── (1:1) → Warnings
├─── (1:1) → SystemInfo
└─── (Embedded) → CellStatistics
```

### Stratégies de Cascade
- **CascadeType.ALL**: Toutes les entités liées
- **orphanRemoval = true**: Suppression automatique des orphelins
- Garantit l'intégrité référentielle

## Patterns et Concepts Utilisés

### Backend
- **Repository Pattern**: Abstraction de la couche données
- **Service Layer**: Logique métier séparée
- **DTO Pattern**: Transfert de données via JSON
- **Observer Pattern**: Publication/Souscription MQTT
- **Message-Driven Architecture**: Réactivité aux messages MQTT
- **WebSocket Push**: Notifications temps réel

### Frontend
- **Hooks Pattern**: Logique réutilisable (useBmsData)
- **Component Composition**: Composants modulaires
- **Controlled Components**: Gestion d'état React
- **Real-time Updates**: WebSocket subscription
- **Responsive Design**: Material-UI Grid system

## Sécurité

### Backend
- CORS configuré pour accepter les requêtes frontend
- Authentification MQTT (username/password)
- Validation des données JSON entrantes
- Protection contre injection SQL (JPA/Hibernate)

### Base de Données
- Base embarquée (pas d'accès réseau par défaut)
- Console H2 (désactiver en production)

### Frontend
- Communication HTTPS recommandée en production
- Pas de credentials stockés côté client
- WebSocket sécurisé (WSS) recommandé en production

## Scalabilité et Performance

### Backend
- **Connection Pooling**: Gestion connexions DB
- **Lazy Loading**: Chargement à la demande des relations
- **Caching**: Possibilité d'ajouter Redis/Caffeine
- **Async Processing**: Messages MQTT traités de façon asynchrone

### Frontend
- **Code Splitting**: Chargement lazy des composants
- **Memoization**: React.memo pour optimiser re-renders
- **Virtual Scrolling**: Pour listes longues (si nécessaire)

### Base de Données
- **Indexation**: Sur deviceId et timestamp
- **Cleanup automatique**: Suppression données anciennes
- **Pagination**: API REST supporte la pagination

## Monitoring et Debugging

### Logs Backend
```
2024-01-16 10:30:15 INFO  - Message MQTT reçu
2024-01-16 10:30:15 DEBUG - Parsing JSON: {"deviceId": "SEPLOS-001"...}
2024-01-16 10:30:15 INFO  - Données BMS sauvegardées avec succès
```

### Console H2
- Inspection des données en temps réel
- Requêtes SQL personnalisées
- Analyse de la structure

### DevTools React
- State des composants
- Props debugging
- Network tab pour WebSocket

## Déploiement

### Développement
```
Backend:  localhost:8080
Frontend: localhost:3000
H2:       localhost:8080/h2-console
```

### Production (Recommandé)
```
Backend:  https://api.example.com
Frontend: https://bms.example.com
Database: PostgreSQL/MySQL externe
MQTT:     Connexion sécurisée (TLS)
WebSocket: WSS (WebSocket Secure)
```

## Extensions Futures

### Fonctionnalités
- Notifications email/SMS pour alarmes critiques
- Export de rapports PDF/Excel
- Graphiques historiques avancés
- Prédictions IA pour la santé batterie
- Multi-device support (plusieurs BMS)
- Gestion des utilisateurs et permissions

### Intégrations
- Prometheus/Grafana pour métriques
- ELK Stack pour logs centralisés
- Home Assistant integration
- API webhook pour événements
- Cloud storage pour backup

### Performance
- Migration vers PostgreSQL/MySQL
- Redis pour caching
- Kafka pour message streaming
- Load balancing (plusieurs instances)
