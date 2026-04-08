# Story 1.2: Global Exception Handling Infrastructure

**Status:** ready-for-dev
**Epic:** 1 - Project Foundation & Infrastructure
**Priority:** P0 (Blocking)
**Effort:** 5 points
**Dependencies:** None

---

## Story

As a **backend developer**,
I want **a global exception handling system with custom exceptions**,
so that **all API errors are handled consistently with standardized error responses**.

---

## Acceptance Criteria

1. **Custom Exception Classes** (FR-3.2)
   - [ ] Create ResourceNotFoundException extending RuntimeException
   - [ ] Create UnauthorizedException extending RuntimeException
   - [ ] Create ValidationException extending RuntimeException
   - [ ] Each with constructors (message, message + cause)
   - [ ] Each with @ResponseStatus annotation

2. **GlobalExceptionHandler with @RestControllerAdvice**
   - [ ] Handles ResourceNotFoundException → 404 NOT_FOUND
   - [ ] Handles UnauthorizedException → 401 UNAUTHORIZED
   - [ ] Handles ValidationException → 400 BAD_REQUEST
   - [ ] Handles MethodArgumentNotValidException → 400 with field errors
   - [ ] Handles HttpMessageNotReadableException → 400
   - [ ] Handles generic Exception → 500 INTERNAL_SERVER_ERROR
   - [ ] Returns ErrorResponse DTO for all exceptions
   - [ ] Logs exceptions with SLF4J

3. **Unit Tests**
   - [ ] GlobalExceptionHandlerTest validates all exception types
   - [ ] Tests validate HTTP status codes
   - [ ] Tests validate ErrorResponse structure (timestamp, status, error, message, path)
   - [ ] Tests validate field-level validation errors
   - [ ] >80% coverage

4. **Documentation**
   - [ ] JavaDoc on exception classes
   - [ ] Comments in GlobalExceptionHandler explaining each handler

---

## Tasks / Subtasks

- [ ] **Task 1: Custom Exception Classes**
  - [ ] ResourceNotFoundException.java
  - [ ] UnauthorizedException.java
  - [ ] ValidationException.java
  - [ ] @ResponseStatus annotations

- [ ] **Task 2: GlobalExceptionHandler**
  - [ ] Create GlobalExceptionHandler.java with @RestControllerAdvice
  - [ ] Implement all @ExceptionHandler methods
  - [ ] SLF4J logging

- [ ] **Task 3: Integration Tests**
  - [ ] GlobalExceptionHandlerTest.java
  - [ ] Test all exception types

---

## Dev Notes

### Files to Create
- `backend/src/main/java/com/seplos/bms/exception/ResourceNotFoundException.java`
- `backend/src/main/java/com/seplos/bms/exception/UnauthorizedException.java`
- `backend/src/main/java/com/seplos/bms/exception/ValidationException.java`
- `backend/src/main/java/com/seplos/bms/exception/GlobalExceptionHandler.java`

### Logging
- Use `private static final Logger LOG = LoggerFactory.getLogger(GlobalExceptionHandler.class);` (NFR-Q4)
- Log exceptions at ERROR level for 500s, WARN for 400s

### Architecture Compliance
- Package: `com.seplos.bms.exception` (ARCH-11)
- Follows Spring Boot best practices
- Used by all future controllers (authentication, historical data, etc.)

---

## Dependencies

**Blocks:** All API endpoints (need error handling standardization)
**Depends On:** Story 1.3 (ErrorResponse DTO)
