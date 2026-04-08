import React, { useMemo, useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Tooltip,
  Chip,
  Avatar,
  useTheme,
  alpha,
  IconButton,
  Collapse,
  Fade,
  Zoom,
  keyframes,
} from '@mui/material';
import {
  BatteryChargingFull,
  BatteryFull,
  Battery60,
  Battery20,
  BatteryAlert,
  ElectricBolt,
  Bolt,
  FlashOn,
  PowerSettingsNew,
  Speed,
  ThermostatAuto,
  DeviceThermostat,
  Favorite,
  Balance,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Warning,
  Error,
  Info,
  Memory,
  ExpandMore,
  ExpandLess,
  WifiOff,
  EnergySavingsLeaf,
  SolarPower,
  OfflineBolt,
  Cable,
  Equalizer,
  NotificationsActive,
  Shield,
  GppBad,
  GppGood,
  BatteryUnknown,
  Thermostat,
  WarningAmber,
} from '@mui/icons-material';

// Animations keyframes
const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.4),
                0 0 10px rgba(76, 175, 80, 0.3),
                0 0 15px rgba(76, 175, 80, 0.2);
  }
  50% {
    box-shadow: 0 0 10px rgba(76, 175, 80, 0.6),
                0 0 20px rgba(76, 175, 80, 0.4),
                0 0 30px rgba(76, 175, 80, 0.3);
  }
`;

const chargingPulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
`;

const energyFlow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

const rotateGlow = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const waveAnimation = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

/**
 * UnifiedDashboard - Interface professionnelle fusionnant Dashboard et Cellules
 * Design moderne avec animations énergie et icônes dynamiques
 */
const UnifiedDashboard = ({ snapshot, bmsData, loading, systemStatus }) => {
  const theme = useTheme();
  const [cellsExpanded, setCellsExpanded] = useState(true);
  const [tempsExpanded, setTempsExpanded] = useState(true);
  const [alarmsExpanded, setAlarmsExpanded] = useState(true);

  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;

  // Extraction des données
  const systemData = data?.systemData;
  const capacityData = data?.capacityData;
  const voltageData = data?.voltageData;
  const temperatureData = data?.temperatureData;
  const cellsData = data?.cellsData;
  const cellTemperatureData = data?.cellTemperatureData;
  const picData = data?.picData;

  // Valeurs principales
  const soc = systemData?.soc || 0;
  const soh = systemData?.soh || 100;
  const voltage = systemData?.batteryVoltage || 0;
  const current = systemData?.current || 0;
  const power = Math.abs(voltage * current);
  const isCharging = current > 0;
  const isDischarging = current < 0;

  // Cellules
  const cells = useMemo(() => {
    if (!cellsData?.cellVoltages) return [];
    return Object.entries(cellsData.cellVoltages)
      .map(([num, volt]) => ({ cellNumber: parseInt(num), voltage: volt }))
      .sort((a, b) => a.cellNumber - b.cellNumber);
  }, [cellsData]);

  // Températures
  const tempSensors = useMemo(() => {
    if (!cellTemperatureData?.cellTemperatures) return [];
    return Object.entries(cellTemperatureData.cellTemperatures)
      .map(([num, val]) => ({ sensorNumber: parseInt(num), value: val }))
      .sort((a, b) => a.sensorNumber - b.sensorNumber);
  }, [cellTemperatureData]);

  // Stats voltage
  const voltageStats = useMemo(() => {
    if (!voltageData) return { min: 0, max: 0, avg: 0, diff: 0 };
    return {
      min: voltageData.minCell || 0,
      max: voltageData.maxCell || 0,
      avg: voltageData.averageCell || 0,
      diff: (voltageData.maxCell || 0) - (voltageData.minCell || 0),
    };
  }, [voltageData]);

  // Health status
  const healthStatus = useMemo(() => {
    if (picData?.activeAlarmCount > 0) return { status: 'CRITICAL', color: theme.palette.error.main };
    if (picData?.activeWarningCount > 0) return { status: 'WARNING', color: theme.palette.warning.main };
    if (soh >= 90) return { status: 'EXCELLENT', color: theme.palette.success.main };
    if (soh >= 75) return { status: 'GOOD', color: theme.palette.info.main };
    return { status: 'FAIR', color: theme.palette.warning.main };
  }, [picData, soh, theme]);

  // État vide
  if (!data) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
        sx={{ p: 4 }}
      >
        <Fade in timeout={1000}>
          <Paper
            elevation={0}
            sx={{
              p: 6,
              borderRadius: 4,
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
              border: `2px dashed ${alpha(theme.palette.primary.main, 0.2)}`,
              textAlign: 'center',
              maxWidth: 600,
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                mx: 'auto',
                mb: 3,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.1)} 0%, ${alpha(theme.palette.warning.main, 0.2)} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: `${floatAnimation} 3s ease-in-out infinite`,
              }}
            >
              <OfflineBolt sx={{ fontSize: 60, color: theme.palette.warning.main }} />
            </Box>

            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Seplos BMS Monitor
            </Typography>

            <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
              En attente de connexion MQTT
            </Typography>

            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.info.main, 0.05),
                border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                mb: 3,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                <WifiOff color="warning" />
                <Typography>{systemStatus?.message || 'Aucune donnée disponible'}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              {['SOC', 'SOH', 'Voltage', 'Courant'].map((label) => (
                <Paper
                  key={label}
                  elevation={0}
                  sx={{
                    px: 3,
                    py: 2,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.grey[500], 0.05),
                    border: `1px dashed ${alpha(theme.palette.grey[500], 0.3)}`,
                    minWidth: 100,
                  }}
                >
                  <Typography variant="caption" color="text.disabled">{label}</Typography>
                  <Typography variant="h5" color="text.disabled">--</Typography>
                </Paper>
              ))}
            </Box>
          </Paper>
        </Fade>
      </Box>
    );
  }

  // Icône batterie dynamique
  const getBatteryIcon = () => {
    if (isCharging) return BatteryChargingFull;
    if (soc > 80) return BatteryFull;
    if (soc > 40) return Battery60;
    if (soc > 15) return Battery20;
    return BatteryAlert;
  };
  const BatteryIcon = getBatteryIcon();

  // Couleur voltage cellule
  const getCellColor = (voltage, min, max) => {
    if (!min || !max || max === min) return theme.palette.success.main;
    const normalized = (voltage - min) / (max - min);
    if (normalized < 0.25) return theme.palette.info.main;
    if (normalized < 0.75) return theme.palette.success.main;
    return theme.palette.warning.main;
  };

  // Couleur température
  const getTempColor = (temp) => {
    if (temp < 10) return theme.palette.info.main;
    if (temp < 25) return theme.palette.success.main;
    if (temp < 35) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* HERO SECTION - Batterie principale avec animation */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 3,
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
          background: `linear-gradient(135deg,
            ${alpha(healthStatus.color, 0.1)} 0%,
            ${alpha(theme.palette.background.paper, 0.95)} 50%,
            ${alpha(isCharging ? theme.palette.success.main : theme.palette.primary.main, 0.1)} 100%)`,
          border: `1px solid ${alpha(healthStatus.color, 0.3)}`,
          ...(isCharging && {
            animation: `${pulseGlow} 2s ease-in-out infinite`,
          }),
        }}
      >
        {/* Effet de flux d'énergie */}
        {(isCharging || isDischarging) && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: `linear-gradient(90deg,
                transparent 0%,
                ${isCharging ? theme.palette.success.main : theme.palette.warning.main} 50%,
                transparent 100%)`,
              backgroundSize: '200% 100%',
              animation: `${energyFlow} 2s linear infinite`,
            }}
          />
        )}

        <Grid container spacing={4} alignItems="center">
          {/* Jauge SOC principale */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {/* Cercle animé arrière-plan */}
              <Box
                sx={{
                  position: 'absolute',
                  width: 220,
                  height: 220,
                  borderRadius: '50%',
                  background: `conic-gradient(
                    ${healthStatus.color} ${soc * 3.6}deg,
                    ${alpha(theme.palette.grey[300], 0.2)} ${soc * 3.6}deg
                  )`,
                  opacity: 0.3,
                  ...(isCharging && {
                    animation: `${rotateGlow} 10s linear infinite`,
                  }),
                }}
              />

              {/* Jauge principale */}
              <Box
                sx={{
                  position: 'relative',
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: theme.palette.background.paper,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 40px ${alpha(healthStatus.color, 0.3)}`,
                  border: `4px solid ${alpha(healthStatus.color, 0.5)}`,
                  ...(isCharging && {
                    animation: `${chargingPulse} 2s ease-in-out infinite`,
                  }),
                }}
              >
                <BatteryIcon
                  sx={{
                    fontSize: 40,
                    color: healthStatus.color,
                    mb: 1,
                    ...(isCharging && {
                      animation: `${floatAnimation} 1.5s ease-in-out infinite`,
                    }),
                  }}
                />
                <Typography variant="h2" fontWeight="bold" color={healthStatus.color}>
                  {soc.toFixed(0)}
                </Typography>
                <Typography variant="h6" color="text.secondary">%</Typography>

                {/* Indicateur mode */}
                <Chip
                  size="small"
                  icon={isCharging ? <FlashOn /> : isDischarging ? <Bolt /> : <PowerSettingsNew />}
                  label={isCharging ? 'CHARGE' : isDischarging ? 'DÉCHARGE' : 'STANDBY'}
                  color={isCharging ? 'success' : isDischarging ? 'warning' : 'default'}
                  sx={{
                    mt: 1,
                    fontWeight: 'bold',
                    ...(isCharging && {
                      animation: `${pulseGlow} 1.5s ease-in-out infinite`,
                    }),
                  }}
                />
              </Box>
            </Box>
          </Grid>

          {/* KPIs principaux */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              {/* Voltage */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={300}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.25)}`,
                      },
                    }}
                  >
                    <ElectricBolt sx={{ fontSize: 28, color: theme.palette.primary.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color="primary">
                      {voltage.toFixed(1)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Volts</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Courant */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={400}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(isCharging ? theme.palette.success.main : theme.palette.warning.main, 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(isCharging ? theme.palette.success.main : theme.palette.warning.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Speed sx={{ fontSize: 28, color: isCharging ? theme.palette.success.main : theme.palette.warning.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color={isCharging ? 'success.main' : 'warning.main'}>
                      {Math.abs(current).toFixed(1)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Ampères</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Puissance */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={500}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <SolarPower sx={{ fontSize: 28, color: theme.palette.secondary.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color="secondary">
                      {power.toFixed(0)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Watts</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Température */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={600}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(getTempColor(temperatureData?.averageCell || 20), 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(getTempColor(temperatureData?.averageCell || 20), 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <ThermostatAuto sx={{ fontSize: 28, color: getTempColor(temperatureData?.averageCell || 20), mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" sx={{ color: getTempColor(temperatureData?.averageCell || 20) }}>
                      {(temperatureData?.averageCell || 0).toFixed(1)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">°C</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Capacité Totale */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={700}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <EnergySavingsLeaf sx={{ fontSize: 28, color: theme.palette.success.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color="success.main">
                      {(capacityData?.total || 0).toFixed(0)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Ah Total</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Capacité Restante */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={750}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <BatteryChargingFull sx={{ fontSize: 28, color: theme.palette.info.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color="info.main">
                      {(capacityData?.remaining || 0).toFixed(1)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Ah Restant</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* SOH */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={800}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <TrendingDown sx={{ fontSize: 28, color: theme.palette.warning.main, mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold" color="warning.main">
                      {(capacityData?.totalDischarge || 0).toFixed(1)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Ah Déchargée</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Cycles */}
              <Grid item xs={6} sm={3}>
                <Zoom in timeout={850}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${alpha(theme.palette.grey[500], 0.1)} 0%, transparent 100%)`,
                      border: `1px solid ${alpha(theme.palette.grey[500], 0.2)}`,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Equalizer sx={{ fontSize: 28, color: theme.palette.grey[600], mb: 1 }} />
                    <Typography variant="h4" fontWeight="bold">
                      {systemData?.cycle || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Cycles</Typography>
                  </Paper>
                </Zoom>
              </Grid>

              {/* Status */}
              <Grid item xs={12}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${alpha(healthStatus.color, 0.15)} 0%, ${alpha(healthStatus.color, 0.05)} 100%)`,
                    border: `1px solid ${alpha(healthStatus.color, 0.3)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box display="flex" alignItems="center" gap={2}>
                    {healthStatus.status === 'EXCELLENT' && <CheckCircle sx={{ fontSize: 32, color: healthStatus.color }} />}
                    {healthStatus.status === 'GOOD' && <Info sx={{ fontSize: 32, color: healthStatus.color }} />}
                    {healthStatus.status === 'WARNING' && <Warning sx={{ fontSize: 32, color: healthStatus.color }} />}
                    {healthStatus.status === 'CRITICAL' && <Error sx={{ fontSize: 32, color: healthStatus.color }} />}
                    <Box>
                      <Typography variant="h6" fontWeight="bold" color={healthStatus.color}>
                        {healthStatus.status}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        État du système • SOH: {soh.toFixed(0)}%
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" gap={1}>
                    <Chip
                      icon={<Memory />}
                      label={systemData?.firmwareVersion || 'N/A'}
                      size="small"
                      variant="outlined"
                    />
                    {picData?.activeAlarmCount > 0 && (
                      <Chip
                        icon={<Warning />}
                        label={`${picData.activeAlarmCount} Alarmes`}
                        size="small"
                        color="error"
                      />
                    )}
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>

      {/* SECTION CELLULES */}
      <Paper
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 4,
          overflow: 'hidden',
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        }}
      >
        {/* Header cellules */}
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 100%)`,
            cursor: 'pointer',
          }}
          onClick={() => setCellsExpanded(!cellsExpanded)}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
              <Cable sx={{ color: theme.palette.primary.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                Cellules ({cells.length})
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {cellsData?.numberOfCellsInSeries || 16}S{cellsData?.numberOfCellsInParallel || 1}P • LiFePO4
              </Typography>
            </Box>
          </Box>

          <Box display="flex" alignItems="center" gap={3}>
            {/* Stats rapides */}
            <Box display="flex" gap={2}>
              <Chip
                icon={<TrendingDown />}
                label={`Min: ${voltageStats.min.toFixed(3)}V`}
                size="small"
                color="info"
                variant="outlined"
              />
              <Chip
                icon={<TrendingUp />}
                label={`Max: ${voltageStats.max.toFixed(3)}V`}
                size="small"
                color="warning"
                variant="outlined"
              />
              <Chip
                label={`Δ ${(voltageStats.diff * 1000).toFixed(0)}mV`}
                size="small"
                color={voltageStats.diff > 0.03 ? 'error' : 'success'}
              />
            </Box>
            <IconButton size="small">
              {cellsExpanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Collapse in={cellsExpanded}>
          <Box sx={{ p: 2, pt: 1 }}>
            <Grid container spacing={1}>
              {cells.map((cell, index) => {
                const voltageV = cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage;
                const color = getCellColor(cell.voltage, voltageStats.min, voltageStats.max);
                const isMin = cell.voltage === voltageStats.min;
                const isMax = cell.voltage === voltageStats.max;

                return (
                  <Grid item xs={6} sm={4} md={3} lg={1.5} key={cell.cellNumber}>
                    <Tooltip
                      title={
                        <Box>
                          <Typography variant="body2" fontWeight="bold">Cellule {cell.cellNumber}</Typography>
                          <Typography variant="caption">Voltage: {voltageV.toFixed(3)} V</Typography>
                        </Box>
                      }
                      arrow
                    >
                      <Paper
                        elevation={0}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          background: `linear-gradient(145deg, ${alpha(color, 0.15)} 0%, ${alpha(color, 0.05)} 100%)`,
                          border: `2px solid ${alpha(color, isMin || isMax ? 0.6 : 0.2)}`,
                          textAlign: 'center',
                          position: 'relative',
                          transition: 'all 0.2s',
                          '&:hover': {
                            transform: 'scale(1.03)',
                            boxShadow: `0 4px 15px ${alpha(color, 0.3)}`,
                          },
                        }}
                      >
                        {(isMin || isMax) && (
                          <Box sx={{ position: 'absolute', top: 4, right: 4 }}>
                            {isMax ? (
                              <TrendingUp sx={{ fontSize: 14, color: theme.palette.warning.main }} />
                            ) : (
                              <TrendingDown sx={{ fontSize: 14, color: theme.palette.info.main }} />
                            )}
                          </Box>
                        )}
                        <Typography variant="caption" color="text.secondary" fontWeight="bold">
                          C{cell.cellNumber}
                        </Typography>
                        <Typography variant="h6" fontWeight="bold" color={color}>
                          {voltageV.toFixed(3)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">V</Typography>
                      </Paper>
                    </Tooltip>
                  </Grid>
                );
              })}
            </Grid>

            {/* Légende + Températures principales */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mt={2} flexWrap="wrap" gap={2}>
              {/* Légende cellules */}
              <Box display="flex" gap={3}>
                {[
                  { color: theme.palette.info.main, label: 'Bas' },
                  { color: theme.palette.success.main, label: 'Normal' },
                  { color: theme.palette.warning.main, label: 'Haut' },
                ].map((item) => (
                  <Box key={item.label} display="flex" alignItems="center" gap={0.5}>
                    <Box sx={{ width: 14, height: 14, borderRadius: 1, bgcolor: item.color }} />
                    <Typography variant="caption">{item.label}</Typography>
                  </Box>
                ))}
                <Box display="flex" alignItems="center" gap={0.5}>
                  <Balance sx={{ fontSize: 14, color: theme.palette.info.main }} />
                  <Typography variant="caption">Équilibrage</Typography>
                </Box>
              </Box>

              {/* Températures T1-T4 */}
              <Box display="flex" gap={2} alignItems="center">
                <DeviceThermostat sx={{ fontSize: 18, color: theme.palette.warning.main }} />
                {tempSensors.slice(0, 4).map((sensor) => {
                  const color = getTempColor(sensor.value);
                  return (
                    <Box 
                      key={sensor.sensorNumber}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1.5,
                        bgcolor: alpha(color, 0.1),
                        border: `1px solid ${alpha(color, 0.3)}`,
                      }}
                    >
                      <Typography variant="caption" fontWeight="bold" color={color}>
                        T{sensor.sensorNumber}
                      </Typography>
                      <Typography variant="caption" fontWeight="bold" color={color}>
                        {sensor.value?.toFixed(1)}°C
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Collapse>
      </Paper>

      {/* SECTION ALARMES */}
      <Paper
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 4,
          overflow: 'hidden',
          border: `1px solid ${alpha(
            picData?.warnings && Object.values(picData.warnings).some(Boolean)
              ? theme.palette.error.main
              : theme.palette.divider,
            0.2
          )}`,
        }}
      >
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: `linear-gradient(90deg, ${alpha(
              picData?.warnings && Object.values(picData.warnings).some(Boolean)
                ? theme.palette.error.main
                : theme.palette.success.main,
              0.08
            )} 0%, transparent 100%)`,
            cursor: 'pointer',
          }}
          onClick={() => setAlarmsExpanded(!alarmsExpanded)}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar
              sx={{
                bgcolor: alpha(
                  picData?.warnings && Object.values(picData.warnings).some(Boolean)
                    ? theme.palette.error.main
                    : theme.palette.success.main,
                  0.1
                ),
              }}
            >
              {picData?.warnings && Object.values(picData.warnings).some(Boolean) ? (
                <NotificationsActive sx={{ color: theme.palette.error.main }} />
              ) : (
                <GppGood sx={{ color: theme.palette.success.main }} />
              )}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                Alarmes & Protections
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {picData?.warnings && Object.values(picData.warnings).filter(Boolean).length > 0
                  ? `${Object.values(picData.warnings).filter(Boolean).length} alarme(s) active(s)`
                  : 'Aucune alarme active'}
              </Typography>
            </Box>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            {picData?.warnings && Object.values(picData.warnings).some(Boolean) ? (
              <Chip
                icon={<WarningAmber />}
                label="ATTENTION"
                color="error"
                size="small"
                sx={{ fontWeight: 'bold' }}
              />
            ) : (
              <Chip
                icon={<Shield />}
                label="OK"
                color="success"
                size="small"
                variant="outlined"
              />
            )}
            <IconButton size="small">
              {alarmsExpanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Collapse in={alarmsExpanded}>
          <Box sx={{ p: 2, pt: 1 }}>
            {(() => {
              // Définition des alarmes avec icônes et labels
              const alarmDefinitions = [
                { key: 'batteryHighVoltageAlarm', label: 'Haute tension batterie', icon: <ElectricBolt />, category: 'voltage' },
                { key: 'batteryLowVoltageAlarm', label: 'Basse tension batterie', icon: <BatteryAlert />, category: 'voltage' },
                { key: 'cellHighVoltageAlarm', label: 'Haute tension cellule', icon: <TrendingUp />, category: 'voltage' },
                { key: 'cellLowVoltageAlarm', label: 'Basse tension cellule', icon: <TrendingDown />, category: 'voltage' },
                { key: 'cellDiffAlarm', label: 'Différentiel cellules', icon: <Balance />, category: 'voltage' },
                { key: 'chargeCurrentAlarm', label: 'Courant de charge', icon: <FlashOn />, category: 'current' },
                { key: 'dischargeCurrentAlarm', label: 'Courant de décharge', icon: <Bolt />, category: 'current' },
                { key: 'chargeHighTemperatureAlarm', label: 'Haute temp. charge', icon: <Thermostat />, category: 'temperature' },
                { key: 'chargeLowTemperatureAlarm', label: 'Basse temp. charge', icon: <Thermostat />, category: 'temperature' },
                { key: 'dischargeHighTemperatureAlarm', label: 'Haute temp. décharge', icon: <Thermostat />, category: 'temperature' },
                { key: 'dischargeLowTemperatureAlarm', label: 'Basse temp. décharge', icon: <Thermostat />, category: 'temperature' },
                { key: 'highAmbientTemperatureAlarm', label: 'Haute temp. ambiante', icon: <DeviceThermostat />, category: 'temperature' },
                { key: 'lowAmbientTemperatureAlarm', label: 'Basse temp. ambiante', icon: <DeviceThermostat />, category: 'temperature' },
                { key: 'highPowerTemperatureAlarm', label: 'Haute temp. puissance', icon: <DeviceThermostat />, category: 'temperature' },
                { key: 'cellTemperatureLowHeating', label: 'Chauffage cellule', icon: <Thermostat />, category: 'temperature' },
                { key: 'cellFailureAlarm', label: 'Défaillance cellule', icon: <GppBad />, category: 'system' },
                { key: 'socAlarm', label: 'Alarme SOC', icon: <BatteryUnknown />, category: 'system' },
                { key: 'staticEquilibriumOvertime', label: 'Équilibrage dépassé', icon: <Balance />, category: 'system' },
                { key: 'zeroPointUncalibrated', label: 'Point zéro non calibré', icon: <Speed />, category: 'system' },
              ];

              const warnings = picData?.warnings || {};
              const activeAlarms = alarmDefinitions.filter((alarm) => warnings[alarm.key]);

              return (
                <>
                  {/* Alarmes actives uniquement */}
                  {activeAlarms.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" color="error" fontWeight="bold" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Error fontSize="small" /> Alarmes actives ({activeAlarms.length})
                      </Typography>
                      <Grid container spacing={1}>
                        {activeAlarms.map((alarm) => (
                          <Grid item xs={12} sm={6} md={4} lg={3} key={alarm.key}>
                            <Paper
                              elevation={0}
                              sx={{
                                p: 1.5,
                                borderRadius: 2,
                                background: `linear-gradient(145deg, ${alpha(theme.palette.error.main, 0.15)} 0%, ${alpha(theme.palette.error.main, 0.05)} 100%)`,
                                border: `2px solid ${alpha(theme.palette.error.main, 0.4)}`,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5,
                                animation: `${pulseGlow} 2s ease-in-out infinite`,
                              }}
                            >
                              <Box
                                sx={{
                                  p: 0.75,
                                  borderRadius: 1.5,
                                  bgcolor: alpha(theme.palette.error.main, 0.2),
                                  color: theme.palette.error.main,
                                  display: 'flex',
                                }}
                              >
                                {alarm.icon}
                              </Box>
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography variant="body2" fontWeight="bold" color="error" noWrap>
                                  {alarm.label}
                                </Typography>
                              </Box>
                              <WarningAmber sx={{ color: theme.palette.error.main, fontSize: 20 }} />
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  )}

                  {/* Status global si tout va bien */}
                  {activeAlarms.length === 0 && (
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(145deg, ${alpha(theme.palette.success.main, 0.1)} 0%, ${alpha(theme.palette.success.main, 0.02)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <CheckCircle sx={{ fontSize: 48, color: theme.palette.success.main }} />
                      <Typography variant="h6" fontWeight="bold" color="success.main">
                        Système OK
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Aucune alarme détectée
                      </Typography>
                    </Box>
                  )}
                </>
              );
            })()}
          </Box>
        </Collapse>
      </Paper>
    </Box>
  );
};

export default UnifiedDashboard;
