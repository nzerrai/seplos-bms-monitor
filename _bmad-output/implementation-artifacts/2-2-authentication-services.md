# Story 2.2: Authentication Services (Backend Business Logic)

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 8 points | **Depends:** 1.1, 2.1

## Story
As a backend developer, I want authentication and user management services with BCrypt password hashing, so that users can login, logout, and manage passwords securely.

## Acceptance Criteria
- [ ] UserService created with createUser, findByUsername, updatePassword, markFirstLoginComplete methods
- [ ] BCryptPasswordEncoder(12) used for password hashing
- [ ] Password strength validation (min 8 chars, 1 upper, 1 lower, 1 digit, 1 special)
- [ ] AuthService created with login, refreshToken, logout methods
- [ ] Login validates credentials using BCrypt comparison
- [ ] FirstLogin flag checked during authentication
- [ ] AdminUserSeeder component creates admin user on startup (username: admin, random password)
- [ ] Admin password logged to console (WARNING level)
- [ ] Unit tests validate all services
- [ ] >80% coverage

## Files
- `backend/src/main/java/com/seplos/bms/service/UserService.java`
- `backend/src/main/java/com/seplos/bms/service/AuthService.java`
- `backend/src/main/java/com/seplos/bms/config/AdminUserSeeder.java`

## Dev Notes
- ARCH-7: Service layer structure
- NFR-S1: BCrypt cost factor 12
- FR-2.3: Admin account creation with random password
- Logging: WARNING level for admin password generation
