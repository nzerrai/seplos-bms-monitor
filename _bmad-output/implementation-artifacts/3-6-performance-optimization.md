# Story 3.6: Performance Optimization & Testing

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 8 points | **Depends:** 3.1, 3.4, 3.5

## Story
As a developer, I want optimized historical data queries, caching, and comprehensive testing, so that the system performs reliably under load.

## Acceptance Criteria
- [ ] Database index idx_device_timestamp verified optimal
- [ ] Frontend caching implemented (HistoricalDataContext caches retrieved periods)
- [ ] Avoid refetch for same period within session
- [ ] Backend pagination tested with 500k+ records
- [ ] Load testing: 100 concurrent users retrieving historical data
- [ ] Performance metrics validated:
  - [ ] 30-day load <2 seconds
  - [ ] API response <500ms
  - [ ] Chart render <500ms
- [ ] Unit test coverage >80% across historical features
- [ ] Integration tests for complete historical flow
- [ ] E2E tests validate user journey (select period → view charts → export)

## Files
- Backend tests: `HistoricalDataPerformanceTest.java`
- Frontend tests: Chart component + context tests
- Load testing: JMeter or similar script
- E2E: `HistoricalDataFlow.e2e.test.js`

## Dev Notes
- NFR-P1 to NFR-P6: All performance requirements
- NFR-SC1 to NFR-SC3: Scalability requirements
- Benchmarking: Measure before/after optimization
- Profiling: Use Spring Boot Actuator for query metrics
