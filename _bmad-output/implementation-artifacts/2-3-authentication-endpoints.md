# Story 2.3: Authentication API Endpoints (Backend Controllers & DTOs)

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 6 points | **Depends:** 2.2

## Story
As a backend developer, I want REST API endpoints for login, refresh token, and logout with request/response DTOs, so that frontend can authenticate users via HTTP API.

## Acceptance Criteria
- [ ] LoginRequest DTO created (username, password with @NotBlank)
- [ ] JwtAuthResponse DTO created (token, tokenType, expiresIn, username, firstLogin)
- [ ] AuthController with @RequestMapping("/api/auth") created
- [ ] POST /api/auth/login endpoint (returns JwtAuthResponse + HTTP-only cookie)
- [ ] POST /api/auth/refresh endpoint (validates token, returns new JwtAuthResponse)
- [ ] POST /api/auth/logout endpoint (invalidates token, clears cookie)
- [ ] Error responses follow standard ErrorResponse structure
- [ ] Integration tests validate all endpoints
- [ ] HTTP-only, SameSite=Strict cookies

## Files
- `backend/src/main/java/com/seplos/bms/dto/LoginRequest.java`
- `backend/src/main/java/com/seplos/bms/dto/JwtAuthResponse.java`
- `backend/src/main/java/com/seplos/bms/controller/AuthController.java`
- Test: `AuthControllerIntegrationTest.java`

## Dev Notes
- ARCH-8: Controller package structure
- ARCH-16: Endpoint specifications
- FR-2.2: HTTP-only cookies for security
