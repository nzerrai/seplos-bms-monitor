# Story 2.5: Frontend Authentication Context & Service

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 5 points | **Depends:** 2.3

## Story
As a frontend developer, I want global authentication state management with React Context and API service layer, so that all components can access authentication state and call auth endpoints.

## Acceptance Criteria
- [ ] authService.js created (login, refreshToken, logout, changePassword functions)
- [ ] Axios interceptor added (adds Authorization header, handles 401 responses)
- [ ] JWT token stored in localStorage (key: "jwt_token")
- [ ] AuthContext created with state (user, token, isAuthenticated, isLoading, firstLogin)
- [ ] AuthProvider component with auto-refresh timer (refresh 5min before expiration)
- [ ] useAuth custom hook created (returns context, throws if outside provider)
- [ ] Unit tests validate service/context/hook behavior
- [ ] Token validation on mount

## Files
- `frontend/src/services/authService.js`
- `frontend/src/contexts/AuthContext.js`
- `frontend/src/hooks/useAuth.js`
- Tests: `*.test.js` files for each

## Dev Notes
- ARCH-13: Frontend contexts
- ARCH-14: Custom hooks
- ARCH-15: Service layer
- Auto-refresh prevents token expiration during active session
