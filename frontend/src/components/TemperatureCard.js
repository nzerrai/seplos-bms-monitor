import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
} from '@mui/material';
import { Thermostat } from '@mui/icons-material';

const TemperatureCard = ({ temperatures, cellStatistics, snapshot }) => {
  // Support both old array format and new snapshot format
  let tempData = [];
  let tempStats = null;
  
  if (snapshot && snapshot.cellTemperatureData) {
    // New format: cellTemperatures is a Map<Integer, Double>
    tempData = Object.entries(snapshot.cellTemperatureData.cellTemperatures || {}).map(([sensorNumber, value]) => ({
      sensorNumber: parseInt(sensorNumber),
      value: value
    }));
    tempStats = {
      maxTemperature: snapshot.temperatureData?.maxCell,
      minTemperature: snapshot.temperatureData?.minCell,
      maxTemperatureSensor: null, // Not available in new structure
      minTemperatureSensor: null
    };
  } else if (temperatures && temperatures.length > 0) {
    // Old format: array of temperatures
    tempData = temperatures;
    tempStats = cellStatistics;
  }

  if (tempData.length === 0) return null;

  const getTemperatureColor = (temp) => {
    if (temp < 0) return '#2196f3'; // Bleu
    if (temp < 15) return '#4caf50'; // Vert
    if (temp < 30) return '#8bc34a'; // Vert clair
    if (temp < 40) return '#ff9800'; // Orange
    if (temp < 50) return '#f44336'; // Rouge
    return '#d32f2f'; // Rouge foncé
  };

  const getTemperatureStatus = (temp) => {
    if (temp < 0) return { label: 'Très Froid', color: 'info' };
    if (temp < 15) return { label: 'Froid', color: 'primary' };
    if (temp < 30) return { label: 'Normal', color: 'success' };
    if (temp < 40) return { label: 'Chaud', color: 'warning' };
    if (temp < 50) return { label: 'Très Chaud', color: 'error' };
    return { label: 'Critique', color: 'error' };
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          <Thermostat sx={{ mr: 1, verticalAlign: 'middle' }} />
          Températures
        </Typography>

        <Grid container spacing={2}>
          {tempData.map((temp) => {
            const status = getTemperatureStatus(temp.value);
            return (
              <Grid item xs={6} sm={4} md={3} key={temp.sensorNumber}>
                <Box
                  p={2}
                  borderRadius={2}
                  border={2}
                  borderColor={getTemperatureColor(temp.value)}
                  textAlign="center"
                >
                  <Typography variant="caption" color="text.secondary">
                    Capteur {temp.sensorNumber}
                  </Typography>
                  <Typography
                    variant="h4"
                    component="div"
                    sx={{ color: getTemperatureColor(temp.value) }}
                  >
                    {temp.value?.toFixed(1)}°C
                  </Typography>
                  <Chip
                    label={status.label}
                    color={status.color}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Grid>
            );
          })}
        </Grid>

        {tempStats && (
          <Box mt={3} p={2} bgcolor="grey.100" borderRadius={2}>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Température Max
                </Typography>
                <Typography variant="h6">
                  {tempStats.maxTemperature?.toFixed(1)}°C
                </Typography>
                {tempStats.maxTemperatureSensor && (
                  <Typography variant="caption" color="text.secondary">
                    (Capteur {tempStats.maxTemperatureSensor})
                  </Typography>
                )}
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Température Min
                </Typography>
                <Typography variant="h6">
                  {tempStats.minTemperature?.toFixed(1)}°C
                </Typography>
                {tempStats.minTemperatureSensor && (
                  <Typography variant="caption" color="text.secondary">
                    (Capteur {tempStats.minTemperatureSensor})
                  </Typography>
                )}
              </Grid>
              <Grid item xs={4}>
                <Typography variant="caption" color="text.secondary">
                  Température Moyenne
                </Typography>
                <Typography variant="h6">
                  {tempStats.avgTemperature?.toFixed(1) || 
                   snapshot?.temperatureData?.averageCell?.toFixed(1) || 'N/A'}°C
                </Typography>
                {tempStats.temperatureDifference && (
                  <Typography variant="caption" color="text.secondary">
                    (Δ {tempStats.temperatureDifference?.toFixed(1)}°C)
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default TemperatureCard;
