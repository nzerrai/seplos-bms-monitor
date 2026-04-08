import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
} from '@mui/material';
import { Info, Settings } from '@mui/icons-material';

const SystemInfoCardV2 = ({ snapshot }) => {
  if (!snapshot || !snapshot.infoData) return null;

  const { systemData, infoData, settingsData } = snapshot;
  
  const formatUptime = (cycles) => {
    // Estimate uptime based on cycles (rough approximation)
    const days = Math.floor(cycles / 2); // Assuming ~2 cycles per day
    const hours = (cycles % 2) * 12;
    return `${days}j ${hours}h`;
  };

  const getHealthColor = (soh) => {
    if (soh >= 90) return 'success';
    if (soh >= 70) return 'info';
    if (soh >= 50) return 'warning';
    return 'error';
  };

  const getHealthLabel = (soh) => {
    if (soh >= 90) return 'EXCELLENT';
    if (soh >= 70) return 'GOOD';
    if (soh >= 50) return 'FAIR';
    return 'POOR';
  };

  const soh = systemData?.soh || 100;
  const healthLabel = getHealthLabel(soh);

  return (
    <Card elevation={3}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" component="div">
            <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
            Informations Système
          </Typography>
          <Chip
            label={healthLabel}
            color={getHealthColor(soh)}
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
                  <Typography variant="body2">{infoData?.model || 'SEPLOS'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    N° Série
                  </Typography>
                  <Typography variant="body2">{infoData?.serialNumber || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Firmware
                  </Typography>
                  <Typography variant="body2">{infoData?.firmwareVersion || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Hardware
                  </Typography>
                  <Typography variant="body2">{infoData?.hardwareVersion || 'N/A'}</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Temps de fonctionnement */}
          <Grid item xs={12} md={6}>
            <Box p={2} bgcolor="primary.light" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom color="primary.dark">
                Temps de Fonctionnement
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Cycles totaux
                  </Typography>
                  <Typography variant="h6">{systemData?.cycle || 0}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Estimation
                  </Typography>
                  <Typography variant="h6">{formatUptime(systemData?.cycle || 0)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    SOH (État de santé)
                  </Typography>
                  <Typography variant="h6">{soh?.toFixed(1)}%</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Configuration */}
          {settingsData && (
            <Grid item xs={12}>
              <Box p={2} bgcolor="warning.light" borderRadius={2}>
                <Typography variant="subtitle2" gutterBottom>
                  <Settings sx={{ mr: 1, verticalAlign: 'middle', fontSize: 18 }} />
                  Configuration
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary">
                      Cellules en série
                    </Typography>
                    <Typography variant="body1">{settingsData.cellsInSeries || 16}</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary">
                      Tension nominale
                    </Typography>
                    <Typography variant="body1">{settingsData.nominalVoltage || 51.2}V</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary">
                      Capacité nominale
                    </Typography>
                    <Typography variant="body1">{settingsData.nominalCapacity || 280}Ah</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary">
                      Chimie
                    </Typography>
                    <Typography variant="body1">{infoData?.chemistry || 'LiFePO4'}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default SystemInfoCardV2;
