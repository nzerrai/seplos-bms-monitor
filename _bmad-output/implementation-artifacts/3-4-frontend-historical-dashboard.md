# Story 3.4: Frontend Historical Dashboard & Charts

**Status:** ready-for-dev | **Epic:** 3 | **Effort:** 10 points | **Depends:** 2.5, 3.2

## Story
As a frontend developer, I want historical dashboard with synchronized Recharts visualizations, so that users can see battery data trends over time.

## Acceptance Criteria
- [ ] HistoricalDashboard component created (layout orchestration)
- [ ] TimeRangePicker component (dropdown: 1h/6h/24h/7d/30d/1y + custom DateTimePicker)
- [ ] AggregationSelector component (5min/1h/1d/1week/1month interval dropdown)
- [ ] 4 Synchronized Recharts:
  - [ ] VoltageHistoryChart (LineChart: packVoltage, maxCell, minCell)
  - [ ] CurrentHistoryChart (LineChart with positive/negative zones)
  - [ ] TemperatureHistoryChart (MultiLineChart: 4 sensors overlay)
  - [ ] SocHistoryChart (AreaChart with gradient)
- [ ] ExportDataButton (CSV/JSON download)
- [ ] PeriodComparisonView (overlay 2 periods, delta % calculation)
- [ ] HistoricalDataContext + useHistoricalData hook (caching)
- [ ] Material-UI dark theme, responsive layout
- [ ] Loading states, error handling

## Files
- `frontend/src/components/historical/HistoricalDashboard.js`
- `frontend/src/components/historical/TimeRangePicker.js`
- `frontend/src/components/historical/VoltageHistoryChart.js`
- `frontend/src/components/historical/CurrentHistoryChart.js`
- `frontend/src/components/historical/TemperatureHistoryChart.js`
- `frontend/src/components/historical/SocHistoryChart.js`
- `frontend/src/components/historical/ExportDataButton.js`
- `frontend/src/components/historical/PeriodComparisonView.js`
- `frontend/src/contexts/HistoricalDataContext.js`
- `frontend/src/hooks/useHistoricalData.js`

## Dev Notes
- FR-1.1 to FR-1.7: Historical charts feature
- UX-1 to UX-15: UX patterns applied
- Recharts: downsampling for >5000 points via LTTB algorithm
- Performance: <2s load time per NFR-P2
