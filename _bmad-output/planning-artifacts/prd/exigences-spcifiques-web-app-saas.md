# Exigences Spécifiques Web App + SaaS

## Vue d'Ensemble Architecture MVP v2.0

Le Seplos BMS Monitor v2.0 est une **application web self-hosted** qui étend l'architecture existante v1.0 sans refonte majeure. Le modèle SaaS complet (multi-tenant, tiers payants) est reporté en **Phase 3-4**.

**Architecture Actuelle (v1.0) Conservée :**
- **Backend** : Spring Boot 3.2.1 (Java 17) + Spring Data JPA + H2 Database
- **Frontend** : React 18 + Material-UI 5 + Recharts
- **Communication** : MQTT (Eclipse Paho) + WebSocket (SockJS/STOMP)
- **Déploiement** : Self-hosted (installation locale utilisateur)

**Extensions MVP v2.0 :**
- Persistance historique étendue (6-12 mois minimum)
- Service SMTP pour notifications email
- API REST endpoints pour graphiques historiques

---

## Exigences Déploiement & Hébergement

### **Self-Hosted (MVP v2.0)**

**Modèle Distribution :**
- Application packagée (JAR exécutable Spring Boot + bundle React statique)
- Installation locale sur machine utilisateur (Windows/Mac/Linux)
- Pas de déploiement cloud pour MVP v2.0

**Simplification Installation :**
- **Docker Compose recommandé** (optionnel mais fortement suggéré)
- Alternative : JAR standalone + instructions README détaillées

**Contraintes Réseau :**
- Accès LAN uniquement par défaut (pas d'exposition internet requise)
- MQTT broker doit être accessible (même réseau local que BMS Seplos)
- HTTPS **optionnel** pour MVP (LAN self-hosted = HTTP acceptable)

**Prérequis Système :**
- Java 17+ (JRE minimum)
- 512 MB RAM minimum (recommandé 1 GB pour historiques >6 mois)
- 500 MB espace disque (base H2 + logs)

---

## Exigences Plateforme Web

### **Navigateurs Supportés (MVP v2.0)**

**Desktop (priorité absolue) :**
- ✅ Chrome/Chromium 100+ (dernières 2 versions)
- ✅ Firefox 100+ (dernières 2 versions)
- ✅ Safari 15+ (macOS uniquement, dernières 2 versions)
- ✅ Edge 100+ (dernières 2 versions basées Chromium)

**Navigateurs NON supportés MVP :**
- ❌ Internet Explorer (EOL)
- ❌ Versions anciennes (<2 ans)

**Mobile/Tablette (responsive simplifié) :**
- **Vue simplifiée uniquement** pour MVP v2.0
- Graphiques consultables mais **interactions limitées** (zoom/pan réduits)
- Dashboard adaptatif Material-UI (breakpoints standard)
- **Application native mobile → Phase 3**

**Progressive Web App (PWA) :**
- ❌ Pas de PWA pour MVP v2.0
- → Phase 2 : PWA avec mode offline partiel

---

## Exigences Base de Données & Persistance

### **Base H2 (Maintenue pour MVP v2.0)**

**Justification Choix H2 :**
- ✅ Déjà en place dans v1.0 (0 migration requise)
- ✅ Embedded database = simplification déploiement self-hosted
- ✅ Performances suffisantes pour cas d'usage cible :
  - **1 BMS monitoré** (cas d'usage principal MVP)
  - Historique 6-12 mois (500k-1M records)
  - Requêtes <500ms (avec indexes appropriés)

**Limites Acceptées MVP :**
- Scalabilité limitée à ~100 BMS simultanés (suffisant pour early adopters)
- Pas de réplication/clustering (acceptable pour self-hosted)

**Migration Future (Phase 2+) :**
- PostgreSQL/MySQL envisagé si :
  - Passage modèle SaaS cloud-hosted (Phase 3-4)
  - Besoin multi-tenant complexe
  - Volumes >1M records/BMS

**Stratégie Retention Données :**
- **MVP v2.0** : Retention illimitée (utilisateur gère manuellement)
- **Phase 2** : Politique retention configurable (ex: 1 an, puis archivage/purge auto)

---

## Exigences Performance

### **Métriques Cibles MVP v2.0**

| Composant | Métrique | Cible MVP | Mesure | Criticité |
|-----------|----------|-----------|--------|-----------|
| **Chargement Initial Dashboard** | Time to Interactive | <3s | Lighthouse TTI | HAUTE |
| **Graphiques Historiques 30j** | Fetch + Render | <2s | User-perceived load time | HAUTE |
| **Requêtes API Historique** | Backend Response Time | <500ms | Spring Boot actuator metrics | MOYENNE |
| **WebSocket Temps Réel** | Latency | <50ms | Maintenue identique v1.0 | HAUTE |
| **Email Notification** | End-to-End Latency | <30s | Alarme déclenchée → email reçu | CRITIQUE |

**Optimisations Prioritaires :**
1. **Pagination API** : Graphiques >30j = pagination côté backend (limit 10k records/requête)
2. **Recharts optimisé** : Downsampling données si >5000 points (algorithme LTTB)
3. **Caching API** : Redis optionnel (Phase 2), pour MVP = cache mémoire Spring Boot simple

---

## Exigences Sécurité (Self-Hosted)

### **Authentification MVP v2.0**

**Login/Password Basique :**
- ✅ Authentification Spring Security standard
- ✅ BCrypt password hashing (cost factor 12)
- ✅ Session-based auth (cookies HTTP-only)
- ✅ 1 compte admin par défaut (créé à l'installation)

**Pas de Multi-Utilisateurs MVP :**
- ❌ Pas de gestion rôles (Admin/Operator/Viewer) → Phase 2
- ❌ Pas de 2FA → Phase 2
- **Justification** : Self-hosted = 1 utilisateur/famille typiquement

**Credentials par Défaut :**
- Username : `admin`
- Password : Généré aléatoirement à l'installation (affiché dans logs startup)
- **Changement obligatoire au premier login** (prompt UI)

### **HTTPS (Optionnel MVP)**

**HTTP Acceptable pour MVP :**
- Cas d'usage principal : **LAN uniquement** (pas d'exposition internet)
- Risque sécurité limité (réseau local trusted)

**HTTPS Recommandé (mais pas obligatoire) :**
- Si utilisateur expose dashboard internet (ex: VPN, port forwarding)
- Documentation README : Guide configuration Let's Encrypt + reverse proxy (Nginx/Caddy)

**Phase 2+ :**
- HTTPS **obligatoire** pour modèle SaaS cloud-hosted

### **Sécurité API REST**

**MVP v2.0 :**
- API endpoints protégés par session auth (même que dashboard UI)
- Pas de token API / API keys pour MVP
- **CORS configuré** : Whitelist `localhost` + IP LAN privées uniquement

**Phase 2 :**
- API keys pour intégrations tierces (Home Assistant, Grafana, etc.)
- Rate limiting (ex: 100 req/min/IP)

---

## Exigences Scalabilité (Self-Hosted Context)

### **Capacité MVP v2.0**

**Nombre BMS Monitorés :**
- **Cas d'usage principal** : **1 BMS** (95% utilisateurs early adopters)
- **Support technique** : Jusqu'à 5 BMS simultanés (installations multiples rares)
- **Limite architecturale H2** : ~100 BMS théorique (non testé pour MVP, Phase 2)

**Historique Retention :**
- **Minimum garanti** : 6 mois sans dégradation performances
- **Recommandé** : 12 mois (500k-1M records = ~200 MB base H2)
- **Maximum acceptable** : Illimité (tant que disque utilisateur suffisant)

**Email Throughput :**
- **Capacité SMTP** : 100 emails/minute (gestion cascade alarmes multiples BMS)
- **Limite pratique MVP** : 10 destinataires max/installation

**Pas de Load Balancing/Clustering :**
- ❌ Pas de scalabilité horizontale pour MVP (self-hosted = 1 instance)
- → Phase 3-4 : Architecture serverless pour SaaS cloud

---

## Exigences Compatibilité & Intégrations

### **API REST (Existante v1.0, Étendue v2.0)**

**Endpoints Actuels (à documenter) :**
```
GET /api/bms/latest/{deviceId}          # Données temps réel
GET /api/bms/device/{deviceId}/range    # Historique période (nouveau v2.0)
  ?start=YYYY-MM-DD&end=YYYY-MM-DD
POST /api/settings/notifications         # Config SMTP (nouveau v2.0)
POST /api/settings/notifications/test    # Test email (nouveau v2.0)
```

**Documentation API (Phase 2) :**
- ❌ Pas de OpenAPI/Swagger pour MVP v2.0
- → Phase 2 : Spec OpenAPI 3.0 + Swagger UI intégré
- → Phase 2 : Guide intégration tierces (Home Assistant, Node-RED, Grafana)

**Webhooks (Phase 2) :**
- ❌ Pas de webhooks événements pour MVP
- → Phase 2 : Webhooks configurables (alarmes, seuils custom)

### **Intégrations Tierces (Communauté)**

**Home Assistant (Support Communautaire) :**
- ✅ API REST accessible = intégration custom possible (cf. Journey Julien)
- ❌ Pas de plugin HACS officiel pour MVP
- → Phase 3 : Plugin HACS officiel + maintenance Seplos

**Autres Intégrations Futures :**
- OpenHAB, Node-RED, Grafana, Prometheus (Phase 2-3)
- Inverseurs solaires (Victron, SMA) via API (Phase 4)

---

## Exigences Monitoring & Observabilité

### **Logging (MVP v2.0)**

**Logs Application :**
- Spring Boot Logback standard (niveaux INFO/WARN/ERROR)
- Rotation automatique (max 10 fichiers x 10 MB)
- Localisation : `./logs/seplos-bms-monitor.log`

**Métriques Exposées :**
- Spring Boot Actuator `/actuator/health` (healthcheck basique)
- ❌ Pas de Prometheus metrics pour MVP
- → Phase 2 : Prometheus exporter + dashboards Grafana prêts à l'emploi

### **Alerting Système (MVP v2.0)**

**Pas de Monitoring Infra MVP :**
- ❌ Pas d'alertes système (uptime, disk space, CPU)
- **Justification** : Self-hosted = responsabilité utilisateur

**Phase 2 :**
- Healthcheck endpoint avancé (vérif MQTT, base H2, SMTP)
- Alertes internes (ex: "Base H2 >80% capacité disque")

---

## Exigences Documentation

### **Documentation Utilisateur (MVP v2.0)**

**README.md Mis à Jour :**
- ✅ Installation (Docker Compose + JAR standalone)
- ✅ Configuration SMTP (Gmail, SendGrid, SMTP custom)
- ✅ Configuration MQTT broker
- ✅ Guide graphiques historiques (sélecteur périodes, comparaison)
- ✅ Troubleshooting (erreurs SMTP courantes, connexion MQTT)

**Pas de Documentation Développeur MVP :**
- ❌ Pas de guide contribution/architecture pour MVP
- → Phase 2 : Contributing guide + architecture docs

---

## Exigences Non-Fonctionnelles Additionnelles

### **Backward Compatibility (Critique)**

**Migration v1.0 → v2.0 :**
- ✅ **100% backward compatible** (base H2 existante préservée)
- ✅ **Rollback possible** (sauvegarde automatique base avant upgrade)
- ✅ Données temps réel v1.0 migrées vers schéma historique v2.0

**Breaking Changes Interdits MVP :**
- ❌ Pas de changement schéma base incompatible
- ❌ Pas de suppression endpoints API v1.0 existants

### **Accessibilité (Phase 2)**

**MVP v2.0 :**
- ❌ Pas de conformité WCAG AA pour MVP
- **Justification** : Early adopters = utilisateurs techniques, accessibilité non prioritaire

**Phase 2 :**
- WCAG 2.1 Level AA (navigation clavier, screen readers, contraste)

### **Internationalisation (i18n)**

**MVP v2.0 :**
- ❌ Anglais uniquement (US English)
- **Justification** : Communauté internationale early adopters = anglais lingua franca

**Phase 2+ :**
- Français, Allemand, Espagnol (marchés européens solaires prioritaires)

---

## Transitions SaaS Futures (Phase 3-4)

**Hors Scope MVP v2.0, mais Architecture Préparée :**

### **Multi-Tenancy (Phase 3)**
- Isolation données par tenant (base PostgreSQL multi-schema)
- Gestion organisations (1 compte = N installations BMS)

### **Subscription Tiers (Phase 3-4)**
- Tier Free : Historique 7j, 1 BMS, email alerts
- Tier Pro (9.99€/mois) : Historique illimité, 5 BMS, export CSV/PDF, app mobile
- Tier Enterprise (49€/mois) : Illimité BMS, ML prédictions, API access, SLA 99.9%

### **Architecture Serverless (Phase 4)**
- Migration AWS Lambda / CloudFlare Workers
- Base de données : Aurora Serverless / PlanetScale / Supabase
- Scalabilité infinie, coût quasi-nul au repos

**Décisions Architecturales MVP Facilitant Transition Future :**
- ✅ Séparation claire backend/frontend (SPA React)
- ✅ API REST stateless (session peut être remplacée par JWT)
- ✅ Base H2 migratable vers PostgreSQL (SQL standard)

