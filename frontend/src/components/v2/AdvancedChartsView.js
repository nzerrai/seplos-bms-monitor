import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
  useTheme,
  alpha,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Timeline,
  ShowChart,
  BarChart as BarChartIcon,
  Fullscreen,
  Refresh,
  TrendingUp,
  Speed,
  Thermostat,
  BatteryChargingFull,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
  ReferenceLine,
} from 'recharts';

/**
 * Vue des graphiques avancés temps réel
 * Avec animations fluides et design moderne
 */
const AdvancedChartsView = ({ snapshot, bmsData }) => {
  const theme = useTheme();
  
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  const [chartType, setChartType] = useState('line');
  const [historyData, setHistoryData] = useState([]);
  const maxDataPoints = 60; // 60 points = 1 minute à 1s/point

  // Ajouter les nouvelles données à l'historique
  useEffect(() => {
    if (!data) return;

    const newPoint = {
      time: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      timestamp: Date.now(),
      voltage: data.voltageData?.totalVoltage || data.systemData?.batteryVoltage || 0,
      current: data.currentData?.current || 0,
      power: data.currentData?.power || 0,
      soc: data.systemData?.soc || data.capacityData?.soc || 0,
      avgTemp: data.temperatureData?.averageCell || data.temperatureData?.avgCellTemperature || 0,
      maxTemp: data.temperatureData?.maxCell || data.temperatureData?.maxCellTemperature || 0,
      minTemp: data.temperatureData?.minCell || data.temperatureData?.minCellTemperature || 0,
      cellDelta: data.voltageData?.differenceCell || data.voltageData?.cellVoltageDifference || 0,
    };

    setHistoryData((prev) => {
      const updated = [...prev, newPoint];
      if (updated.length > maxDataPoints) {
        return updated.slice(-maxDataPoints);
      }
      return updated;
    });
  }, [data]);

  // Couleurs du thème
  const colors = {
    voltage: theme.palette.primary.main,
    current: theme.palette.success.main,
    power: theme.palette.secondary.main,
    soc: theme.palette.info.main,
    temp: theme.palette.warning.main,
    tempRange: alpha(theme.palette.warning.main, 0.3),
  };

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null;

    return (
      <Paper
        elevation={8}
        sx={{
          p: 2,
          bgcolor: alpha(theme.palette.background.paper, 0.95),
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          backdropFilter: 'blur(8px)',
        }}
      >
        <Typography variant="caption" color="text.secondary" gutterBottom display="block">
          {label}
        </Typography>
        {payload.map((entry, index) => (
          <Box key={index} display="flex" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: entry.color,
              }}
            />
            <Typography variant="body2">
              {entry.name}: <strong>{entry.value?.toFixed(2)}</strong> {entry.unit || ''}
            </Typography>
          </Box>
        ))}
      </Paper>
    );
  };

  // Carte de graphique stylée
  const ChartCard = ({ title, icon: Icon, children, color, stats }) => (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        background: `linear-gradient(145deg, ${alpha(color, 0.05)} 0%, transparent 100%)`,
        border: `1px solid ${alpha(color, 0.1)}`,
        height: '100%',
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Icon sx={{ color, fontSize: 24 }} />
          <Typography variant="subtitle1" fontWeight="bold">
            {title}
          </Typography>
        </Box>
        {stats && (
          <Box display="flex" gap={1}>
            {stats.map((stat, i) => (
              <Chip
                key={i}
                label={`${stat.label}: ${stat.value}`}
                size="small"
                sx={{
                  bgcolor: alpha(color, 0.1),
                  color: color,
                  fontWeight: 'bold',
                }}
              />
            ))}
          </Box>
        )}
      </Box>
      {children}
    </Paper>
  );

  // Données pour le graphique des cellules
  const cellVoltageData =
    bmsData?.cellsData?.cells?.map((cell) => ({
      name: `C${cell.cellNumber}`,
      voltage: cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage,
      balancing: cell.isBalancing ? 1 : 0,
    })) || [];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 3,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Timeline sx={{ fontSize: 32, color: theme.palette.primary.main }} />
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Graphiques Temps Réel
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {historyData.length} points de données
            </Typography>
          </Box>
        </Box>

        <Box display="flex" gap={2} alignItems="center">
          <ToggleButtonGroup
            value={chartType}
            exclusive
            onChange={(e, val) => val && setChartType(val)}
            size="small"
          >
            <ToggleButton value="line">
              <ShowChart />
            </ToggleButton>
            <ToggleButton value="area">
              <Timeline />
            </ToggleButton>
            <ToggleButton value="bar">
              <BarChartIcon />
            </ToggleButton>
          </ToggleButtonGroup>

          <Tooltip title="Réinitialiser">
            <IconButton onClick={() => setHistoryData([])}>
              <Refresh />
            </IconButton>
          </Tooltip>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Graphique Voltage & Courant */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Voltage & Courant"
            icon={TrendingUp}
            color={colors.voltage}
            stats={[
              { label: 'V', value: `${bmsData?.voltageData?.totalVoltage?.toFixed(1) || 0}V` },
              { label: 'A', value: `${bmsData?.currentData?.current?.toFixed(1) || 0}A` },
            ]}
          >
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={historyData}>
                <defs>
                  <linearGradient id="voltageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.voltage} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={colors.voltage} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: theme.palette.text.secondary }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="voltage"
                  orientation="left"
                  domain={['dataMin - 1', 'dataMax + 1']}
                  tick={{ fontSize: 10, fill: colors.voltage }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="current"
                  orientation="right"
                  domain={['dataMin - 5', 'dataMax + 5']}
                  tick={{ fontSize: 10, fill: colors.current }}
                  tickLine={false}
                  axisLine={false}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend />
                {chartType === 'area' ? (
                  <Area
                    yAxisId="voltage"
                    type="monotone"
                    dataKey="voltage"
                    stroke={colors.voltage}
                    fill="url(#voltageGradient)"
                    strokeWidth={2}
                    name="Voltage (V)"
                    unit="V"
                  />
                ) : (
                  <Line
                    yAxisId="voltage"
                    type="monotone"
                    dataKey="voltage"
                    stroke={colors.voltage}
                    strokeWidth={2}
                    dot={false}
                    name="Voltage (V)"
                    unit="V"
                  />
                )}
                <Line
                  yAxisId="current"
                  type="monotone"
                  dataKey="current"
                  stroke={colors.current}
                  strokeWidth={2}
                  dot={false}
                  name="Courant (A)"
                  unit="A"
                />
                <ReferenceLine yAxisId="current" y={0} stroke={alpha(theme.palette.divider, 0.5)} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Graphique Puissance */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Puissance"
            icon={Speed}
            color={colors.power}
            stats={[{ label: 'W', value: `${Math.abs(bmsData?.currentData?.power || 0).toFixed(0)}W` }]}
          >
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.power} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={colors.power} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: theme.palette.text.secondary }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: colors.power }}
                  tickLine={false}
                  axisLine={false}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="power"
                  stroke={colors.power}
                  fill="url(#powerGradient)"
                  strokeWidth={2}
                  name="Puissance"
                  unit="W"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Graphique SOC */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="État de Charge (SOC)"
            icon={BatteryChargingFull}
            color={colors.soc}
            stats={[{ label: 'SOC', value: `${bmsData?.capacityData?.soc?.toFixed(1) || 0}%` }]}
          >
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="socGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.soc} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={colors.soc} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: theme.palette.text.secondary }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: colors.soc }}
                  tickLine={false}
                  axisLine={false}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="soc"
                  stroke={colors.soc}
                  fill="url(#socGradient)"
                  strokeWidth={2}
                  name="SOC"
                  unit="%"
                />
                <ReferenceLine y={20} stroke={theme.palette.error.main} strokeDasharray="5 5" />
                <ReferenceLine y={80} stroke={theme.palette.warning.main} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Graphique Températures */}
        <Grid item xs={12} lg={6}>
          <ChartCard
            title="Températures"
            icon={Thermostat}
            color={colors.temp}
            stats={[
              { label: 'Avg', value: `${bmsData?.temperatureData?.avgCellTemperature?.toFixed(1) || 0}°C` },
            ]}
          >
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={historyData}>
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.temp} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={colors.temp} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: theme.palette.text.secondary }}
                  tickLine={false}
                />
                <YAxis
                  domain={['dataMin - 5', 'dataMax + 5']}
                  tick={{ fontSize: 10, fill: colors.temp }}
                  tickLine={false}
                  axisLine={false}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="avgTemp"
                  stroke={colors.temp}
                  fill="url(#tempGradient)"
                  strokeWidth={2}
                  name="Moyenne"
                  unit="°C"
                />
                <Line
                  type="monotone"
                  dataKey="maxTemp"
                  stroke={theme.palette.error.main}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                  name="Max"
                  unit="°C"
                />
                <Line
                  type="monotone"
                  dataKey="minTemp"
                  stroke={theme.palette.info.main}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                  name="Min"
                  unit="°C"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Graphique Voltages Cellules (Bar Chart) */}
        <Grid item xs={12}>
          <ChartCard
            title="Distribution Voltages Cellules"
            icon={BarChartIcon}
            color={theme.palette.primary.main}
            stats={[
              { label: 'Delta', value: `${bmsData?.voltageData?.cellVoltageDifference?.toFixed(0) || 0}mV` },
            ]}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cellVoltageData}>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: theme.palette.text.secondary }}
                />
                <YAxis
                  domain={['dataMin - 0.01', 'dataMax + 0.01']}
                  tick={{ fontSize: 10, fill: theme.palette.text.secondary }}
                  tickFormatter={(val) => val.toFixed(2)}
                />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="voltage"
                  name="Voltage"
                  unit="V"
                  radius={[4, 4, 0, 0]}
                >
                  {cellVoltageData.map((entry, index) => (
                    <rect
                      key={index}
                      fill={
                        entry.balancing
                          ? theme.palette.info.main
                          : theme.palette.primary.main
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdvancedChartsView;
