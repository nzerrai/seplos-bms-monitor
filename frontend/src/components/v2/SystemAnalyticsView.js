import React, { useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  LinearProgress,
  Card,
  CardContent,
  useTheme,
  alpha,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
} from '@mui/material';
import {
  Analytics,
  Speed,
  Memory,
  Timer,
  TrendingUp,
  TrendingDown,
  DataUsage,
  Storage,
  Wifi,
  WifiOff,
  Battery80,
  BatteryChargingFull,
  Thermostat,
  AccessTime,
  Loop,
  CheckCircle,
  Warning,
  LocalFireDepartment,
  AcUnit,
  BlurOn,
  Science,
  Straighten,
} from '@mui/icons-material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
} from 'recharts';

/**
 * Vue Analytics - Statistiques système et métriques de performance
 */
const SystemAnalyticsView = ({ snapshot, bmsData }) => {
  const theme = useTheme();
  
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;

  const systemData = data?.systemData;
  const capacityData = data?.capacityData;
  const temperatureData = data?.temperatureData;
  const voltageData = data?.voltageData;
  const infoData = data?.infoData;
  const cellsData = data?.cellsData;

  // Calcul des statistiques d'uptime
  const uptimeStats = useMemo(() => {
    if (!systemData) return null;

    const totalHours = systemData.totalOperatingHours || 0;
    const chargingHours = systemData.chargingHours || 0;
    const dischargingHours = systemData.dischargingHours || 0;
    const idleHours = systemData.idleHours || 0;

    return {
      total: totalHours,
      charging: chargingHours,
      discharging: dischargingHours,
      idle: idleHours,
      chargingPercent: totalHours > 0 ? (chargingHours / totalHours) * 100 : 0,
      dischargingPercent: totalHours > 0 ? (dischargingHours / totalHours) * 100 : 0,
      idlePercent: totalHours > 0 ? (idleHours / totalHours) * 100 : 0,
    };
  }, [systemData]);

  // Données pour le pie chart d'utilisation
  const usagePieData = useMemo(() => {
    if (!uptimeStats) return [];
    return [
      { name: 'Charge', value: uptimeStats.charging, color: theme.palette.success.main },
      { name: 'Décharge', value: uptimeStats.discharging, color: theme.palette.warning.main },
      { name: 'Repos', value: uptimeStats.idle, color: theme.palette.grey[400] },
    ];
  }, [uptimeStats, theme]);

  // Données pour les jauges radiales
  const gaugeData = useMemo(
    () => [
      {
        name: 'SOC',
        value: systemData?.soc || 0,
        fill: theme.palette.success.main,
        icon: Battery80,
      },
      {
        name: 'SOH',
        value: systemData?.soh || 0,
        fill: theme.palette.info.main,
        icon: BatteryChargingFull,
      },
      {
        name: 'CPU',
        value: systemData?.cpuUsage || 0,
        fill: theme.palette.secondary.main,
        icon: Memory,
      },
      {
        name: 'MEM',
        value: systemData?.memoryUsage || 0,
        fill: theme.palette.warning.main,
        icon: Storage,
      },
    ],
    [systemData, theme]
  );

  // Carte de métrique
  const MetricCard = ({ title, value, unit, icon: Icon, color, subtitle, trend }) => (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2,
        border: `1px solid ${alpha(color, 0.2)}`,
        bgcolor: alpha(color, 0.02),
        height: '100%',
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Avatar sx={{ bgcolor: alpha(color, 0.1), width: 44, height: 44 }}>
            <Icon sx={{ color }} />
          </Avatar>
          {trend && (
            <Chip
              icon={trend > 0 ? <TrendingUp /> : <TrendingDown />}
              label={`${trend > 0 ? '+' : ''}${trend}%`}
              size="small"
              color={trend > 0 ? 'success' : 'error'}
              variant="outlined"
              sx={{ height: 22 }}
            />
          )}
        </Box>
        <Typography variant="h4" fontWeight="bold" sx={{ mt: 2 }}>
          {value}
          <Typography component="span" variant="body1" color="text.secondary" sx={{ ml: 0.5 }}>
            {unit}
          </Typography>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );

  // Barre de progression avec label
  const ProgressBar = ({ label, value, color }) => (
    <Box sx={{ mb: 2 }}>
      <Box display="flex" justifyContent="space-between" mb={0.5}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" fontWeight="bold">
          {value.toFixed(1)}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 8,
          borderRadius: 1,
          bgcolor: alpha(color, 0.1),
          '& .MuiLinearProgress-bar': {
            borderRadius: 1,
            bgcolor: color,
          },
        }}
      />
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Analytics sx={{ fontSize: 40, color: theme.palette.primary.main }} />
          <Box>
            <Typography variant="h5" fontWeight="bold">
              Analytics & Performance
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Métriques système et statistiques d'utilisation
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Jauges principales SOC/SOH/CPU/MEM */}
        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              Indicateurs Clés
            </Typography>
            <Grid container spacing={2}>
              {gaugeData.map((item) => (
                <Grid item xs={6} md={3} key={item.name}>
                  <Box textAlign="center">
                    <ResponsiveContainer width="100%" height={150}>
                      <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="100%"
                        data={[{ value: item.value }]}
                        startAngle={180}
                        endAngle={0}
                      >
                        <RadialBar
                          dataKey="value"
                          cornerRadius={10}
                          fill={item.fill}
                          background={{ fill: alpha(item.fill, 0.1) }}
                        />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <Box display="flex" alignItems="center" justifyContent="center" gap={0.5} mt={-4}>
                      <item.icon sx={{ color: item.fill, fontSize: 20 }} />
                      <Typography variant="h5" fontWeight="bold">
                        {item.value?.toFixed(0) || 0}%
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {item.name}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>

        {/* Statistiques de temps */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Timer sx={{ color: theme.palette.primary.main }} />
              <Typography variant="h6">Temps d'Utilisation</Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={usagePieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {usagePieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value.toFixed(1)} heures`, '']}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Temps total
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {uptimeStats?.total?.toFixed(0) || 0}h
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Uptime actuel
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {systemData?.uptimeSeconds
                    ? `${Math.floor(systemData.uptimeSeconds / 3600)}h ${Math.floor(
                        (systemData.uptimeSeconds % 3600) / 60
                      )}m`
                    : 'N/A'}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Cycles de batterie */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Loop sx={{ color: theme.palette.secondary.main }} />
              <Typography variant="h6">Cycles Batterie</Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight="bold" color="primary">
                    {systemData?.cycles || infoData?.cycles || 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Cycles Totaux
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold" color="success.main">
                    {systemData?.chargeCycles || 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Charge
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold" color="warning.main">
                    {systemData?.dischargeCycles || 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Décharge
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle2" gutterBottom>
              Énergie Cumulée
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    textAlign: 'center',
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.success.main, 0.05),
                    border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                  }}
                >
                  <BatteryChargingFull sx={{ color: theme.palette.success.main, fontSize: 32 }} />
                  <Typography variant="h5" fontWeight="bold">
                    {capacityData?.totalEnergyCharged?.toFixed(1) || 0}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    kWh chargés
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    textAlign: 'center',
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.warning.main, 0.05),
                    border: `1px solid ${alpha(theme.palette.warning.main, 0.1)}`,
                  }}
                >
                  <Battery80 sx={{ color: theme.palette.warning.main, fontSize: 32 }} />
                  <Typography variant="h5" fontWeight="bold">
                    {capacityData?.totalDischarge?.toFixed(1) || 0}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Ah déchargés
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Informations système */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Memory sx={{ color: theme.palette.info.main }} />
              <Typography variant="h6">Informations Système</Typography>
            </Box>

            <List dense>
              <ListItem>
                <ListItemIcon>
                  <Straighten color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Modèle BMS"
                  secondary={systemData?.bmsModel || 'N/A'}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <DataUsage color="secondary" />
                </ListItemIcon>
                <ListItemText
                  primary="Version Firmware"
                  secondary={systemData?.firmwareVersion || 'N/A'}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Science color="info" />
                </ListItemIcon>
                <ListItemText
                  primary="Version Hardware"
                  secondary={systemData?.hardwareVersion || 'N/A'}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <BlurOn color="success" />
                </ListItemIcon>
                <ListItemText
                  primary="Numéro de série"
                  secondary={systemData?.serialNumber || 'N/A'}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LocalFireDepartment color="warning" />
                </ListItemIcon>
                <ListItemText
                  primary="Fabricant"
                  secondary={systemData?.manufacturer || 'SEPLOS'}
                />
              </ListItem>
            </List>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle2" gutterBottom>
              Configuration
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              <Chip
                label={`${systemData?.configuredCellCount || cellsData?.numberOfCellsInSeries || 16} Cellules`}
                size="small"
                color="primary"
                variant="outlined"
              />
              <Chip
                label={`${systemData?.configuredTempSensors || 4} Capteurs Temp`}
                size="small"
                color="info"
                variant="outlined"
              />
              <Chip
                label={cellsData?.chemistry || systemData?.batteryType || 'LiFePO4'}
                size="small"
                color="success"
                variant="outlined"
              />
            </Box>
          </Paper>
        </Grid>

        {/* Communication */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Wifi sx={{ color: theme.palette.success.main }} />
              <Typography variant="h6">Communication</Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <MetricCard
                  title="Protocole"
                  value={systemData?.communicationProtocol || 'MQTT'}
                  unit=""
                  icon={Wifi}
                  color={theme.palette.success.main}
                />
              </Grid>
              <Grid item xs={6}>
                <MetricCard
                  title="Baud Rate"
                  value={systemData?.baudRate || 9600}
                  unit="bps"
                  icon={Speed}
                  color={theme.palette.info.main}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle2" gutterBottom>
              Interfaces
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              <Chip
                icon={systemData?.canCommunication ? <CheckCircle /> : <Warning />}
                label="CAN"
                color={systemData?.canCommunication ? 'success' : 'default'}
                size="small"
              />
              <Chip
                icon={systemData?.rs485Communication ? <CheckCircle /> : <Warning />}
                label="RS485"
                color={systemData?.rs485Communication ? 'success' : 'default'}
                size="small"
              />
              <Chip
                icon={systemData?.bluetoothEnabled ? <CheckCircle /> : <Warning />}
                label="Bluetooth"
                color={systemData?.bluetoothEnabled ? 'success' : 'default'}
                size="small"
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle2" gutterBottom>
              Statistiques
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    Points de données:
                  </Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {systemData?.totalDataPoints?.toLocaleString() || 0}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    Erreurs comm:
                  </Typography>
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    color={systemData?.communicationErrors > 0 ? 'error' : 'success'}
                  >
                    {systemData?.communicationErrors || 0}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    Signal:
                  </Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {systemData?.signalStrength || 0}%
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    Logging:
                  </Typography>
                  <Chip
                    label={systemData?.loggingEnabled ? 'Actif' : 'Inactif'}
                    size="small"
                    color={systemData?.loggingEnabled ? 'success' : 'default'}
                    sx={{ height: 20 }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Compteurs système */}
        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <DataUsage sx={{ color: theme.palette.secondary.main }} />
              <Typography variant="h6">Compteurs Système</Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6} md={3}>
                <MetricCard
                  title="Démarrages"
                  value={systemData?.bootCount || 0}
                  unit=""
                  icon={Speed}
                  color={theme.palette.primary.main}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <MetricCard
                  title="Réinitialisations"
                  value={systemData?.resetCount || 0}
                  unit=""
                  icon={Loop}
                  color={theme.palette.warning.main}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <MetricCard
                  title="Erreurs"
                  value={systemData?.errorCount || 0}
                  unit=""
                  icon={Warning}
                  color={theme.palette.error.main}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <MetricCard
                  title="Temp. Interne"
                  value={systemData?.internalTemperature?.toFixed(1) || 0}
                  unit="°C"
                  icon={Thermostat}
                  color={theme.palette.info.main}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SystemAnalyticsView;
