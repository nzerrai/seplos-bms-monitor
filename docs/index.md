# Seplos BMS Monitor - Project Documentation Index

**Generated:** 2026-01-25
**Project:** seplosbms
**Type:** Multi-part (Frontend + Backend)
**Status:** Brownfield project with comprehensive documentation

---

## Quick Reference

**Repository Type:** Multi-part web application
**Primary Languages:** JavaScript (React 18) + Java 17
**Architecture:** Component-based frontend + Layered backend
**Communication:** REST API + WebSocket (STOMP) + MQTT

---

## Project Parts

### Part 1: Frontend (Web Application)
- **Type:** web (React SPA)
- **Tech Stack:** React 18 + Material-UI 5 + Recharts
- **Root:** `frontend/`
- **Entry:** `src/App.js`, `src/AppMain.js`

### Part 2: Backend (API Server)
- **Type:** backend (Spring Boot REST API)
- **Tech Stack:** Java 17 + Spring Boot 3.2.1 + H2 Database
- **Root:** `backend/`
- **Entry:** `src/main/java/com/seplos/bms/BmsApplication.java`

---

## Generated Documentation

### Core Documentation
- [Technology Stack](./technology-stack.md) - Complete technology analysis
- [Project Overview](./project-overview.md) - Executive summary _(To be generated)_
- [Architecture](./architecture.md) - System architecture _(To be generated)_
- [Integration Architecture](./integration-architecture.md) - Multi-part communication _(To be generated)_
- [Source Tree Analysis](./source-tree-analysis.md) - Annotated directory structure _(To be generated)_

### Backend Documentation
- [API Contracts - Backend](./api-contracts-backend.md) - REST API endpoints
- [Data Models - Backend](./data-models-backend.md) - JPA entities and data structures

### Frontend Documentation
- [UI Component Inventory - Frontend](./ui-component-inventory-frontend.md) - React components catalog
- [API Integration - Frontend](./api-integration-frontend.md) - API client and WebSocket _(To be generated)_

### Development Guides
- [Development Guide](./development-guide.md) - Setup and local development _(To be generated)_
- [Deployment Guide](./deployment-guide.md) - Deployment process _(To be generated)_

---

## Existing Project Documentation

### Root Documentation
- [README.md](../README.md) - Main project documentation
- [ARCHITECTURE.md](../ARCHITECTURE.md) - System architecture
- [DATA_MODEL.md](../DATA_MODEL.md) - Data model documentation
- [QUICK_START.md](../QUICK_START.md) - Quick start guide
- [PROJECT_SUMMARY.md](../PROJECT_SUMMARY.md) - Project summary

### MQTT Documentation
- [MQTT_ANALYSIS_INDEX.md](../MQTT_ANALYSIS_INDEX.md) - MQTT analysis index
- [MQTT_TOPICS_MAPPING.md](../MQTT_TOPICS_MAPPING.md) - Topics mapping
- [MQTT_CONFIG.md](../MQTT_CONFIG.md) - MQTT configuration
- [MQTT_ANALYSIS_CONCLUSION.md](../MQTT_ANALYSIS_CONCLUSION.md) - Analysis conclusion

### UI Documentation
- [Frontend README](../frontend/README.md) - Frontend documentation
- [Frontend QUICKSTART](../frontend/QUICKSTART.md) - Frontend quick start
- [INTERFACE_GUIDE](../frontend/INTERFACE_GUIDE.md) - Interface guide
- [COMPONENTS_OVERVIEW](../frontend/COMPONENTS_OVERVIEW.md) - Components overview
- [UI_PREVIEW.md](../UI_PREVIEW.md) - UI preview
- [MODERN_UI_GUIDE.md](../MODERN_UI_GUIDE.md) - Modern UI guide

### Technical Documentation
- [IMPLEMENTATION_COMPLETE.md](../IMPLEMENTATION_COMPLETE.md) - Implementation details
- [TROUBLESHOOTING.md](../TROUBLESHOOTING.md) - Troubleshooting guide

### Kubernetes
- [k8s README](../k8s/README.md) - Kubernetes deployment

### Planning Artifacts
- [PRD](../_bmad-output/planning-artifacts/prd.md) - Product Requirements Document
- [Brainstorming Session](../_bmad-output/analysis/brainstorming-session-2026-01-19.md) - Initial brainstorming

---

## Getting Started

### Prerequisites
**Frontend:**
- Node.js (compatible with React 18)
- npm

**Backend:**
- Java 17 JDK
- Maven 3.6+
- MQTT Broker access

### Quick Start

**1. Backend:**
```bash
cd backend
mvn clean install
mvn spring-boot:run
# Runs on http://localhost:8081
```

**2. Frontend:**
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

**3. Access:**
- Frontend UI: http://localhost:3000
- Backend API: http://localhost:8081/api/bms/*
- WebSocket: ws://localhost:8081/ws

---

## Data Flow

```
[Seplos BMS] --MQTT--> [Backend Spring Boot] --WebSocket/REST--> [Frontend React]
                              ↓
                        [H2 Database]
```

---

## Project Statistics

- **Total Documentation Files:** 34+ existing + 5 generated
- **Frontend Components:** 40+
- **Backend API Endpoints:** 20+
- **Data Models:** 11 main classes
- **Configuration Parameters:** 106+

---

## Next Steps

1. Review this index to familiarize yourself with documentation structure
2. When creating a brownfield PRD, reference this index as input
3. For UI-only features: Reference [UI Component Inventory](./ui-component-inventory-frontend.md)
4. For API-only features: Reference [API Contracts](./api-contracts-backend.md)
5. For full-stack features: Reference both part documentation + integration architecture

---

## Documentation Status

✅ **Completed:**
- Technology Stack Analysis
- Backend API Contracts
- Backend Data Models
- Frontend UI Component Inventory

⚠️ **To Be Generated:**
- Project Overview
- Architecture Document
- Integration Architecture
- Source Tree Analysis
- API Integration (Frontend)
- Development Guide
- Deployment Guide

Use the document-project workflow's Step 11 to generate incomplete documentation on demand.

---

**Last Updated:** 2026-01-25
**Workflow:** BMad Method (Brownfield)
**Scan Level:** Deep
**Documentation Version:** 1.0
