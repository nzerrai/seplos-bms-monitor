# Journey Requirements Summary

Les 4 user journeys révèlent les **capacités essentielles** que le système doit fournir pour satisfaire tous les types d'utilisateurs :

## **Capabilities Révélées par Journeys**

### **1. Monitoring & Analytics (Tous Utilisateurs)**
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

### **2. Alerting & Notifications (Sophie, Marc, Thomas)**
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

### **3. Diagnostic à Distance (Thomas, Sophie)**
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

### **4. Optimisation Usage (Marc, Sophie)**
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

### **5. Intégration Écosystème (Julien)**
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

### **6. Reporting & Compliance (Sophie, Thomas)**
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

### **7. Professionnalisme & Confiance (Thomas, Sophie)**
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

## **Matrice Journeys ↔ Features MVP v2.0**

| User Journey | Feature #1 Graphiques | Feature #2 Notifications | Phase 2+ Needs |
|--------------|---------------------|----------------------|--------------|
| **Marc (Résidentiel)** | ✅ Patterns autoconso | ✅ Alertes critiques | Export CSV, App mobile |
| **Sophie (Commercial)** | ✅ Analyse incidents | ✅ Alertes 24/7 multi-users | Rapports PDF auto, 2FA |
| **Thomas (Installateur)** | ✅ Diagnostic à distance | ✅ Alertes clients | API multi-clients, Export |
| **Julien (Dev HA)** | ✅ Données historique API | ➖ (indirect) | API documentée, Webhooks |

**Légende :** ✅ Satisfait par MVP | ➖ Partiellement | 🔜 Phase 2+

---

## **Validation Coverage User Types**

**✅ Coverage Minimale Atteinte :**
1. ✅ **Primary User - Success Path** : Marc (résidentiel, optimisation)
2. ✅ **Primary User - Edge Case** : Sophie (commercial, incidents critiques)
3. ✅ **Secondary User (Channel)** : Thomas (installateur, SAV + vente)
4. ✅ **API Consumer** : Julien (développeur, intégrations custom)

**Tous les types d'utilisateurs critiques sont couverts** par les 4 journeys narratifs.
