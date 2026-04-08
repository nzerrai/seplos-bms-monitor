# Story 1.4: JWT Configuration Setup

**Status:** ready-for-dev | **Epic:** 1 | **Effort:** 2 points

## Story
As a backend developer, I want JWT configuration in application.properties with environment variable support, so that authentication tokens can be generated with secure configuration.

## Acceptance Criteria
- [ ] JWT settings added to application.properties (jwt.secret, jwt.expiration=86400000, jwt.issuer)
- [ ] Environment variable support: ${JWT_SECRET:default-dev-secret}
- [ ] Comments document production requirement for JWT_SECRET
- [ ] CORS configuration added (localhost, LAN IPs)
- [ ] Session management set to STATELESS
- [ ] Backward compatibility verified (no impact on existing properties)
- [ ] Integration tests pass

## Files
- `backend/src/main/resources/application.properties` (update)
- Test: `backend/src/test/java/com/seplos/bms/config/JwtConfigurationTest.java`

## Dev Notes
- ARCH-12: JWT configuration in environment variables
- Must not break existing MQTT, WebSocket, H2 configs
- Testing: Verify existing v1.0 features still work
