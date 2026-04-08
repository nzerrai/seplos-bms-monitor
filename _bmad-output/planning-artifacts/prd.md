---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-03-success', 'step-04-journeys', 'step-05-domain', 'step-06-innovation', 'step-07-project-type']
workflowStatus: 'SUSPENDED - User requested to create OpenProject BMAD agent - Resume at step-08-scoping'
suspendedAt: '2026-01-24'
inputDocuments:
  - '_bmad-output/analysis/brainstorming-session-2026-01-19.md'
  - 'README.md'
  - 'ARCHITECTURE.md'
  - 'PROJECT_SUMMARY.md'
workflowType: 'prd'
briefCount: 0
researchCount: 0
brainstormingCount: 1
projectDocsCount: 3
projectClassification:
  type: 'web_app_saas'
  domain: 'energy'
  complexity: 'high'
  context: 'brownfield'
  criticalConstraint: 'read_only_monitoring'
---

# Product Requirements Document - seplos-bms-monitor
## Lancement du Sprint 1 (Méthode BMAD)

**Date de démarrage :** 25 janvier 2026

### Objectifs du sprint
- Mettre en place l’architecture technique de base
- Implémenter les premiers modules fonctionnels
- Assurer la connexion entre le backend et le frontend

### User stories / Tâches sélectionnées
- US01 : Initialisation du projet et configuration des environnements
- US02 : Création du module de gestion des utilisateurs
- US03 : Mise en place de l’API de base
- US04 : Première version de l’interface utilisateur

### Livrables attendus
- Code source des modules initiaux
- Documentation technique de l’architecture
- API opérationnelle pour les premiers tests
- Interface utilisateur accessible

**Auteur:** Nouredine
**Date:** 2026-01-19
**Version:** 2.0 (Brownfield Enhancement)

## Classification du Projet

| Dimension | Valeur | Description |
|-----------|--------|-------------|
| **Type** | Web Application + SaaS Platform | React SPA avec backend Spring Boot, modèle Freemium |
| **Domaine** | Energy (Énergie) | Monitoring BMS batteries, complexité HAUTE |
| **Contexte** | Brownfield | Amélioration d'un système existant (3500+ lignes) |
| **Architecture** | Real-time Monitoring | MQTT + WebSocket + REST API |
| **Contrainte Critique** | **Monitoring Pur (Read-Only)** | Aucune écriture vers le BMS matériel |

### État Actuel du Système

**Code Base Existant:**
- 2500+ lignes Java (Spring Boot 3.2.1)
- 1000+ lignes React 18
- 14 entités JPA (170+ attributs)
- 7 endpoints REST API
- Dashboard Material-UI fonctionnel

**Technologies:**
- Backend: Java 17, Spring Boot, Spring Data JPA, H2 Database
- Frontend: React 18, Material-UI 5, Recharts, WebSocket (SockJS + STOMP)
- Communication: MQTT (Eclipse Paho), WebSocket temps réel

**Objectif v2.0:**
Extension fonctionnelle majeure avec 65 nouvelles fonctionnalités identifiées via brainstorming, transition vers modèle SaaS Freemium, et ajout d'intelligence artificielle pour monitoring prédictif.

## Critères de Succès

### Succès Utilisateur

**Moments "Aha!" Ciblés :**

1. **Découverte des Patterns Énergétiques**
   - L'utilisateur visualise sa première courbe historique 7 jours et découvre ses patterns de charge/décharge
   - *"Ah ! Je charge toujours en fin d'après-midi, c'est pour ça que mes batteries atteignent ce niveau..."*
   - **Impact :** Compréhension profonde du comportement de ses batteries vs monitoring temps réel isolé

2. **Protection Active Continue**
   - L'utilisateur reçoit sa première alerte email critique alors qu'il n'est pas devant son écran
   - *"Ce système me protège vraiment, ça valait le coup d'installer v2.0"*
   - **Impact :** Sécurité garantie même en mobilité (batteries lithium = risques réels)

**Métriques Mesurables :**

| Métrique | Cible | Mesure | Timing |
|----------|-------|--------|--------|
| **Adoption Graphiques Historiques** | 90%+ | % utilisateurs consultant historiques dans 7 premiers jours | J+7 |
| **Activation Notifications** | 80%+ | % utilisateurs configurant email dans 48h | J+2 |
| **Net Promoter Score (NPS)** | >40 | Survey post 30 jours d'usage | J+30 |
| **Alarmes Critiques Manquées** | 0 | Taux délivrabilité email confirmé | Continu |
| **Daily Active Usage** | >30% | % utilisateurs consultant graphiques quotidiennement | J+30 |

**Critères Qualitatifs :**
- Utilisateurs décrivent v2.0 comme "transformation du monitoring passif en monitoring intelligent"
- Feedback spontané positif sur forums Seplos / communauté Home Assistant
- Demandes fonctionnalités Phase 2 basées sur valeur perçue (non frustration)

---

### Succès Business

**Objectifs 3 Mois (J+90) :**

**Adoption & Rétention :**
- **50+ installations actives** (migration v1.0 → v2.0 + nouveaux utilisateurs)
- **Rétention 30 jours : >70%** (utilisateurs reviennent régulièrement consulter historiques)
- **0€ coût acquisition** (croissance organique : forums, bouche-à-oreille, communauté DIY solaire)

**Validation Concept :**
- **10+ témoignages utilisateurs positifs** documentés (reviews, forum posts, emails)
- **Feature requests Phase 2** : Liste priorisée basée sur feedback utilisateurs réels
- **Architecture validée** : Infrastructure permet ajout features futures sans refonte majeure

**Métrique Unique de Succès :**
- **"Daily Active Usage Rate" : >30%**
  - Au moins 30% des utilisateurs consultent graphiques historiques chaque jour
  - Indicateur clé : monitoring devenu habitude quotidienne, non outil consulté uniquement en cas d'alarme

**Jalons Business :**

| Jalon | Timing | Critère Validation |
|-------|--------|-------------------|
| **Release v2.0 Stable** | J+14 (2 semaines) | 0 bugs critiques, 2 features production-ready |
| **Early Adopters** | J+30 | 20+ installations, feedback positif dominant |
| **Market Validation** | J+60 | 50+ installations, NPS >40, rétention >70% |
| **Phase 2 Go/No-Go** | J+90 | Décision basée sur métriques : si succès → Phase 2, sinon → itération v2.x |

---

### Succès Technique

**Performance :**

| Composant | Métrique Cible | Mesure | Criticité |
|-----------|----------------|--------|-----------|
| **Graphiques Historiques** | <2s chargement | Temps total fetch + render pour 30 jours de données | HAUTE |
| **Notifications Email** | <30s latency | Délai détection alarme critique → email reçu inbox | CRITIQUE |
| **Interface Temps Réel** | <50ms WebSocket | Latency maintenue identique à v1.0 | HAUTE |
| **Requêtes Historiques** | <500ms SQL | Query temps exécution base H2 indexée | MOYENNE |

**Fiabilité :**

| Critère | Cible | Validation |
|---------|-------|-----------|
| **Délivrabilité Emails** | 100% | Configuration SPF/DKIM/DMARC validée, tests Gmail/Outlook/ProtonMail |
| **Faux Positifs Alarmes** | 0 | Logique alarmes inchangée vs v1.0 (prouvé stable) |
| **Backward Compatibility** | 100% | Migration v1.0 → v2.0 sans perte données, rollback possible |
| **Uptime Backend** | 99.9% | Monitoring Uptime (acceptable pour self-hosted) |

**Scalabilité :**

| Dimension | Capacité Minimale | Validation |
|-----------|------------------|-----------|
| **BMS Simultanés** | 100+ | Load testing : 100 BMS connectés sans dégradation perf |
| **Historique** | 6 mois (500k+ records) | Base H2 performances maintenues avec 500k enregistrements |
| **Email Throughput** | 100 emails/minute | Gestion cascade alarmes multiples BMS simultanés |

**Qualité Code :**
- **Test Coverage** : >80% pour features historiques et notifications
- **Documentation** : README mis à jour (setup SMTP, configuration graphiques)
- **Code Review** : 0 code smells critiques (SonarQube ou équivalent)

---

## Périmètre Produit (Product Scope)

### MVP - Minimum Viable Product (Version 2.0)

**Scope Validé - 2 Features Essentielles :**

#### **Feature #1 : Graphiques Historiques Multi-Périodes** 📊

**Pourquoi MVP :**
- **CORE VALUE** : Différenciation immédiate perceptible vs v1.0
- **Foundation Analytics** : Base technique pour toutes évolutions futures (export, rapports, ML)
- **Valeur Utilisateur Tangible** : Compréhension patterns batteries (charge/décharge, dégradation, comportement saisonnier)

**Fonctionnalités Incluses :**

1. **Sélecteur Périodes Prédéfinies**
   - Options : 1h / 6h / 24h / 7j / 30j / 1an
   - Dropdown Material-UI avec sélection rapide
   - Période par défaut : 24h (usage quotidien typique)

2. **Graphiques Multi-Métriques Synchronisés**
   - **Graphique 1** : SOC (State of Charge) % - Ligne
   - **Graphique 2** : Courant (Ampères) - Ligne avec zone positive/négative (charge/décharge)
   - **Graphique 3** : Températures (°C) - Lignes multiples (4 capteurs overlay)
   - **Graphique 4** : Tensions Cellules (V) - Lignes multiples (16 cellules overlay)
   - Tous synchronisés temporellement (zoom/pan appliqué à tous)

3. **Navigation Temporelle Interactive**
   - Zoom avant/arrière (molette souris ou pinch mobile)
   - Pan horizontal (drag graphique)
   - Reset zoom (bouton "Reset View")
   - Tooltip hover : valeurs précises timestamp + métrique

4. **Comparaison Périodes**
   - Mode "Compare" : overlay 2 périodes sur même graphique
   - Exemple : "Cette semaine (ligne pleine) vs Semaine dernière (ligne pointillée)"
   - Calcul automatique delta % (affichage résumé)
   - Use cases : détection dégradation, validation optimisations

**Critères d'Acceptance :**
- ✅ Utilisateur peut sélectionner période et voir graphiques <2s
- ✅ Graphiques chargent données historiques depuis base H2
- ✅ Zoom/pan fonctionnent sans lag perceptible
- ✅ Comparaison affiche correctement 2 périodes superposées
- ✅ Interface cohérente avec thème Material-UI existant
- ✅ Responsive (desktop + tablette, mobile = vue simplifiée)

---

#### **Feature #2 : Notifications Email/SMS** 📧

**Pourquoi MVP :**
- **SÉCURITÉ CRITIQUE** : Batteries lithium = risques réels (surchauffe, surtension, incendie)
- **Pain Point #1 Utilisateur** : "Je rate les alarmes si je ne suis pas devant l'écran"
- **Table Stakes B2B** : Attendu par marché professionnel/industriel pour monitoring installations critiques

**Fonctionnalités Incluses :**

1. **Alertes Email Instantanées**
   - Déclenchement automatique sur toutes alarmes critiques (30+ types existants v1.0)
   - Email envoyé <30s après détection alarme par backend
   - Template HTML professionnel avec branding Seplos BMS Monitor

2. **Configuration SMTP Flexible**
   - Page Settings dédiée (nouvelle section "Notifications")
   - Support providers : Gmail, SendGrid, SMTP custom (host/port/user/password)
   - SSL/TLS configurables
   - Wizard guidé configuration (step-by-step)

3. **Gestion Destinataires**
   - Configuration 1 à 10 adresses email
   - Validation format email (frontend + backend)
   - Test envoi email (bouton "Envoyer Email Test")
   - Possibilité roles futurs (Admin, Opérateur, Viewer) → Phase 2

4. **Contenu Email Riche**
   - **Sujet** : `[ALERTE CRITIQUE] Seplos BMS - {Type Alarme} - {DeviceId}`
   - **Corps HTML** :
     - Timestamp alarme (format lisible)
     - Type alarme (ex: "Cell Over Voltage")
     - Métrique concernée + valeur actuelle + seuil dépassé
     - Recommandation action (ex: "Vérifier connexions cellule #7")
     - Lien direct dashboard (si exposé en ligne)
   - **Footer** : Logo, version, lien documentation

5. **Gestion Cascade Alarmes**
   - Grouping : si 5+ alarmes en <1min → 1 seul email groupé (éviter spam)
   - Cooldown : même alarme ne re-notifie pas avant 15min (éviter flood)
   - Priorités futures (Phase 2) : Info/Warning/Error/Critical/Emergency

6. **SMS Optionnel (Préparation Tier Payant)**
   - Configuration Twilio/similar (désactivé par défaut)
   - SMS = coût → justification tier Pro/Enterprise futur
   - MVP : infrastructure prête, feature désactivée (activation Phase 2)

**Critères d'Acceptance :**
- ✅ Utilisateur peut configurer SMTP dans Settings
- ✅ Bouton "Test Email" envoie email reçu <30s
- ✅ Alarme critique déclenche email automatique <30s
- ✅ Email contient contexte complet (type, métrique, valeur, seuil, recommandation)
- ✅ Grouping cascade alarmes fonctionne (1 email pour 5+ alarmes/1min)
- ✅ Configuration sauvegardée base H2 (persistence)
- ✅ Gestion erreurs SMTP (messages clairs : "SMTP auth failed", "Network error", etc.)

---

### Growth Features (Post-MVP - Phase 2+)

**Fonctionnalités Reportées :**

Ces fonctionnalités ont été **validées comme désirables** lors du brainstorming mais **exclues du MVP v2.0** pour maintenir focus et timeline 2 semaines :

#### **Analytics & Rapports**
- ❌ Export Données Multi-Formats (CSV/JSON/Parquet) → **Phase 2**
- ❌ Rapports PDF Automatiques Périodiques → **Phase 2**
- ❌ Statistiques Agrégées Avancées → **Phase 2**
- ❌ Comparaison Multi-Périodes Avancée (overlay 3+ périodes) → **Phase 2**
- ❌ Prédiction Durée Vie Restante (ML) → **Phase 3**

#### **Sécurité & Fiabilité**
- ❌ Authentification Multi-Facteur (2FA) → **Phase 2**
- ❌ Backup Automatique Base Données → **Phase 2**
- ❌ Audit Log Complet → **Phase 3**
- ❌ Mode Dégradé / Fallback → **Phase 2**

#### **Notifications Avancées**
- ❌ SMS Notifications (Twilio) → **Phase 2/3** (tier payant)
- ❌ Push Notifications Mobile → **Phase 3**
- ❌ Historique Complet Alarmes avec Timeline → **Phase 2**
- ❌ Alarmes Conditionnelles Personnalisées (règles custom) → **Phase 3**
- ❌ Niveaux Sévérité et Escalade → **Phase 3**

#### **Intégrations & Écosystème**
- ❌ API REST Publique Documentée (OpenAPI) → **Phase 2**
- ❌ Plugin Home Assistant / OpenHAB → **Phase 3**
- ❌ Export Prometheus Metrics → **Phase 3**
- ❌ Intégration Inverseurs Solaires (Victron/SMA) → **Phase 4**

#### **Mobile & Accessibilité**
- ❌ Application Mobile Native (iOS/Android) → **Phase 3**
- ❌ Widget Mobile Lock Screen → **Phase 3**
- ❌ Mode Accessible WCAG AA → **Phase 2**

#### **Intelligence Artificielle**
- ❌ Battery Personality Profiling (ML) → **Phase 3**
- ❌ Alertes Prédictives par Tendances → **Phase 3**
- ❌ Détection Anomalies par Patterns → **Phase 3**
- ❌ Conseils Optimisation Personnalisés → **Phase 3**

**Rationale Priorisation :**
- **Phase 2** (3-4 mois) : Features enrichissant les 2 fonctionnalités MVP (export, rapports, 2FA, backup)
- **Phase 3** (4-6 mois) : Intégrations écosystème + Mobile + ML/IA
- **Phase 4** (6+ mois) : Transformation SaaS + Architecture serverless + Fonctionnalités entreprise

---

### Vision (Future - Phase 3+)

**Vision Long Terme (12-24 mois) :**

Le **Seplos BMS Monitor** évoluera d'un outil de monitoring passif vers une **plateforme intelligente de gestion énergétique prédictive** :

1. **Intelligence Prédictive (Battery Personality Profiling)**
   - Apprentissage automatique du comportement unique de chaque batterie
   - Prédictions défaillances 24-48h à l'avance (vs alarmes réactives)
   - Recommandations optimisation personnalisées (cycles, charge, décharge)

2. **Écosystème Ouvert (Platform Play)**
   - API REST publique permettant intégrations tierces (Home Assistant, Grafana, Prometheus)
   - Marketplace plugins communautaires
   - Webhooks événements temps réel pour automatisations

3. **Modèle SaaS Freemium**
   - **Tier Free** : Dashboard basique, historique 7j, email alerts
   - **Tier Pro (9.99€/mois)** : Historique illimité, analytics avancées, app mobile, export données
   - **Tier Enterprise (49€/mois)** : ML prédictions, API access, multi-sites, support prioritaire, SLA 99.9%

4. **Architecture Serverless Edge-First**
   - Migration vers architecture cloud-native (AWS Lambda / CloudFlare Workers)
   - Coût quasi-nul au repos, scalabilité infinie
   - Multi-tenant natif pour SaaS

5. **Mobile-First Experience**
   - Application native iOS/Android (React Native)
   - Widget lock screen (SOC + statut sans ouvrir app)
   - Push notifications géolocalisées
   - Commandes vocales (Alexa/Google Assistant)

**Transformation Business :**
- **Aujourd'hui** : Outil self-hosted gratuit pour early adopters DIY
- **Phase 3-4** : Plateforme SaaS B2C (résidentiel solaire) + B2B (commercial/industriel)
- **Vision** : Référence monitoring BMS Seplos, marketplace intégrations, communauté développeurs

**Métriques Vision (24 mois) :**
- 1000+ installations actives (100x vs aujourd'hui)
- ARR (Annual Recurring Revenue) : 50k€+ (mix tiers Pro/Enterprise)
- NPS : >60 (love brand)
- 10+ intégrations tierces actives (Home Assistant, VRM, HACS, Grafana, etc.)

---

## User Journeys

### Journey #1 : Marc - Propriétaire Installation Solaire Résidentielle 🏠

**Persona :**
- **Nom** : Marc Dubois, 42 ans
- **Localisation** : Maison individuelle, Aix-en-Provence
- **Profil** : Ingénieur IT dans une ESN, early adopter technologie, bricoleur DIY passionné
- **Installation** : Panneaux solaires 9kWc + onduleur Victron + batteries Seplos 15kWh (4x 3.75kWh)
- **Objectif** : Maximiser auto-consommation pour réduire facture EDF (actuellement 60% autoconso)
- **Communauté** : Actif sur forum-photovoltaique.fr et groupe Facebook "Autoconsommation Solaire France"

**Situation Initiale (Opening Scene) :**

Marc a investi 18k€ dans son installation solaire il y a 6 mois. **Le problème** : il utilise le dashboard v1.0 Seplos BMS Monitor depuis le début, mais se sent frustré. Il ne voit que l'état **instantané** (SOC: 78%, Courant: -12A, Temp: 24°C). Quand il rentre du travail le soir, il ne sait pas **pourquoi** son SOC est à 45% certains jours et 80% d'autres jours.

*"Je suis ingénieur, j'aime comprendre les systèmes. Mais là, c'est comme conduire une voiture sans rétroviseur - je vois où je suis maintenant, mais aucune idée du chemin parcouru."*

Un samedi après-midi, Marc lit sur le forum qu'une **v2.0 avec graphiques historiques** vient de sortir. Curieux, il décide de l'installer.

**Découverte et Transformation (Rising Action) :**

**Semaine 1 : L'illumination**

Marc lance v2.0. Le nouveau bouton "Historiques" attire immédiatement son attention. Il sélectionne "7 jours" dans le dropdown.

**En 2 secondes, 4 graphiques apparaissent :**
- SOC sur 7 jours (ligne bleue sinusoïdale)
- Courant charge/décharge (zones vertes/rouges)
- Températures 4 capteurs (overlay orange)
- Tensions 16 cellules (lignes grises superposées)

Marc **zoom** sur mercredi dernier. Il voit clairement :
- SOC charge de 8h à 14h (production solaire)
- **Décharge brutale 18h-20h** (four + lave-vaisselle simultanés)
- Puis décharge lente toute la nuit (frigo, box internet)

*"Ah ! Voilà pourquoi je descends à 45% certains soirs ! Le mercredi, ma femme fait les lessives + four en même temps. Et moi qui pensais que c'était un problème de batteries..."*

Il change ses habitudes : lessive en journée (production solaire), four après 21h (SOC déjà stable).

**Semaine 3 : L'optimisation**

Marc utilise la fonction **"Comparaison Périodes"**. Il overlay "Cette semaine" vs "Semaine dernière".

**Le graphique révèle :**
- Semaine dernière : SOC min 42% (ligne pointillée)
- Cette semaine : SOC min 58% (ligne pleine)
- **Delta : +16% grâce à changement habitudes**

Il fait une capture d'écran et la poste sur le forum : *"Grâce aux graphiques historiques v2.0, j'ai gagné 16% d'autoconso sans rien acheter !"*

**Le post reçoit 47 likes et 12 commentaires demandant comment installer v2.0.**

**Moment Critique (Climax) :**

**Mois 2 : La vraie valeur**

Un dimanche matin, Marc est en famille chez ses beaux-parents (150km). Son téléphone vibre : **email "ALERTE CRITIQUE - Cell Over Voltage - Cellule #7"**.

Il ouvre l'email sur son smartphone :
```
[ALERTE CRITIQUE] Seplos BMS - Cell Over Voltage - SEPLOS-001
Timestamp: 2026-03-15 10:42:17
Type: Cell Over Voltage (Cellule #7)
Valeur actuelle: 3.68V
Seuil maximum: 3.65V
Recommandation: Vérifier connexions cellule #7, arrêter charge si persiste
```

Marc appelle immédiatement son voisin (qui a les clés). Le voisin va chez lui, vérifie : **connexion cellule #7 légèrement desserrée** (vibrations onduleur). Il resserre. Problème résolu.

Marc ouvre le dashboard v2.0 sur son smartphone, sélectionne "1h" dans l'historique. Il voit clairement :
- 10h30 : Voltage cellule #7 commence à monter anormalement
- 10h42 : Alarme déclenchée (3.68V)
- 10h55 : Après resserrage, voltage revient à 3.28V (normal)

*"Sans cette alerte email ET ces graphiques, j'aurais découvert le problème en rentrant ce soir. La cellule aurait pu être endommagée. 400€ de cellule sauvés grâce à un email."*

**Nouvelle Réalité (Resolution) :**

**Mois 3 : L'ambassadeur**

Marc consulte maintenant les graphiques historiques **chaque matin avec son café** (rituel 5 minutes). Il a optimisé son autoconsommation à **82%** (vs 60% avant v2.0).

Il a configuré :
- **3 emails destinataires** : lui, sa femme, son voisin (backup)
- **Graphiques 30 jours** pour analyser variations saisonnières

Sur le forum, il a posté **3 guides détaillés** :
- "Comment installer Seplos BMS Monitor v2.0"
- "Optimiser autoconsommation avec graphiques historiques"
- "Configuration SMTP Gmail pour alertes email"

**Total vues : 2400+ / 85 installations v2.0 attribuées à ses posts**

Marc prévoit déjà :
- Phase 2 : Export CSV pour analyse Excel (comparer avec factures EDF)
- Phase 3 : App mobile pour consulter historiques en déplacement

*"v2.0 a transformé mon monitoring passif en monitoring intelligent. Je comprends mes batteries, je les optimise, et je dors tranquille grâce aux alertes. C'est exactement ce dont j'avais besoin."*

**NPS Score : 10/10 - Promoteur actif**

---

### Journey #2 : Sophie - Gestionnaire Installation Commerciale 🏭

**Persona :**
- **Nom** : Sophie Martin, 38 ans
- **Poste** : Responsable Technique Infrastructure, LyonTech Data Center
- **Localisation** : Lyon (Villeurbanne), data center 2000m² hébergeant 50 clients
- **Formation** : Ingénieure Énergies Renouvelables (INSA Lyon)
- **Installation** : Batteries Seplos 100kWh (UPS backup critique) + groupe électrogène diesel (backup secondaire)
- **Responsabilité** : Garantir uptime 99.99% (SLA contractuel), compliance ISO 27001, reporting trimestriel direction
- **Pression** : Budget énergie 180k€/an, chaque panne = pénalités contractuelles (10k€/heure downtime)

**Situation Initiale (Opening Scene) :**

Sophie gère l'infrastructure énergétique d'un data center critique. **Le contexte** : panne EDF = basculement automatique sur batteries Seplos 100kWh (autonomie 45 minutes), puis groupe électrogène si panne >30min.

Elle utilise v1.0 Seplos BMS Monitor depuis 1 an. **Le problème** : monitoring temps réel uniquement, accessible **depuis le local technique** (PC fixe dédié). Quand elle est en réunion direction, en déplacement, ou chez elle le soir, **elle est aveugle**.

**Incident récent (3 semaines avant) :**
- Vendredi 18h : Sophie part en week-end
- Samedi 22h : Panne EDF secteur (orage)
- Batteries prennent le relais → **alarme "High Temperature Sensor 3" déclenchée** (35°C)
- **Personne ne voit l'alarme** (dashboard v1.0 pas consulté le week-end)
- Dimanche 10h : Technicien astreinte arrive, découvre température 38°C (limite critique 40°C)
- **Cause** : Climatisation local batteries défaillante
- **Conséquence** : Aucune, mais **"on l'a échappé belle"**

Lors du debriefing lundi, la direction demande : *"Comment peut-on avoir un système de monitoring si personne n'est alerté en cas de problème critique ?"*

Sophie est sous pression. Elle découvre v2.0 avec **alertes email** dans sa veille techno.

**Mise en Place et Validation (Rising Action) :**

**Semaine 1 : Configuration système**

Sophie installe v2.0 en 2h (migration transparente depuis v1.0). Elle configure immédiatement :

**Notifications Email SMTP (Gmail entreprise) :**
- **10 destinataires** :
  - Elle-même (sophie.martin@lyontech-dc.fr)
  - Son N+1 (directeur technique)
  - 3 techniciens astreinte (rotation hebdomadaire)
  - 2 responsables sécurité
  - 3 emails génériques (astreinte@, noc@, securite@)

**Test envoi email** : ✅ Email reçu en <20s

**Configuration alertes :**
- Toutes alarmes critiques (30+ types)
- Grouping activé (éviter spam cascade alarmes)
- Cooldown 15min (même alarme)

Elle documente la procédure et la présente en réunion direction : *"Désormais, toute alarme critique est notifiée à 10 personnes en <30 secondes, 24/7, même si personne n'est devant le dashboard."*

**Validation direction : ✅ Approuvé**

**Semaine 3 : Premier test réel**

Mercredi 14h32 : **Email reçu par 10 personnes simultanément**

```
[ALERTE CRITIQUE] Seplos BMS - Pack Under Voltage - DC-SEPLOS-001
Timestamp: 2026-03-20 14:32:08
Type: Pack Under Voltage
Valeur actuelle: 47.2V
Seuil minimum: 48.0V
Recommandation: Vérifier charge, possible déséquilibre cellules
Lien: http://10.50.1.10:3000/dashboard
```

Sophie est en réunion avec un client. Elle voit l'email sur son smartphone. **Réaction immédiate** :
- Envoie SMS technicien astreinte : "Check BMS alarm - Pack Under Voltage"
- Consulte dashboard v2.0 depuis smartphone navigateur
- Sélectionne graphiques historiques "6h" pour voir tendance

**Le graphique montre :**
- 8h00 : Pack voltage 52.4V (normal)
- 8h-14h : **Décharge linéaire continue** (inhabituel un mercredi)
- 14h32 : 47.2V (alarme déclenchée)

Technicien découvre : **onduleur défaillant**, ne charge plus batteries (alors qu'EDF normal). Batteries ont déchargé lentement toute la matinée.

**Réparation onduleur en 45 minutes**. Pas de downtime client (batteries encore 20% autonomie).

Sophie génère un **rapport incident** avec :
- Capture graphique historique 6h (preuve décharge anormale)
- Timeline alarme (détection 14h32, résolution 15h17)
- Root cause analysis (onduleur défaillant)

**Présentation direction :** *"Le système v2.0 nous a alertés 30 minutes avant épuisement total batteries. Sans ça, downtime clients + 10k€ pénalités. ROI immédiat."*

**Optimisation et Reporting (Climax) :**

**Mois 2 : Valeur pour audits**

Sophie utilise les **graphiques historiques** pour prouver compliance lors d'audit ISO 27001 :

**Auditor demande** : *"Comment prouvez-vous que vos systèmes de backup énergétique sont fonctionnels et monitorés en continu ?"*

Sophie présente :
- **Graphiques 30 jours** : SOC, voltages, températures (proof of continuous monitoring)
- **Export PDF rapport** : "BMS Monthly Report - March 2026" (généré manuellement avec screenshots)
- **Email alerts log** : Liste 12 alarmes (toutes traitées <1h)

**Auditor : ✅ Conformité validée**

**Mois 3 : Analyse prédictive manuelle**

Sophie compare graphiques **"Ce mois" vs "Mois dernier"** :
- **Découverte** : Température moyenne batteries +2°C vs mois dernier
- **Cause** : Climatisation locale vieillissante (15 ans)
- **Action** : Budget 8k€ approuvé pour remplacement clim (vs risque panne 50k€+)

**Reporting direction trimestriel** :
- Uptime Q1 2026 : **99.98%** (0 downtime lié batteries)
- **3 incidents prévenus** grâce alertes email v2.0
- **Conformité ISO 27001** : audit passé sans remarques
- **ROI v2.0** : Économie estimée 30k€ (pannes évitées)

**Nouvelle Réalité (Resolution) :**

**Mois 6 : Standard opérationnel**

v2.0 est devenu **outil critique infrastructure** LyonTech Data Center :

**Usage quotidien :**
- Sophie consulte graphiques historiques 24h chaque matin (5 min routine)
- Techniciens astreinte ont procédure "Check historiques avant départ week-end"
- **21 alertes email reçues** en 6 mois (100% traitées, 0 downtime)

**Améliorations prévues Phase 2 :**
- **Export CSV automatique** mensuel (intégration ERP)
- **Rapports PDF automatiques** hebdomadaires (envoi auto direction)
- **Multi-utilisateurs avec rôles** (Admin Sophie, View-only direction, Operator techniciens)

**Témoignage LinkedIn de Sophie** (100+ likes) :
*"Seplos BMS Monitor v2.0 a transformé notre monitoring batteries data center. Alertes email 24/7 + historiques = tranquillité d'esprit. 3 pannes évitées, audit ISO passé grâce aux preuves graphiques. Recommande à tout gestionnaire infrastructure critique."*

**NPS Score : 9/10 - Promoteur B2B**

**Sophie est contactée par 5 autres data centers** demandant retour d'expérience sur Seplos + v2.0.

---

### Journey #3 : Thomas - Installateur/Intégrateur Système 🔧

**Persona :**
- **Nom** : Thomas Leroux, 35 ans
- **Statut** : Auto-entrepreneur, "TL Énergies Renouvelables"
- **Localisation** : Montpellier + zone intervention 100km (Hérault, Gard, Aude)
- **Formation** : CAP Électricien + Formation Pro "Installations Photovoltaïques"
- **Activité** : Installation systèmes solaires résidentiels (2-3 par mois) avec batteries Seplos
- **Chiffre d'affaires** : 180k€/an (solo, sous-traitance occasionnelle gros chantiers)
- **Client type** : Particuliers maisons individuelles, budgets 12-25k€
- **Enjeu business** : Réputation locale (bouche-à-oreille), limiter déplacements SAV (coût essence + temps)

**Situation Initiale (Opening Scene) :**

Thomas installe 2-3 systèmes solaires complets par mois. **Son process** :
1. Vente + devis (1 journée)
2. Installation panneaux + onduleur + batteries Seplos (2 jours)
3. Mise en service + formation client (demi-journée)
4. **SAV inclus 1 an** (contractuel)

**Le problème SAV** : clients **paniquent pour rien** et appellent Thomas.

**Cas typique (semaine dernière) :**
- Client appelle jeudi 19h : *"Thomas, y'a une alarme qui clignote rouge sur le dashboard ! C'est grave ?"*
- Thomas : *"Quel type d'alarme ?"*
- Client : *"Euh... j'sais pas, c'est écrit 'Cell Voltage Warning' ou un truc comme ça..."*
- Thomas : *"Vous pouvez m'envoyer une photo ?"*
- Client envoie photo floue smartphone dashboard v1.0
- Thomas : *"OK, c'est juste un avertissement, pas critique. Ça arrive quand... [explication 10 min]"*
- Client : *"Mais pourquoi ça a fait ça maintenant et pas hier ?"*
- Thomas : *"Difficile à dire sans voir l'historique... Je peux passer samedi matin voir ?"*

**Déplacement samedi** : 80km aller-retour (30€ essence + 3h temps) pour découvrir que **c'était une fausse alarme** (client a branché gros appareil, décharge brutale, warning temporaire).

Client content, mais Thomas frustré : *"3h + 30€ pour rien. Si j'avais pu voir l'historique à distance, j'aurais diagnostiqué en 5 minutes par téléphone."*

**Ce scénario arrive 2-3 fois/mois. Coût annuel : ~1500€ + 100h perdues.**

Thomas découvre v2.0 avec graphiques historiques. Il a une idée : **l'installer chez TOUS ses clients** pour diagnostic à distance.

**Adoption et Premiers Gains (Rising Action) :**

**Semaine 1 : Installation clients existants**

Thomas contacte ses **18 clients actifs** (installations <2 ans) : *"Je vous propose une mise à jour gratuite du système de monitoring. Ça me permettra de vous dépanner à distance si besoin."*

**15 clients acceptent** (3 refusent, pas à l'aise avec updates).

Thomas passe **1 journée** à faire le tour : upgrade v1.0 → v2.0 chez 15 clients (20min/client). Il configure :
- **Son email pro** dans tous les dashboards clients (thomas@tl-energies.fr)
- **Email client** en destinataire principal
- **Test email** devant chaque client pour valider

**Semaine 3 : Premier diagnostic à distance réussi**

Mercredi 15h : Thomas reçoit **email "ALERTE CRITIQUE - High Temperature Sensor 2 - Client M. Dupont"**.

Thomas appelle immédiatement M. Dupont :
- **Thomas** : *"Bonjour M. Dupont, j'ai reçu une alerte température élevée sur vos batteries. Tout va bien chez vous ?"*
- **M. Dupont** : *"Ah tiens, justement j'allais vous appeler ! Le dashboard affiche un warning rouge..."*
- **Thomas** : *"OK, je vais regarder à distance. Ne touchez à rien, je vous rappelle dans 5 minutes."*

Thomas ouvre dashboard v2.0 client Dupont depuis son atelier. Sélectionne **"6h"** dans graphiques historiques.

**Le graphique températures montre :**
- 9h00 : Températures normales (22-24°C)
- 9h-15h : **Montée linéaire continue** capteur 2 (22°C → 38°C)
- 15h02 : Alarme déclenchée (seuil 37°C dépassé)

**Diagnostic Thomas** : *"Capteur 2 = batteries bloc droit. Montée température anormale et continue = problème ventilation ou isolation."*

Thomas rappelle M. Dupont :
- **Thomas** : *"M. Dupont, pouvez-vous vérifier si les grilles d'aération du local batteries sont obstruées ?"*
- **M. Dupont** : *"Ah... oui effectivement, j'ai entreposé des cartons devant hier soir..."*
- **Thomas** : *"Voilà le problème ! Retirez les cartons, laissez aérer 1h, la température va redescendre."*

**1h plus tard** : M. Dupont confirme par SMS : *"Température redescendue à 25°C, alarme disparue. Merci Thomas !"*

**Temps Thomas** : 15 minutes (consultation graphiques + 2 appels)
**Économie vs déplacement** : 3h + 50€ essence
**Satisfaction client** : Problème résolu immédiatement

**Mois 2 : Outil de vente**

Thomas utilise v2.0 comme **argument commercial** pour nouveaux clients :

**Pitch vente** (chez prospect) :
*"Avec notre système, vous avez un monitoring temps réel ET historique de vos batteries. Si un problème survient, JE reçois une alerte email en même temps que vous. Je peux diagnostiquer à distance en consultant vos graphiques historiques. Ça veut dire moins de déplacements SAV pour moi = moins de coûts = meilleur prix pour vous. Et surtout, réactivité immédiate en cas de vrai problème."*

**Impact commercial** :
- **3 ventes sur 4** mentionnent le monitoring comme point positif
- **1 client perdu** au profit concurrent (Thomas retrouve le client 2 mois après : *"Le concurrent n'a pas de monitoring à distance, je galère..."*)

**Optimisation Business (Climax) :**

**Mois 4 : Maintenance prédictive**

Thomas consulte les **graphiques 30 jours** de tous ses clients chaque vendredi après-midi (routine 1h).

**Client Mme Rousseau - Graphique voltages cellules 30j :**
- **Pattern détecté** : Cellule #4 écart +50mV vs moyenne (progressif sur 30j)
- **Diagnostic Thomas** : Début déséquilibre, connexion potentiellement desserrée

Thomas appelle Mme Rousseau :
*"Bonjour Mme Rousseau, en analysant vos données, j'ai détecté un léger déséquilibre qui commence sur une cellule. Ce n'est pas urgent, mais je recommande une vérification préventive. Je passe la semaine prochaine ?"*

**Visite préventive** : Thomas resserre connexion cellule #4 (10 min), facture déplacement 60€ (Mme Rousseau accepte volontiers).

**Sans v2.0** : déséquilibre aurait évolué → alarme critique 3 mois plus tard → intervention urgence + possible remplacement cellule (400€).

**Économie client** : 340€
**Valeur perçue Thomas** : +++ (installateur sérieux et proactif)

**Mois 6 : Reporting clients annuel**

Thomas crée un **"Rapport Annuel Batteries"** pour chaque client (document Word + screenshots graphiques 1 an) :

**Contenu rapport :**
- Graphique SOC 12 mois (santé batterie long terme)
- Statistiques : Cycles totaux, énergie chargée/déchargée kWh
- **Recommandations** : "Batteries en excellent état, continuer utilisation actuelle"
- **Prochaine maintenance** : "Vérification préventive recommandée dans 6 mois"

**Impact client** :
- **Professionnalisme perçu** : "Thomas suit vraiment mon installation"
- **Renouvellement SAV** : 100% clients renouvellent contrat maintenance annuelle (300€/an)
- **Bouche-à-oreille** : +40% prospects mentionnent "recommandé par un ami"

**Nouvelle Réalité (Resolution) :**

**Mois 12 : Transformation business**

**Métriques année 1 avec v2.0 :**
- **Déplacements SAV évités** : 18 (vs 24 année précédente)
- **Économie** : 1800€ essence + 150h temps
- **Clients actifs monitorés** : 32 (vs 18 au début)
- **Taux renouvellement SAV** : 95% (vs 70% avant v2.0)
- **Nouveaux clients** : +30% (dont 60% mentionnent monitoring comme argument décisif)

**Chiffre d'affaires** : 235k€ (+30% vs année précédente)

**Thomas embauche apprenti** (croissance activité + temps libéré SAV à distance)

**Témoignage Google Reviews de client** :
*"Installation TL Énergies 10/10. Thomas nous a installé batteries Seplos avec système monitoring ultra-complet. Il peut diagnostiquer problèmes à distance, hyper réactif. Vraiment pro. Recommande +++"*

**NPS Score clients Thomas : 8.5/10 moyenne**

Thomas prévoit Phase 2 :
- **Export CSV automatique** : générer rapports clients sans screenshots manuels
- **API access** : créer dashboard multi-clients (tous ses clients sur 1 interface)

*"v2.0 a transformé mon business. Avant, le SAV était une corvée coûteuse. Maintenant, c'est un argument de vente ET un outil de fidélisation. Je gagne du temps, mes clients sont rassurés, et ma réputation locale a explosé."*

---

### Journey #4 : Julien - Développeur Home Assistant 💻

**Persona :**
- **Nom** : Julien Marchand, 29 ans
- **Localisation** : Appartement T3, Toulouse (Hypercentre)
- **Profession** : Développeur full-stack (Node.js/React) en remote pour startup parisienne
- **Passion** : Domotique Home Assistant (70+ devices intégrés)
- **Installation** : Balcon solaire 800W + batteries Seplos 10kWh (optimisation tarif heures creuses)
- **Compétences** : Python, JavaScript, Docker, MQTT, REST APIs
- **Communauté** : Contributeur GitHub (12 repos), actif Discord "Home Assistant France" (3200 membres)
- **Objectif** : Automatiser 100% de sa vie, partager scripts communauté open-source

**Situation Initiale (Opening Scene) :**

Julien a installé Seplos BMS + batteries il y a 4 mois (bricolage week-end). Il utilise v1.0 Seplos BMS Monitor. **Le problème** : système **isolé**, pas d'intégration Home Assistant.

**Setup Home Assistant actuel de Julien** :
- 25 lumières Philips Hue (automations lever/coucher soleil)
- 8 prises connectées Zigbee (gestion consommation)
- Thermostat Netatmo (optimisation chauffage/tarif EDF)
- Capteurs température/humidité (12 pièces)
- **Manque** : Données BMS batteries (SOC, courant, alarmes)

**Frustration Julien** :
*"J'ai Home Assistant qui gère toute ma maison, sauf mes batteries. Je ne peux pas créer d'automations genre 'Si SOC <20% ET tarif EDF heures creuses → notification + activer charge forcée'. Mes données BMS sont prisonnières du dashboard Seplos."*

Julien a essayé de **scraper le dashboard v1.0** avec Python (BeautifulSoup), mais :
- Pas d'API exposée
- WebSocket protégé
- Données temps réel uniquement (pas d'historique)

Il abandonne, frustré. **Puis découvre v2.0 avec note changelog** : *"Backend Spring Boot avec endpoints REST + base H2 accessible"*.

Julien voit immédiatement le potentiel : *"Si le backend expose des endpoints REST, je peux requêter la base de données directement."*

**Exploration et Hacking (Rising Action) :**

**Week-end 1 : Reverse engineering**

Julien installe v2.0. Il ouvre DevTools Chrome, onglet Network, et observe les requêtes fetch() du frontend React.

**Découvertes** :
```
GET http://localhost:8080/api/bms/latest/SEPLOS-001
→ Retourne dernières données BMS (JSON)

GET http://localhost:8080/api/bms/device/SEPLOS-001/range?start=2026-03-01&end=2026-03-07
→ Retourne historique période (JSON array)
```

Julien teste les endpoints directement avec `curl` :
```bash
curl http://localhost:8080/api/bms/latest/SEPLOS-001
```

**Résultat** : JSON complet 170+ attributs (SOC, voltage, courant, températures, alarmes, etc.)

*"Jackpot ! L'API REST est déjà là, pas besoin d'attendre Phase 2. Je peux requêter depuis Home Assistant."*

**Week-end 2 : Intégration Home Assistant**

Julien crée un **custom integration Home Assistant** (Python) :

**`custom_components/seplos_bms/sensor.py`** (extrait) :
```python
import requests
from homeassistant.components.sensor import SensorEntity

class SeplosSmcSensor(SensorEntity):
    def __init__(self):
        self._state = None

    def update(self):
        response = requests.get('http://localhost:8080/api/bms/latest/SEPLOS-001')
        data = response.json()
        self._state = data['batteryPack']['soc']  # SOC %
```

Julien crée **15 sensors Home Assistant** :
- `sensor.seplos_soc` (State of Charge %)
- `sensor.seplos_voltage` (Voltage total V)
- `sensor.seplos_current` (Courant A)
- `sensor.seplos_power` (Puissance W)
- `sensor.seplos_temp_avg` (Température moyenne °C)
- ... 10 autres

**Test intégration** : ✅ Sensors apparaissent dans Home Assistant, mise à jour toutes les 30s.

**Week-end 3 : Automations avancées**

Julien crée des **automations Home Assistant** avec ses nouveaux sensors BMS :

**Automation #1 : Alerte SOC bas**
```yaml
automation:
  - alias: "Batterie SOC Bas"
    trigger:
      platform: numeric_state
      entity_id: sensor.seplos_soc
      below: 20
    condition:
      - condition: time
        after: "22:00:00"  # Nuit uniquement
    action:
      - service: notify.mobile_app
        data:
          message: "⚠️ Batterie <20% ({{states('sensor.seplos_soc')}}%) - Activer charge ?"
```

**Automation #2 : Optimisation tarif heures creuses**
```yaml
automation:
  - alias: "Charge Batteries Heures Creuses"
    trigger:
      platform: time
      at: "02:00:00"  # Début heures creuses EDF
    condition:
      - condition: numeric_state
        entity_id: sensor.seplos_soc
        below: 80  # Charger si <80%
    action:
      - service: switch.turn_on
        entity_id: switch.chargeur_batteries
      - service: notify.telegram
        data:
          message: "🔋 Charge batteries activée (HC) - SOC: {{states('sensor.seplos_soc')}}%"
```

**Automation #3 : Monitoring température**
```yaml
automation:
  - alias: "Alerte Température Batteries"
    trigger:
      platform: numeric_state
      entity_id: sensor.seplos_temp_avg
      above: 35
    action:
      - service: climate.set_temperature
        data:
          entity_id: climate.clim_local_batteries
          temperature: 18  # Forcer refroidissement
      - service: notify.all_devices
        data:
          message: "🌡️ Température batteries élevée ({{states('sensor.seplos_temp_avg')}}°C) - Clim activée"
```

Julien teste pendant 1 semaine : **15 automations déclenchées correctement**.

**Partage Communautaire (Climax) :**

**Semaine 4 : Publication GitHub + Discord**

Julien crée un **repo GitHub public** :
```
seplos-bms-homeassistant-integration
├── README.md
├── custom_components/
│   └── seplos_bms/
│       ├── __init__.py
│       ├── manifest.json
│       ├── sensor.py
│       └── config_flow.py
└── examples/
    ├── automations.yaml
    └── dashboard.yaml
```

**README.md** (extrait) :
```markdown
# Seplos BMS - Home Assistant Integration

Intégration custom pour Seplos BMS Monitor v2.0.

## Features
- 15+ sensors (SOC, voltage, current, power, temperatures, alarmes)
- Polling 30s (configurable)
- Compatible Seplos BMS Monitor v2.0 REST API

## Installation
1. Copier `custom_components/seplos_bms/` dans `config/custom_components/`
2. Redémarrer Home Assistant
3. Configuration > Intégrations > Ajouter > Seplos BMS

## Example Automations
Voir `examples/automations.yaml` pour exemples avancés.
```

Julien poste sur **Discord "Home Assistant France"** :
*"🎉 J'ai créé une intégration custom Seplos BMS pour Home Assistant ! 15+ sensors, automations avancées possibles. Repo GitHub : [lien]. Testez et donnez feedback !"*

**Réactions communauté** :
- 47 👍 reactions
- 23 messages "Merci !" / "Exactement ce dont j'avais besoin !"
- 12 utilisateurs testent et confirment fonctionnement
- 3 contributeurs proposent pull requests (ajout sensors, amélioration code)

**Mois 2 : Viralité communautaire**

**Stats GitHub** (2 mois) :
- ⭐ **156 stars**
- 🍴 **34 forks**
- 📦 **89 installations** (tracking via analytics custom)
- 🐛 **12 issues** ouvertes (dont 8 résolues)
- 💬 **27 discussions** actives

**Posts communautaires utilisant l'intégration** :
- Reddit r/homeassistant : "My Seplos BMS integration with HA" (450 upvotes)
- Forum Home Assistant : "Seplos BMS automation showcase" (89 replies)
- YouTube : "Intégration Seplos BMS dans Home Assistant" (2400 vues)

**Julien devient référence** sur Discord pour questions Seplos BMS.

**Évolution Technique (Resolution) :**

**Mois 6 : Maintenance et évolutions**

Julien maintient activement le repo :
- **Version 2.1** : Ajout 10 sensors supplémentaires (cell voltages individuelles)
- **Version 2.2** : Support WebSocket temps réel (alternative au polling)
- **Version 2.3** : Configuration UI flow (plus besoin éditer YAML manuellement)

**Usage personnel Julien** :
- **25 automations actives** utilisant données BMS
- **Dashboard Home Assistant custom** avec graphiques Seplos intégrés (via Lovelace cards)
- **Optimisation tarif EDF** : Économie estimée 15€/mois (180€/an) grâce automations heures creuses

**Demandes Phase 2+ à l'équipe Seplos** (issues GitHub Seplos BMS Monitor) :
- ✅ **API REST documentée OpenAPI** : "Faciliterait intégrations tierces" (upvoté 34 fois)
- ✅ **Webhooks événements** : "Push notifications au lieu de polling" (upvoté 28 fois)
- ✅ **Authentication API keys** : "Sécurité pour exposer API internet" (upvoté 19 fois)

**Reconnaissance communautaire** :

**Julien invité speaker "Home Assistant Conference France 2026"** :
- Talk : "Intégrer batteries Seplos dans Home Assistant - REX"
- Audience : 200 personnes
- Demo live automations avancées

**Impact business Seplos** (indirect via Julien) :
- **50+ ventes batteries Seplos** attribuées à visibilité communauté HA (tracking via referral links forums)
- **Seplos contacte Julien** : proposition collaboration officielle Phase 3 (plugin HACS officiel)

**NPS Score Julien : 10/10 - Super Promoteur**

Témoignage Julien (LinkedIn post viral 1200+ likes) :
*"Seplos BMS Monitor v2.0 : seul système batteries avec API REST accessible out-of-the-box. En 3 week-ends, j'ai créé intégration Home Assistant complète (150+ stars GitHub). Pour devs/makers : c'est LE système à choisir. Open, hackable, communauté growing."*

**Vision Phase 3+ de Julien** :
- Plugin HACS officiel (distribution automatique via Home Assistant)
- Integration avec Node-RED (flows visuels)
- Support Grafana + Prometheus (monitoring pro)
- Scripts Python communautaires (machine learning prédictions batteries)

*"v2.0 a débloqué tout le potentiel d'intégration. Avant, Seplos BMS était un outil isolé. Maintenant, c'est une plateforme ouverte pour créateurs. Exactement ce qu'attend la communauté maker."*

---

## Journey Requirements Summary

Les 4 user journeys révèlent les **capacités essentielles** que le système doit fournir pour satisfaire tous les types d'utilisateurs :

### **Capabilities Révélées par Journeys**

#### **1. Monitoring & Analytics (Tous Utilisateurs)**
**Journeys sources :** Marc, Sophie, Thomas, Julien

**Besoins identifiés :**
- Graphiques historiques multi-périodes (1h → 1an)
- Visualisation patterns long terme (tendances, anomalies)
- Comparaison périodes (avant/après optimisations)
- Accès multi-device (desktop, smartphone, tablette)

**Features MVP v2.0 satisfaisant :**
- ✅ Graphiques Historiques Multi-Périodes (Feature #1)
- ✅ Sélecteur périodes 1h/6h/24h/7j/30j/1an
- ✅ Comparaison 2 périodes overlay
- ✅ Interface responsive Material-UI

---

#### **2. Alerting & Notifications (Sophie, Marc, Thomas)**
**Journeys sources :** Sophie (24/7 alertes data center), Marc (alarme cellule), Thomas (alertes clients)

**Besoins identifiés :**
- Notifications temps réel (<30s latency)
- Multi-destinataires (Sophie: 10 emails, Thomas: lui + clients)
- Mobilité (email accessible smartphone, tablette)
- Contexte alarme complet (type, valeur, recommandation)

**Features MVP v2.0 satisfaisant :**
- ✅ Notifications Email/SMS (Feature #2)
- ✅ Configuration 1-10 destinataires
- ✅ Templates HTML avec contexte complet
- ✅ Grouping cascade alarmes (éviter spam)

---

#### **3. Diagnostic à Distance (Thomas, Sophie)**
**Journeys sources :** Thomas (troubleshooting clients), Sophie (analyse incidents data center)

**Besoins identifiés :**
- Consultation graphiques à distance (pas besoin être sur site)
- Historique suffisant pour root cause analysis (6h-30j selon cas)
- Zoom/pan interactif pour analyser transitoires
- Capture/export graphiques pour reporting

**Features MVP v2.0 satisfaisant :**
- ✅ Graphiques Historiques accessibles navigateur (desktop/mobile)
- ✅ Zoom/pan interactif
- ✅ Graphiques temps réel + historique combinés
- 🔜 Export graphiques PNG/PDF → **Phase 2**

---

#### **4. Optimisation Usage (Marc, Sophie)**
**Journeys sources :** Marc (optimise autoconso 60%→82%), Sophie (maintenance prédictive clim)

**Besoins identifiés :**
- Analyse patterns long terme (30j, 1an)
- Comparaison avant/après changements habitudes
- Détection déviations progressives (température +2°C/mois)
- Métriques cumulatives (cycles, énergie kWh)

**Features MVP v2.0 satisfaisant :**
- ✅ Graphiques 30j/1an (tendances long terme)
- ✅ Comparaison périodes (validation optimisations)
- ✅ Affichage métriques cumulatives (SOC, cycles, températures)
- 🔜 Statistiques agrégées avancées → **Phase 2**

---

#### **5. Intégration Écosystème (Julien)**
**Journeys sources :** Julien (intégration Home Assistant custom)

**Besoins identifiés :**
- API REST accessible (endpoints /api/bms/...)
- Données structurées JSON (170+ attributs)
- Polling ou webhooks (temps réel vs push)
- Documentation API (OpenAPI/Swagger)

**Features MVP v2.0 satisfaisant :**
- ✅ Backend Spring Boot avec REST API (endpoints existants)
- ✅ Base H2 accessible (requêtes SQL possibles)
- ✅ JSON structuré (170+ attributs exposés)
- 🔜 API REST documentée OpenAPI → **Phase 2**
- 🔜 Webhooks événements → **Phase 2**
- 🔜 Authentication API keys → **Phase 2**

---

#### **6. Reporting & Compliance (Sophie, Thomas)**
**Journeys sources :** Sophie (audit ISO 27001), Thomas (rapports annuels clients)

**Besoins identifiés :**
- Export graphiques (preuves audit, rapports clients)
- Génération rapports automatiques (PDF hebdo/mensuel)
- Logs alarmes persistants (traçabilité incidents)
- Capture données période longue (30j-1an)

**Features MVP v2.0 satisfaisant :**
- ✅ Graphiques 30j/1an (capture manuelle screenshots)
- ✅ Historique persistant base H2
- ✅ Email alerts (logs via boîte mail)
- 🔜 Export CSV/JSON/PDF → **Phase 2**
- 🔜 Rapports PDF automatiques → **Phase 2**
- 🔜 Historique alarmes avec timeline → **Phase 2**

---

#### **7. Professionnalisme & Confiance (Thomas, Sophie)**
**Journeys sources :** Thomas (argument vente + fidélisation), Sophie (validation direction/audits)

**Besoins identifiés :**
- Interface professionnelle (crédibilité B2B)
- Fiabilité système (99.9% uptime, 0 faux positifs)
- Support multi-utilisateurs (Thomas: 32 clients, Sophie: 10 destinataires)
- Documentation complète (setup, troubleshooting)

**Features MVP v2.0 satisfaisant :**
- ✅ Interface Material-UI professionnelle
- ✅ Backend Spring Boot robuste (production-ready)
- ✅ Multi-destinataires emails (1-10)
- ✅ Documentation README mise à jour
- 🔜 Multi-utilisateurs avec rôles (Admin/Operator/Viewer) → **Phase 2**
- 🔜 Authentification 2FA → **Phase 2**

---

### **Matrice Journeys ↔ Features MVP v2.0**

| User Journey | Feature #1 Graphiques | Feature #2 Notifications | Phase 2+ Needs |
|--------------|---------------------|----------------------|--------------|
| **Marc (Résidentiel)** | ✅ Patterns autoconso | ✅ Alertes critiques | Export CSV, App mobile |
| **Sophie (Commercial)** | ✅ Analyse incidents | ✅ Alertes 24/7 multi-users | Rapports PDF auto, 2FA |
| **Thomas (Installateur)** | ✅ Diagnostic à distance | ✅ Alertes clients | API multi-clients, Export |
| **Julien (Dev HA)** | ✅ Données historique API | ➖ (indirect) | API documentée, Webhooks |

**Légende :** ✅ Satisfait par MVP | ➖ Partiellement | 🔜 Phase 2+

---

### **Validation Coverage User Types**

**✅ Coverage Minimale Atteinte :**
1. ✅ **Primary User - Success Path** : Marc (résidentiel, optimisation)
2. ✅ **Primary User - Edge Case** : Sophie (commercial, incidents critiques)
3. ✅ **Secondary User (Channel)** : Thomas (installateur, SAV + vente)
4. ✅ **API Consumer** : Julien (développeur, intégrations custom)

**Tous les types d'utilisateurs critiques sont couverts** par les 4 journeys narratifs.

## Exigences Spécifiques Web App + SaaS

### Vue d'Ensemble Architecture MVP v2.0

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

### Exigences Déploiement & Hébergement

#### **Self-Hosted (MVP v2.0)**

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

### Exigences Plateforme Web

#### **Navigateurs Supportés (MVP v2.0)**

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

### Exigences Base de Données & Persistance

#### **Base H2 (Maintenue pour MVP v2.0)**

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

### Exigences Performance

#### **Métriques Cibles MVP v2.0**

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

### Exigences Sécurité (Self-Hosted)

#### **Authentification MVP v2.0**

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

#### **HTTPS (Optionnel MVP)**

**HTTP Acceptable pour MVP :**
- Cas d'usage principal : **LAN uniquement** (pas d'exposition internet)
- Risque sécurité limité (réseau local trusted)

**HTTPS Recommandé (mais pas obligatoire) :**
- Si utilisateur expose dashboard internet (ex: VPN, port forwarding)
- Documentation README : Guide configuration Let's Encrypt + reverse proxy (Nginx/Caddy)

**Phase 2+ :**
- HTTPS **obligatoire** pour modèle SaaS cloud-hosted

#### **Sécurité API REST**

**MVP v2.0 :**
- API endpoints protégés par session auth (même que dashboard UI)
- Pas de token API / API keys pour MVP
- **CORS configuré** : Whitelist `localhost` + IP LAN privées uniquement

**Phase 2 :**
- API keys pour intégrations tierces (Home Assistant, Grafana, etc.)
- Rate limiting (ex: 100 req/min/IP)

---

### Exigences Scalabilité (Self-Hosted Context)

#### **Capacité MVP v2.0**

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

### Exigences Compatibilité & Intégrations

#### **API REST (Existante v1.0, Étendue v2.0)**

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

#### **Intégrations Tierces (Communauté)**

**Home Assistant (Support Communautaire) :**
- ✅ API REST accessible = intégration custom possible (cf. Journey Julien)
- ❌ Pas de plugin HACS officiel pour MVP
- → Phase 3 : Plugin HACS officiel + maintenance Seplos

**Autres Intégrations Futures :**
- OpenHAB, Node-RED, Grafana, Prometheus (Phase 2-3)
- Inverseurs solaires (Victron, SMA) via API (Phase 4)

---

### Exigences Monitoring & Observabilité

#### **Logging (MVP v2.0)**

**Logs Application :**
- Spring Boot Logback standard (niveaux INFO/WARN/ERROR)
- Rotation automatique (max 10 fichiers x 10 MB)
- Localisation : `./logs/seplos-bms-monitor.log`

**Métriques Exposées :**
- Spring Boot Actuator `/actuator/health` (healthcheck basique)
- ❌ Pas de Prometheus metrics pour MVP
- → Phase 2 : Prometheus exporter + dashboards Grafana prêts à l'emploi

#### **Alerting Système (MVP v2.0)**

**Pas de Monitoring Infra MVP :**
- ❌ Pas d'alertes système (uptime, disk space, CPU)
- **Justification** : Self-hosted = responsabilité utilisateur

**Phase 2 :**
- Healthcheck endpoint avancé (vérif MQTT, base H2, SMTP)
- Alertes internes (ex: "Base H2 >80% capacité disque")

---

### Exigences Documentation

#### **Documentation Utilisateur (MVP v2.0)**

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

### Exigences Non-Fonctionnelles Additionnelles

#### **Backward Compatibility (Critique)**

**Migration v1.0 → v2.0 :**
- ✅ **100% backward compatible** (base H2 existante préservée)
- ✅ **Rollback possible** (sauvegarde automatique base avant upgrade)
- ✅ Données temps réel v1.0 migrées vers schéma historique v2.0

**Breaking Changes Interdits MVP :**
- ❌ Pas de changement schéma base incompatible
- ❌ Pas de suppression endpoints API v1.0 existants

#### **Accessibilité (Phase 2)**

**MVP v2.0 :**
- ❌ Pas de conformité WCAG AA pour MVP
- **Justification** : Early adopters = utilisateurs techniques, accessibilité non prioritaire

**Phase 2 :**
- WCAG 2.1 Level AA (navigation clavier, screen readers, contraste)

#### **Internationalisation (i18n)**

**MVP v2.0 :**
- ❌ Anglais uniquement (US English)
- **Justification** : Communauté internationale early adopters = anglais lingua franca

**Phase 2+ :**
- Français, Allemand, Espagnol (marchés européens solaires prioritaires)

---

### Transitions SaaS Futures (Phase 3-4)

**Hors Scope MVP v2.0, mais Architecture Préparée :**

#### **Multi-Tenancy (Phase 3)**
- Isolation données par tenant (base PostgreSQL multi-schema)
- Gestion organisations (1 compte = N installations BMS)

#### **Subscription Tiers (Phase 3-4)**
- Tier Free : Historique 7j, 1 BMS, email alerts
- Tier Pro (9.99€/mois) : Historique illimité, 5 BMS, export CSV/PDF, app mobile
- Tier Enterprise (49€/mois) : Illimité BMS, ML prédictions, API access, SLA 99.9%

#### **Architecture Serverless (Phase 4)**
- Migration AWS Lambda / CloudFlare Workers
- Base de données : Aurora Serverless / PlanetScale / Supabase
- Scalabilité infinie, coût quasi-nul au repos

**Décisions Architecturales MVP Facilitant Transition Future :**
- ✅ Séparation claire backend/frontend (SPA React)
- ✅ API REST stateless (session peut être remplacée par JWT)
- ✅ Base H2 migratable vers PostgreSQL (SQL standard)

