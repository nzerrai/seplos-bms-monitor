---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - 'docs/index.md'
  - 'docs/technology-stack.md'
  - 'docs/api-contracts-backend.md'
  - 'docs/data-models-backend.md'
  - 'docs/ui-component-inventory-frontend.md'
workflowType: 'architecture'
project_name: 'seplosbms'
user_name: 'Nouredine'
date: '2026-01-25'
lastStep: 8
status: 'complete'
completedAt: '2026-01-27'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

Le projet seplos-bms-monitor v2.0 ajoute deux fonctionnalités majeures à une application brownfield existante :

1. **Historical Charts (FR-HC)** - Système de visualisation de données historiques BMS
   - Graphiques multi-séries temporelles (voltage, courant, température, SOC)
   - Sélection de plages temporelles personnalisables (dernières heures, jours, semaines, plages custom)
   - Export de données au format CSV
   - Capacité de comparaison entre différentes périodes
   - Affichage simultané de 10 000+ points de données avec performance maintenue

2. **Email/SMS Notifications (FR-NOTIF)** - Système d'alertes multi-canal
   - Configuration de règles d'alertes basées sur seuils BMS (voltage, température, SOC, etc.)
   - Support multi-canal : Email, SMS, Webhooks
   - Gestion de contacts et groupes de notification
   - Templates de messages personnalisables
   - Historique complet des notifications envoyées
   - Mécanismes de retry pour garantir la livraison

**Non-Functional Requirements:**

- **Performance (NFR-PERF)** - Exigences strictes pour expérience utilisateur fluide
  - Chargement initial application : < 2 secondes
  - Rendu graphiques historiques : < 500ms
  - Support affichage simultané de 10 000+ points de données
  - Requêtes API historiques optimisées avec pagination

- **Fiabilité (NFR-REL)** - Haute disponibilité et garanties de livraison
  - Disponibilité système : 99.5%
  - Livraison garantie des notifications critiques (retry automatique)
  - Mécanismes de fallback pour échecs email/SMS

- **Sécurité (NFR-SEC)** - Protection des données sensibles
  - Authentification utilisateur pour accès notifications
  - Protection credentials API (SMTP, SMS providers)
  - Validation rigoureuse des entrées utilisateur

- **Maintenabilité (NFR-MAIN)** - Code maintenable à long terme
  - Architecture modulaire et testable
  - Documentation technique complète
  - Respect des patterns établis dans le brownfield

**Scale & Complexity:**

- **Primary domain:** Full-Stack Web Application (SaaS)
- **Complexity level:** Medium-High
- **Estimated architectural components:**
  - 8-12 nouveaux composants backend (services, repositories, controllers)
  - 10-15 nouveaux composants frontend React
  - 2 intégrations externes (Email provider, SMS provider)

### Technical Constraints & Dependencies

**Stack Technique Imposée (Brownfield):**

- **Frontend:** React 18.2.0 + Material-UI 5.15.0 + Recharts 2.10.3
- **Backend:** Spring Boot 3.2.1 + Java 17
- **Base de données:** H2 Database (embedded) - limitation pour volumes historiques importants
- **Communication:** REST API + WebSocket (STOMP) + MQTT (Eclipse Paho)

**Limitations Identifiées:**

1. **H2 Database Embedded:**
   - Pas de clustering natif
   - Performance limitée pour requêtes historiques sur gros volumes
   - **Nécessite:** Stratégie de data retention et archivage automatique

2. **Dépendances Externes Requises:**
   - Service Email : SMTP ou API tierce (SendGrid, AWS SES, etc.)
   - Service SMS : Provider API (Twilio, AWS SNS, etc.)
   - Configuration credentials sécurisée (secrets management)

### Cross-Cutting Concerns Identified

**Performance (Préoccupation Transversale Critique):**

La performance est la préoccupation architecturale prioritaire qui impactera tous les composants du système :

1. **Optimisation Requêtes Historiques:**
   - Indexation appropriée des tables BMS (timestamp, deviceId)
   - Pagination obligatoire pour éviter chargement complet datasets
   - Agrégation de données pour plages temporelles longues (moyennes horaires/journalières)
   - Caching stratégique des requêtes fréquentes

2. **Rendu Frontend Performant:**
   - Virtualisation pour grandes listes de données
   - Debouncing sur sélections de plages temporelles
   - Lazy loading des graphiques hors viewport
   - Optimisation re-renders React (memoization, useMemo, useCallback)

3. **Data Retention Strategy:**
   - Politique automatique de cleanup données anciennes
   - Archivage progressif (données détaillées → agrégées → supprimées)
   - Configuration retention period par type de données

4. **API Response Time:**
   - Target < 500ms pour endpoints historiques
   - Compression responses HTTP (Gzip)
   - Pagination avec cursors pour éviter offset coûteux

5. **Monitoring Performance:**
   - Métriques de performance des requêtes (temps réponse p50, p95, p99)
   - Alertes sur dégradation performance
   - Profiling régulier base de données

## Starter Template Evaluation

### Primary Technology Domain

**Full-Stack Web Application (SaaS)** - Brownfield project with established architecture

### Brownfield Context

**Situation:** Ce projet est un **brownfield existant** avec une stack technique complète déjà établie. Il n'y a pas d'initialisation de nouveau projet ni de starter template à évaluer.

**Stack Technique Existante (Imposée):**

**Frontend:**
- React 18.2.0 avec functional components et hooks
- Material-UI 5.15.0 pour les composants UI
- Recharts 2.10.3 pour les visualisations de données
- Emotion 11.11.x pour CSS-in-JS
- React Router pour la navigation
- SockJS + STOMP pour WebSocket real-time

**Backend:**
- Spring Boot 3.2.1 avec Java 17
- H2 Database (embedded) pour persistance
- Eclipse Paho MQTT Client pour ingestion BMS
- WebSocket (STOMP) pour communication temps réel
- Maven pour build et dépendances

### Architectural Patterns Established (Existants)

**Backend Architecture:**

- **Layered Architecture:** Controller → Service → Repository → Entity
- **REST API Conventions:** `/api/bms/*` endpoints avec CORS enabled
- **WebSocket Topics:** `/topic/bms/{deviceId}` pour broadcast temps réel
- **JSON Serialization Pattern:** Nested objects avec `@JsonProperty`
- **Service Layer Pattern:** Business logic encapsulée dans services

**Frontend Architecture:**

- **Component-based:** 40+ functional components React organisés par catégorie
- **Custom Hooks Pattern:** `useBmsData`, `useBmsSnapshot`, `useBmsDataWithRefresh`
- **Theme Context:** `ThemeContext` pour dark/light mode
- **Real-time Updates:** WebSocket subscription + polling fallback
- **Data Fetching:** Combinaison WebSocket + REST + polling

**Project Structure (Existing):**

```
backend/
├── src/main/java/com/seplos/bms/
│   ├── controller/      # REST controllers
│   ├── service/         # Business logic
│   ├── repository/      # Data access
│   ├── model/           # JPA entities + data models
│   └── config/          # Spring configuration

frontend/
├── src/
│   ├── components/      # React components
│   │   ├── modern/      # Modern dashboard components
│   │   └── v2/          # V2 layout system
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API clients
│   └── contexts/        # React contexts
```

### Development Approach for New Features

**Contrainte Brownfield:** Les nouvelles fonctionnalités (Historical Charts + Notifications) doivent s'intégrer dans l'architecture existante.

**Principes d'Intégration:**

1. **Backend:** Suivre le pattern Controller → Service → Repository établi
2. **Frontend:** Créer nouveaux composants React suivant les conventions existantes
3. **API:** Étendre `/api/bms/*` avec nouveaux endpoints cohérents
4. **Data Models:** Créer nouvelles entities JPA suivant le pattern JSON serialization
5. **Testing:** Utiliser les frameworks de test déjà configurés

**Note:** Aucune commande d'initialisation de projet n'est nécessaire. Le développement consistera à ajouter de nouvelles classes, composants et endpoints au codebase existant.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**

1. **Data Model for Historical Data** - Réutilisation `BmsSnapshot` avec indexation
2. **Authentication Method** - Spring Security + JWT pour sécuriser `/api/notifications/*`
3. **Data Models for Notifications** - 5 nouvelles entities JPA (AlertRule, Contact, ContactGroup, NotificationHistory, NotificationTemplate)
4. **Email Provider** - SMTP Simple via `spring-boot-starter-mail`
5. **SMS Provider** - Twilio API avec SDK Java
6. **API Endpoints Structure** - Sous-domaine `/api/notifications/*`

**Important Decisions (Shape Architecture):**

1. **Data Retention Strategy** - Scheduled cleanup automatique (90 jours)
2. **Secrets Management** - Environment Variables pour credentials
3. **State Management (Frontend)** - Context API (AuthContext, NotificationContext, HistoricalDataContext)
4. **Component Organization** - Architecture modulaire avec composition pour Historical Charts

**Deferred Decisions (Post-MVP):**

- Migration vers PostgreSQL (si H2 devient limitant)
- Mise en place monitoring avancé (Prometheus, Grafana)
- Webhooks pour notifications (intégration Slack, Teams)

---

### Data Architecture

**1.1 Historical Data Model:**
- **Decision:** Réutiliser table `BmsSnapshot` existante
- **Implementation:**
  - Index composé: `CREATE INDEX idx_device_timestamp ON bms_snapshot(device_id, timestamp DESC)`
  - Service layer agrège données pour plages > 7 jours (moyennes horaires/journalières)
  - Endpoint existant `/api/bms/device/{deviceId}/range` utilisé pour requêtes historiques
- **Rationale:** Cohérence brownfield, évite duplication, performance via indexation
- **Affects:** `BmsSnapshotService` (agrégation), `BmsSnapshotRepository` (requêtes optimisées)

**1.2 Data Retention Strategy:**
- **Decision:** Scheduled cleanup automatique via Spring `@Scheduled`
- **Configuration:**
  ```properties
  # application.properties
  data.retention.days=90
  data.cleanup.cron=0 0 2 * * ?  # 2h du matin quotidien
  ```
- **Implementation:**
  - Service `DataRetentionService` avec méthode `@Scheduled(cron = "${data.cleanup.cron}")`
  - Réutilise endpoint `DELETE /api/bms/cleanup?daysToKeep=${data.retention.days}`
- **Rationale:** Automatique, configurable, évite surcharge H2 embedded
- **Affects:** Nouveau service `DataRetentionService.java`

**1.3 Notification Data Models:**
- **Decision:** 5 nouvelles entities JPA avec relations `@OneToMany` / `@ManyToMany`
- **Entities Created:**
  1. **`AlertRule`** - Règles d'alertes
     - Fields: `id`, `name`, `deviceId`, `metricType`, `threshold`, `condition`, `channels`, `active`
     - Relations: `@ManyToMany` Contact, `@ManyToMany` ContactGroup

  2. **`Contact`** - Contacts individuels
     - Fields: `id`, `name`, `email`, `phone`, `active`

  3. **`ContactGroup`** - Groupes de contacts
     - Fields: `id`, `name`, `description`
     - Relations: `@ManyToMany` Contact

  4. **`NotificationHistory`** - Historique envois
     - Fields: `id`, `timestamp`, `alertRuleId`, `channel`, `recipient`, `status`, `message`
     - Relations: `@ManyToOne` AlertRule

  5. **`NotificationTemplate`** - Templates messages
     - Fields: `id`, `name`, `channel`, `subject`, `body`

- **Rationale:** Cohérence pattern brownfield, support requêtes relationnelles
- **Affects:**
  - Backend Model: 5 nouvelles entities dans `com.seplos.bms.model.notification/`
  - Backend Repository: 5 nouveaux repositories JPA

---

### Authentication & Security

**2.1 Authentication Method:**
- **Decision:** Spring Security + JWT (JSON Web Tokens)
- **Implementation:**
  - Endpoint `/api/auth/login` - Authentifie user, retourne JWT token
  - `JwtAuthenticationFilter` - Valide JWT sur requêtes protégées
  - `JwtTokenProvider` - Génère/valide tokens
  - Token expiration: 24h (configurable via `jwt.expiration`)
- **Dependencies:**
  ```xml
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
  </dependency>
  <dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt</artifactId>
    <version>0.12.5</version>
  </dependency>
  ```
- **Rationale:** Stateless, moderne, compatible React, production-ready
- **Affects:**
  - Backend: Packages `security/`, `auth/` (JwtAuthenticationFilter, JwtTokenProvider, UserDetailsService)
  - Frontend: Service `authService.js`, `AuthContext.js`
  - Security Config: Protège `/api/notifications/**`, expose `/api/auth/**`

**2.2 Secrets Management:**
- **Decision:** Environment Variables (12-factor app)
- **Configuration:**
  ```properties
  # application.properties
  notification.email.smtp.host=${SMTP_HOST}
  notification.email.smtp.port=${SMTP_PORT:587}
  notification.email.smtp.username=${SMTP_USERNAME}
  notification.email.smtp.password=${SMTP_PASSWORD}
  notification.sms.twilio.account-sid=${TWILIO_ACCOUNT_SID}
  notification.sms.twilio.auth-token=${TWILIO_AUTH_TOKEN}
  notification.sms.twilio.phone-number=${TWILIO_PHONE_NUMBER}
  jwt.secret=${JWT_SECRET}
  ```
- **Rationale:** Simple, standard, credentials jamais en Git
- **Affects:** Backend Config (`@ConfigurationProperties` pour NotificationProperties)

---

### API & Communication Patterns

**3.1 Email Provider:**
- **Decision:** SMTP Simple via `spring-boot-starter-mail`
- **Implementation:**
  - Interface `EmailService` avec méthode `sendEmail(to, subject, body)`
  - Implémentation `SmtpEmailService` utilise JavaMail
  - Configuration SMTP via environment variables
- **Dependency:**
  ```xml
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-mail</artifactId>
  </dependency>
  ```
- **Rationale:** Intégré Spring Boot, flexible (Gmail dev, serveur dédié prod), remplaçable
- **Affects:**
  - Backend: `notification/service/EmailService.java`, `SmtpEmailService.java`
  - Config: SMTP settings

**3.2 SMS Provider:**
- **Decision:** Twilio API avec SDK Java officiel
- **Implementation:**
  - Interface `SmsService` avec méthode `sendSms(phoneNumber, message)`
  - Implémentation `TwilioSmsService` utilise Twilio SDK
  - Mock `MockSmsService` pour tests
- **Dependency:**
  ```xml
  <dependency>
    <groupId>com.twilio.sdk</groupId>
    <artifactId>twilio</artifactId>
    <version>10.0.0</version>
  </dependency>
  ```
- **Rationale:** API simple, fiable, SDK Java officiel, remplaçable via interface
- **Affects:**
  - Backend: `notification/service/SmsService.java`, `TwilioSmsService.java`, `MockSmsService.java`

**3.3 API Endpoints Structure:**
- **Decision:** Sous-domaine dédié `/api/notifications/*`
- **Endpoints:**

  **Alert Rules:**
  - `POST /api/notifications/rules` - Créer règle
  - `GET /api/notifications/rules` - Lister toutes règles
  - `GET /api/notifications/rules/{id}` - Détail règle
  - `PUT /api/notifications/rules/{id}` - Modifier règle
  - `DELETE /api/notifications/rules/{id}` - Supprimer règle
  - `POST /api/notifications/rules/{id}/toggle` - Activer/désactiver

  **Contacts & Groups:**
  - `POST /api/notifications/contacts` - Créer contact
  - `GET /api/notifications/contacts` - Lister contacts
  - `PUT /api/notifications/contacts/{id}` - Modifier contact
  - `DELETE /api/notifications/contacts/{id}` - Supprimer contact
  - `POST /api/notifications/groups` - Créer groupe
  - `GET /api/notifications/groups` - Lister groupes

  **History & Testing:**
  - `GET /api/notifications/history?page=0&size=20` - Historique paginé
  - `POST /api/notifications/test` - Tester notification

- **Security:** Tous `/api/notifications/**` nécessitent JWT authentication
- **Rationale:** Séparation domaines BMS vs Notifications, sécurisation claire
- **Affects:**
  - Backend: `NotificationController.java`
  - Security Config: `http.authorizeRequests().requestMatchers("/api/notifications/**").authenticated()`

---

### Frontend Architecture

**4.1 State Management:**
- **Decision:** Context API (React natif)
- **Implementation:**

  **AuthContext:**
  ```javascript
  // src/contexts/AuthContext.js
  - State: { user, token, isAuthenticated, loading }
  - Methods: login(username, password), logout(), refreshToken()
  ```

  **NotificationContext:**
  ```javascript
  // src/contexts/NotificationContext.js
  - State: { rules, contacts, groups, history, loading }
  - Methods: createRule(), updateRule(), deleteRule(), fetchHistory()
  ```

  **HistoricalDataContext:**
  ```javascript
  // src/contexts/HistoricalDataContext.js
  - State: { timeRange, selectedMetrics, data, loading }
  - Methods: setTimeRange(), toggleMetric(), fetchData(), exportCsv()
  ```

- **Rationale:** Cohérence avec `ThemeContext` existant, pas de nouvelle dépendance
- **Affects:**
  - Frontend: 3 nouveaux contexts dans `src/contexts/`
  - Optimisations: `useMemo`, `useCallback` pour performance

**4.2 Historical Charts Component Organization:**
- **Decision:** Architecture modulaire avec composition
- **Structure:**
  ```
  frontend/src/components/historical/
  ├── HistoricalDashboard.js           # Dashboard principal (layout)
  ├── charts/
  │   ├── BaseHistoricalChart.js       # Base Recharts (LineChart/AreaChart)
  │   ├── VoltageHistoryChart.js       # Voltage over time
  │   ├── CurrentHistoryChart.js       # Current over time
  │   ├── TemperatureHistoryChart.js   # Temperature over time
  │   └── SocHistoryChart.js           # SOC over time
  ├── controls/
  │   ├── TimeRangePicker.js           # MUI DateRangePicker
  │   ├── MetricSelector.js            # Checkboxes pour métriques
  │   └── ExportButton.js              # Export CSV
  └── hooks/
      ├── useHistoricalData.js         # Fetch /api/bms/device/{id}/range
      └── useChartConfig.js            # Configuration Recharts (colors, axes)
  ```

- **Component Responsibilities:**
  - `HistoricalDashboard` - Layout principal, intègre TimeRangePicker + charts sélectionnés
  - `BaseHistoricalChart` - Wrapper Recharts réutilisable (ResponsiveContainer, grid, tooltip)
  - Composants charts spécialisés - Configurent data keys, couleurs, unités spécifiques
  - `useHistoricalData` - Fetch API avec cache, gère pagination automatique

- **Rationale:** Cohérent avec pattern brownfield (modern/, v2/), facilite réutilisation et tests
- **Affects:**
  - Frontend: Nouveaux composants dans `src/components/historical/`
  - Routing: Nouvelle route `/historical` dans React Router

---

### Decision Impact Analysis

**Implementation Sequence:**

1. **Phase 1: Foundation (Backend)**
   - Setup Spring Security + JWT
   - Créer entities JPA notifications (AlertRule, Contact, etc.)
   - Implémenter repositories JPA
   - Ajouter index sur `bms_snapshot(device_id, timestamp)`

2. **Phase 2: Services (Backend)**
   - Implémenter `EmailService` (SMTP)
   - Implémenter `SmsService` (Twilio)
   - Créer `NotificationService` (business logic alertes)
   - Créer `DataRetentionService` (scheduled cleanup)

3. **Phase 3: API (Backend)**
   - Implémenter `/api/auth/login`
   - Implémenter `/api/notifications/*` endpoints
   - Configurer Spring Security pour protéger routes

4. **Phase 4: Frontend Foundation**
   - Créer `AuthContext`, `NotificationContext`, `HistoricalDataContext`
   - Créer `authService.js` API client
   - Créer `notificationService.js` API client

5. **Phase 5: UI Components**
   - Implémenter Historical Charts (dashboard + composants)
   - Implémenter Notification Management UI (rules, contacts, groups)
   - Intégrer avec React Router

**Cross-Component Dependencies:**

- **Authentication** bloque **Notification API** (JWT requis)
- **Data Models** bloquent **Services** (entities nécessaires)
- **Services** bloquent **Controllers** (business logic requise)
- **API** bloque **Frontend** (endpoints nécessaires)
- **Contexts** bloquent **UI Components** (state management requis)

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:** 15 zones où les agents IA pourraient faire des choix différents, résolues par des patterns obligatoires basés sur le brownfield existant.

---

### Naming Patterns

**Database Naming Conventions (H2 Embedded):**

- **Tables**: `snake_case` lowercase
  - ✅ `alert_rule`, `contact_group`, `notification_history`
  - ❌ `AlertRule`, `alertRule`

- **Colonnes**: `snake_case` lowercase
  - ✅ `device_id`, `created_at`, `alert_rule_id`
  - ❌ `deviceId`, `createdAt`

- **Foreign Keys**: `{referenced_table}_id`
  - ✅ `alert_rule_id`, `contact_group_id`
  - ❌ `fk_alert_rule`, `alertRuleId`

- **Indexes**: `idx_{table}_{column(s)}`
  - ✅ `idx_alert_rule_device_id`, `idx_notification_history_timestamp`
  - ❌ `alert_rule_device_id_index`

**API Naming Conventions:**

- **Endpoints**: Plural resources `/api/{domain}/{resources}`
  - ✅ `/api/notifications/rules`, `/api/notifications/contacts`
  - ❌ `/api/notifications/rule`, `/api/notification/rules`

- **Path Parameters**: `{camelCase}`
  - ✅ `/api/notifications/rules/{id}`, `/api/bms/device/{deviceId}`
  - ❌ `/api/notifications/rules/:id`, `/api/bms/device/{device_id}`

- **Query Parameters**: `camelCase`
  - ✅ `?page=0&size=20&deviceId=SEPLOS-001&startDate=...`
  - ❌ `?page=0&size=20&device_id=SEPLOS-001&start_date=...`

- **HTTP Methods**:
  - `POST` - Create resource
  - `GET` - Read resource(s)
  - `PUT` - Update entire resource
  - `PATCH` - Update partial resource
  - `DELETE` - Delete resource

**Backend Code Naming (Java):**

- **Packages**: lowercase `com.seplos.bms.{module}`
  - ✅ `com.seplos.bms.notification.service`
  - ❌ `com.seplos.bms.Notification.Service`

- **Classes**: PascalCase + Type suffix
  - Entities: ✅ `AlertRule.java`, `Contact.java`
  - Services: ✅ `NotificationService.java`, `EmailService.java`
  - Controllers: ✅ `NotificationController.java`
  - Repositories: ✅ `AlertRuleRepository.java`
  - ❌ `alert_rule.java`, `notificationService.java`

- **Methods**: camelCase, verbs
  - ✅ `createAlertRule()`, `sendNotification()`, `findByDeviceId()`
  - ❌ `create_alert_rule()`, `CreateAlertRule()`, `alertRule()`

- **Variables**: camelCase, nouns
  - ✅ `alertRule`, `deviceId`, `notificationHistory`
  - ❌ `alert_rule`, `AlertRule`, `notification_history`

- **Constants**: UPPER_SNAKE_CASE
  - ✅ `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT_MS`
  - ❌ `maxRetryAttempts`, `defaultTimeoutMs`

**Frontend Code Naming (React/JavaScript):**

- **Component Files**: PascalCase `.js` extension
  - ✅ `HistoricalDashboard.js`, `TimeRangePicker.js`, `AlertRuleForm.js`
  - ❌ `historical-dashboard.js`, `timeRangePicker.js`

- **Hook Files**: camelCase starting with `use`
  - ✅ `useHistoricalData.js`, `useNotifications.js`, `useAuth.js`
  - ❌ `UseHistoricalData.js`, `historical-data-hook.js`

- **Service Files**: camelCase + `Service` suffix
  - ✅ `authService.js`, `notificationService.js`, `bmsService.js`
  - ❌ `AuthService.js`, `auth-service.js`

- **Context Files**: PascalCase + `Context` suffix
  - ✅ `AuthContext.js`, `NotificationContext.js`
  - ❌ `authContext.js`, `auth-context.js`

- **Functions**: camelCase, verbs
  - ✅ `fetchHistoricalData()`, `handleSubmit()`, `toggleMetric()`
  - ❌ `fetch_historical_data()`, `HandleSubmit()`

- **Variables**: camelCase, nouns
  - ✅ `timeRange`, `selectedMetrics`, `isLoading`
  - ❌ `time_range`, `TimeRange`, `is_loading`

- **Component Props**: camelCase
  - ✅ `<Chart data={data} isLoading={loading} onExport={handleExport} />`
  - ❌ `<Chart Data={data} is_loading={loading} />`

- **Dossiers**: lowercase, kebab-case si nécessaire
  - ✅ `components/`, `historical/`, `charts/`, `hooks/`
  - ❌ `Components/`, `Historical/`, `Charts/`

---

### Structure Patterns

**Project Organization (Backend):**

```
backend/src/
├── main/java/com/seplos/bms/
│   ├── model/
│   │   ├── BmsSnapshot.java              # Existant
│   │   └── notification/
│   │       ├── AlertRule.java            # Nouveau
│   │       ├── Contact.java
│   │       ├── ContactGroup.java
│   │       ├── NotificationHistory.java
│   │       └── NotificationTemplate.java
│   ├── repository/
│   │   ├── BmsSnapshotRepository.java    # Existant
│   │   └── notification/
│   │       ├── AlertRuleRepository.java  # Nouveau
│   │       ├── ContactRepository.java
│   │       └── ...
│   ├── service/
│   │   ├── BmsSnapshotService.java       # Existant
│   │   └── notification/
│   │       ├── NotificationService.java  # Nouveau
│   │       ├── EmailService.java
│   │       ├── SmsService.java
│   │       └── DataRetentionService.java
│   ├── controller/
│   │   ├── BmsController.java            # Existant
│   │   └── NotificationController.java   # Nouveau
│   ├── security/
│   │   ├── JwtAuthenticationFilter.java  # Nouveau
│   │   └── JwtTokenProvider.java
│   └── config/
│       ├── SecurityConfig.java           # Nouveau
│       └── NotificationProperties.java
└── test/java/com/seplos/bms/            # Tests miroir structure
```

**Project Organization (Frontend):**

```
frontend/src/
├── components/
│   ├── historical/                       # Nouveau
│   │   ├── HistoricalDashboard.js
│   │   ├── charts/
│   │   ├── controls/
│   │   └── hooks/
│   ├── notifications/                    # Nouveau
│   │   ├── AlertRuleManager.js
│   │   ├── ContactManager.js
│   │   └── NotificationHistory.js
│   ├── modern/                          # Existant
│   └── v2/                              # Existant
├── contexts/
│   ├── ThemeContext.js                  # Existant
│   ├── AuthContext.js                   # Nouveau
│   ├── NotificationContext.js           # Nouveau
│   └── HistoricalDataContext.js         # Nouveau
├── hooks/
│   ├── useBmsData.js                    # Existant
│   ├── useHistoricalData.js             # Nouveau
│   └── useAuth.js                       # Nouveau
└── services/
    ├── bmsService.js                    # Existant
    ├── authService.js                   # Nouveau
    └── notificationService.js           # Nouveau
```

**Test Organization:**

- **Backend Tests**: Structure Maven standard
  - Location: `src/test/java/com/seplos/bms/{package}/`
  - Naming: `{ClassName}Test.java`
  - Example: `src/test/java/com/seplos/bms/service/notification/NotificationServiceTest.java`

- **Frontend Tests**: Co-localisés avec composants
  - Location: À côté du fichier testé
  - Naming: `{ComponentName}.test.js`
  - Example: `HistoricalDashboard.test.js` à côté de `HistoricalDashboard.js`

---

### Format Patterns

**API Response Formats:**

- **Success Response (Single Object)**: Retour direct de l'objet
  ```json
  GET /api/notifications/rules/123
  {
    "id": 123,
    "name": "High Voltage Alert",
    "deviceId": "SEPLOS-001",
    "threshold": 55.0,
    "active": true
  }
  ```

- **Success Response (Collection)**: Retour direct de l'array
  ```json
  GET /api/notifications/rules
  [
    {"id": 1, "name": "Alert 1", ...},
    {"id": 2, "name": "Alert 2", ...}
  ]
  ```

- **Success Response (Paginated)**: Spring Data Page format
  ```json
  GET /api/notifications/history?page=0&size=20
  {
    "content": [{...}, {...}],
    "pageable": {"pageNumber": 0, "pageSize": 20},
    "totalElements": 150,
    "totalPages": 8,
    "last": false
  }
  ```

- **Error Response**: Spring Boot default format
  ```json
  {
    "timestamp": "2026-01-25T20:15:30.000+00:00",
    "status": 404,
    "error": "Not Found",
    "message": "Alert rule not found with id: 999",
    "path": "/api/notifications/rules/999"
  }
  ```

**Data Exchange Formats:**

- **JSON Field Naming**: camelCase
  - ✅ `{"deviceId": "...", "createdAt": "...", "isActive": true}`
  - ❌ `{"device_id": "...", "created_at": "...", "is_active": 1}`

- **Date/Time Format**: ISO 8601 strings avec timezone
  - ✅ `"2026-01-25T19:30:00Z"`, `"2026-01-25T19:30:00+01:00"`
  - ❌ `1737835800000`, `"2026-01-25 19:30:00"`

- **Boolean Values**: `true` / `false` (JSON native)
  - ✅ `{"active": true, "enabled": false}`
  - ❌ `{"active": 1, "enabled": 0}`

- **Null Handling**: Explicit `null`
  - ✅ `{"email": null, "phone": "+123456"}`

---

### Enforcement Guidelines

**Tous les Agents IA DOIVENT:**

1. Respecter les conventions de naming établies (snake_case DB, camelCase API/code)
2. Suivre la structure de projet brownfield établie
3. Utiliser les formats standardisés pour API responses
4. Implémenter error handling via patterns définis
5. Maintenir cohérence avec patterns existants

**Pattern Enforcement:**

- Vérification via revue de code
- Documentation des déviations dans commit messages
- Patterns amendables via workflow architecture

---

## Project Structure & Boundaries

### Complete Project Directory Structure

```
seplos-bms-monitor/
├── README.md
├── .gitignore
├── .vscode/                          # Configuration VSCode
│
├── _bmad/                            # BMad Method configuration
│   ├── bmm/
│   │   ├── config.yaml
│   │   ├── workflows/
│   │   └── agents/
│   └── core/
│
├── _bmad-output/                     # Artéfacts de planification BMad
│   ├── planning-artifacts/
│   │   ├── prd.md
│   │   └── architecture.md
│   ├── implementation-artifacts/
│   └── analysis/
│
├── docs/                             # Documentation projet
│   ├── index.md
│   ├── technology-stack.md
│   ├── api-contracts-backend.md
│   ├── data-models-backend.md
│   └── ui-component-inventory-frontend.md
│
├── scripts/                          # Scripts utilitaires
│
├── backend/                          # Backend Spring Boot
│   ├── pom.xml                       # Maven configuration
│   ├── .gitignore
│   ├── data/                         # Base de données H2 (ignoré par git)
│   │   └── bms_monitor.mv.db
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/seplos/bms/
│   │   │   │   ├── BmsMonitorApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   ├── WebSocketConfig.java
│   │   │   │   │   ├── SecurityConfig.java        # [NEW v2.0] JWT Security
│   │   │   │   │   ├── SchedulingConfig.java      # [NEW v2.0] Scheduled jobs
│   │   │   │   │   └── NotificationConfig.java    # [NEW v2.0] Email/SMS config
│   │   │   │   ├── controller/
│   │   │   │   │   ├── BmsController.java         # [EXISTING] Main BMS endpoints
│   │   │   │   │   ├── AuthController.java        # [NEW v2.0] Login, Token refresh
│   │   │   │   │   ├── AlertRuleController.java   # [NEW v2.0] /api/notifications/rules
│   │   │   │   │   ├── ContactController.java     # [NEW v2.0] /api/notifications/contacts
│   │   │   │   │   ├── ContactGroupController.java # [NEW v2.0] /api/notifications/groups
│   │   │   │   │   ├── NotificationHistoryController.java # [NEW v2.0] /api/notifications/history
│   │   │   │   │   └── NotificationTemplateController.java # [NEW v2.0] /api/notifications/templates
│   │   │   │   ├── model/
│   │   │   │   │   ├── BmsSnapshot.java           # [EXISTING] Main JPA entity
│   │   │   │   │   ├── CurrentData.java
│   │   │   │   │   ├── VoltageData.java
│   │   │   │   │   ├── TemperatureData.java
│   │   │   │   │   ├── CellsData.java
│   │   │   │   │   ├── CellTemperatureData.java
│   │   │   │   │   ├── CapacityData.java
│   │   │   │   │   ├── SystemData.java
│   │   │   │   │   ├── InfoData.java
│   │   │   │   │   ├── FunctionData.java
│   │   │   │   │   ├── SettingsData.java
│   │   │   │   │   ├── PicData.java
│   │   │   │   │   ├── OperationMode.java         # [EXISTING] Enums
│   │   │   │   │   ├── ControlStatus.java
│   │   │   │   │   ├── CellStatus.java
│   │   │   │   │   ├── TemperatureStatus.java
│   │   │   │   │   ├── Warnings.java
│   │   │   │   │   ├── Protections.java
│   │   │   │   │   ├── AlertRule.java             # [NEW v2.0] Règles d'alertes
│   │   │   │   │   ├── Contact.java               # [NEW v2.0] Contacts individuels
│   │   │   │   │   ├── ContactGroup.java          # [NEW v2.0] Groupes de contacts
│   │   │   │   │   ├── NotificationHistory.java   # [NEW v2.0] Historique notifications
│   │   │   │   │   ├── NotificationTemplate.java  # [NEW v2.0] Templates messages
│   │   │   │   │   └── User.java                  # [NEW v2.0] User entity pour JWT
│   │   │   │   ├── repository/
│   │   │   │   │   ├── BmsSnapshotRepository.java # [EXISTING]
│   │   │   │   │   ├── AlertRuleRepository.java   # [NEW v2.0]
│   │   │   │   │   ├── ContactRepository.java     # [NEW v2.0]
│   │   │   │   │   ├── ContactGroupRepository.java # [NEW v2.0]
│   │   │   │   │   ├── NotificationHistoryRepository.java # [NEW v2.0]
│   │   │   │   │   ├── NotificationTemplateRepository.java # [NEW v2.0]
│   │   │   │   │   └── UserRepository.java        # [NEW v2.0]
│   │   │   │   ├── service/
│   │   │   │   │   ├── BmsSnapshotService.java    # [EXISTING] Main BMS logic
│   │   │   │   │   ├── HistoricalDataService.java # [NEW v2.0] Agrégation historique
│   │   │   │   │   ├── DataRetentionService.java  # [NEW v2.0] Scheduled cleanup
│   │   │   │   │   ├── AlertRuleService.java      # [NEW v2.0] Business logic alertes
│   │   │   │   │   ├── NotificationService.java   # [NEW v2.0] Orchestration notifications
│   │   │   │   │   ├── EmailNotificationService.java # [NEW v2.0] SMTP email sender
│   │   │   │   │   ├── SmsNotificationService.java # [NEW v2.0] Twilio SMS sender
│   │   │   │   │   ├── ContactService.java        # [NEW v2.0] Contact management
│   │   │   │   │   ├── ContactGroupService.java   # [NEW v2.0] Group management
│   │   │   │   │   ├── NotificationHistoryService.java # [NEW v2.0] History tracking
│   │   │   │   │   ├── NotificationTemplateService.java # [NEW v2.0] Template rendering
│   │   │   │   │   ├── AuthService.java           # [NEW v2.0] JWT token management
│   │   │   │   │   └── UserService.java           # [NEW v2.0] User CRUD
│   │   │   │   ├── security/                      # [NEW v2.0] JWT Security
│   │   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   │   └── UserPrincipal.java
│   │   │   │   ├── dto/                           # [NEW v2.0] Data Transfer Objects
│   │   │   │   │   ├── request/
│   │   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   │   ├── AlertRuleRequest.java
│   │   │   │   │   │   ├── ContactRequest.java
│   │   │   │   │   │   └── ContactGroupRequest.java
│   │   │   │   │   └── response/
│   │   │   │   │       ├── JwtAuthResponse.java
│   │   │   │   │       ├── ApiResponse.java       # Wrapper standardisé
│   │   │   │   │       └── ErrorResponse.java     # Error handling standardisé
│   │   │   │   ├── exception/                     # [NEW v2.0] Global Exception Handling
│   │   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   │   ├── ResourceNotFoundException.java
│   │   │   │   │   ├── UnauthorizedException.java
│   │   │   │   │   └── ValidationException.java
│   │   │   │   └── mqtt/                          # [EXISTING] MQTT integration
│   │   │   │       ├── MqttConfig.java
│   │   │   │       └── MqttRealtimeService.java
│   │   │   └── resources/
│   │   │       ├── application.properties         # [UPDATED] Ajout config Email/SMS/JWT
│   │   │       ├── application-dev.properties
│   │   │       ├── application-prod.properties
│   │   │       └── data.sql                       # [NEW v2.0] Initial data seeding
│   │   └── test/java/com/seplos/bms/             # [NEW v2.0] Tests unitaires
│   │       ├── service/
│   │       │   ├── BmsSnapshotServiceTest.java
│   │       │   ├── AlertRuleServiceTest.java
│   │       │   ├── NotificationServiceTest.java
│   │       │   ├── EmailNotificationServiceTest.java
│   │       │   └── SmsNotificationServiceTest.java
│   │       ├── controller/
│   │       │   ├── BmsControllerTest.java
│   │       │   ├── AlertRuleControllerTest.java
│   │       │   └── AuthControllerTest.java
│   │       └── integration/
│   │           └── NotificationIntegrationTest.java
│   └── target/                                    # Build output (ignored)
│
├── frontend/                         # Frontend React
│   ├── package.json                  # NPM dependencies
│   ├── .gitignore
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   ├── src/
│   │   ├── index.js                  # Entry point
│   │   ├── index.css
│   │   ├── App.js                    # [EXISTING] Main routing
│   │   ├── AppMain.js                # [EXISTING] Navigation layout
│   │   ├── AppMonitor.js             # [EXISTING] Real-time monitoring
│   │   ├── components/
│   │   │   ├── BmsDashboard.js       # [EXISTING] Main dashboard
│   │   │   ├── BatteryPackCard.js    # [EXISTING]
│   │   │   ├── BatteryPackCard.v2.js # [EXISTING] Version améliorée
│   │   │   ├── SystemInfoCard.js     # [EXISTING]
│   │   │   ├── SystemInfoCard.v2.js  # [EXISTING]
│   │   │   ├── AlarmsWarningsCard.js # [EXISTING]
│   │   │   ├── AlarmsWarningsCard.v2.js # [EXISTING]
│   │   │   ├── TemperatureCard.js    # [EXISTING]
│   │   │   ├── TemperatureCard.v2.js # [EXISTING]
│   │   │   ├── CellsChart.js         # [EXISTING]
│   │   │   ├── CellsChart.v2.js      # [EXISTING]
│   │   │   ├── RefreshControl.js     # [EXISTING]
│   │   │   ├── RealTimeDataView.js   # [EXISTING] Vue temps réel
│   │   │   ├── HistoryDataView.js    # [EXISTING] Vue historique simple
│   │   │   ├── ParameterManagementView.js # [EXISTING]
│   │   │   ├── NetworkSettingsView.js # [EXISTING]
│   │   │   ├── SystemMonitorView.js  # [EXISTING]
│   │   │   ├── TabbedSystemView.js   # [EXISTING]
│   │   │   ├── modern/               # [EXISTING] Modern components
│   │   │   ├── v2/                   # [EXISTING] Version 2 components
│   │   │   ├── historical/           # [NEW v2.0] Historical Charts Module
│   │   │   │   ├── HistoricalDashboard.js
│   │   │   │   ├── TimeRangePicker.js
│   │   │   │   ├── AggregationSelector.js
│   │   │   │   ├── VoltageHistoryChart.js
│   │   │   │   ├── CurrentHistoryChart.js
│   │   │   │   ├── TemperatureHistoryChart.js
│   │   │   │   ├── SocHistoryChart.js
│   │   │   │   ├── CellComparisonChart.js
│   │   │   │   └── ExportDataButton.js
│   │   │   ├── notifications/        # [NEW v2.0] Notifications Module
│   │   │   │   ├── NotificationDashboard.js
│   │   │   │   ├── AlertRuleList.js
│   │   │   │   ├── AlertRuleForm.js
│   │   │   │   ├── ContactList.js
│   │   │   │   ├── ContactForm.js
│   │   │   │   ├── ContactGroupList.js
│   │   │   │   ├── ContactGroupForm.js
│   │   │   │   ├── NotificationHistoryTable.js
│   │   │   │   ├── NotificationTemplateEditor.js
│   │   │   │   └── TestNotificationDialog.js
│   │   │   ├── auth/                 # [NEW v2.0] Authentication Module
│   │   │   │   ├── LoginForm.js
│   │   │   │   ├── ProtectedRoute.js
│   │   │   │   └── LogoutButton.js
│   │   │   └── common/               # [NEW v2.0] Shared UI Components
│   │   │       ├── LoadingSpinner.js
│   │   │       ├── ErrorBoundary.js
│   │   │       ├── ConfirmDialog.js
│   │   │       └── Snackbar.js
│   │   ├── contexts/                 # [EXISTING] Context API
│   │   │   ├── AuthContext.js        # [NEW v2.0] JWT auth context
│   │   │   ├── NotificationContext.js # [NEW v2.0] Notification state
│   │   │   └── HistoricalDataContext.js # [NEW v2.0] Historical data state
│   │   ├── hooks/                    # [EXISTING] Custom React Hooks
│   │   │   ├── useBmsData.js         # [EXISTING] Real-time BMS data
│   │   │   ├── useAuth.js            # [NEW v2.0] Authentication hook
│   │   │   ├── useHistoricalData.js  # [NEW v2.0] Historical data fetching
│   │   │   ├── useAlertRules.js      # [NEW v2.0] Alert rules CRUD
│   │   │   ├── useContacts.js        # [NEW v2.0] Contacts CRUD
│   │   │   ├── useNotificationHistory.js # [NEW v2.0] History fetching
│   │   │   └── useWebSocket.js       # [NEW v2.0] Extracted WebSocket logic
│   │   ├── services/                 # [EXISTING] API & WebSocket Services
│   │   │   ├── api.js                # [EXISTING] Axios instance
│   │   │   ├── authService.js        # [NEW v2.0] Login, token refresh, logout
│   │   │   ├── bmsService.js         # [EXISTING] BMS endpoints
│   │   │   ├── historicalDataService.js # [NEW v2.0] Historical charts API
│   │   │   ├── alertRuleService.js   # [NEW v2.0] Alert rules API
│   │   │   ├── contactService.js     # [NEW v2.0] Contacts API
│   │   │   ├── contactGroupService.js # [NEW v2.0] Groups API
│   │   │   ├── notificationHistoryService.js # [NEW v2.0] History API
│   │   │   ├── notificationTemplateService.js # [NEW v2.0] Templates API
│   │   │   └── websocketService.js   # [EXISTING] STOMP WebSocket
│   │   └── utils/                    # [NEW v2.0] Utility functions
│   │       ├── dateUtils.js          # Date formatting helpers
│   │       ├── chartUtils.js         # Chart data transformation
│   │       ├── validators.js         # Form validation helpers
│   │       └── constants.js          # Application constants
│   ├── build/                        # Production build (ignored)
│   └── node_modules/                 # NPM packages (ignored)
│
└── .env.example                      # [NEW v2.0] Environment variables template
```

**Légende:**
- `[EXISTING]` - Fichiers/dossiers déjà présents dans le codebase
- `[NEW v2.0]` - Nouveaux fichiers/dossiers à créer pour v2.0
- `[UPDATED]` - Fichiers existants qui seront modifiés

### Architectural Boundaries

#### API Boundaries

**Backend REST API (Port 8081):**

1. **BMS Data Endpoints (Existants):**
   - `GET /api/bms/current` - Current BMS snapshot
   - `GET /api/bms/device/{deviceId}/range` - Historical data range
   - WebSocket: `/ws/bms` (STOMP) - Real-time updates

2. **Authentication Endpoints (Nouveaux v2.0):**
   - `POST /api/auth/login` - JWT token generation
   - `POST /api/auth/refresh` - Token refresh
   - `POST /api/auth/logout` - Token invalidation

3. **Notification Endpoints (Nouveaux v2.0):**
   - `GET /api/notifications/rules` - List alert rules
   - `POST /api/notifications/rules` - Create alert rule
   - `PUT /api/notifications/rules/{id}` - Update alert rule
   - `DELETE /api/notifications/rules/{id}` - Delete alert rule
   - `POST /api/notifications/rules/{id}/test` - Test alert rule
   - `GET /api/notifications/contacts` - List contacts
   - `POST /api/notifications/contacts` - Create contact
   - `PUT /api/notifications/contacts/{id}` - Update contact
   - `DELETE /api/notifications/contacts/{id}` - Delete contact
   - `GET /api/notifications/groups` - List contact groups
   - `POST /api/notifications/groups` - Create group
   - `PUT /api/notifications/groups/{id}` - Update group
   - `DELETE /api/notifications/groups/{id}` - Delete group
   - `GET /api/notifications/history` - Notification history with filters
   - `GET /api/notifications/templates` - List templates
   - `POST /api/notifications/templates` - Create template
   - `PUT /api/notifications/templates/{id}` - Update template
   - `DELETE /api/notifications/templates/{id}` - Delete template

4. **Historical Data Endpoints (Nouveaux v2.0):**
   - `GET /api/bms/historical/voltage?start={iso_date}&end={iso_date}&interval={5min|1hour|1day}` - Aggregated voltage history
   - `GET /api/bms/historical/current?start=...&end=...&interval=...` - Aggregated current history
   - `GET /api/bms/historical/temperature?start=...&end=...&interval=...` - Aggregated temperature history
   - `GET /api/bms/historical/soc?start=...&end=...&interval=...` - Aggregated SOC history
   - `GET /api/bms/historical/export?start=...&end=...&format={csv|json}` - Export historical data

**Security Boundary:**
- Tous les endpoints `/api/notifications/**` et `/api/bms/historical/**` sont protégés par JWT
- Endpoints `/api/auth/**` sont publics (sauf logout)
- Endpoint `/api/bms/current` reste public (monitoring en temps réel)

#### Component Boundaries

**Frontend Component Communication:**

1. **State Management Boundaries:**
   - **AuthContext** - Gère l'état d'authentification global (token, user, isAuthenticated)
   - **NotificationContext** - Gère l'état des notifications (rules, contacts, groups)
   - **HistoricalDataContext** - Gère l'état des données historiques (cached data, filters)
   - **Local Component State** - UI state (forms, dialogs, loading states)

2. **Component Hierarchy:**
   ```
   App (Routing)
   ├── AuthProvider
   │   ├── LoginForm (Public)
   │   └── ProtectedRoute
   │       ├── AppMain (Navigation)
   │       │   ├── NotificationProvider
   │       │   │   ├── NotificationDashboard
   │       │   │   │   ├── AlertRuleList
   │       │   │   │   ├── ContactList
   │       │   │   │   ├── ContactGroupList
   │       │   │   │   └── NotificationHistoryTable
   │       │   ├── HistoricalDataProvider
   │       │   │   ├── HistoricalDashboard
   │       │   │   │   ├── TimeRangePicker
   │       │   │   │   ├── AggregationSelector
   │       │   │   │   ├── VoltageHistoryChart
   │       │   │   │   ├── CurrentHistoryChart
   │       │   │   │   ├── TemperatureHistoryChart
   │       │   │   │   └── SocHistoryChart
   │       │   └── AppMonitor (Existing real-time monitoring)
   │       │       ├── BmsDashboard
   │       │       ├── BatteryPackCard
   │       │       ├── SystemInfoCard
   │       │       └── ...
   ```

3. **Communication Patterns:**
   - **Props drilling** - Pour data simple parent → enfant
   - **Context API** - Pour state global (Auth, Notifications, Historical)
   - **Custom Hooks** - Pour logique réutilisable (useAuth, useHistoricalData, useAlertRules)
   - **Services** - Pour communication API (authService, alertRuleService, etc.)

#### Service Boundaries

**Backend Service Layer Architecture:**

1. **Controller Layer** → Validation, DTO mapping, HTTP responses
2. **Service Layer** → Business logic, orchestration, transactions
3. **Repository Layer** → Data access, JPA queries
4. **External Services** → SMTP (Email), Twilio (SMS), MQTT (BMS data ingestion)

**Service Dependencies:**

```
BmsController
    └─→ BmsSnapshotService
            └─→ BmsSnapshotRepository
            └─→ MqttRealtimeService

HistoricalDataService (NEW)
    └─→ BmsSnapshotRepository (queries with aggregation)

AlertRuleController (NEW)
    └─→ AlertRuleService
            └─→ AlertRuleRepository
            └─→ NotificationService
                    ├─→ EmailNotificationService (SMTP)
                    ├─→ SmsNotificationService (Twilio)
                    ├─→ NotificationHistoryService
                    └─→ NotificationTemplateService

ContactController (NEW)
    └─→ ContactService
            └─→ ContactRepository

ContactGroupController (NEW)
    └─→ ContactGroupService
            └─→ ContactGroupRepository
            └─→ ContactRepository (many-to-many)

AuthController (NEW)
    └─→ AuthService
            └─→ UserService
            └─→ JwtTokenProvider
```

#### Data Boundaries

**Database Schema Boundaries:**

1. **BMS Data Schema (Existing):**
   - Table: `bms_snapshot` (1 table principale avec 21 @Embedded classes)
   - Indexes: `device_id`, `timestamp`
   - Performance: H2 embedded database, limitations connues

2. **Notification Schema (New v2.0):**
   - Tables: `alert_rule`, `contact`, `contact_group`, `contact_group_members` (join table), `notification_history`, `notification_template`
   - Indexes:
     - `idx_alert_rule_device_id` sur `alert_rule(device_id)`
     - `idx_notification_history_timestamp` sur `notification_history(sent_at DESC)`
     - `idx_contact_email` sur `contact(email)` (unique)
     - `idx_contact_phone` sur `contact(phone_number)` (unique)

3. **User Schema (New v2.0):**
   - Table: `user` (username, password_hash, role, created_at)
   - Index: `idx_user_username` (unique)

**Data Access Patterns:**

1. **Real-time Data Access:**
   - MQTT → MqttRealtimeService → BmsSnapshotRepository.save()
   - WebSocket → STOMP → Frontend Components

2. **Historical Data Access:**
   - Frontend → historicalDataService.js → `GET /api/bms/historical/{metric}?start=...&end=...&interval=...`
   - Backend → HistoricalDataService → BmsSnapshotRepository (custom JPQL queries with AVG/MIN/MAX aggregation)

3. **Notification Data Access:**
   - AlertRuleService évalue rules périodiquement (Scheduled task @Scheduled every 1 minute)
   - NotificationService envoie via SMTP/Twilio
   - NotificationHistoryService enregistre l'historique

**Caching Strategy:**

- **Frontend Cache:**
  - Historical data cached in HistoricalDataContext (avoid refetch same time range)
  - Alert rules cached in NotificationContext (invalidate on CRUD)
  - BMS current data NOT cached (real-time)

- **Backend Cache:**
  - NO caching layer implemented (H2 limitations, simplicity prioritized)
  - Future: Consider Redis for historical aggregations if performance issues

### Requirements to Structure Mapping

#### Feature: Historical Charts (Epic #1 du PRD)

**Requêtes Fonctionnelles:**

FR-2.1: Graphiques historiques multi-intervalles (5min, 1h, 1j, 1 sem, 1 mois)

**Mapping vers Structure:**

**Backend:**
- Service: `backend/src/main/java/com/seplos/bms/service/HistoricalDataService.java`
  - Méthode: `getAggregatedVoltageHistory(deviceId, start, end, interval)`
  - Méthode: `getAggregatedCurrentHistory(deviceId, start, end, interval)`
  - Méthode: `getAggregatedTemperatureHistory(deviceId, start, end, interval)`
  - Méthode: `getAggregatedSocHistory(deviceId, start, end, interval)`
- Repository: `backend/src/main/java/com/seplos/bms/repository/BmsSnapshotRepository.java` (custom queries)
- Controller: Endpoints dans `BmsController.java` ou nouveau `HistoricalDataController.java`

**Frontend:**
- Components: `frontend/src/components/historical/`
  - `HistoricalDashboard.js` - Layout principal
  - `TimeRangePicker.js` - Sélection période (DateTimePicker Material-UI)
  - `AggregationSelector.js` - Sélection intervalle (5min/1h/1j/1sem/1mois)
  - `VoltageHistoryChart.js` - Chart voltage (Recharts LineChart)
  - `CurrentHistoryChart.js` - Chart courant (Recharts LineChart)
  - `TemperatureHistoryChart.js` - Chart température (Recharts LineChart)
  - `SocHistoryChart.js` - Chart SOC (Recharts AreaChart)
  - `CellComparisonChart.js` - Comparaison cellules (Recharts MultiLineChart)
  - `ExportDataButton.js` - Export CSV/JSON
- Services: `frontend/src/services/historicalDataService.js`
- Context: `frontend/src/contexts/HistoricalDataContext.js`
- Hooks: `frontend/src/hooks/useHistoricalData.js`

**Tests:**
- Backend: `backend/src/test/java/com/seplos/bms/service/HistoricalDataServiceTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/controller/HistoricalDataControllerTest.java`

#### Feature: Email/SMS Notifications (Epic #2 du PRD)

**Requêtes Fonctionnelles:**

FR-3.1: Règles d'alertes configurables
FR-3.2: Contacts et groupes
FR-3.3: Templates de messages
FR-3.4: Historique des notifications

**Mapping vers Structure:**

**Backend:**

**Models (5 nouvelles entities):**
- `backend/src/main/java/com/seplos/bms/model/AlertRule.java`
- `backend/src/main/java/com/seplos/bms/model/Contact.java`
- `backend/src/main/java/com/seplos/bms/model/ContactGroup.java`
- `backend/src/main/java/com/seplos/bms/model/NotificationHistory.java`
- `backend/src/main/java/com/seplos/bms/model/NotificationTemplate.java`

**Repositories:**
- `backend/src/main/java/com/seplos/bms/repository/AlertRuleRepository.java`
- `backend/src/main/java/com/seplos/bms/repository/ContactRepository.java`
- `backend/src/main/java/com/seplos/bms/repository/ContactGroupRepository.java`
- `backend/src/main/java/com/seplos/bms/repository/NotificationHistoryRepository.java`
- `backend/src/main/java/com/seplos/bms/repository/NotificationTemplateRepository.java`

**Services:**
- `backend/src/main/java/com/seplos/bms/service/AlertRuleService.java` - CRUD + evaluation logic
- `backend/src/main/java/com/seplos/bms/service/NotificationService.java` - Orchestration
- `backend/src/main/java/com/seplos/bms/service/EmailNotificationService.java` - SMTP sender
- `backend/src/main/java/com/seplos/bms/service/SmsNotificationService.java` - Twilio API
- `backend/src/main/java/com/seplos/bms/service/ContactService.java` - Contact CRUD
- `backend/src/main/java/com/seplos/bms/service/ContactGroupService.java` - Group CRUD
- `backend/src/main/java/com/seplos/bms/service/NotificationHistoryService.java` - History tracking
- `backend/src/main/java/com/seplos/bms/service/NotificationTemplateService.java` - Template rendering

**Controllers:**
- `backend/src/main/java/com/seplos/bms/controller/AlertRuleController.java` - `/api/notifications/rules/**`
- `backend/src/main/java/com/seplos/bms/controller/ContactController.java` - `/api/notifications/contacts/**`
- `backend/src/main/java/com/seplos/bms/controller/ContactGroupController.java` - `/api/notifications/groups/**`
- `backend/src/main/java/com/seplos/bms/controller/NotificationHistoryController.java` - `/api/notifications/history/**`
- `backend/src/main/java/com/seplos/bms/controller/NotificationTemplateController.java` - `/api/notifications/templates/**`

**Configuration:**
- `backend/src/main/java/com/seplos/bms/config/NotificationConfig.java` - Email/SMS configuration
- `backend/src/main/java/com/seplos/bms/config/SchedulingConfig.java` - @EnableScheduling
- `backend/src/main/resources/application.properties` - SMTP settings, Twilio API keys

**Frontend:**

**Components:**
- `frontend/src/components/notifications/`
  - `NotificationDashboard.js` - Layout principal avec onglets
  - `AlertRuleList.js` - Table des règles (Material-UI DataGrid)
  - `AlertRuleForm.js` - Formulaire CRUD règle (Dialog)
  - `ContactList.js` - Table des contacts (DataGrid)
  - `ContactForm.js` - Formulaire CRUD contact (Dialog)
  - `ContactGroupList.js` - Table des groupes (DataGrid)
  - `ContactGroupForm.js` - Formulaire CRUD groupe (Dialog avec multi-select)
  - `NotificationHistoryTable.js` - Historique avec filtres (DataGrid + DatePicker)
  - `NotificationTemplateEditor.js` - Éditeur de templates (TextField multiline + preview)
  - `TestNotificationDialog.js` - Tester une notification (Dialog)

**Services:**
- `frontend/src/services/alertRuleService.js` - API calls pour rules
- `frontend/src/services/contactService.js` - API calls pour contacts
- `frontend/src/services/contactGroupService.js` - API calls pour groups
- `frontend/src/services/notificationHistoryService.js` - API calls pour history
- `frontend/src/services/notificationTemplateService.js` - API calls pour templates

**Context:**
- `frontend/src/contexts/NotificationContext.js` - State global notifications

**Hooks:**
- `frontend/src/hooks/useAlertRules.js` - CRUD alert rules
- `frontend/src/hooks/useContacts.js` - CRUD contacts
- `frontend/src/hooks/useNotificationHistory.js` - Fetch history

**Tests:**
- Backend: `backend/src/test/java/com/seplos/bms/service/AlertRuleServiceTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/service/NotificationServiceTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/service/EmailNotificationServiceTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/service/SmsNotificationServiceTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/integration/NotificationIntegrationTest.java`

#### Feature: Authentication & Security (Epic #3 du PRD - implicite)

**Requêtes Fonctionnelles:**

NFR-3: Sécurité (JWT, Spring Security)

**Mapping vers Structure:**

**Backend:**

**Models:**
- `backend/src/main/java/com/seplos/bms/model/User.java` - Entity utilisateur

**Security Package:**
- `backend/src/main/java/com/seplos/bms/security/JwtAuthenticationFilter.java` - Filter JWT
- `backend/src/main/java/com/seplos/bms/security/JwtTokenProvider.java` - Token generation/validation
- `backend/src/main/java/com/seplos/bms/security/UserPrincipal.java` - UserDetails implementation

**Configuration:**
- `backend/src/main/java/com/seplos/bms/config/SecurityConfig.java` - Spring Security config

**Services:**
- `backend/src/main/java/com/seplos/bms/service/AuthService.java` - Login logic
- `backend/src/main/java/com/seplos/bms/service/UserService.java` - User CRUD

**Controllers:**
- `backend/src/main/java/com/seplos/bms/controller/AuthController.java` - `/api/auth/**`

**Repository:**
- `backend/src/main/java/com/seplos/bms/repository/UserRepository.java`

**Frontend:**

**Components:**
- `frontend/src/components/auth/`
  - `LoginForm.js` - Formulaire login (Material-UI)
  - `ProtectedRoute.js` - Route guard component
  - `LogoutButton.js` - Bouton logout

**Context:**
- `frontend/src/contexts/AuthContext.js` - State global auth (token, user, isAuthenticated)

**Services:**
- `frontend/src/services/authService.js` - Login, refresh, logout API calls
- `frontend/src/services/api.js` - [UPDATED] Interceptor pour ajouter JWT token header

**Hooks:**
- `frontend/src/hooks/useAuth.js` - Hook pour accéder AuthContext

**Tests:**
- Backend: `backend/src/test/java/com/seplos/bms/controller/AuthControllerTest.java`
- Backend: `backend/src/test/java/com/seplos/bms/security/JwtTokenProviderTest.java`

### Integration Points

#### Internal Communication

**Frontend ↔ Backend Communication:**

1. **REST API (axios):**
   - Base URL: `http://localhost:8081` (development), configurable via `.env`
   - JWT Token automatiquement ajouté dans header `Authorization: Bearer <token>`
   - Error handling via axios interceptors (401 → refresh token, 403 → logout)

2. **WebSocket (STOMP):**
   - Endpoint: `ws://localhost:8081/ws`
   - Topics:
     - `/topic/bms/current` - Real-time BMS snapshots
     - `/topic/notifications/alerts` - Real-time notification alerts
   - Client: `@stomp/stompjs` + `sockjs-client`
   - Implementation: `frontend/src/services/websocketService.js`

**Backend Service Layer Communication:**

- **Synchronous:** Direct service injection (@Autowired)
  - Example: `NotificationService` calls `EmailNotificationService`, `SmsNotificationService`
- **Scheduled Tasks:** `@Scheduled` annotations
  - `AlertRuleService.evaluateRules()` - Every 1 minute
  - `DataRetentionService.cleanupOldData()` - Daily at 2am

#### External Integrations

**1. MQTT Broker (Existing):**
- **Protocol:** MQTT v3
- **Client:** Eclipse Paho
- **Configuration:** `backend/src/main/java/com/seplos/bms/mqtt/MqttConfig.java`
- **Topic:** `seplos/bms/data` (incoming BMS telemetry)
- **Handler:** `MqttRealtimeService.java` processes messages → save to DB → broadcast via WebSocket

**2. SMTP Email Server (New v2.0):**
- **Configuration:** Environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`)
- **Client:** Spring Boot Starter Mail (`spring-boot-starter-mail`)
- **Service:** `EmailNotificationService.java`
- **Template:** Email body rendered via `NotificationTemplateService` avec placeholders `{{deviceId}}`, `{{metricName}}`, `{{threshold}}`, `{{currentValue}}`

**3. Twilio SMS API (New v2.0):**
- **Configuration:** Environment variables (`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`)
- **Client:** Twilio Java SDK (dependency: `com.twilio.sdk:twilio`)
- **Service:** `SmsNotificationService.java`
- **API:** REST API via Twilio SDK

**4. H2 Database (Existing):**
- **Type:** Embedded file-based database
- **File:** `backend/data/bms_monitor.mv.db`
- **Access:** JPA/Hibernate via Spring Data JPA
- **Limitations:** Performance issues with large datasets (millions of snapshots)

#### Data Flow

**Real-Time BMS Data Flow:**
```
MQTT Broker → MqttRealtimeService → BmsSnapshotRepository.save()
                                           ↓
                                    WebSocket (STOMP)
                                           ↓
                                Frontend (useBmsData hook)
                                           ↓
                                BmsDashboard components
```

**Historical Data Flow:**
```
User selects time range → HistoricalDashboard → useHistoricalData hook
                                                      ↓
                                          historicalDataService.fetchVoltageHistory()
                                                      ↓
                                          GET /api/bms/historical/voltage?start=...&end=...
                                                      ↓
                                          HistoricalDataService.getAggregatedVoltageHistory()
                                                      ↓
                                          BmsSnapshotRepository (JPQL aggregation)
                                                      ↓
                                          H2 Database (indexed query)
                                                      ↓
                                          Aggregated DTO data (avg, min, max per interval)
                                                      ↓
                                          Frontend chart (Recharts LineChart)
```

**Notification Alert Flow:**
```
@Scheduled (every 1 minute) → AlertRuleService.evaluateRules()
                                       ↓
                        Fetch latest BmsSnapshot + all active AlertRules
                                       ↓
                        Evaluate each rule condition (voltage > threshold, etc.)
                                       ↓
                        If triggered → NotificationService.sendNotification()
                                       ↓
                        ├─→ EmailNotificationService.sendEmail() (SMTP)
                        └─→ SmsNotificationService.sendSms() (Twilio)
                                       ↓
                        NotificationHistoryService.recordNotification()
                                       ↓
                        Save to notification_history table
```

### File Organization Patterns

#### Configuration Files

**Root Level:**
- `.gitignore` - Git ignore patterns (node_modules, target, data/, build/, .env)
- `.env.example` - Template pour variables d'environnement (API keys masquées)
- `README.md` - Documentation projet

**Backend:**
- `backend/pom.xml` - Maven dependencies et build configuration
- `backend/.gitignore` - Backend-specific ignore (target/, data/)
- `backend/src/main/resources/application.properties` - Spring Boot configuration
- `backend/src/main/resources/application-dev.properties` - Development profile
- `backend/src/main/resources/application-prod.properties` - Production profile
- `backend/src/main/resources/data.sql` - Initial data seeding (optional)

**Frontend:**
- `frontend/package.json` - NPM dependencies et scripts
- `frontend/.gitignore` - Frontend-specific ignore (node_modules/, build/)
- `frontend/public/index.html` - HTML template
- `frontend/public/manifest.json` - PWA manifest

#### Source Organization

**Backend (Java):**

**Layered Architecture Pattern:**
```
com.seplos.bms/
├── BmsMonitorApplication.java    # Entry point (@SpringBootApplication)
├── config/                        # Configuration classes (@Configuration)
├── controller/                    # REST controllers (@RestController)
├── service/                       # Business logic (@Service)
├── repository/                    # Data access (@Repository)
├── model/                         # JPA entities (@Entity)
├── dto/                           # Data Transfer Objects
│   ├── request/                   # Request DTOs
│   └── response/                  # Response DTOs
├── security/                      # Security classes
├── exception/                     # Custom exceptions
└── mqtt/                          # MQTT integration
```

**Conventions:**
- 1 class per file
- Class name matches file name (PascalCase)
- Package names lowercase
- Controller suffix: `*Controller.java`
- Service suffix: `*Service.java`
- Repository suffix: `*Repository.java`

**Frontend (React):**

**Feature-Based Organization:**
```
src/
├── index.js                       # Entry point
├── App.js                         # Main routing component
├── AppMain.js                     # Layout/Navigation
├── components/                    # React components
│   ├── auth/                      # Authentication feature
│   ├── historical/                # Historical charts feature
│   ├── notifications/             # Notifications feature
│   ├── common/                    # Shared UI components
│   ├── modern/                    # Modern design components
│   └── v2/                        # Version 2 components
├── contexts/                      # Context API providers
├── hooks/                         # Custom React hooks
├── services/                      # API services (axios)
└── utils/                         # Utility functions
```

**Conventions:**
- Component files: PascalCase `.js` (ex: `HistoricalDashboard.js`)
- Hook files: camelCase with `use` prefix (ex: `useHistoricalData.js`)
- Service files: camelCase + Service suffix (ex: `authService.js`)
- Context files: PascalCase + Context suffix (ex: `AuthContext.js`)

#### Test Organization

**Backend Tests (JUnit 5 + Mockito):**
```
backend/src/test/java/com/seplos/bms/
├── service/                       # Service unit tests
│   ├── BmsSnapshotServiceTest.java
│   ├── AlertRuleServiceTest.java
│   ├── NotificationServiceTest.java
│   └── ...
├── controller/                    # Controller tests (MockMvc)
│   ├── BmsControllerTest.java
│   ├── AlertRuleControllerTest.java
│   └── ...
└── integration/                   # Integration tests
    └── NotificationIntegrationTest.java
```

**Frontend Tests (React Testing Library - à créer):**
```
frontend/src/
├── components/__tests__/
│   ├── HistoricalDashboard.test.js
│   ├── AlertRuleForm.test.js
│   └── ...
├── hooks/__tests__/
│   ├── useHistoricalData.test.js
│   ├── useAuth.test.js
│   └── ...
└── services/__tests__/
    ├── authService.test.js
    ├── alertRuleService.test.js
    └── ...
```

#### Asset Organization

**Frontend Assets:**
```
frontend/public/
├── index.html                     # HTML template
├── favicon.ico                    # Favicon
├── manifest.json                  # PWA manifest
├── robots.txt                     # SEO
└── assets/                        # Static assets (images, fonts, etc.)
```

**Backend Static Resources:**
```
backend/src/main/resources/
├── static/                        # Static web content (if any)
└── templates/                     # Email templates (Thymeleaf, if used)
```

### Development Workflow Integration

#### Development Server Structure

**Backend Development (Port 8081):**
```bash
cd backend
mvn spring-boot:run
# OU avec profil dev
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

- H2 Console: `http://localhost:8081/h2-console` (si activé)
- API Base URL: `http://localhost:8081/api`
- WebSocket: `ws://localhost:8081/ws`
- Hot reload: Spring Boot DevTools enabled

**Frontend Development (Port 3000):**
```bash
cd frontend
npm start
```

- React App: `http://localhost:3000`
- Proxy to backend: Configured dans `package.json` → `"proxy": "http://localhost:8081"`
- Hot Module Replacement: Enabled par react-scripts

#### Build Process Structure

**Backend Build (Maven):**
```bash
cd backend
mvn clean package
# Output: backend/target/bms-monitor-1.0.0.jar
```

- Compile Java sources: `src/main/java` → `target/classes`
- Run tests: `src/test/java` → Test results
- Package JAR: Executable Spring Boot JAR with embedded Tomcat

**Frontend Build (React Scripts):**
```bash
cd frontend
npm run build
# Output: frontend/build/
```

- Transpile JSX/ES6: `src/` → `build/static/js/*.js`
- Optimize CSS: `src/**/*.css` → `build/static/css/*.css`
- Minify assets: Production-optimized bundle
- Copy public files: `public/` → `build/`

#### Deployment Structure

**Production Deployment Options:**

**Option 1: Standalone Deployment**
- Backend JAR: Deploy `bms-monitor-1.0.0.jar` to server
- Frontend: Serve `build/` folder via Nginx/Apache
- Configuration: Use production profile `-Dspring.profiles.active=prod`

**Option 2: Combined Deployment**
- Copy `frontend/build/` to `backend/src/main/resources/static/`
- Rebuild backend JAR → Single JAR serves both backend + frontend
- Deploy single JAR to server

**Environment Variables Required:**
```bash
# Backend
export SMTP_HOST=smtp.gmail.com
export SMTP_PORT=587
export SMTP_USERNAME=your-email@gmail.com
export SMTP_PASSWORD=your-password
export TWILIO_ACCOUNT_SID=ACxxxxxx
export TWILIO_AUTH_TOKEN=xxxxxx
export TWILIO_PHONE_NUMBER=+1234567890
export JWT_SECRET=your-secret-key-min-256-bits
export SPRING_PROFILES_ACTIVE=prod

# Frontend (if serving separately)
export REACT_APP_API_URL=https://api.your-domain.com
export REACT_APP_WS_URL=wss://api.your-domain.com/ws
```


---

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**

Toutes les décisions architecturales fonctionnent ensemble harmonieusement sans conflits :

- **Stack Technologique** : Spring Boot 3.2.1 + React 18.2.0 + H2 Database sont parfaitement compatibles
  - Spring Security fonctionne nativement avec JWT (dépendance jjwt 0.12.5)
  - React Context API s'intègre proprement avec Material-UI 5.15.0
  - H2 Database supporte JPA/Hibernate sans friction
  - Aucun conflit de versions détecté dans l'écosystème

- **Intégrations Externes** : 
  - SMTP (Spring Boot Starter Mail) + Twilio SDK (Java) s'intègrent proprement dans l'architecture layered
  - MQTT (Eclipse Paho) cohabite bien avec WebSocket (STOMP)
  - Toutes les dépendances tierces compatibles Java 17 et React 18

- **Patterns Architecture** :
  - Layered Architecture (Controller → Service → Repository) alignée avec Spring Boot best practices
  - Context API + Custom Hooks cohérents avec React 18 patterns modernes
  - JWT stateless auth compatible avec architecture REST + WebSocket
  - Scheduled tasks (@Scheduled) compatibles avec architecture existante MQTT

**Pattern Consistency:**

Les patterns d'implémentation supportent toutes les décisions architecturales :

- **Naming Conventions** :
  - snake_case DB ↔ camelCase API mapping automatique via JPA @Column annotations
  - PascalCase (Java/React classes) cohérent avec conventions ecosystem
  - Pas de conflits entre frontend/backend nomenclatures
  - 15 conflict points résolus avec enforcement guidelines

- **Structure Brownfield** :
  - Extensions v2.0 respectent l'architecture existante (nouveaux packages isolés)
  - Nouveaux modules organisés dans dossiers dédiés (`historical/`, `notifications/`, `auth/`)
  - Backward compatibility préservée (endpoints `/api/bms/current` restent publics)
  - Conventions de fichiers cohérentes (`.v2.js` pour versions améliorées)

- **Communication Patterns** :
  - REST API, WebSocket STOMP, MQTT coexistent sans interférence
  - Service layer injection (@Autowired) cohérent avec patterns existants
  - Scheduled tasks intègrent logique métier sans conflits avec real-time flows

**Structure Alignment:**

La structure de projet supporte toutes les décisions architecturales :

- **Backend** : Structure Java layered correctement définie avec nouveaux packages (`security/`, `dto/`, `exception/`)
- **Frontend** : Organisation feature-based (`components/historical/`, `components/notifications/`) alignée avec best practices React
- **Boundaries** : Séparation claire API/Services/Data layers respecte DDD principles
- **Integration Points** : Tous les points d'intégration (MQTT, SMTP, Twilio, H2, WebSocket) clairement mappés dans la structure

### Requirements Coverage Validation ✅

**Epic/Feature Coverage:**

**Feature #1 : Historical Charts (PRD FR-2.1)**
- ✅ Architecture supporte 5 intervalles d'agrégation (5min, 1h, 1j, 1sem, 1mois)
- ✅ `HistoricalDataService` + `BmsSnapshotRepository` (custom JPQL) implémentent logique agrégation
- ✅ 10 composants React mappés (`HistoricalDashboard`, `TimeRangePicker`, `AggregationSelector`, 7 charts)
- ✅ Performance adressée via indexes DB (`idx_device_timestamp`) + cache Context API
- ✅ Export CSV/JSON prévu (`ExportDataButton.js` + endpoint `/api/bms/historical/export`)
- ✅ Navigation temporelle (zoom/pan) supportée par architecture Recharts
- ✅ Comparaison périodes implémentable via data fetching multiple + overlay charts

**Feature #2 : Email/SMS Notifications (PRD FR-3.1 à FR-3.4)**
- ✅ Architecture complète 5 JPA entities (AlertRule, Contact, ContactGroup, NotificationHistory, NotificationTemplate)
- ✅ SMTP Email supporté (`EmailNotificationService` + Spring Boot Starter Mail)
- ✅ SMS Twilio infrastructure prête (`SmsNotificationService` + Twilio SDK) - désactivé par défaut MVP
- ✅ Scheduled evaluation (@Scheduled every 1 min) dans `AlertRuleService.evaluateRules()`
- ✅ Grouping cascade alarmes + cooldown 15min documentés dans service layer
- ✅ 15 nouveaux endpoints REST (`/api/notifications/**`) couvrent tous CRUD requirements
- ✅ Configuration SMTP flexible (environment variables + Settings UI)
- ✅ Gestion destinataires 1-10 emails (Contact entity + ContactGroup many-to-many)
- ✅ Templates HTML riches (NotificationTemplate entity + rendering service)
- ✅ Historique complet notifications (NotificationHistory entity + filtres)

**Feature #3 : Authentication & Security (PRD NFR-3)**
- ✅ JWT authentication (SecurityConfig + JwtAuthenticationFilter + JwtTokenProvider)
- ✅ Login/logout endpoints (`/api/auth/login`, `/api/auth/logout`)
- ✅ Token refresh endpoint (`/api/auth/refresh`)
- ✅ Protected routes frontend (ProtectedRoute component + AuthContext)
- ✅ User entity (username, password_hash, role)
- ✅ BCrypt password hashing (UserService)

**Functional Requirements Coverage:**

Tous les requirements fonctionnels du PRD sont architecturalement supportés :

- **FR-2.1 Graphiques Historiques** : HistoricalDataService + 10 React components + API endpoints ✅
- **FR-3.1 Alertes Email** : EmailNotificationService + SMTP config + AlertRuleService ✅
- **FR-3.2 Contacts et Groupes** : Contact + ContactGroup entities + CRUD services + UI components ✅
- **FR-3.3 Templates Messages** : NotificationTemplate entity + rendering logic ✅
- **FR-3.4 Historique Notifications** : NotificationHistory entity + tracking service + filtres UI ✅

**Non-Functional Requirements Coverage:**

**NFR-1 : Performance (PRD Target: Graphiques <2s, Email <30s, Dashboard <500ms)**
- ✅ Indexes DB définis (`idx_device_timestamp`, `idx_alert_rule_device_id`, `idx_notification_history_timestamp`)
- ✅ JPQL aggregation évite chargement complet snapshots (AVG/MIN/MAX groupés par interval)
- ✅ Frontend cache (HistoricalDataContext) évite refetch même période
- ✅ @Scheduled 1min evaluation + async SMTP send respecte target <30s
- ✅ WebSocket STOMP existing + no caching real-time data = <500ms dashboard

**NFR-3 : Sécurité (PRD Target: Spring Security + BCrypt + Session auth + Protected API)**
- ✅ JWT + Spring Security (SecurityConfig + filters)
- ✅ BCrypt password hashing (UserService + UserPrincipal)
- ✅ JWT tokens 24h expiration (JwtTokenProvider)
- ✅ API endpoints protégés (SecurityConfig rules : `/api/notifications/**` + `/api/bms/historical/**` protected)
- ✅ Secrets management (Environment variables : SMTP_PASSWORD, TWILIO_AUTH_TOKEN, JWT_SECRET)
- ✅ Global exception handling (GlobalExceptionHandler + custom exceptions)

**NFR-4 : Reliability (PRD Target: Alarmes jamais manquées, Protection active continue)**
- ✅ NotificationHistory tracking (audit trail complet)
- ✅ Retry logic implémentable dans NotificationService (non-blocking pour MVP)
- ✅ Data retention automated (DataRetentionService @Scheduled daily 2am cleanup)
- ✅ Error handling standardized (GlobalExceptionHandler + ErrorResponse DTO)
- ✅ Logging complet (SLF4J dans tous services)

**NFR-5 : Maintainability (implicite dans PRD brownfield context)**
- ✅ Layered architecture (séparation concerns)
- ✅ Feature-based organization frontend (modularité)
- ✅ Naming conventions exhaustives (15 conflict points résolus)
- ✅ Test structure définie (unit tests + integration tests)

### Implementation Readiness Validation ✅

**Decision Completeness:**

- ✅ **Versions spécifiées** : Spring Boot 3.2.1, React 18.2.0, Java 17, Material-UI 5.15.0, Recharts 2.10.3, jjwt 0.12.5, Twilio SDK
- ✅ **Patterns d'implémentation complets** : 15 conflict points résolus (DB naming, API naming, Java code, React code, data formats)
- ✅ **Exemples fournis** : JSON format examples, error response format, API endpoint patterns
- ✅ **Enforcement guidelines** : Rules claires pour AI agents (respect conventions, brownfield patterns, error handling)
- ✅ **Configuration documentée** : Environment variables explicites (SMTP, Twilio, JWT secrets)

**Structure Completeness:**

- ✅ **Structure Backend complète** : 89 fichiers Java définis précisément
  - 27 model classes (21 existing + 6 new v2.0)
  - 7 repositories (1 existing + 6 new)
  - 14 services (1 existing + 13 new)
  - 7 controllers (1 existing + 6 new)
  - 3 security classes (new)
  - 8 DTOs (new)
  - 4 exception classes (new)
  - 2 MQTT classes (existing)

- ✅ **Structure Frontend complète** : 47+ fichiers React/JS définis
  - 19 existing components + 28 new components v2.0
  - 3 context providers (new)
  - 7 custom hooks (1 existing + 6 new)
  - 9 services (1 existing + 8 new)
  - 4 utils (new)

- ✅ **Test structure définie** : Backend (service tests, controller tests, integration tests) + Frontend (component tests, hook tests, service tests)

- ✅ **Configuration files documentés** : pom.xml, package.json, application.properties (dev/prod), .env.example

**Pattern Completeness:**

- ✅ **15 conflict points adressés** : Database naming, API naming, Backend code, Frontend code, Error handling, Data exchange formats
- ✅ **Naming conventions exhaustives** : snake_case, camelCase, PascalCase, UPPER_SNAKE_CASE rules avec exemples
- ✅ **Communication patterns** : REST API, WebSocket STOMP, MQTT, Service injection, Scheduled tasks
- ✅ **Data flow documenté** : Real-time BMS flow, Historical data flow, Notification alert flow avec diagrammes ASCII
- ✅ **Error handling patterns** : GlobalExceptionHandler + custom exceptions + ErrorResponse DTO standardisé
- ✅ **Security patterns** : JWT flow, password hashing, protected endpoints rules
- ✅ **Deployment patterns** : Standalone deployment, Combined deployment (JAR + frontend build)

### Gap Analysis Results

**Gaps Critiques : AUCUN** ✅

Tous les éléments critiques bloquant l'implémentation sont présents.

**Gaps Importants : 2 identifiés** ⚠️

1. **JWT Refresh Token Flow non explicitement documenté**
   - **Impact** : Implémentation pourrait diverger entre agents IA (endpoint `/api/auth/refresh` existe mais flow non détaillé)
   - **Workaround** : Pattern standard Spring Security existe, agents IA peuvent utiliser best practices
   - **Priorité** : MEDIUM (non-bloquant)
   - **Action recommandée Phase 2** : Documenter flow complet (refresh token rotation, blacklist, expiration handling)

2. **NotificationTemplate Rendering Engine non spécifié**
   - **Impact** : Agents IA pourraient choisir différentes approches (Thymeleaf, Mustache, simple String.replace)
   - **Workaround** : Simple String.replace avec placeholders `{{deviceId}}`, `{{metricName}}` acceptable pour MVP
   - **Priorité** : MEDIUM (non-bloquant)
   - **Action recommandée Phase 2** : Spécifier Thymeleaf si templates HTML complexes requis

**Gaps Nice-to-Have : 3 identifiés** 💡

1. **CI/CD Pipeline non documenté**
   - **Impact** : Développement manuel, pas d'automated testing/deployment
   - **Workaround** : Acceptable pour brownfield enhancement, équipe existante a workflows manuels
   - **Priorité** : LOW
   - **Action recommandée Phase 2** : Ajouter `.github/workflows/ci.yml` pour automated tests + build

2. **Docker Compose Setup non défini**
   - **Impact** : Onboarding nouveaux développeurs moins fluide
   - **Workaround** : Spring Boot JAR + npm start suffisants pour brownfield
   - **Priorité** : LOW
   - **Action recommandée Phase 2** : `docker-compose.yml` pour environnement dev standardisé

3. **Database Migration Strategy (H2 → PostgreSQL futur) non planifiée**
   - **Impact** : Migration vers SaaS Phase 3 nécessitera refactoring DB
   - **Workaround** : JPA abstraction facilite migration future
   - **Priorité** : LOW
   - **Action recommandée Phase 3** : Intégrer Flyway/Liquibase pour versioned migrations

### Validation Issues Addressed

**Issues Critiques : AUCUN** ✅

L'architecture est complète et cohérente. Aucun problème bloquant détecté.

**Issues Importants : Les 2 gaps ci-dessus sont acceptables**

- JWT Refresh Flow utilisera patterns standards Spring Security
- NotificationTemplate rendering utilisera simple String.replace pour MVP (suffisant pour templates email basiques)

**Issues Mineurs : AUCUN**

**Validation globale : L'architecture est PRÊTE POUR IMPLÉMENTATION**

### Architecture Completeness Checklist

**✅ Requirements Analysis**

- [x] Project context thoroughly analyzed (Brownfield, Energy domain, High complexity)
- [x] Scale and complexity assessed (65 features brainstormed, 2 MVP features prioritized)
- [x] Technical constraints identified (H2 limitations, Read-only monitoring, MQTT existing)
- [x] Cross-cutting concerns mapped (Performance optimization prioritized par user)

**✅ Architectural Decisions**

- [x] Critical decisions documented with versions (15+ decisions avec versions explicites)
- [x] Technology stack fully specified (Java 17, Spring Boot 3.2.1, React 18.2.0, H2, Material-UI 5.15.0, Recharts 2.10.3, MQTT, WebSocket, SMTP, Twilio)
- [x] Integration patterns defined (REST API, WebSocket STOMP, MQTT, Service injection, Scheduled tasks, SMTP, Twilio)
- [x] Performance considerations addressed (Indexes DB, JPQL aggregation, frontend cache, scheduled cleanup)

**✅ Implementation Patterns**

- [x] Naming conventions established (15 conflict points résolus : snake_case DB, camelCase API, PascalCase classes, UPPER_SNAKE_CASE constants)
- [x] Structure patterns defined (Layered architecture backend, Feature-based frontend, Brownfield extension patterns)
- [x] Communication patterns specified (REST, WebSocket, MQTT flows documentés avec ASCII diagrams)
- [x] Process patterns documented (Error handling GlobalExceptionHandler, Logging SLF4J, Configuration management environment variables)

**✅ Project Structure**

- [x] Complete directory structure defined (136+ fichiers mappés : 89 backend + 47+ frontend)
- [x] Component boundaries established (Controller/Service/Repository layers, React component hierarchy, Context boundaries)
- [x] Integration points mapped (Frontend ↔ Backend REST/WebSocket, Backend ↔ MQTT/SMTP/Twilio/H2)
- [x] Requirements to structure mapping complete (Feature #1 Historical → 14 fichiers, Feature #2 Notifications → 30+ fichiers, Feature #3 Auth → 10 fichiers)

### Architecture Readiness Assessment

**Overall Status:** ✅ **READY FOR IMPLEMENTATION**

**Confidence Level:** **HIGH (95/100)**

**Rationale:**
- Architecture brownfield parfaitement alignée avec stack existant (Spring Boot 3.2.1 + React 18.2.0)
- Toutes décisions critiques documentées avec versions spécifiées
- Structure complète (136+ fichiers définis vs architectures vagues)
- Requirements MVP v2.0 100% couverts architecturalement (2 features + NFRs)
- 2 gaps importants identifiés mais NON-BLOQUANTS (patterns Spring/Java standards applicables)
- 15 conflict points AI agents résolus (naming, formats, patterns)

**Key Strengths:**

1. **Brownfield Integration Excellence**
   - Respect total architecture existante (0 breaking changes)
   - Nouveaux modules isolés (`historical/`, `notifications/`, `auth/`)
   - Backward compatibility garantie (endpoints publics préservés)
   - Conventions brownfield cohérentes (`.v2.js`, `modern/`, nouveaux packages Java)

2. **Completeness Architecturale**
   - 136+ fichiers définis précisément (vs "create services as needed")
   - 15 conflict points AI agents résolus (naming, formats, patterns enforcement)
   - Data flows documentés (3 flows complets : Real-time BMS, Historical, Notification)
   - Test structure définie (unit, integration, component tests)

3. **Technology Stack Maturity**
   - Technologies proven et compatibles (Spring Boot + React ecosystem mature)
   - Versions spécifiées (évite drift entre agents IA)
   - Brownfield dependencies alignées (Material-UI 5, Recharts 2, MQTT existing)
   - Intégrations externes documentées (SMTP, Twilio, H2)

4. **NFR Coverage**
   - Performance : Indexes + aggregation + cache strategy + scheduled cleanup
   - Security : JWT + Spring Security + BCrypt + environment variables
   - Reliability : Error handling + notification history + data retention
   - Maintainability : Layered architecture + feature-based organization + naming conventions

**Areas for Future Enhancement (Post-MVP):**

1. **Observability (Phase 2)**
   - Metrics export Prometheus/Grafana pour monitoring production
   - Distributed tracing Sleuth/Zipkin pour debugging flows complexes
   - Health checks endpoints enrichis (database status, MQTT connection, SMTP availability)

2. **Scalability (Phase 3 SaaS)**
   - Migration H2 → PostgreSQL/MySQL pour multi-tenancy
   - Redis cache layer pour historical aggregations (éviter recalculs)
   - Load balancing + horizontal scaling backend instances

3. **Testing Strategy (Phase 2)**
   - Test structure définie mais pas coverage targets (suggérer 80%+)
   - E2E tests Playwright/Cypress pour user journeys critiques
   - Performance testing strategy JMeter/k6 (load tests graphiques historiques)

4. **DevOps Maturity (Phase 2)**
   - CI/CD pipeline .github/workflows/ pour automated testing + déploiement
   - Docker Compose pour dev environment standardisé (onboarding rapide)
   - Infrastructure as Code Terraform/Ansible pour déploiement production reproductible

### Implementation Handoff

**AI Agent Guidelines:**

1. **Respecter toutes décisions architecturales exactement comme documentées**
   - Utiliser versions spécifiées (Spring Boot 3.2.1, React 18.2.0, etc.)
   - Suivre naming conventions (snake_case DB, camelCase API, PascalCase classes)
   - Implémenter patterns définis (Layered architecture, Context API, Error handling)

2. **Utiliser patterns d'implémentation de manière cohérente**
   - Controller → Service → Repository pour backend
   - Context API + Custom Hooks pour state management frontend
   - GlobalExceptionHandler pour error handling
   - Environment variables pour secrets (SMTP, Twilio, JWT)

3. **Respecter structure de projet et boundaries**
   - Nouveaux fichiers backend : `com.seplos.bms.{package}/`
   - Nouveaux composants frontend : `src/components/{feature}/`
   - Tests : `src/test/java/.../` (backend), `src/**/__tests__/` (frontend)

4. **Référer à ce document pour toutes questions architecturales**
   - Conflict points résolus : Section "Implementation Patterns & Consistency Rules"
   - Data flows : Section "Integration Points → Data Flow"
   - API contracts : Section "Architectural Boundaries → API Boundaries"

**First Implementation Priority:**

**Phase 1A : Backend Foundation (Jours 1-3)**
1. Créer 6 nouvelles JPA entities (AlertRule, Contact, ContactGroup, NotificationHistory, NotificationTemplate, User)
2. Créer 6 nouveaux repositories
3. Configurer Spring Security + JWT (SecurityConfig, JwtAuthenticationFilter, JwtTokenProvider)
4. Implémenter AuthController + AuthService (login/logout/refresh)

**Phase 1B : Backend Services (Jours 4-6)**
1. Implémenter HistoricalDataService (JPQL aggregation)
2. Implémenter AlertRuleService (evaluation logic + @Scheduled)
3. Implémenter NotificationService (orchestration)
4. Implémenter EmailNotificationService (SMTP)
5. Implémenter SmsNotificationService (Twilio - désactivé MVP)

**Phase 1C : Backend Controllers (Jours 7-8)**
1. Créer 6 nouveaux controllers (AlertRule, Contact, ContactGroup, NotificationHistory, NotificationTemplate, Historical)
2. Implémenter 15+ endpoints REST `/api/notifications/**` + `/api/bms/historical/**`
3. Configurer GlobalExceptionHandler + custom exceptions

**Phase 2A : Frontend Foundation (Jours 9-10)**
1. Créer AuthContext + useAuth hook
2. Créer LoginForm + ProtectedRoute components
3. Créer authService.js (login/logout/refresh API calls)
4. Mettre à jour api.js interceptor (JWT token header)

**Phase 2B : Frontend Historical (Jours 11-13)**
1. Créer HistoricalDataContext + useHistoricalData hook
2. Créer historicalDataService.js
3. Implémenter 10 composants `components/historical/` (HistoricalDashboard, charts, pickers)
4. Intégrer Material-UI + Recharts

**Phase 2C : Frontend Notifications (Jours 14-16)**
1. Créer NotificationContext + hooks (useAlertRules, useContacts, useNotificationHistory)
2. Créer services (alertRuleService, contactService, etc.)
3. Implémenter 10 composants `components/notifications/` (Dashboard, forms, lists, history)
4. Intégrer Material-UI DataGrid

**Phase 3 : Testing & Integration (Jours 17-18)**
1. Tests unitaires backend (services + controllers)
2. Tests integration NotificationIntegrationTest
3. Tests composants frontend (React Testing Library)
4. Tests E2E user journeys critiques

**Phase 4 : Deployment & Documentation (Jours 19-20)**
1. Configuration environment variables production
2. Build backend JAR + frontend production
3. Documentation déploiement
4. Tests acceptance utilisateur final

**Commande de démarrage recommandée :**

```bash
# Backend - Créer première entity
cd backend/src/main/java/com/seplos/bms/model
# Créer User.java (commence authentification)

# Frontend - Créer AuthContext
cd frontend/src/contexts
# Créer AuthContext.js (commence state management)
```

**Note importante pour agents IA :**
- Commencer par authentification (base sécurité pour tout le reste)
- Puis historical data (feature #1 MVP)
- Puis notifications (feature #2 MVP)
- Tests en parallèle de chaque module (TDD red-green-refactor)


---

## Architecture Completion Summary

### Workflow Completion

**Architecture Decision Workflow:** COMPLETED ✅
**Total Steps Completed:** 8
**Date Completed:** 2026-01-27
**Document Location:** _bmad-output/planning-artifacts/architecture.md

### Final Architecture Deliverables

**📋 Complete Architecture Document**

- Toutes les décisions architecturales documentées avec versions spécifiques
- Patterns d'implémentation garantissant la cohérence des agents IA
- Structure complète du projet avec tous fichiers et répertoires
- Mapping requirements vers architecture
- Validation confirmant cohérence et complétude

**🏗️ Implementation Ready Foundation**

- 15+ décisions architecturales prises
- 15 patterns d'implémentation définis (conflict points résolus)
- 136+ composants architecturaux spécifiés (89 backend + 47+ frontend)
- 2 features MVP + NFRs entièrement supportés

**📚 AI Agent Implementation Guide**

- Stack technologique avec versions vérifiées (Spring Boot 3.2.1, React 18.2.0, Java 17, Material-UI 5.15.0, etc.)
- Règles de cohérence prévenant les conflits d'implémentation (15 conflict points résolus)
- Structure projet avec frontières claires (Layered backend, Feature-based frontend)
- Patterns d'intégration et standards de communication (REST, WebSocket, MQTT, SMTP, Twilio)

### Implementation Handoff

**Pour les Agents IA :**
Ce document architecture est votre guide complet pour implémenter seplos-bms-monitor v2.0. Suivez toutes les décisions, patterns, et structures exactement comme documentées.

**Première Priorité d'Implémentation :**

**Phase 1A : Backend Foundation (Jours 1-3)**
1. Créer 6 nouvelles JPA entities (AlertRule, Contact, ContactGroup, NotificationHistory, NotificationTemplate, User)
2. Créer 6 nouveaux repositories
3. Configurer Spring Security + JWT (SecurityConfig, JwtAuthenticationFilter, JwtTokenProvider)
4. Implémenter AuthController + AuthService (login/logout/refresh)

**Phase 1B : Backend Services (Jours 4-6)**
1. Implémenter HistoricalDataService (JPQL aggregation)
2. Implémenter AlertRuleService (evaluation logic + @Scheduled)
3. Implémenter NotificationService (orchestration)
4. Implémenter EmailNotificationService (SMTP)
5. Implémenter SmsNotificationService (Twilio - désactivé MVP)

**Phase 1C : Backend Controllers (Jours 7-8)**
1. Créer 6 nouveaux controllers
2. Implémenter 15+ endpoints REST
3. Configurer GlobalExceptionHandler

**Phase 2A : Frontend Foundation (Jours 9-10)**
1. Créer AuthContext + useAuth hook
2. Créer LoginForm + ProtectedRoute components
3. Créer authService.js
4. Mettre à jour api.js interceptor

**Phase 2B : Frontend Historical (Jours 11-13)**
1. Créer HistoricalDataContext + useHistoricalData hook
2. Créer historicalDataService.js
3. Implémenter 10 composants historical/
4. Intégrer Material-UI + Recharts

**Phase 2C : Frontend Notifications (Jours 14-16)**
1. Créer NotificationContext + hooks
2. Créer services
3. Implémenter 10 composants notifications/
4. Intégrer Material-UI DataGrid

**Phase 3 : Testing & Integration (Jours 17-18)**
1. Tests unitaires backend
2. Tests integration
3. Tests composants frontend
4. Tests E2E user journeys

**Phase 4 : Deployment & Documentation (Jours 19-20)**
1. Configuration environment variables production
2. Build backend JAR + frontend production
3. Documentation déploiement
4. Tests acceptance utilisateur final

**Séquence de Développement :**

1. Initialiser projet en utilisant structure documentée
2. Configurer environnement développement selon architecture
3. Implémenter fondations architecturales core
4. Construire features en suivant patterns établis
5. Maintenir cohérence avec règles documentées

### Quality Assurance Checklist

**✅ Cohérence Architecture**

- [x] Toutes décisions fonctionnent ensemble sans conflits
- [x] Choix technologiques compatibles
- [x] Patterns supportent les décisions architecturales
- [x] Structure alignée avec tous les choix

**✅ Couverture Requirements**

- [x] Tous requirements fonctionnels supportés (Historical Charts + Email/SMS Notifications)
- [x] Tous requirements non-fonctionnels adressés (Performance, Sécurité, Reliability, Maintainability)
- [x] Cross-cutting concerns gérés (Performance optimization prioritaire)
- [x] Points d'intégration définis (REST, WebSocket, MQTT, SMTP, Twilio, H2)

**✅ Readiness Implémentation**

- [x] Décisions spécifiques et actionnables (versions explicites)
- [x] Patterns préviennent conflits agents (15 conflict points résolus)
- [x] Structure complète et non-ambiguë (136+ fichiers définis)
- [x] Exemples fournis pour clarté (JSON formats, API patterns, error responses)

### Project Success Factors

**🎯 Framework de Décisions Clair**
Chaque choix technologique a été fait collaborativement avec rationale claire, garantissant que tous stakeholders comprennent la direction architecturale.

**🔧 Garantie de Cohérence**
Patterns d'implémentation et règles garantissent que multiples agents IA produiront du code compatible et cohérent fonctionnant ensemble sans friction.

**📋 Couverture Complète**
Tous les requirements projet sont architecturalement supportés, avec mapping clair des besoins business vers implémentation technique.

**🏗️ Fondation Solide**
L'architecture brownfield et les patterns choisis fournissent une base production-ready suivant les best practices actuelles (Spring Boot 3.2.1, React 18.2.0).

---

**Architecture Status:** READY FOR IMPLEMENTATION ✅

**Next Phase:** Créer Epics & User Stories pour démarrer l'implémentation guidée par les décisions architecturales documentées.

**Document Maintenance:** Mettre à jour cette architecture quand des décisions techniques majeures sont prises durant l'implémentation.

