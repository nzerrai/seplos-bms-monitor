import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  LinearProgress,
  Chip,
} from '@mui/material';
import { Battery90, BatteryChargingFull } from '@mui/icons-material';

const BatteryPackCardV2 = ({ snapshot }) => {
  if (!snapshot) return null;

  // Extract data from new structure
  const { systemData, capacityData, voltageData, currentData, infoData } = snapshot;
  
  const soc = systemData?.soc || 0;
  const soh = systemData?.soh || 0;
  const voltage = systemData?.batteryVoltage || 0;
  const current = systemData?.current || 0;
  const power = voltage * current;
  const remainingCapacity = capacityData?.remaining || 0;
  const totalCapacity = capacityData?.total || 0;
  const cycles = systemData?.cycle || 0;
  const maxChargeCurrent = currentData?.maxCharge || 0;
  const maxDischargeCurrent = currentData?.maxDischarge || 0;
  const chemistry = infoData?.chemistry || 'LiFePO4';
  
  // Cell statistics from voltageData
  const maxCellVoltage = voltageData?.maxCell || 0;
  const minCellVoltage = voltageData?.minCell || 0;
  const avgCellVoltage = voltageData?.averageCell || 0;
  const cellVoltageDifference = maxCellVoltage - minCellVoltage;
  const cellVoltageDifferencePercent = avgCellVoltage > 0 ? (cellVoltageDifference / avgCellVoltage) * 100 : 0;
  
  // Determine charging status
  const chargingStatus = current > 0.1 ? 'CHARGING' : (current < -0.1 ? 'DISCHARGING' : 'IDLE');

  const getSocColor = (soc) => {
    if (soc >= 80) return 'success';
    if (soc >= 50) return 'info';
    if (soc >= 20) return 'warning';
    return 'error';
  };

  const getSohColor = (soh) => {
    if (soh >= 90) return 'success';
    if (soh >= 70) return 'info';
    if (soh >= 50) return 'warning';
    return 'error';
  };

  const getChargingStatusColor = (status) => {
    switch (status) {
      case 'CHARGING':
        return 'success';
      case 'DISCHARGING':
        return 'warning';
      case 'IDLE':
      default:
        return 'default';
    }
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" component="div">
            <BatteryChargingFull sx={{ mr: 1, verticalAlign: 'middle' }} />
            Pack de Batteries
          </Typography>
          <Chip
            label={chargingStatus}
            color={getChargingStatusColor(chargingStatus)}
            size="small"
          />
        </Box>

        <Grid container spacing={2}>
          {/* État de charge */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                État de Charge (SOC)
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Typography variant="h4" component="div">
                  {soc?.toFixed(1)}%
                </Typography>
                <Box flexGrow={1}>
                  <LinearProgress
                    variant="determinate"
                    value={soc}
                    color={getSocColor(soc)}
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* État de santé */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                État de Santé (SOH)
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Typography variant="h4" component="div">
                  {soh?.toFixed(1)}%
                </Typography>
                <Box flexGrow={1}>
                  <LinearProgress
                    variant="determinate"
                    value={soh}
                    color={getSohColor(soh)}
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Tension */}
          <Grid item xs={12} sm={6} md={3}>
            <Box textAlign="center" p={2} bgcolor="primary.light" borderRadius={2}>
              <Typography variant="h5" fontWeight="bold" color="primary.dark">
                {voltage?.toFixed(2)}V
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Tension totale
              </Typography>
            </Box>
          </Grid>

          {/* Courant */}
          <Grid item xs={12} sm={6} md={3}>
            <Box textAlign="center" p={2} bgcolor={current > 0 ? 'success.light' : 'error.light'} borderRadius={2}>
              <Typography variant="h5" fontWeight="bold" color={current > 0 ? 'success.dark' : 'error.dark'}>
                {current > 0 ? '+' : ''}{current?.toFixed(2)}A
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Courant {current > 0 ? 'charge' : 'décharge'}
              </Typography>
            </Box>
          </Grid>

          {/* Puissance */}
          <Grid item xs={12} sm={6} md={3}>
            <Box textAlign="center" p={2} bgcolor="grey.100" borderRadius={2}>
              <Typography variant="h5" fontWeight="bold">
                {power?.toFixed(0)}W
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Puissance
              </Typography>
            </Box>
          </Grid>

          {/* Capacité */}
          <Grid item xs={12} sm={6} md={3}>
            <Box textAlign="center" p={2} bgcolor="info.light" borderRadius={2}>
              <Typography variant="h5" fontWeight="bold" color="info.dark">
                {remainingCapacity?.toFixed(1)}Ah
              </Typography>
              <Typography variant="caption" color="text.secondary">
                / {totalCapacity?.toFixed(1)}Ah
              </Typography>
            </Box>
          </Grid>

          {/* Informations supplémentaires */}
          <Grid item xs={12}>
            <Box mt={1} p={2} bgcolor="grey.50" borderRadius={2}>
              <Grid container spacing={2}>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Cycles Totaux
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">{cycles}</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Charge Max
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">{maxChargeCurrent?.toFixed(1)}A</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Décharge Max
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">{maxDischargeCurrent?.toFixed(1)}A</Typography>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Chimie
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">{chemistry}</Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Statistiques cellules */}
          {voltageData && (
            <Grid item xs={12}>
              <Box mt={1} p={2} bgcolor="warning.light" borderRadius={2}>
                <Typography variant="subtitle2" gutterBottom fontWeight="bold">
                  Statistiques Cellules
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Typography variant="caption" color="text.secondary">
                      Tension Max
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                      {(maxCellVoltage * 1000)?.toFixed(0)}mV
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="caption" color="text.secondary">
                      Tension Min
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                      {(minCellVoltage * 1000)?.toFixed(0)}mV
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="caption" color="text.secondary">
                      Différence
                    </Typography>
                    <Typography variant="body1" fontWeight="bold" color={(cellVoltageDifference * 1000) > 50 ? 'error' : 'success'}>
                      {(cellVoltageDifference * 1000)?.toFixed(0)}mV ({cellVoltageDifferencePercent?.toFixed(2)}%)
                    </Typography>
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

export default BatteryPackCardV2;
