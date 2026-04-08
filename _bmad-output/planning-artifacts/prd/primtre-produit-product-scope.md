# Périmètre Produit (Product Scope)

## MVP - Minimum Viable Product (Version 2.0)

**Scope Validé - 2 Features Essentielles :**

### **Feature #1 : Graphiques Historiques Multi-Périodes** 📊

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

### **Feature #2 : Notifications Email/SMS** 📧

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

## Growth Features (Post-MVP - Phase 2+)

**Fonctionnalités Reportées :**

Ces fonctionnalités ont été **validées comme désirables** lors du brainstorming mais **exclues du MVP v2.0** pour maintenir focus et timeline 2 semaines :

### **Analytics & Rapports**
- ❌ Export Données Multi-Formats (CSV/JSON/Parquet) → **Phase 2**
- ❌ Rapports PDF Automatiques Périodiques → **Phase 2**
- ❌ Statistiques Agrégées Avancées → **Phase 2**
- ❌ Comparaison Multi-Périodes Avancée (overlay 3+ périodes) → **Phase 2**
- ❌ Prédiction Durée Vie Restante (ML) → **Phase 3**

### **Sécurité & Fiabilité**
- ❌ Authentification Multi-Facteur (2FA) → **Phase 2**
- ❌ Backup Automatique Base Données → **Phase 2**
- ❌ Audit Log Complet → **Phase 3**
- ❌ Mode Dégradé / Fallback → **Phase 2**

### **Notifications Avancées**
- ❌ SMS Notifications (Twilio) → **Phase 2/3** (tier payant)
- ❌ Push Notifications Mobile → **Phase 3**
- ❌ Historique Complet Alarmes avec Timeline → **Phase 2**
- ❌ Alarmes Conditionnelles Personnalisées (règles custom) → **Phase 3**
- ❌ Niveaux Sévérité et Escalade → **Phase 3**

### **Intégrations & Écosystème**
- ❌ API REST Publique Documentée (OpenAPI) → **Phase 2**
- ❌ Plugin Home Assistant / OpenHAB → **Phase 3**
- ❌ Export Prometheus Metrics → **Phase 3**
- ❌ Intégration Inverseurs Solaires (Victron/SMA) → **Phase 4**

### **Mobile & Accessibilité**
- ❌ Application Mobile Native (iOS/Android) → **Phase 3**
- ❌ Widget Mobile Lock Screen → **Phase 3**
- ❌ Mode Accessible WCAG AA → **Phase 2**

### **Intelligence Artificielle**
- ❌ Battery Personality Profiling (ML) → **Phase 3**
- ❌ Alertes Prédictives par Tendances → **Phase 3**
- ❌ Détection Anomalies par Patterns → **Phase 3**
- ❌ Conseils Optimisation Personnalisés → **Phase 3**

**Rationale Priorisation :**
- **Phase 2** (3-4 mois) : Features enrichissant les 2 fonctionnalités MVP (export, rapports, 2FA, backup)
- **Phase 3** (4-6 mois) : Intégrations écosystème + Mobile + ML/IA
- **Phase 4** (6+ mois) : Transformation SaaS + Architecture serverless + Fonctionnalités entreprise

---

## Vision (Future - Phase 3+)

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
