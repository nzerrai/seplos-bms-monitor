import React, { useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  LinearProgress,
  Chip,
  Card,
  CardContent,
  Avatar,
  useTheme,
  alpha,
  CircularProgress,
} from '@mui/material';
import {
  Battery90,
  BatteryCharging80,
  ThermostatAuto,
  Speed,
  ElectricBolt,
  Warning,
  CheckCircle,
  Favorite,
  Timeline,
  Memory,
  SignalWifiOff,
  CloudOff,
  Refresh,
} from '@mui/icons-material';

/**
 * Dashboard moderne ultra-sexy avec design Tesla/Gaming
 * Affiche les KPIs principaux avec animations et gradients
 * Gère l'état vide quand pas de connexion MQTT
 */
const ModernDashboard = ({ snapshot, bmsData, loading, systemStatus }) => {
  const theme = useTheme();

  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;

  // Extraction des données (avec valeurs par défaut)
  const capacityData = data?.capacityData;
  const voltageData = data?.voltageData;
  const currentData = data?.currentData;
  const temperatureData = data?.temperatureData;
  const infoData = data?.infoData;
  const systemData = data?.systemData;
  const picData = data?.picData;

  // SOC et SOH depuis systemData
  const soc = systemData?.soc || 0;
  const soh = systemData?.soh || 100;

  // Calcul du statut global (hook appelé avant le early return)
  const systemHealth = useMemo(() => {
    if (!infoData) return 'UNKNOWN';
    if (picData?.activeAlarmCount > 0) return 'CRITICAL';
    if (picData?.activeWarningCount > 3) return 'WARNING';
    if (soh > 90) return 'EXCELLENT';
    if (soh > 75) return 'GOOD';
    return 'FAIR';
  }, [infoData, picData, soh]);

  // Composant d'état vide élégant
  const EmptyState = () => (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      sx={{ p: 4 }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 6,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          textAlign: 'center',
          maxWidth: 500,
        }}
      >
        <Avatar
          sx={{
            width: 100,
            height: 100,
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            mx: 'auto',
            mb: 3,
          }}
        >
          <CloudOff sx={{ fontSize: 50, color: theme.palette.warning.main }} />
        </Avatar>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Dashboard BMS
        </Typography>

        <Typography variant="h6" color="text.secondary" gutterBottom>
          En attente de connexion MQTT
        </Typography>

        <Box
          sx={{
            my: 3,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.info.main, 0.05),
            border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
          }}
        >
          <Box display="flex" alignItems="center" justifyContent="center" gap={1} mb={1}>
            <SignalWifiOff color="warning" />
            <Typography variant="body1" fontWeight="medium">
              {systemStatus?.message || 'Aucune donnée disponible'}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            {systemStatus?.totalSnapshots || 0} enregistrements en base
          </Typography>
        </Box>

        {loading ? (
          <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
            <CircularProgress size={20} />
            <Typography variant="body2" color="text.secondary">
              Vérification de la connexion...
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Le système attend les données du broker MQTT.
              <br />
              Vérifiez la connexion au broker ou utilisez le script de simulation.
            </Typography>

            <Chip
              icon={<Refresh />}
              label="Actualisation automatique toutes les 5s"
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.success.main, 0.1),
                color: theme.palette.success.main,
              }}
            />
          </Box>
        )}

        {/* Indicateurs visuels vides */}
        <Grid container spacing={2} sx={{ mt: 4 }}>
          {['SOC', 'SOH', 'Voltage', 'Courant'].map((label) => (
            <Grid item xs={6} sm={3} key={label}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.grey[500], 0.05),
                  border: `1px dashed ${alpha(theme.palette.grey[500], 0.2)}`,
                }}
              >
                <Typography variant="caption" color="text.disabled">
                  {label}
                </Typography>
                <Typography variant="h5" color="text.disabled">
                  --
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );

  // Afficher l'état vide si pas de données
  if (!data) {
    return <EmptyState />;
  }

  // Configuration des couleurs selon le statut
  const getHealthColor = (health) => {
    switch (health) {
      case 'EXCELLENT':
        return theme.palette.success.main;
      case 'GOOD':
        return theme.palette.info.main;
      case 'FAIR':
        return theme.palette.warning.main;
      case 'WARNING':
        return theme.palette.warning.main;
      case 'CRITICAL':
        return theme.palette.error.main;
      default:
        return theme.palette.grey[500];
    }
  };

  // Carte KPI stylée
  const KPICard = ({ title, value, unit, icon: Icon, color, subtitle, trend }) => (
    <Card
      elevation={0}
      sx={{
        background: `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(
          color,
          0.05
        )} 100%)`,
        border: `1px solid ${alpha(color, 0.2)}`,
        borderRadius: 3,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 8px 24px ${alpha(color, 0.3)}`,
        },
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Box display="flex" alignItems="baseline" gap={0.5} mb={0.5}>
              <Typography variant="h3" fontWeight="bold" color={color}>
                {value}
              </Typography>
              <Typography variant="h6" color="text.secondary">
                {unit}
              </Typography>
            </Box>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Chip
                label={trend}
                size="small"
                sx={{ mt: 1, height: 20, fontSize: '0.7rem' }}
                color={trend.startsWith('+') ? 'success' : 'error'}
              />
            )}
          </Box>
          <Avatar
            sx={{
              bgcolor: alpha(color, 0.15),
              width: 56,
              height: 56,
            }}
          >
            <Icon sx={{ fontSize: 32, color }} />
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  // Jauge circulaire SOC/SOH
  const CircularGauge = ({ value, label, maxValue = 100, color, size = 160 }) => {
    const percentage = (value / maxValue) * 100;
    const strokeWidth = 8;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        sx={{ position: 'relative' }}
      >
        <svg width={size} height={size}>
          {/* Cercle de fond */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={alpha(color, 0.1)}
            strokeWidth={strokeWidth}
          />
          {/* Cercle de progression */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{
              transition: 'stroke-dashoffset 1s ease',
            }}
          />
        </svg>
        <Box
          position="absolute"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
        >
          <Typography variant="h3" fontWeight="bold" color={color}>
            {value?.toFixed(0) || 0}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
        </Box>
      </Box>
    );
  };

  // Indicateur de mode basé sur le courant
  const getModeInfo = () => {
    const current = systemData?.current || 0;
    
    if (current > 0) {
      return { label: 'Charge en cours', color: theme.palette.success.main, icon: BatteryCharging80 };
    } else if (current < 0) {
      return { label: 'Décharge en cours', color: theme.palette.warning.main, icon: ElectricBolt };
    } else {
      return { label: 'Standby', color: theme.palette.grey[500], icon: Battery90 };
    }
  };

  const modeInfo = getModeInfo();
  const ModeIcon = modeInfo.icon;

  return (
    <Box sx={{ p: 3 }}>
      {/* Header - Statut Global */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          background: `linear-gradient(135deg, ${alpha(
            getHealthColor(systemHealth),
            0.1
          )} 0%, ${alpha(getHealthColor(systemHealth), 0.05)} 100%)`,
          border: `1px solid ${alpha(getHealthColor(systemHealth), 0.2)}`,
          borderRadius: 3,
        }}
      >
        <Grid container alignItems="center" spacing={2}>
          <Grid item>
            <Favorite sx={{ fontSize: 48, color: getHealthColor(systemHealth) }} />
          </Grid>
          <Grid item xs>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Système BMS - {systemHealth}
            </Typography>
            <Box display="flex" gap={1} alignItems="center">
              <Chip
                icon={<CheckCircle />}
                label={`${infoData?.connectionStatus || 'DISCONNECTED'}`}
                color={infoData?.connectionStatus === 'CONNECTED' ? 'success' : 'error'}
                size="small"
              />
              <Chip
                icon={<ModeIcon />}
                label={modeInfo.label}
                sx={{
                  bgcolor: alpha(modeInfo.color, 0.1),
                  color: modeInfo.color,
                  borderColor: modeInfo.color,
                }}
                variant="outlined"
                size="small"
              />
              <Chip
                icon={<Memory />}
                label={`${systemData?.firmwareVersion || 'N/A'}`}
                variant="outlined"
                size="small"
              />
              {picData?.activeAlarmCount > 0 && (
                <Chip
                  icon={<Warning />}
                  label={`${picData.activeAlarmCount} Alarmes`}
                  color="error"
                  size="small"
                />
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Jauges SOC & SOH */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 3,
          background: theme.palette.mode === 'dark'
            ? alpha('#000', 0.2)
            : alpha('#fff', 0.9),
          borderRadius: 3,
        }}
      >
        <Grid container spacing={4} justifyContent="center">
          <Grid item>
            <CircularGauge
              value={soc}
              label="SOC %"
              color={theme.palette.success.main}
              size={180}
            />
          </Grid>
          <Grid item>
            <CircularGauge
              value={soh}
              label="SOH %"
              color={theme.palette.info.main}
              size={180}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* KPIs Grid */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={6} lg={3}>
          <KPICard
            title="Tension Pack"
            value={systemData?.batteryVoltage?.toFixed(2) || 0}
            unit="V"
            icon={ElectricBolt}
            color={theme.palette.primary.main}
            subtitle={
              <Box sx={{ mt: 1 }}>
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <Box 
                    sx={{ 
                      width: 8, 
                      height: 8, 
                      borderRadius: '50%', 
                      bgcolor: theme.palette.error.main 
                    }} 
                  />
                  <Typography variant="caption" color="text.secondary">
                    Max: {voltageData?.maxCell?.toFixed(3) || 0}V
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <Box 
                    sx={{ 
                      width: 8, 
                      height: 8, 
                      borderRadius: '50%', 
                      bgcolor: theme.palette.info.main 
                    }} 
                  />
                  <Typography variant="caption" color="text.secondary">
                    Moy: {voltageData?.averageCell?.toFixed(3) || 0}V
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Box 
                    sx={{ 
                      width: 8, 
                      height: 8, 
                      borderRadius: '50%', 
                      bgcolor: theme.palette.warning.main 
                    }} 
                  />
                  <Typography variant="caption" color="text.secondary">
                    Min: {voltageData?.minCell?.toFixed(3) || 0}V
                  </Typography>
                </Box>
              </Box>
            }
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <KPICard
            title="Courant"
            value={Math.abs(systemData?.current || 0).toFixed(1)}
            unit="A"
            icon={Speed}
            color={
              (systemData?.current || 0) > 0
                ? theme.palette.success.main
                : theme.palette.warning.main
            }
            subtitle={`${(systemData?.current || 0) > 0 ? 'Charge' : 'Décharge'}`}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <KPICard
            title="Puissance"
            value={Math.abs((systemData?.batteryVoltage || 0) * (systemData?.current || 0)).toFixed(0)}
            unit="W"
            icon={ElectricBolt}
            color={theme.palette.secondary.main}
            subtitle={`Max: ${systemData?.maxChargeCurrent?.toFixed(0) || 0}A`}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <KPICard
            title="Température"
            value={temperatureData?.averageCell?.toFixed(1) || 0}
            unit="°C"
            icon={ThermostatAuto}
            color={
              (temperatureData?.averageCell || 0) > 40
                ? theme.palette.error.main
                : theme.palette.info.main
            }
            subtitle={`${temperatureData?.minCell?.toFixed(1) || 0}°C - ${
              temperatureData?.maxCell?.toFixed(1) || 0
            }°C`}
          />
        </Grid>
      </Grid>

      {/* Capacité & Cycles */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              Capacité Batterie
            </Typography>
            <Box mb={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" color="text.secondary">
                  Restante: {capacityData?.remaining?.toFixed(1) || 0} Ah
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {soc?.toFixed(0) || 0}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={soc || 0}
                sx={{
                  height: 12,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.success.main, 0.1),
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 2,
                    background: `linear-gradient(90deg, ${theme.palette.success.main} 0%, ${theme.palette.success.light} 100%)`,
                  },
                }}
              />
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Capacité Totale
                </Typography>
                <Typography variant="h6">
                  {capacityData?.total?.toFixed(1) || 0} Ah
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Capacité Nominale
                </Typography>
                <Typography variant="h6">
                  {capacityData?.total?.toFixed(1) || 0} Ah
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              Cycles & Énergie
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Cycles Totaux
                </Typography>
                <Typography variant="h6">{systemData?.cycles || infoData?.cycles || 0}</Typography>
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Charge
                </Typography>
                <Typography variant="h6" color="success.main">
                  {capacityData?.chargeCycles || 0}
                </Typography>
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Décharge
                </Typography>
                <Typography variant="h6" color="warning.main">
                  {capacityData?.dischargeCycles || 0}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Énergie Chargée
                </Typography>
                <Typography variant="body1">
                  {capacityData?.totalEnergyCharged?.toFixed(1) || 0} kWh
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Énergie Déchargée
                </Typography>
                <Typography variant="body1">
                  {capacityData?.totalDischarge?.toFixed(1) || 0} Ah
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ModernDashboard;
