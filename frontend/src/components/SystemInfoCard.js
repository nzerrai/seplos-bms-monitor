import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
} from '@mui/material';
import {
  Info,
  Computer,
  Memory,
  Timer,
} from '@mui/icons-material';

const SystemInfoCard = ({ systemInfo }) => {
  if (!systemInfo) return null;

  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}j ${hours}h ${minutes}m`;
  };

  const getHealthColor = (health) => {
    switch (health) {
      case 'EXCELLENT':
        return 'success';
      case 'GOOD':
        return 'info';
      case 'FAIR':
        return 'warning';
      case 'POOR':
      case 'CRITICAL':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" component="div">
            <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
            Informations Système
          </Typography>
          <Chip
            label={systemInfo.systemHealth}
            color={getHealthColor(systemInfo.systemHealth)}
            size="small"
          />
        </Box>

        <Grid container spacing={2}>
          {/* Informations BMS */}
          <Grid item xs={12} md={6}>
            <Box p={2} bgcolor="grey.100" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom>
                BMS
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Modèle
                  </Typography>
                  <Typography variant="body2">{systemInfo.bmsModel}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    N° Série
                  </Typography>
                  <Typography variant="body2">{systemInfo.serialNumber}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Firmware
                  </Typography>
                  <Typography variant="body2">{systemInfo.firmwareVersion}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Hardware
                  </Typography>
                  <Typography variant="body2">{systemInfo.hardwareVersion}</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Temps de fonctionnement */}
          <Grid item xs={12} md={6}>
            <Box p={2} bgcolor="primary.light" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom color="primary.dark">
                <Timer sx={{ mr: 1, verticalAlign: 'middle', fontSize: 18 }} />
                Temps de Fonctionnement
              </Typography>
              <Typography variant="h6" color="primary.dark">
                {formatUptime(systemInfo.uptimeSeconds)}
              </Typography>
              <Grid container spacing={1} mt={1}>
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary">
                    Total
                  </Typography>
                  <Typography variant="body2">{systemInfo.totalOperatingHours}h</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary">
                    Charge
                  </Typography>
                  <Typography variant="body2">{systemInfo.chargingHours}h</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary">
                    Décharge
                  </Typography>
                  <Typography variant="body2">{systemInfo.dischargingHours}h</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Utilisation ressources */}
          <Grid item xs={12} md={6}>
            <Box p={2} bgcolor="secondary.light" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom color="secondary.dark">
                <Computer sx={{ mr: 1, verticalAlign: 'middle', fontSize: 18 }} />
                Ressources Système
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    CPU
                  </Typography>
                  <Typography variant="h6" color="secondary.dark">
                    {systemInfo.cpuUsage?.toFixed(1)}%
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Mémoire
                  </Typography>
                  <Typography variant="h6" color="secondary.dark">
                    {systemInfo.memoryUsage?.toFixed(1)}%
                  </Typography>
                </Grid>
              </Grid>
              <Box mt={1}>
                <Typography variant="caption" color="text.secondary">
                  Température Interne
                </Typography>
                <Typography variant="body2">
                  {systemInfo.internalTemperature?.toFixed(1)}°C
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Configuration */}
          <Grid item xs={12} md={6}>
            <Box p={2} bgcolor="info.light" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom color="info.dark">
                <Memory sx={{ mr: 1, verticalAlign: 'middle', fontSize: 18 }} />
                Configuration
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Cellules
                  </Typography>
                  <Typography variant="body2">{systemInfo.configuredCellCount}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Capteurs Temp.
                  </Typography>
                  <Typography variant="body2">{systemInfo.configuredTempSensors}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Type Batterie
                  </Typography>
                  <Typography variant="body2">{systemInfo.batteryType}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Protocole
                  </Typography>
                  <Typography variant="body2">{systemInfo.communicationProtocol}</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Compteurs */}
          <Grid item xs={12}>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Démarrages
                </Typography>
                <Typography variant="body1">{systemInfo.bootCount}</Typography>
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Réinitialisations
                </Typography>
                <Typography variant="body1">{systemInfo.resetCount}</Typography>
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Erreurs
                </Typography>
                <Typography variant="body1">{systemInfo.errorCount}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default SystemInfoCard;
