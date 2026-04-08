# Story 3.3: Data Retention & Cleanup Service

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 4 points | **Depends:** 1.2

## Story
As a backend developer, I want automated data retention and cleanup service, so that old BMS snapshots are archived/deleted to manage database size.

## Acceptance Criteria
- [ ] DataRetentionService created with @Service
- [ ] @Scheduled method running daily at 2:00 AM
- [ ] Cleanup policy: Delete snapshots older than 6 months
- [ ] Archive strategy (optional): Store aggregates before deletion
- [ ] Configurable retention period via application.properties
- [ ] Logging of cleanup operations (INFO level)
- [ ] No impact on current real-time monitoring
- [ ] Unit tests validate cleanup logic
- [ ] Integration tests validate scheduling works

## Files
- `backend/src/main/java/com/seplos/bms/service/DataRetentionService.java`
- Update: `application.properties` with retention settings
- Tests: `DataRetentionServiceTest.java`

## Dev Notes
- NFR-R3: Data retention automated
- NFR-SC2: Support 6-12 months history (~500k records)
- Scheduling: Use @EnableScheduling in main application class
- Safety: Backup before running cleanup in production
