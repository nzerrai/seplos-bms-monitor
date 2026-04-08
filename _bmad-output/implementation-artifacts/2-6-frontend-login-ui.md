# Story 2.6: Frontend Login UI & Protected Routes

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 6 points | **Depends:** 2.5

## Story
As a user, I want a login page with Material-UI dark theme and protected routes, so that I can authenticate to access the BMS monitoring dashboard.

## Acceptance Criteria
- [ ] LoginForm component created (Material-UI Paper, dark theme cyan/magenta)
- [ ] TextField for username/password with validation
- [ ] Login Button with CircularProgress loading state
- [ ] Avatar with LockOutlined icon (100x100)
- [ ] Error Alert if login fails
- [ ] Redirects to /dashboard on success
- [ ] ProtectedRoute component created (checks isAuthenticated, redirects to /login if not)
- [ ] LogoutButton component in AppBar (ExitToApp icon)
- [ ] CORS configuration updated (localhost, LAN IPs)
- [ ] E2E tests validate complete auth flow
- [ ] Framer Motion page transitions

## Files
- `frontend/src/components/auth/LoginForm.js`
- `frontend/src/components/auth/ProtectedRoute.js`
- `frontend/src/components/auth/LogoutButton.js`
- Update: `backend/src/main/java/com/seplos/bms/config/SecurityConfig.java` (CORS)
- Test: `AuthenticationFlow.e2e.test.js`

## Dev Notes
- UX-1: Material-UI dark theme (primary cyan #00d9ff, secondary magenta #ff00ff)
- UX-12: Avatar components with icons
- UX-14: Tooltip on hover
- FR-2.6: CORS for localhost and LAN IPs
