# Story 2.1: JWT Authentication Infrastructure (Backend Core)

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 8 points | **Depends:** 1.1, 1.4

## Story
As a backend developer, I want JWT token generation, validation, and Spring Security filter infrastructure, so that API requests can be authenticated using JWT tokens.

## Acceptance Criteria
- [ ] JwtTokenProvider class created (generateToken, validateToken, getUsernameFromToken, getExpirationFromToken)
- [ ] Tokens generated with HS512 algorithm, 24h expiration
- [ ] JwtAuthenticationFilter extending OncePerRequestFilter created
- [ ] Filter extracts Bearer token from Authorization header
- [ ] UserPrincipal implementing UserDetails created
- [ ] SecurityConfig with @EnableWebSecurity configured
- [ ] CSRF disabled, session STATELESS
- [ ] /api/auth/** endpoints permit without auth, /api/bms/historical/** require auth
- [ ] Unit tests validate token generation/validation/filter behavior
- [ ] >80% coverage

## Files
- `backend/src/main/java/com/seplos/bms/security/JwtTokenProvider.java`
- `backend/src/main/java/com/seplos/bms/security/JwtAuthenticationFilter.java`
- `backend/src/main/java/com/seplos/bms/security/UserPrincipal.java`
- `backend/src/main/java/com/seplos/bms/config/SecurityConfig.java`
- Update `pom.xml` with spring-security, jjwt dependencies

## Dev Notes
- ARCH-9: Security package structure
- NFR-S2: 24h token expiration per security requirements
- Add jjwt-api, jjwt-impl, jjwt-jackson to Maven
