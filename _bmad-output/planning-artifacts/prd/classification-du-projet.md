# Classification du Projet

| Dimension | Valeur | Description |
|-----------|--------|-------------|
| **Type** | Web Application + SaaS Platform | React SPA avec backend Spring Boot, modèle Freemium |
| **Domaine** | Energy (Énergie) | Monitoring BMS batteries, complexité HAUTE |
| **Contexte** | Brownfield | Amélioration d'un système existant (3500+ lignes) |
| **Architecture** | Real-time Monitoring | MQTT + WebSocket + REST API |
| **Contrainte Critique** | **Monitoring Pur (Read-Only)** | Aucune écriture vers le BMS matériel |

## État Actuel du Système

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
