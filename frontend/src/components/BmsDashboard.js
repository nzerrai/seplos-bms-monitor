import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  CircularProgress,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  BatteryChargingFull,
  Speed,
  DeviceThermostat,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { useBmsSnapshot } from '../hooks/useBmsSnapshot';

const BmsDashboard = () => {
  const { snapshot, loading, error } = useBmsSnapshot('SEPLOS-001', 2000);

  if (loading && !snapshot) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" color="error" gutterBottom>
            <ErrorIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Erreur de connexion
          </Typography>
          <Typography variant="body2">{error}</Typography>
        </Paper>
      </Box>
    );
  }

  if (!snapshot) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography>Aucune donnée disponible</Typography>
      </Box>
    );
  }

  const { systemData, capacityData, voltageData, currentData, temperatureData, cellsData, picData } = snapshot;

  // Données principales (nouvelle structure)
  const soc = systemData?.soc || 0;
  const soh = systemData?.soh || 0;
  const voltage = systemData?.batteryVoltage || 0;
  const current = systemData?.current || 0;
  const power = voltage * current; // Calculé
  const temperature = temperatureData?.averageCell || 0;
  const mode = picData?.charge ? 'CHARGING' : (picData?.discharge ? 'DISCHARGING' : 'STANDBY');
  
  // Capacités
  const remainingCapacity = capacityData?.remaining || 0;
  const totalCapacity = capacityData?.total || 0;

  // Couleur SOC
  const getSocColor = (soc) => {
    if (soc > 80) return 'success';
    if (soc > 50) return 'info';
    if (soc > 20) return 'warning';
    return 'error';
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', p: 3 }}>
      {/* En-tête */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={8}>
            <Typography variant="h4" fontWeight="bold">
              Seplos BMS Monitor
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Device: {snapshot.deviceId} • Dernière mise à jour: {new Date(snapshot.timestamp).toLocaleString('fr-FR')}
            </Typography>
          </Grid>
          <Grid item xs={4} textAlign="right">
            <Chip 
              label={mode} 
              color={mode === 'CHARGING' ? 'success' : mode === 'DISCHARGING' ? 'warning' : 'default'}
              size="large"
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Données principales */}
      <Grid container spacing={3}>
        {/* SOC */}
        <Grid item xs={12} md={6} lg={3}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <BatteryChargingFull sx={{ fontSize: 40, mr: 2, color: getSocColor(soc) === 'success' ? '#4caf50' : getSocColor(soc) === 'warning' ? '#ff9800' : '#f44336' }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  État de charge (SOC)
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {soc.toFixed(1)}%
                </Typography>
              </Box>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={soc} 
              color={getSocColor(soc)}
              sx={{ height: 8, borderRadius: 1 }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              {remainingCapacity.toFixed(1)} / {totalCapacity.toFixed(1)} Ah
            </Typography>
          </Paper>
        </Grid>

        {/* Tension */}
        <Grid item xs={12} md={6} lg={3}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box display="flex" alignItems="center">
              <Speed sx={{ fontSize: 40, mr: 2, color: '#2196f3' }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Tension totale
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {voltage.toFixed(2)}V
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {cellsData?.numberOfCellsInSeries || 16} cellules en série
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Courant */}
        <Grid item xs={12} md={6} lg={3}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box display="flex" alignItems="center">
              <Box sx={{ width: 40, height: 40, mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h5" color={current > 0 ? 'success.main' : 'error.main'}>
                  {current > 0 ? '↑' : '↓'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Courant {current > 0 ? '(Charge)' : '(Décharge)'}
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {Math.abs(current).toFixed(2)}A
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Puissance: {power.toFixed(0)}W
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Température */}
        <Grid item xs={12} md={6} lg={3}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box display="flex" alignItems="center">
              <DeviceThermostat sx={{ fontSize: 40, mr: 2, color: '#ff9800' }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Température moyenne
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {temperature.toFixed(1)}°C
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Min: {temperatureData?.minCell?.toFixed(1)}°C • Max: {temperatureData?.maxCell?.toFixed(1)}°C
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Informations capacité */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Informations de capacité
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Capacité restante</Typography>
                <Typography variant="h6">{remainingCapacity.toFixed(1)} Ah</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Capacité totale</Typography>
                <Typography variant="h6">{totalCapacity.toFixed(1)} Ah</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">SOH (État de santé)</Typography>
                <Typography variant="h6">{soh?.toFixed(1) || 'N/A'}%</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Cycles totaux</Typography>
                <Typography variant="h6">{systemData?.cycle || 0}</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Tensions cellules */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tensions des cellules
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Tension max</Typography>
                <Typography variant="h6">{voltageData?.maxCell?.toFixed(3) || 'N/A'}V</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Tension min</Typography>
                <Typography variant="h6">{voltageData?.minCell?.toFixed(3) || 'N/A'}V</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">Différence</Typography>
                <Typography variant="h6" color={(voltageData?.maxCell - voltageData?.minCell) > 0.05 ? 'warning.main' : 'success.main'}>
                  {((voltageData?.maxCell || 0) - (voltageData?.minCell || 0)).toFixed(3)}V
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* État des cellules */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Cellules ({cellsData?.cells?.length || 0})
            </Typography>
            <Grid containObject.keys(cellsData?.cellVoltages || {}).length})
            </Typography>
            <Grid container spacing={1}>
              {Object.entries(cellsData?.cellVoltages || {}).map(([cellNum, voltage]) => (
                <Grid item key={cellNum}>
                  <Box
                    sx={{
                      p: 1.5,
                      bgcolor: '#f5f5f5',
                      borderRadius: 1,
                      textAlign: 'center',
                      minWidth: 80,
                      border: '1px solid #e0e0e0',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      #{cellNum}
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {voltage?.toFixed(3)}V
                    </Typography>>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BmsDashboard;
