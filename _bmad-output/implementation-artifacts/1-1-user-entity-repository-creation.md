# Story 1.1: User Entity & Repository Creation

**Status:** ready-for-dev
**Epic:** 1 - Project Foundation & Infrastructure
**Priority:** P0 (Blocking)
**Effort:** 5 points
**Dependencies:** None (Foundation story)

---

## Story

As a **backend developer**,
I want **a User JPA entity and repository configured for authentication**,
so that **the authentication system can store and retrieve user credentials securely**.

---

## Acceptance Criteria

1. **User JPA Entity Created**
   - [ ] File created: `backend/src/main/java/com/seplos/bms/model/User.java`
   - [ ] @Entity, @Table(name = "users") annotations applied
   - [ ] Fields: id (Long, @Id, @GeneratedValue), username (String, unique, not null), password (String), email (String), firstLogin (boolean, default=true), createdAt (LocalDateTime), updatedAt (LocalDateTime)
   - [ ] Validation annotations: @NotNull, @Size, @Email on appropriate fields
   - [ ] Getters/setters for all fields
   - [ ] @PrePersist and @PreUpdate methods for timestamp management
   - [ ] equals() and hashCode() based on id

2. **UserRepository Interface**
   - [ ] File created: `backend/src/main/java/com/seplos/bms/repository/UserRepository.java`
   - [ ] Extends JpaRepository<User, Long>
   - [ ] @Repository annotation
   - [ ] Query methods: findByUsername(String username), existsByUsername(String username), existsByEmail(String email)
   - [ ] Optional<User> return type for find methods

3. **Unit Tests**
   - [ ] File created: `backend/src/test/java/com/seplos/bms/model/UserTest.java`
   - [ ] Tests validate User entity creation and field defaults
   - [ ] File created: `backend/src/test/java/com/seplos/bms/repository/UserRepositoryTest.java`
   - [ ] Tests CRUD operations: save, findById, findByUsername, delete
   - [ ] Tests unique constraint on username
   - [ ] Tests timestamps are set correctly
   - [ ] Test database uses H2 in-memory
   - [ ] Tests pass 100%

4. **Database Backward Compatibility**
   - [ ] No changes to existing BMS tables (bms_snapshot, etc.)
   - [ ] New "users" table created by Hibernate DDL
   - [ ] Existing application functionality verified working

5. **Documentation**
   - [ ] Added comment block to User.java explaining entity purpose
   - [ ] UserRepository documented with method descriptions

---

## Tasks / Subtasks

- [ ] **Task 1: User Entity Implementation** (AC: #1)
  - [ ] Create User.java in com.seplos.bms.model package
  - [ ] Add all fields with correct annotations
  - [ ] Implement equals/hashCode/toString
  - [ ] Add @PrePersist/@PreUpdate methods

- [ ] **Task 2: UserRepository Interface** (AC: #2)
  - [ ] Create UserRepository.java in com.seplos.bms.repository package
  - [ ] Define custom query methods
  - [ ] Add @Repository annotation

- [ ] **Task 3: Unit Tests** (AC: #3)
  - [ ] Create UserTest.java (entity tests)
  - [ ] Create UserRepositoryTest.java (repository tests)
  - [ ] All tests passing
  - [ ] >80% code coverage

- [ ] **Task 4: Backward Compatibility Verification** (AC: #4)
  - [ ] Run existing tests to ensure no regressions
  - [ ] Verify MQTT real-time data still works
  - [ ] Verify WebSocket still works

---

## Dev Notes

### Architecture Patterns

- **Location:** `backend/src/main/java/com/seplos/bms/` (matches existing ARCH-1)
- **Naming Convention:** snake_case for database column names, PascalCase for Java class names (ARCH-4)
- **Layered Architecture:** This entity is part of the model layer in Controller → Service → Repository → Entity architecture (ARCH-2)

### Project Context

- **Tech Stack:** Spring Boot 3.2.1, Java 17, H2 Database
- **ORM:** Spring Data JPA with Hibernate
- **Existing Entities:** 14 entities already exist (BmsSnapshot, SystemData, etc.) - follow same patterns
- **Brownfield Project:** Must maintain backward compatibility with existing v1.0 features (NFR-R1)

### Key Technical Requirements

1. **Password Field:** Must be prepared for BCrypt hashing (Story 2.2) - do NOT hash in entity
2. **firstLogin Flag:** Will be used to enforce password change on first login (Story 2.4)
3. **Timestamps:** Auto-managed by @PrePersist/@PreUpdate for audit trail
4. **Unique Username:** Database constraint + JPA unique=true on @Column

### File Locations

- Entity: `backend/src/main/java/com/seplos/bms/model/User.java`
- Repository: `backend/src/main/java/com/seplos/bms/repository/UserRepository.java`
- Tests: `backend/src/test/java/com/seplos/bms/...`

### Testing Standards

- Use @DataJpaTest for repository tests
- Use H2 test database (already configured)
- Mock external dependencies
- Target >80% coverage per NFR-Q1
- Follow existing test patterns in project

---

## Dependencies

**Blocks:** Story 2.1, 2.2, 2.3, 2.4 (all auth stories depend on User entity)
**Depends On:** None (foundation)

**Must Complete Before:** Any authentication feature work

---

## Dev Agent Record

**Status:** ready-for-dev - Comprehensive context provided
**File List:** Generated from epics.md analysis
**Model:** Claude 3.5 Sonnet
