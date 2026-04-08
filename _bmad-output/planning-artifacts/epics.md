---
stepsCompleted: [1, 2]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/architecture.md'
  - 'frontend/src/components (UX patterns analysis)'
---

# seplos-bms-monitor - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for seplos-bms-monitor v2.0, decomposing the requirements from the PRD, UX Design patterns (analyzed from existing frontend), and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

**Feature #1: Graphiques Historiques Multi-Périodes**

- **FR-1.1**: Sélecteur périodes prédéfinies (1h / 6h / 24h / 7j / 30j / 1an) avec dropdown Material-UI
- **FR-1.2**: Graphiques multi-métriques synchronisés (SOC, Courant, Températures, Tensions cellules)
- **FR-1.3**: Navigation temporelle interactive (zoom avant/arrière, pan horizontal, reset zoom, tooltip hover)
- **FR-1.4**: Mode comparaison périodes (overlay 2 périodes, calcul delta %)
- **FR-1.5**: Chargement données historiques depuis base H2
- **FR-1.6**: Interface cohérente avec thème Material-UI dark mode existant
- **FR-1.7**: Responsive design (desktop + tablette, mobile vue simplifiée)

**Feature #2: Authentication & Security**

- **FR-2.1**: Login/Password basique (Spring Security standard, BCrypt password hashing)
- **FR-2.2**: Session-based auth (cookies HTTP-only)
- **FR-2.3**: 1 compte admin par défaut (créé à l'installation, username: admin, password généré aléatoirement)
- **FR-2.4**: Changement password obligatoire au premier login
- **FR-2.5**: Endpoints JWT protégés (/api/bms/historical/**)
- **FR-2.6**: CORS configuré (whitelist localhost + IP LAN privées)

**Feature #3: Backend API Extensions**

- **FR-3.1**: Nouveaux endpoints REST pour historical data (/api/bms/historical/voltage, /api/bms/historical/current, /api/bms/historical/temperature, /api/bms/historical/soc, /api/bms/historical/export)
- **FR-3.2**: Global exception handling standardisé (GlobalExceptionHandler + ErrorResponse DTO)

### NonFunctional Requirements

**Performance (NFR-P)**

- **NFR-P1**: Chargement initial dashboard <3s (Time to Interactive, Lighthouse TTI)
- **NFR-P2**: Graphiques historiques 30j <2s (Fetch + Render, user-perceived load time)
- **NFR-P3**: Requêtes API historique <500ms (Backend Response Time, Spring Boot actuator metrics)
- **NFR-P4**: WebSocket temps réel <50ms latency (maintenue identique v1.0)
- **NFR-P5**: Pagination API pour graphiques >30j (limit 10k records/requête)
- **NFR-P6**: Recharts downsampling si >5000 points (algorithme LTTB)

**Sécurité (NFR-S)**

- **NFR-S1**: BCrypt password hashing (cost factor 12)
- **NFR-S2**: Spring Security JWT authentication avec tokens 24h expiration
- **NFR-S3**: Secrets management via environment variables (JWT_SECRET)
- **NFR-S4**: Global exception handling (GlobalExceptionHandler + custom exceptions)
- **NFR-S5**: CORS whitelist (localhost + IP LAN privées uniquement)
- **NFR-S6**: HTTP acceptable pour LAN uniquement (HTTPS recommandé si exposition internet)

**Fiabilité (NFR-R)**

- **NFR-R1**: Backward compatibility 100% (migration v1.0 → v2.0 sans perte données)
- **NFR-R2**: Uptime backend 99.9% (acceptable pour self-hosted)
- **NFR-R3**: Data retention automated (DataRetentionService @Scheduled daily 2am cleanup)

**Scalabilité (NFR-SC)**

- **NFR-SC1**: Support 1-5 BMS simultanés (cas d'usage principal: 1 BMS)
- **NFR-SC2**: Historique 6-12 mois sans dégradation (500k-1M records = ~200 MB base H2)
- **NFR-SC3**: Base H2 performances maintenues avec 500k enregistrements

**Qualité Code (NFR-Q)**

- **NFR-Q1**: Test coverage >80% pour feature historiques
- **NFR-Q2**: Documentation README mise à jour (configuration graphiques historiques)
- **NFR-Q3**: 0 code smells critiques (SonarQube ou équivalent)
- **NFR-Q4**: Logging SLF4J dans tous services (INFO/WARN/ERROR levels)
- **NFR-Q5**: Spring Boot Actuator /actuator/health healthcheck

### Additional Requirements

**From Architecture Document:**

- **ARCH-1**: Brownfield integration (respect architecture existante Spring Boot 3.2.1 + React 18.2.0, 0 breaking changes)
- **ARCH-2**: Layered architecture backend (Controller → Service → Repository)
- **ARCH-3**: Feature-based organization frontend (components/historical/, components/auth/)
- **ARCH-4**: 15 conflict points resolved (naming conventions: snake_case DB, camelCase API, PascalCase classes)
- **ARCH-5**: 1 nouvelle JPA entity (User pour authentification)
- **ARCH-6**: 1 nouveau repository Spring Data JPA (UserRepository)
- **ARCH-7**: 3 nouveaux services (HistoricalDataService, AuthService, UserService)
- **ARCH-8**: 2 nouveaux controllers REST (AuthController, HistoricalDataController optionnel si endpoints dans BmsController)
- **ARCH-9**: Security package (JwtAuthenticationFilter, JwtTokenProvider, UserPrincipal)
- **ARCH-10**: DTO package (request DTOs: LoginRequest; response DTOs: JwtAuthResponse, ApiResponse, ErrorResponse)
- **ARCH-11**: Exception handling (GlobalExceptionHandler, ResourceNotFoundException, UnauthorizedException, ValidationException)
- **ARCH-12**: Configuration environment variables (application.properties updated: JWT settings)
- **ARCH-13**: Frontend contexts (AuthContext, HistoricalDataContext)
- **ARCH-14**: Frontend custom hooks (useAuth, useHistoricalData, useWebSocket)
- **ARCH-15**: Frontend services (authService, historicalDataService)
- **ARCH-16**: Nouveaux endpoints REST (/api/auth/login, /api/auth/refresh, /api/auth/logout, /api/bms/historical/voltage, /api/bms/historical/current, /api/bms/historical/temperature, /api/bms/historical/soc, /api/bms/historical/export)

**From UX Patterns (Frontend Analysis):**

- **UX-1**: Material-UI 5 framework avec thème dark mode personnalisé (palette: primary cyan #00d9ff, secondary magenta #ff00ff)
- **UX-2**: Framer Motion animations (page transitions, component animations)
- **UX-3**: Layout pattern: AppBar + Drawer navigation avec menu items iconifiés
- **UX-4**: Grid system responsive (Material-UI Grid avec breakpoints)
- **UX-5**: Component patterns: Paper cards elevation, Chips pour status, CircularProgress/LinearProgress loaders
- **UX-6**: Icons Material-UI (Battery, Speed, Thermostat, Warning, CheckCircle, Error, etc.)
- **UX-7**: Empty states élégants avec illustrations (CloudOff icon, gradient backgrounds)
- **UX-8**: Real-time updates (custom hooks avec polling 2000ms)
- **UX-9**: Error handling UX (CircularProgress loading states, error states avec ErrorIcon, messages clairs)
- **UX-10**: Typography cohérente (Inter font family, fontWeight 700 h1, 600 h2, letterSpacing négatif)
- **UX-11**: Border radius 12px (theme.shape.borderRadius)
- **UX-12**: Avatar components pour icons (100x100 large icons, colored backgrounds)
- **UX-13**: Badge components pour notifications count
- **UX-14**: Tooltip hover pour valeurs précises (timestamp + métrique)
- **UX-15**: Color-coded status (SOC: success >80%, info >50%, warning >20%, error <20%)

### FR Coverage Map

**Epic 1 - Project Foundation & Infrastructure:**
- FR-3.2: Global exception handling standardisé

**Epic 2 - User Authentication & Security:**
- FR-2.1: Login/Password basique (Spring Security + BCrypt)
- FR-2.2: Session-based auth (cookies HTTP-only)
- FR-2.3: 1 compte admin par défaut (username: admin, password généré)
- FR-2.4: Changement password obligatoire au premier login
- FR-2.5: Endpoints JWT protégés (/api/bms/historical/**)
- FR-2.6: CORS configuré (whitelist localhost + IP LAN privées)

**Epic 3 - Historical Data Visualization & Analytics:**
- FR-1.1: Sélecteur périodes prédéfinies (1h/6h/24h/7j/30j/1an)
- FR-1.2: Graphiques multi-métriques synchronisés (SOC, Courant, Températures, Tensions)
- FR-1.3: Navigation temporelle interactive (zoom, pan, reset, tooltip)
- FR-1.4: Mode comparaison périodes (overlay 2 périodes, delta %)
- FR-1.5: Chargement données historiques depuis base H2
- FR-1.6: Interface cohérente avec thème Material-UI dark mode existant
- FR-1.7: Responsive design (desktop + tablette, mobile vue simplifiée)
- FR-3.1: Nouveaux endpoints REST pour historical data

**Total Coverage: 15/15 FR (100%)** ✅

## Epic List

### Epic 1: Project Foundation & Infrastructure

**User Outcome:** Les développeurs peuvent démarrer l'implémentation v2.0 avec une base technique solide (brownfield integration, exception handling, JWT configuration).

**FRs Covered:** FR-3.2, ARCH-1 à ARCH-6, ARCH-11, ARCH-12, NFR-R1

**Value Delivered:**
- User entity créée (base pour Epic 2 Authentication)
- Global exception handling standardisé (GlobalExceptionHandler + custom exceptions)
- DTOs response standardisés (ApiResponse, ErrorResponse)
- Configuration JWT environment variables (JWT_SECRET)
- Brownfield integration complète (0 breaking changes, backward compatibility 100%)

**Technical Components:**
- Backend: User.java entity, UserRepository, GlobalExceptionHandler, ResourceNotFoundException, UnauthorizedException, ValidationException, ApiResponse DTO, ErrorResponse DTO
- Configuration: application.properties (JWT settings: jwt.secret, jwt.expiration)
- Tests: Brownfield integration tests, exception handling tests

**Standalone:** ✅ OUI - Infrastructure complète, pas de dépendances futures

**Enables:** Epic 2 (Auth needs User entity), Epic 3 (Historical needs exception handling)

---

### Epic 2: User Authentication & Security

**User Outcome:** Les utilisateurs peuvent se connecter de manière sécurisée à l'application avec authentification JWT, gérer leur password, et accéder aux fonctionnalités protégées.

**FRs Covered:** FR-2.1, FR-2.2, FR-2.3, FR-2.4, FR-2.5, FR-2.6, ARCH-9, ARCH-10, ARCH-13, ARCH-14, ARCH-15, NFR-S1 à NFR-S6

**Value Delivered:**
- Login sécurisé avec JWT (24h expiration)
- Compte admin par défaut (username: admin, password généré aléatoirement affiché logs startup)
- Changement password obligatoire au premier login
- Endpoints protégés (/api/bms/historical/** nécessite JWT token)
- CORS configuré pour LAN seulement (whitelist localhost + IP privées)
- Session management sécurisé (cookies HTTP-only)

**Technical Components:**
- Backend Security: SecurityConfig, JwtAuthenticationFilter, JwtTokenProvider, UserPrincipal, AuthController, AuthService, UserService
- DTOs: LoginRequest, JwtAuthResponse
- Frontend: AuthContext, useAuth hook, authService, LoginForm component, ProtectedRoute component, LogoutButton component
- Endpoints: POST /api/auth/login, POST /api/auth/refresh, POST /api/auth/logout
- Seed Data: Admin account (username: admin, password généré aléatoirement, BCrypt cost factor 12)

**Standalone:** ✅ OUI - Système d'authentification complet et fonctionnel (uses User entity from Epic 1)

**Enables:** Epic 3 (Historical charts needs protected endpoints via JWT)

---

### Epic 3: Historical Data Visualization & Analytics

**User Outcome:** Les utilisateurs peuvent visualiser l'historique complet de leurs batteries sur différentes périodes (1h à 1an), comparer des périodes, zoomer/naviguer dans les graphiques, et exporter les données pour analyse.

**FRs Covered:** FR-1.1 à FR-1.7, FR-3.1, ARCH-7, ARCH-8, ARCH-13, ARCH-14, ARCH-15, ARCH-16, UX-1 à UX-15, NFR-P1 à NFR-P6, NFR-SC1 à NFR-SC3, NFR-R3, NFR-Q1, NFR-Q2

**Value Delivered:**
- Visualisation historique batteries (périodes 1h / 6h / 24h / 7j / 30j / 1an)
- 4 graphiques synchronisés (SOC, Courant, Températures, Tensions cellules)
- Navigation interactive (zoom avant/arrière, pan horizontal, reset zoom, tooltip hover valeurs précises)
- Comparaison périodes (overlay 2 périodes, calcul delta % automatique)
- Export données (CSV/JSON pour analyse externe)
- Performance optimisée (<2s chargement graphiques 30j, pagination >30j, downsampling >5000 points)
- Interface cohérente dark mode Material-UI cyan/magenta (existing theme)
- Responsive design (desktop/tablette/mobile)

**Technical Components:**

**Backend:**
- Services: HistoricalDataService (JPQL aggregation AVG/MIN/MAX par interval 5min/1h/1d/1week/1month), DataRetentionService (@Scheduled daily 2am cleanup)
- Repository: Custom JPQL queries BmsSnapshotRepository (aggregation queries)
- Controller: HistoricalDataController ou endpoints dans BmsController
- Endpoints: GET /api/bms/historical/voltage?start={iso_date}&end={iso_date}&interval={5min|1hour|1day|1week|1month}, GET /api/bms/historical/current, GET /api/bms/historical/temperature, GET /api/bms/historical/soc, GET /api/bms/historical/export?format={csv|json}
- Database: Index idx_device_timestamp sur bms_snapshot(device_id, timestamp DESC)
- Pagination: limit 10k records/requête pour périodes >30j

**Frontend:**
- Contexts: HistoricalDataContext (cache données, filters state)
- Hooks: useHistoricalData (data fetching + cache), useWebSocket (real-time updates)
- Services: historicalDataService (API calls historical endpoints)
- Components (10):
  - HistoricalDashboard.js (layout principal, orchestration)
  - TimeRangePicker.js (dropdown Material-UI périodes prédéfinies + custom DateTimePicker)
  - AggregationSelector.js (dropdown intervalle 5min/1h/1j/1sem/1mois)
  - VoltageHistoryChart.js (Recharts LineChart, tooltip, zoom/pan)
  - CurrentHistoryChart.js (Recharts LineChart avec zone positive/négative charge/décharge)
  - TemperatureHistoryChart.js (Recharts MultiLineChart 4 capteurs overlay)
  - SocHistoryChart.js (Recharts AreaChart avec gradient fill)
  - CellComparisonChart.js (Recharts MultiLineChart 16 cellules overlay)
  - ExportDataButton.js (export CSV/JSON download)
  - PeriodComparisonView.js (overlay 2 périodes, delta % calculation)

**UX Patterns Applied:**
- Material-UI 5 dark theme (primary cyan #00d9ff, secondary magenta #ff00ff)
- Framer Motion page transitions
- Grid system responsive (breakpoints xs/sm/md/lg/xl)
- Paper cards elevation 3
- Chips pour status periods
- CircularProgress/LinearProgress loaders
- Material-UI icons (Timeline, ShowChart, Analytics)
- Empty states élégants (CloudOff icon, gradient backgrounds)
- Tooltip hover (timestamp + métrique + valeur précise)
- Color-coded status SOC (success >80%, info >50%, warning >20%, error <20%)
- Typography Inter font (fontWeight 700 h1, 600 h2, letterSpacing négatif)
- Border radius 12px
- Recharts downsampling LTTB algorithm >5000 points

**Performance Optimizations:**
- Frontend cache (HistoricalDataContext évite refetch même période)
- Backend pagination (limit 10k records >30j)
- Recharts downsampling LTTB (>5000 points)
- JPQL aggregation (AVG/MIN/MAX évite load complet snapshots)
- Database index (idx_device_timestamp query optimization)

**Tests:**
- Backend: HistoricalDataServiceTest (aggregation logic, intervals), DataRetentionServiceTest (cleanup scheduling)
- Frontend: HistoricalDashboard.test.js, useHistoricalData.test.js, historicalDataService.test.js
- Integration: E2E test user journey (select period → view charts → zoom → export CSV)
- Performance: Load test 500k records (validate <2s target)
- Coverage target: >80%

**Standalone:** ✅ OUI - Historical charts complets et fonctionnels (uses auth from Epic 2, exception handling from Epic 1)

**Enables:** Future analytics features (ML predictions, advanced reports, anomaly detection)

---

## Epic 1: Project Foundation & Infrastructure

Les développeurs peuvent démarrer l'implémentation v2.0 avec une base technique solide (brownfield integration, exception handling, JWT configuration).

### Story 1.1: User Entity & Repository Creation

As a **backend developer**,
I want **a User JPA entity and repository configured for authentication**,
So that **the authentication system can store and retrieve user credentials securely**.

**Acceptance Criteria:**

**Given** the Spring Boot application with H2 database configured
**When** the User entity is created with fields (id, username, password, email, firstLogin, createdAt, updatedAt)
**Then** the entity is annotated with @Entity, @Table(name = "users"), and JPA annotations
**And** the password field is annotated for BCrypt storage
**And** the entity includes validation constraints (@NotNull, @Size, @Email)

**Given** the User entity exists
**When** the UserRepository interface is created extending JpaRepository<User, Long>
**Then** the repository includes custom query methods (findByUsername, existsByUsername, existsByEmail)
**And** the repository is annotated with @Repository

**Given** the User entity and repository are implemented
**When** unit tests are executed (UserRepositoryTest)
**Then** tests validate CRUD operations (save, findById, findByUsername, delete)
**And** tests validate unique constraint on username
**And** tests validate cascading behavior and timestamps

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/entity/User.java`
- File: `backend/src/main/java/com/seplos/monitor/repository/UserRepository.java`
- Database table: `users` (snake_case naming convention per ARCH-4)
- Backward compatibility: No impact on existing tables (NFR-R1)
- Test file: `backend/src/test/java/com/seplos/monitor/repository/UserRepositoryTest.java`

---

### Story 1.2: Global Exception Handling Infrastructure

As a **backend developer**,
I want **a global exception handling system with custom exceptions**,
So that **all API errors are handled consistently with standardized error responses** (FR-3.2).

**Acceptance Criteria:**

**Given** the Spring Boot application with REST controllers
**When** the GlobalExceptionHandler class is created with @RestControllerAdvice
**Then** the handler includes @ExceptionHandler methods for common exceptions (ResourceNotFoundException, UnauthorizedException, ValidationException, MethodArgumentNotValidException, HttpMessageNotReadableException, Exception)
**And** each handler method returns ResponseEntity<ErrorResponse> with appropriate HTTP status codes (404, 401, 400, 500)

**Given** the GlobalExceptionHandler exists
**When** custom exception classes are created (ResourceNotFoundException, UnauthorizedException, ValidationException)
**Then** each exception extends RuntimeException with custom constructors (message, message + cause)
**And** exceptions include appropriate HTTP status annotations (@ResponseStatus)

**Given** the exception handling infrastructure is complete
**When** unit tests are executed (GlobalExceptionHandlerTest)
**Then** tests validate each exception type returns correct HTTP status and error response structure
**And** tests validate error response includes timestamp, message, status, path fields
**And** tests validate validation errors include field-level details

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/exception/GlobalExceptionHandler.java`
- Files: `backend/src/main/java/com/seplos/monitor/exception/ResourceNotFoundException.java`, `UnauthorizedException.java`, `ValidationException.java`
- Package: `com.seplos.monitor.exception` (ARCH-11)
- Logging: SLF4J logger in GlobalExceptionHandler (NFR-Q4)
- Test file: `backend/src/test/java/com/seplos/monitor/exception/GlobalExceptionHandlerTest.java`

---

### Story 1.3: DTOs Response Standardisés

As a **backend developer**,
I want **standardized DTO classes for API responses and errors**,
So that **all API endpoints return consistent response structures**.

**Acceptance Criteria:**

**Given** the Spring Boot application needs consistent API responses
**When** the ApiResponse<T> generic DTO class is created
**Then** the DTO includes fields (success boolean, message String, data T, timestamp LocalDateTime)
**And** the class includes static factory methods (success(T data), success(String message, T data), error(String message))
**And** the class is annotated with @JsonInclude(JsonInclude.Include.NON_NULL)

**Given** the exception handling needs standardized error responses
**When** the ErrorResponse DTO class is created
**Then** the DTO includes fields (timestamp LocalDateTime, status int, error String, message String, path String, errors Map<String, String>)
**And** the errors map is optional for validation field-level errors
**And** the class includes constructors for simple errors and validation errors

**Given** the DTO classes are implemented
**When** unit tests are executed (ApiResponseTest, ErrorResponseTest)
**Then** tests validate JSON serialization/deserialization with ObjectMapper
**And** tests validate factory methods produce correct structure
**And** tests validate null fields are excluded from JSON (@JsonInclude behavior)

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/dto/ApiResponse.java`
- File: `backend/src/main/java/com/seplos/monitor/dto/ErrorResponse.java`
- Package: `com.seplos.monitor.dto` (ARCH-10)
- Naming convention: camelCase for JSON fields (ARCH-4)
- Test files: `backend/src/test/java/com/seplos/monitor/dto/ApiResponseTest.java`, `ErrorResponseTest.java`

---

### Story 1.4: JWT Configuration Setup

As a **backend developer**,
I want **JWT configuration in application.properties with environment variable support**,
So that **authentication tokens can be generated with secure configuration** (ARCH-12).

**Acceptance Criteria:**

**Given** the Spring Boot application requires JWT authentication
**When** application.properties is updated with JWT settings section
**Then** the properties include jwt.secret (default value for dev), jwt.expiration (86400000 = 24h), jwt.issuer (seplos-bms-monitor)
**And** the jwt.secret property supports environment variable override (${JWT_SECRET:default-dev-secret-change-in-production})
**And** comments document that JWT_SECRET MUST be set via environment variable in production (NFR-S3)

**Given** JWT properties are configured
**When** the application.properties includes Spring Security configuration
**Then** the properties include CORS allowed origins for localhost and LAN IPs (192.168.*.*, 10.*.*.*, 127.0.0.1)
**And** the properties include session management policy (STATELESS)

**Given** the configuration is complete
**When** backward compatibility validation is performed
**Then** existing BMS monitoring properties are unchanged (NFR-R1)
**And** existing H2 database configuration is unchanged
**And** existing MQTT broker configuration is unchanged
**And** existing WebSocket STOMP configuration is unchanged

**Given** the configuration is deployed
**When** integration tests are executed (JwtConfigurationTest)
**Then** tests validate JWT properties are loaded correctly from application.properties
**And** tests validate environment variable override works (JWT_SECRET)
**And** tests validate all existing application functionality remains operational (backward compatibility)

**Technical Notes:**
- File: `backend/src/main/resources/application.properties`
- Environment variables: JWT_SECRET (required in production), jwt.expiration (optional)
- Backward compatibility: Validate existing v1.0 features (real-time monitoring, WebSocket, MQTT)
- Test file: `backend/src/test/java/com/seplos/monitor/config/JwtConfigurationTest.java`
- Documentation: Add JWT_SECRET setup instructions to README.md (NFR-Q2)

---

## Epic 2: User Authentication & Security

Les utilisateurs peuvent se connecter de manière sécurisée à l'application avec authentification JWT, gérer leur password, et accéder aux fonctionnalités protégées.

### Story 2.1: JWT Authentication Infrastructure (Backend Core)

As a **backend developer**,
I want **JWT token generation, validation, and Spring Security filter infrastructure**,
So that **API requests can be authenticated using JWT tokens** (FR-2.1, NFR-S2).

**Acceptance Criteria:**

**Given** the Spring Boot application with Spring Security dependencies
**When** the JwtTokenProvider class is created
**Then** the class includes methods generateToken(UserPrincipal), validateToken(String token), getUsernameFromToken(String token), getExpirationFromToken(String token)
**And** tokens are generated with HS512 algorithm using jwt.secret from application.properties
**And** tokens include claims (username, userId, issuer, issuedAt, expiration)
**And** token expiration is set to 24 hours (86400000ms) per NFR-S2

**Given** the JwtTokenProvider exists
**When** the JwtAuthenticationFilter class is created extending OncePerRequestFilter
**Then** the filter extracts JWT token from Authorization header (Bearer prefix)
**And** the filter validates token using JwtTokenProvider
**And** the filter sets SecurityContext authentication if token is valid
**And** the filter handles token expiration and invalid token exceptions

**Given** JWT infrastructure needs Spring Security user details
**When** the UserPrincipal class is created implementing UserDetails
**Then** the class wraps User entity with Spring Security required methods (getUsername, getPassword, getAuthorities, isEnabled, isAccountNonExpired, isAccountNonLocked, isCredentialsNonExpired)
**And** the class includes factory method create(User user)

**Given** JWT components are implemented
**When** the SecurityConfig class is created with @Configuration @EnableWebSecurity
**Then** the config includes SecurityFilterChain bean with HTTP security configuration
**And** the config disables CSRF (stateless JWT authentication)
**And** the config sets session management to STATELESS
**And** the config adds JwtAuthenticationFilter before UsernamePasswordAuthenticationFilter
**And** the config permits /api/auth/** endpoints without authentication
**And** the config requires authentication for /api/bms/historical/** endpoints (FR-2.5)

**Given** JWT infrastructure is complete
**When** unit tests are executed (JwtTokenProviderTest, JwtAuthenticationFilterTest, UserPrincipalTest)
**Then** tests validate token generation includes correct claims
**And** tests validate token expiration after 24 hours
**And** tests validate token validation detects expired/invalid tokens
**And** tests validate filter extracts and validates tokens correctly
**And** tests validate SecurityContext is set with authenticated user

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/security/JwtTokenProvider.java`
- File: `backend/src/main/java/com/seplos/monitor/security/JwtAuthenticationFilter.java`
- File: `backend/src/main/java/com/seplos/monitor/security/UserPrincipal.java`
- File: `backend/src/main/java/com/seplos/monitor/config/SecurityConfig.java`
- Dependencies: Add spring-boot-starter-security, io.jsonwebtoken:jjwt-api, jjwt-impl, jjwt-jackson to pom.xml
- Package: `com.seplos.monitor.security` (ARCH-9)
- Logging: SLF4J logger in JwtAuthenticationFilter for token validation failures (NFR-Q4)
- Test files: `JwtTokenProviderTest.java`, `JwtAuthenticationFilterTest.java`, `UserPrincipalTest.java`, `SecurityConfigTest.java`

---

### Story 2.2: Authentication Services (Backend Business Logic)

As a **backend developer**,
I want **authentication and user management services with BCrypt password hashing**,
So that **users can login, logout, and manage passwords securely** (FR-2.1, FR-2.3, FR-2.4, NFR-S1).

**Acceptance Criteria:**

**Given** the User entity and UserRepository exist (from Story 1.1)
**When** the UserService class is created with @Service annotation
**Then** the service includes methods createUser(username, password, email), findByUsername(username), updatePassword(userId, oldPassword, newPassword), markFirstLoginComplete(userId)
**And** passwords are hashed using BCryptPasswordEncoder with cost factor 12 (NFR-S1)
**And** the service validates password strength (min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char)
**And** the service checks firstLogin flag before allowing normal authentication

**Given** the UserService and JWT infrastructure exist
**When** the AuthService class is created with @Service annotation
**Then** the service includes methods login(username, password), refreshToken(String token), logout(String token)
**And** login method validates credentials using BCrypt comparison
**And** login method generates JWT token using JwtTokenProvider if credentials valid
**And** login method checks firstLogin flag and includes it in response
**And** refreshToken method validates existing token and generates new token if valid
**And** logout method invalidates token (blacklist or mark as revoked)

**Given** the application starts for the first time
**When** the AdminUserSeeder component is created with @Component and implements ApplicationListener<ApplicationReadyEvent>
**Then** the seeder checks if admin user exists (username: "admin")
**And** if admin does not exist, seeder generates random secure password (16 chars alphanumeric + special)
**And** seeder creates admin user with generated password, BCrypt hashed (cost factor 12)
**And** seeder sets firstLogin flag to true
**And** seeder logs the generated password to console with WARNING level: "ADMIN ACCOUNT CREATED - Username: admin, Password: [generated_password] - CHANGE THIS PASSWORD IMMEDIATELY" (FR-2.3, FR-2.4)

**Given** authentication services are implemented
**When** unit tests are executed (UserServiceTest, AuthServiceTest, AdminUserSeederTest)
**Then** tests validate password hashing uses BCrypt cost factor 12
**And** tests validate password strength validation rules
**And** tests validate login with valid/invalid credentials
**And** tests validate JWT token generation on successful login
**And** tests validate firstLogin flag check during authentication
**And** tests validate admin user seeding only runs once
**And** tests validate generated admin password meets security requirements

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/service/UserService.java`
- File: `backend/src/main/java/com/seplos/monitor/service/AuthService.java`
- File: `backend/src/main/java/com/seplos/monitor/config/AdminUserSeeder.java`
- Package: `com.seplos.monitor.service` (ARCH-7)
- BCrypt: Use BCryptPasswordEncoder with strength 12 (NFR-S1)
- Password validation: Regex pattern for strength validation
- Logging: SLF4J logger for admin password generation (WARNING level), authentication attempts (INFO level) (NFR-Q4)
- Test files: `UserServiceTest.java`, `AuthServiceTest.java`, `AdminUserSeederTest.java`

---

### Story 2.3: Authentication API Endpoints (Backend Controllers & DTOs)

As a **backend developer**,
I want **REST API endpoints for login, refresh token, and logout with request/response DTOs**,
So that **frontend can authenticate users via HTTP API** (FR-2.1, FR-2.2, ARCH-16).

**Acceptance Criteria:**

**Given** the authentication services exist (from Story 2.2)
**When** the LoginRequest DTO class is created
**Then** the DTO includes fields (username String, password String)
**And** the DTO includes validation annotations (@NotBlank for username and password)
**And** the class follows camelCase naming convention (ARCH-4)

**Given** the JWT authentication infrastructure exists
**When** the JwtAuthResponse DTO class is created
**Then** the DTO includes fields (token String, tokenType String = "Bearer", expiresIn long, username String, firstLogin boolean)
**And** the class includes constructor and getters
**And** the class follows camelCase naming convention (ARCH-4)

**Given** the DTOs and services exist
**When** the AuthController class is created with @RestController @RequestMapping("/api/auth")
**Then** the controller includes POST /api/auth/login endpoint accepting LoginRequest
**And** the login endpoint calls AuthService.login() and returns JwtAuthResponse with 200 OK
**And** the login endpoint returns 401 Unauthorized with ErrorResponse if credentials invalid
**And** the login endpoint sets JWT token in HTTP-only cookie (FR-2.2) in addition to response body

**Given** the AuthController exists
**When** POST /api/auth/refresh endpoint is implemented
**Then** the endpoint accepts Authorization header with Bearer token
**And** the endpoint calls AuthService.refreshToken() and returns new JwtAuthResponse with 200 OK
**And** the endpoint returns 401 Unauthorized if token expired or invalid

**Given** the AuthController exists
**When** POST /api/auth/logout endpoint is implemented
**Then** the endpoint accepts Authorization header with Bearer token
**And** the endpoint calls AuthService.logout() to invalidate token
**And** the endpoint clears HTTP-only cookie
**And** the endpoint returns ApiResponse<Void> with success message and 200 OK

**Given** authentication endpoints are implemented
**When** integration tests are executed (AuthControllerIntegrationTest)
**Then** tests validate POST /api/auth/login with valid credentials returns 200 and JWT token
**And** tests validate POST /api/auth/login with invalid credentials returns 401
**And** tests validate POST /api/auth/refresh with valid token returns 200 and new token
**And** tests validate POST /api/auth/refresh with expired token returns 401
**And** tests validate POST /api/auth/logout clears cookie and invalidates token
**And** tests validate response follows ApiResponse/ErrorResponse standard structure

**Technical Notes:**
- File: `backend/src/main/java/com/seplos/monitor/dto/LoginRequest.java`
- File: `backend/src/main/java/com/seplos/monitor/dto/JwtAuthResponse.java`
- File: `backend/src/main/java/com/seplos/monitor/controller/AuthController.java`
- Package: `com.seplos.monitor.controller` (ARCH-8), `com.seplos.monitor.dto` (ARCH-10)
- Endpoints: POST /api/auth/login, POST /api/auth/refresh, POST /api/auth/logout (ARCH-16)
- Cookies: HTTP-only, Secure flag (only if HTTPS), SameSite=Strict (FR-2.2)
- Validation: Use @Valid annotation on LoginRequest parameter
- Logging: SLF4J logger for API endpoint calls (INFO level) (NFR-Q4)
- Test file: `backend/src/test/java/com/seplos/monitor/controller/AuthControllerIntegrationTest.java`

---

### Story 2.4: First Login Password Change Enforcement

As a **user (admin or regular user)**,
I want **to be forced to change my password on first login**,
So that **default or generated passwords are replaced with user-chosen secure passwords** (FR-2.4).

**Acceptance Criteria:**

**Given** the User entity has firstLogin boolean flag
**When** the ChangePasswordRequest DTO class is created
**Then** the DTO includes fields (oldPassword String, newPassword String, confirmNewPassword String)
**And** the DTO includes validation annotations (@NotBlank, @Size(min=8))
**And** the newPassword and confirmNewPassword must match

**Given** the AuthController exists
**When** POST /api/auth/change-password endpoint is implemented
**Then** the endpoint requires authentication (JWT token in Authorization header)
**And** the endpoint accepts ChangePasswordRequest DTO
**And** the endpoint calls UserService.updatePassword() with authenticated user ID
**And** the endpoint validates oldPassword matches current password
**And** the endpoint validates newPassword meets strength requirements
**And** the endpoint marks firstLogin as false after successful password change
**And** the endpoint returns ApiResponse<Void> with success message and 200 OK
**And** the endpoint returns 400 Bad Request with validation errors if passwords don't match or are weak

**Given** the frontend receives JwtAuthResponse with firstLogin=true
**When** the ChangePasswordForm component is created (React + Material-UI)
**Then** the component displays full-screen modal dialog that cannot be dismissed
**And** the component includes fields for oldPassword, newPassword, confirmNewPassword (TextField with type="password")
**And** the component validates password strength client-side (min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char)
**And** the component shows real-time password strength indicator (LinearProgress with color: error/warning/success)
**And** the component validates newPassword === confirmNewPassword
**And** the component calls authService.changePassword() on form submit
**And** the component displays success message and redirects to dashboard after successful password change
**And** the component displays error messages from backend (ErrorResponse)

**Given** first login password change is implemented
**When** integration tests are executed (FirstLoginFlowIntegrationTest)
**Then** tests validate admin login with generated password returns firstLogin=true
**And** tests validate POST /api/auth/change-password with valid passwords succeeds
**And** tests validate user can login with new password after change
**And** tests validate subsequent logins return firstLogin=false
**And** tests validate POST /api/auth/change-password with weak password returns 400
**And** tests validate POST /api/auth/change-password with mismatched passwords returns 400

**Technical Notes:**
- Backend DTO: `backend/src/main/java/com/seplos/monitor/dto/ChangePasswordRequest.java`
- Backend endpoint: POST /api/auth/change-password in AuthController
- Frontend component: `frontend/src/components/auth/ChangePasswordForm.js`
- Password strength: Regex validation + zxcvbn library (optional) for strength meter
- Material-UI: Dialog, TextField, Button, LinearProgress, Alert components
- UX: Full-screen dialog with backdrop, cannot be closed until password changed (UX-5, UX-9)
- Logging: Log password change events (INFO level) without logging actual passwords (NFR-Q4)
- Test file: `backend/src/test/java/com/seplos/monitor/integration/FirstLoginFlowIntegrationTest.java`

---

### Story 2.5: Frontend Authentication Context & Service

As a **frontend developer**,
I want **global authentication state management with React Context and API service layer**,
So that **all components can access authentication state and call auth endpoints** (ARCH-13, ARCH-14, ARCH-15).

**Acceptance Criteria:**

**Given** the backend authentication API endpoints exist
**When** the authService.js module is created
**Then** the service includes functions login(username, password), refreshToken(), logout(), changePassword(oldPassword, newPassword, confirmNewPassword)
**And** all functions use axios to call backend API endpoints
**And** the service includes axios interceptor to add Authorization header with Bearer token
**And** the service handles 401 Unauthorized responses by triggering token refresh
**And** the service stores JWT token in localStorage with key "jwt_token"
**And** the service includes function getToken() to retrieve token from localStorage

**Given** the authService exists
**When** the AuthContext.js is created using React.createContext()
**Then** the context includes state (user, token, isAuthenticated, isLoading, firstLogin)
**And** the context includes methods (login, logout, refreshToken, changePassword)
**And** the AuthProvider component wraps application and provides context value
**And** the AuthProvider loads token from localStorage on mount and validates it
**And** the AuthProvider sets up auto-refresh timer (refresh token 5 minutes before expiration)

**Given** the AuthContext exists
**When** the useAuth.js custom hook is created
**Then** the hook returns useContext(AuthContext)
**And** the hook throws error if used outside AuthProvider
**And** the hook provides convenient access to authentication state and methods

**Given** authentication context and service are implemented
**When** unit tests are executed (authService.test.js, AuthContext.test.js, useAuth.test.js)
**Then** tests validate authService.login() calls POST /api/auth/login with credentials
**And** tests validate authService stores token in localStorage on successful login
**And** tests validate authService.logout() clears localStorage and calls logout endpoint
**And** tests validate AuthContext initializes with token from localStorage
**And** tests validate AuthContext auto-refresh triggers before token expiration
**And** tests validate useAuth hook provides authentication state correctly

**Technical Notes:**
- File: `frontend/src/services/authService.js` (ARCH-15)
- File: `frontend/src/contexts/AuthContext.js` (ARCH-13)
- File: `frontend/src/hooks/useAuth.js` (ARCH-14)
- Storage: localStorage for JWT token (key: "jwt_token")
- Auto-refresh: Calculate expiration from token, set timer for refresh 5 minutes before expiration
- Axios interceptor: Add Authorization header, handle 401 responses
- Error handling: Catch network errors, display user-friendly messages (UX-9)
- Test files: `frontend/src/services/authService.test.js`, `frontend/src/contexts/AuthContext.test.js`, `frontend/src/hooks/useAuth.test.js`
- Testing: Use @testing-library/react, @testing-library/react-hooks, mock axios

---

### Story 2.6: Frontend Login UI & Protected Routes

As a **user**,
I want **a login page with Material-UI dark theme and protected routes**,
So that **I can authenticate to access the BMS monitoring dashboard** (FR-2.1, FR-2.6, UX-1 to UX-10).

**Acceptance Criteria:**

**Given** the AuthContext and authService exist
**When** the LoginForm.js component is created
**Then** the component displays centered login card with Material-UI Paper elevation 3
**And** the component includes TextField components for username and password (type="password")
**And** the component includes "Login" Button with loading state (CircularProgress when isLoading=true)
**And** the component uses Material-UI dark theme (primary cyan #00d9ff, secondary magenta #ff00ff) per UX-1
**And** the component includes Avatar with LockOutlined icon (100x100 size) per UX-12
**And** the component displays error Alert if login fails (ErrorResponse message)
**And** the component calls useAuth().login() on form submit
**And** the component redirects to /dashboard on successful login

**Given** the LoginForm exists
**When** the ProtectedRoute.js component is created
**Then** the component wraps React Router Route component
**And** the component checks useAuth().isAuthenticated
**And** the component redirects to /login if not authenticated using Navigate from react-router-dom
**And** the component renders children components if authenticated

**Given** authentication UI components exist
**When** the LogoutButton.js component is created
**Then** the component displays IconButton with ExitToApp icon in AppBar
**And** the component calls useAuth().logout() on click
**And** the component redirects to /login after logout
**And** the component displays confirmation Tooltip "Logout" on hover (UX-14)

**Given** the login UI is complete
**When** the SecurityConfig CORS configuration is updated
**Then** CORS allows origins localhost (http://localhost:3000) and LAN IPs (192.168.*.*, 10.*.*.*, 127.0.0.1) per FR-2.6
**And** CORS allows credentials (cookies, Authorization headers)
**And** CORS allows methods GET, POST, PUT, DELETE
**And** CORS allows headers Content-Type, Authorization

**Given** authentication flow is implemented
**When** E2E tests are executed (AuthenticationFlow.e2e.test.js)
**Then** tests validate user can navigate to /login page
**And** tests validate login form displays correctly with Material-UI dark theme
**And** tests validate login with valid credentials redirects to /dashboard
**And** tests validate login with invalid credentials displays error message
**And** tests validate protected routes redirect to /login if not authenticated
**And** tests validate logout button clears authentication and redirects to /login
**And** tests validate CORS allows requests from localhost:3000
**And** tests validate JWT token is stored in localStorage after login
**And** tests validate JWT token is sent in Authorization header for protected requests

**Technical Notes:**
- File: `frontend/src/components/auth/LoginForm.js`
- File: `frontend/src/components/auth/ProtectedRoute.js`
- File: `frontend/src/components/auth/LogoutButton.js`
- Backend CORS config: Update SecurityConfig.java with CORS configuration (FR-2.6)
- Material-UI components: Paper, TextField, Button, Avatar, Alert, IconButton, Tooltip (UX-1, UX-5, UX-6, UX-12, UX-14)
- Dark theme: Use existing theme from App.js (primary cyan #00d9ff, secondary magenta #ff00ff)
- Framer Motion: Add page transition animations for login page (UX-2)
- Responsive: Use Material-UI Grid with breakpoints for mobile/tablet/desktop (UX-4, UX-7)
- Typography: Inter font, fontWeight 600 for headings (UX-10)
- Border radius: 12px for Paper cards (UX-11)
- Test file: `frontend/src/components/auth/AuthenticationFlow.e2e.test.js`
- E2E testing: Use Cypress or Playwright with test user credentials
