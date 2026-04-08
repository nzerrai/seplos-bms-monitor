# Technology Stack Analysis

Generated: 2026-01-25
Project: seplosbms

## Overview

This is a **multi-part project** with separate frontend and backend components communicating via REST API, WebSocket, and MQTT.

---

## Part 1: Frontend (Web Application)

### Core Technologies

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **Language** | JavaScript/TypeScript | ES6+ | Modern web development |
| **Framework** | React | 18.2.0 | Component-based UI framework |
| **Build Tool** | Create React App | 5.0.1 | Zero-config React setup |
| **Package Manager** | npm | - | Standard Node.js package manager |

### UI & Styling

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **UI Library** | Material-UI (MUI) | 5.15.0 | Comprehensive React component library |
| **Icons** | MUI Icons Material | 5.15.0 | Material Design icons |
| **Styling** | Emotion | 11.11.x | CSS-in-JS for MUI |
| **Animation** | Framer Motion | 12.26.2 | Advanced animations and transitions |

### Data Visualization

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **Charts** | Recharts | 2.10.3 | React charting library for time-series data |
| **Gauges** | React Gauge Chart | 0.5.1 | Battery metrics visualization |
| **Date Pickers** | MUI X Date Pickers | 8.25.0 | Historical data date range selection |

### Communication & Data

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **HTTP Client** | Axios | 1.6.2 | Promise-based HTTP client for REST API |
| **WebSocket** | STOMP.js | 7.2.1 | STOMP protocol over WebSocket for real-time data |
| **WebSocket Fallback** | SockJS Client | 1.6.1 | WebSocket emulation for older browsers |
| **Date/Time** | Day.js | 1.11.10 | Lightweight date manipulation |

### Routing

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **Routing** | React Router DOM | 7.12.0 | Client-side routing for SPA |

### Architecture Pattern

**Component-Based Architecture** (React)
- Functional components with hooks
- Component hierarchy with shared state
- Material-UI theming and design system
- Real-time data streaming via WebSocket

### Development Configuration

- **Dev Server**: React Scripts (port 3000 by default)
- **Proxy**: Configured to proxy API requests to `http://localhost:8081` (backend)
- **Scripts**:
  - `npm start` - Development server
  - `npm build` - Production build
  - `npm test` - Run tests

---

## Part 2: Backend (API Server)

### Core Technologies

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **Language** | Java | 17 | LTS version with modern features |
| **Framework** | Spring Boot | 3.2.1 | Enterprise Java application framework |
| **Build Tool** | Maven | - | Dependency management and build |
| **Parent POM** | spring-boot-starter-parent | 3.2.1 | Spring Boot dependency management |

### Spring Boot Starters

| Category | Technology | Justification |
|----------|-----------|---------------|
| **Web** | spring-boot-starter-web | REST API endpoints, embedded Tomcat |
| **Data** | spring-boot-starter-data-jpa | JPA/Hibernate ORM for database access |
| **WebSocket** | spring-boot-starter-websocket | Real-time bidirectional communication |
| **Validation** | spring-boot-starter-validation | Bean validation (JSR-380) |
| **Testing** | spring-boot-starter-test | JUnit, Mockito, Spring Test |
| **DevTools** | spring-boot-devtools | Hot reload during development |

### Database

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **Database** | H2 Database | runtime | In-memory/file-based SQL database for development/production |

### MQTT Integration

| Category | Technology | Version | Justification |
|----------|-----------|---------|---------------|
| **MQTT Integration** | Spring Integration MQTT | - | Spring-based MQTT messaging |
| **MQTT Client** | Eclipse Paho | 1.2.5 | MQTT client library for BMS data ingestion |

### JSON Processing

| Category | Technology | Justification |
|----------|-----------|---------------|
| **JSON Core** | Jackson Databind | JSON serialization/deserialization |
| **Date/Time** | Jackson JSR310 | Java 8 date/time support in JSON |

### Development Tools

| Category | Technology | Justification |
|----------|-----------|---------------|
| **Boilerplate** | Lombok | Reduce boilerplate code (@Data, @Builder, etc.) |
| **Hot Reload** | Spring DevTools | Automatic restart on code changes |

### Architecture Pattern

**Layered Architecture** (Spring Boot)
- **Controller Layer**: REST endpoints (`@RestController`)
- **Service Layer**: Business logic (`@Service`)
- **Repository Layer**: Data access (`@Repository`, Spring Data JPA)
- **Entity Layer**: JPA entities with H2 database
- **MQTT Integration**: Inbound channel adapter for BMS data
- **WebSocket**: STOMP messaging for real-time frontend updates

### Server Configuration

- **Server Port**: 8081 (configured in application.properties)
- **API Base**: `/api/*` (REST endpoints)
- **WebSocket Endpoint**: `/ws` (STOMP over WebSocket)
- **MQTT Broker**: Connects to external MQTT broker for BMS data

---

## Integration Architecture

### Communication Patterns

1. **REST API** (Frontend → Backend)
   - HTTP GET/POST requests via Axios
   - Endpoints: `/api/battery-data`, `/api/historical-data`, etc.

2. **WebSocket** (Backend → Frontend)
   - Real-time battery metrics streaming
   - STOMP protocol over WebSocket
   - Topics: `/topic/battery-metrics`, etc.

3. **MQTT** (BMS → Backend)
   - Battery data ingestion from Seplos BMS
   - Eclipse Paho MQTT client
   - Topics: BMS-specific MQTT topics

### Data Flow

```
[Seplos BMS] --MQTT--> [Backend Spring Boot] --WebSocket--> [Frontend React]
                              ↑                    ↓
                              └────── REST API ────┘
```

---

## Development Environment

### Frontend Requirements

- Node.js (version compatible with React 18)
- npm (Node Package Manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Backend Requirements

- Java 17 JDK
- Maven 3.6+
- MQTT Broker access (for BMS data)

### Build & Run

**Frontend:**
```bash
cd frontend
npm install
npm start  # Runs on http://localhost:3000
```

**Backend:**
```bash
cd backend
mvn clean install
mvn spring-boot:run  # Runs on http://localhost:8081
```

---

## Summary

- **Project Type**: Multi-part web application (Frontend + Backend)
- **Frontend Stack**: React 18 + Material-UI 5 + Recharts + WebSocket
- **Backend Stack**: Java 17 + Spring Boot 3.2.1 + H2 + MQTT + WebSocket
- **Architecture**: Component-based frontend + Layered backend
- **Communication**: REST API + WebSocket (STOMP) + MQTT
- **Purpose**: Real-time monitoring of Seplos Battery Management System
