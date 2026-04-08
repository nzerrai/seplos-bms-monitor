# Story 3.1: Backend Historical Data Service & Repository

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 8 points | **Depends:** 1.2

## Story
As a backend developer, I want historical data service with aggregation capabilities and custom JPQL queries, so that frontend can retrieve historical BMS data efficiently.

## Acceptance Criteria
- [ ] HistoricalDataService created with aggregation methods (AVG, MIN, MAX by interval)
- [ ] Custom JPQL queries for 5min/1hour/1day/1week/1month intervals
- [ ] Pagination support (limit 10k records for periods >30 days)
- [ ] BmsSnapshotRepository extended with custom query methods
- [ ] Index created: idx_device_timestamp on (device_id, timestamp DESC)
- [ ] Data aggregation properly handles missing data
- [ ] Unit tests validate aggregation logic and query performance
- [ ] Integration tests validate end-to-end data retrieval
- [ ] >80% coverage

## Files
- `backend/src/main/java/com/seplos/bms/service/HistoricalDataService.java`
- Extended: `backend/src/main/java/com/seplos/bms/repository/BmsSnapshotRepository.java`
- Update: Database migration or Hibernate DDL for index
- Tests: `HistoricalDataServiceTest.java`, `BmsSnapshotRepositoryTest.java`

## Dev Notes
- ARCH-7: Service layer
- NFR-P3: <500ms query response time
- Performance: Aggregation queries avoid loading full snapshots
- Pagination: Essential for >30 day queries (6+ months data = 500k+ records)
