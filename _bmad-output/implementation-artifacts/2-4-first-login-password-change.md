# Story 2.4: First Login Password Change Enforcement

**Status:** ready-for-dev | **Epic:** 2 | **Effort:** 6 points | **Depends:** 2.3

## Story
As a user, I want to be forced to change my password on first login, so that default or generated passwords are replaced with user-chosen secure passwords.

## Acceptance Criteria
- [ ] ChangePasswordRequest DTO created (oldPassword, newPassword, confirmNewPassword)
- [ ] POST /api/auth/change-password endpoint created (requires JWT auth)
- [ ] Validates oldPassword matches current, newPassword meets strength requirements
- [ ] Sets firstLogin=false after successful password change
- [ ] Frontend ChangePasswordForm component (Material-UI modal, cannot dismiss)
- [ ] Password strength indicator (LinearProgress)
- [ ] Client-side validation (min 8 chars, 1 upper, 1 lower, 1 digit, 1 special)
- [ ] Redirect to dashboard after password change
- [ ] Error messages displayed from backend
- [ ] Integration tests validate complete flow

## Files
- Backend: `AuthController.java` (add change-password endpoint)
- Backend DTO: `backend/src/main/java/com/seplos/bms/dto/ChangePasswordRequest.java`
- Frontend: `frontend/src/components/auth/ChangePasswordForm.js`
- Test: `FirstLoginFlowIntegrationTest.java`

## Dev Notes
- FR-2.4: Enforce password change on first login
- Material-UI Dialog with backdrop (cannot dismiss)
- Password strength validation regex
