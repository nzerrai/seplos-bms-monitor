# Story 1.3: DTOs Response Standardisés

**Status:** ready-for-dev | **Epic:** 1 | **Effort:** 3 points

## Story
As a backend developer, I want standardized DTO classes for API responses and errors, so that all API endpoints return consistent response structures.

## Acceptance Criteria
- [ ] ApiResponse<T> generic DTO created (success, message, data, timestamp fields)
- [ ] ErrorResponse DTO created (timestamp, status, error, message, path, errors Map)
- [ ] Static factory methods: ApiResponse.success(), error()
- [ ] @JsonInclude(JsonInclude.Include.NON_NULL) annotation applied
- [ ] JSON serialization/deserialization tests pass
- [ ] Used by all future endpoints

## Files
- `backend/src/main/java/com/seplos/bms/dto/ApiResponse.java`
- `backend/src/main/java/com/seplos/bms/dto/ErrorResponse.java`
- Tests in `backend/src/test/java/com/seplos/bms/dto/`

## Dev Notes
- Package: `com.seplos.bms.dto` (ARCH-10)
- Follows Jackson JSON serialization
- Named fields in camelCase (ARCH-4)
- Used throughout all APIs (auth, historical, BMS data)
