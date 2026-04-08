# Story 3.5: Advanced Chart Interactions

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 6 points | **Depends:** 3.4

## Story
As a user, I want interactive chart controls including zoom, pan, and tooltips, so that I can explore battery data in detail.

## Acceptance Criteria
- [ ] Zoom functionality (recharts ZoomAxis or custom implementation)
- [ ] Pan/drag to navigate left/right on timeline
- [ ] Reset zoom button to return to full view
- [ ] Tooltip on hover showing (timestamp, value, unit)
- [ ] Synchronized zoom across all 4 charts
- [ ] Responsive to touch (mobile pinch-zoom if possible)
- [ ] Recharts downsampling for >5000 points (LTTB algorithm)
- [ ] Performance validated <500ms chart update
- [ ] Unit tests validate interaction logic

## Files
- Extend: Historical chart components (add zoom/pan handlers)
- Update: HistoricalDashboard for sync logic
- Tests: Chart component interaction tests

## Dev Notes
- NFR-P2: <2s for 30-day load + <500ms updates
- Downsampling: Critical for 6-month (500k+) datasets
- Touch support: Consider on mobile UX
