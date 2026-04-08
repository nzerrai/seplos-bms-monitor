# Story 3.2: Historical Data REST API Endpoints

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 5 points | **Depends:** 3.1, 2.1

## Story
As a backend developer, I want REST API endpoints for historical data retrieval, so that frontend can fetch historical BMS metrics.

## Acceptance Criteria
- [ ] GET /api/bms/historical/voltage?start=...&end=...&interval=... endpoint created
- [ ] GET /api/bms/historical/current endpoint with same parameters
- [ ] GET /api/bms/historical/temperature endpoint with same parameters
- [ ] GET /api/bms/historical/soc endpoint with same parameters
- [ ] GET /api/bms/historical/export?format=csv|json endpoint for data export
- [ ] All endpoints require JWT authentication (protected by SecurityConfig)
- [ ] Endpoints validate start/end parameters (ISO 8601 format)
- [ ] Error handling returns standardized ErrorResponse
- [ ] Returns aggregated data with timestamps
- [ ] Integration tests validate all endpoints
- [ ] Response time <500ms per NFR-P3

## Files
- Create: `backend/src/main/java/com/seplos/bms/controller/HistoricalDataController.java`
- OR extend: `BmsController.java` with new endpoints
- Tests: `HistoricalDataControllerIntegrationTest.java`

## Dev Notes
- ARCH-8: Controller package
- ARCH-16: Endpoint specifications
- FR-3.1: Historical endpoints per PRD
- Authentication: @PreAuthorize or SecurityConfig rules
- Data Format: ISO 8601 timestamps in response
