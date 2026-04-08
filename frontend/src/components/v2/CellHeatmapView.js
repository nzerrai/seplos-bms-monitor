import React, { useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Tooltip,
  Chip,
  useTheme,
  alpha,
  Divider,
} from '@mui/material';
import {
  BatteryFull,
  Balance,
  TrendingUp,
  TrendingDown,
  Remove,
} from '@mui/icons-material';

/**
 * Vue Heatmap des cellules - Affichage visuel 3D-like des cellules
 * avec gradient de couleurs selon voltage/température
 */
const CellHeatmapView = ({ snapshot, bmsData }) => {
  const theme = useTheme();
  
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;

  // Extraction des données (avec valeurs par défaut)
  const cellsData = data?.cellsData;
  const voltageData = data?.voltageData;
  const cellTemperatureData = data?.cellTemperatureData;
  
  // Convert cellVoltages Map to array of cell objects
  const cells = cellsData?.cellVoltages 
    ? Object.entries(cellsData.cellVoltages).map(([cellNumber, voltage]) => ({
        cellNumber: parseInt(cellNumber),
        voltage: voltage
      })).sort((a, b) => a.cellNumber - b.cellNumber)
    : [];
  
  // Convert cellTemperatures Map to array of sensor objects
  const tempSensors = cellTemperatureData?.cellTemperatures 
    ? Object.entries(cellTemperatureData.cellTemperatures).map(([sensorNumber, value]) => ({
        sensorNumber: parseInt(sensorNumber),
        value: value
      }))
    : [];

  // Calcul des statistiques depuis voltageData
  const stats = useMemo(() => {
    if (!voltageData) return null;

    const max = voltageData.maxCell || 0;
    const min = voltageData.minCell || 0;
    const avg = voltageData.averageCell || 0;
    const diff = max - min;

    return { min, max, avg, diff };
  }, [voltageData]);

  if (!data) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Typography color="text.secondary">Chargement des données cellules...</Typography>
      </Box>
    );
  }

  // Fonction pour obtenir la couleur selon le voltage
  const getVoltageColor = (voltage, min, max) => {
    if (!min || !max || max === min) return theme.palette.success.main;

    const range = max - min;
    const normalized = (voltage - min) / range;

    // Gradient: bleu (bas) -> vert (milieu) -> rouge (haut)
    if (normalized < 0.3) {
      return theme.palette.info.main; // Bleu - bas
    } else if (normalized < 0.7) {
      return theme.palette.success.main; // Vert - normal
    } else {
      return theme.palette.warning.main; // Orange - haut
    }
  };

  // Fonction pour obtenir la couleur de température
  const getTempColor = (temp) => {
    if (temp < 10) return theme.palette.info.main;
    if (temp < 25) return theme.palette.success.main;
    if (temp < 35) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  // Composant Cellule individuelle
  const CellCard = ({ cell, index }) => {
    const voltageV = cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage;
    const color = getVoltageColor(cell.voltage, stats?.min, stats?.max);
    const isBalancing = cell.isBalancing;
    const isMin = cell.voltage === stats?.min;
    const isMax = cell.voltage === stats?.max;

    return (
      <Tooltip
        title={
          <Box>
            <Typography variant="body2">Cellule {cell.cellNumber}</Typography>
            <Typography variant="caption" display="block">
              Voltage: {voltageV.toFixed(3)} V
            </Typography>
            <Typography variant="caption" display="block">
              Résistance: {cell.internalResistance?.toFixed(2) || 'N/A'} mΩ
            </Typography>
            <Typography variant="caption" display="block">
              Capacité: {cell.capacity?.toFixed(0) || 'N/A'} mAh
            </Typography>
            <Typography variant="caption" display="block">
              SOC: {cell.soc?.toFixed(1) || 'N/A'} %
            </Typography>
            {isBalancing && (
              <Chip
                label="Équilibrage actif"
                size="small"
                color="info"
                sx={{ mt: 0.5 }}
              />
            )}
          </Box>
        }
        arrow
        placement="top"
      >
        <Paper
          elevation={isBalancing ? 8 : 2}
          sx={{
            p: 1.5,
            position: 'relative',
            background: `linear-gradient(145deg, ${alpha(color, 0.15)} 0%, ${alpha(
              color,
              0.05
            )} 100%)`,
            border: `2px solid ${isBalancing ? theme.palette.info.main : alpha(color, 0.3)}`,
            borderRadius: 2,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            minHeight: 90,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: `0 8px 24px ${alpha(color, 0.4)}`,
            },
            ...(isBalancing && {
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { boxShadow: `0 0 0 0 ${alpha(theme.palette.info.main, 0.7)}` },
                '70%': { boxShadow: `0 0 0 10px ${alpha(theme.palette.info.main, 0)}` },
                '100%': { boxShadow: `0 0 0 0 ${alpha(theme.palette.info.main, 0)}` },
              },
            }),
          }}
        >
          {/* Badge Min/Max */}
          {(isMin || isMax) && (
            <Box
              sx={{
                position: 'absolute',
                top: 4,
                right: 4,
              }}
            >
              {isMax ? (
                <TrendingUp sx={{ fontSize: 16, color: theme.palette.error.main }} />
              ) : (
                <TrendingDown sx={{ fontSize: 16, color: theme.palette.info.main }} />
              )}
            </Box>
          )}

          {/* Badge Balancing */}
          {isBalancing && (
            <Box
              sx={{
                position: 'absolute',
                top: 4,
                left: 4,
              }}
            >
              <Balance sx={{ fontSize: 14, color: theme.palette.info.main }} />
            </Box>
          )}

          <Typography variant="caption" color="text.secondary" fontWeight="bold">
            C{cell.cellNumber}
          </Typography>
          <Typography variant="h6" fontWeight="bold" color={color}>
            {voltageV.toFixed(3)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            V
          </Typography>

          {/* Barre de SOC */}
          {cell.soc && (
            <Box
              sx={{
                width: '100%',
                height: 4,
                bgcolor: alpha(color, 0.2),
                borderRadius: 1,
                mt: 0.5,
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  width: `${cell.soc}%`,
                  height: '100%',
                  bgcolor: color,
                  borderRadius: 1,
                }}
              />
            </Box>
          )}
        </Paper>
      </Tooltip>
    );
  };

  // Composant Capteur de température
  const TempSensor = ({ sensor }) => {
    const color = getTempColor(sensor.value);

    return (
      <Tooltip title={`Capteur ${sensor.sensorNumber}: ${sensor.value?.toFixed(1)}°C`} arrow>
        <Paper
          elevation={2}
          sx={{
            p: 2,
            background: `linear-gradient(145deg, ${alpha(color, 0.15)} 0%, ${alpha(
              color,
              0.05
            )} 100%)`,
            border: `1px solid ${alpha(color, 0.3)}`,
            borderRadius: 2,
            textAlign: 'center',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
        >
          <Typography variant="caption" color="text.secondary">
            T{sensor.sensorNumber}
          </Typography>
          <Typography variant="h5" fontWeight="bold" color={color}>
            {sensor.value?.toFixed(1)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            °C
          </Typography>
        </Paper>
      </Tooltip>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header Stats */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap={1}>
              <BatteryFull sx={{ fontSize: 32, color: theme.palette.primary.main }} />
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  {cells.length} Cellules
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {cellsData?.chemistry || 'LiFePO4'} -{' '}
                  {cellsData?.numberOfCellsInSeries || 16}S
                  {cellsData?.numberOfCellsInParallel || 1}P
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Box textAlign="center">
              <Typography variant="caption" color="text.secondary">
                MIN
              </Typography>
              <Typography variant="h6" color="info.main" fontWeight="bold">
                {stats ? stats.min.toFixed(3) : '-'} V
              </Typography>
              <Chip
                label={`C${voltageData?.minCellNumber || '-'}`}
                size="small"
                color="info"
                variant="outlined"
              />
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Box textAlign="center">
              <Typography variant="caption" color="text.secondary">
                MAX
              </Typography>
              <Typography variant="h6" color="warning.main" fontWeight="bold">
                {stats ? stats.max.toFixed(3) : '-'} V
              </Typography>
              <Chip
                label={`C${voltageData?.maxCellNumber || '-'}`}
                size="small"
                color="warning"
                variant="outlined"
              />
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Box textAlign="center">
              <Typography variant="caption" color="text.secondary">
                MOYENNE
              </Typography>
              <Typography variant="h6" color="success.main" fontWeight="bold">
                {stats ? stats.avg.toFixed(3) : '-'} V
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Box textAlign="center">
              <Typography variant="caption" color="text.secondary">
                DELTA
              </Typography>
              <Typography
                variant="h6"
                fontWeight="bold"
                color={stats?.diff > 50 ? 'error.main' : 'text.primary'}
              >
                {stats ? (stats.diff * 1000).toFixed(0) : '-'} mV
              </Typography>
              {stats?.diff > 30 && (
                <Chip
                  label="Équilibrage recommandé"
                  size="small"
                  color="warning"
                  sx={{ mt: 0.5 }}
                />
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Grille des cellules */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom display="flex" alignItems="center" gap={1}>
          <BatteryFull color="primary" />
          Voltages des Cellules
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Grid container spacing={1.5}>
          {cells.length > 0 ? (
            cells.map((cell, index) => (
              <Grid item xs={6} sm={4} md={3} lg={1.5} key={cell.cellNumber || index}>
                <CellCard cell={cell} index={index} />
              </Grid>
            ))
          ) : (
            // Données de démonstration si pas de cellules
            [...Array(16)].map((_, index) => (
              <Grid item xs={6} sm={4} md={3} lg={1.5} key={index}>
                <CellCard
                  cell={{
                    cellNumber: index + 1,
                    voltage: 3320 + Math.random() * 10,
                    isBalancing: index === 2 || index === 7,
                    soc: 85 + Math.random() * 15,
                    internalResistance: 0.5 + Math.random() * 0.3,
                    capacity: 280000 + Math.random() * 20000,
                  }}
                  index={index}
                />
              </Grid>
            ))
          )}
        </Grid>

        {/* Légende */}
        <Box display="flex" justifyContent="center" gap={3} mt={3}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.info.main,
              }}
            />
            <Typography variant="caption">Bas</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.success.main,
              }}
            />
            <Typography variant="caption">Normal</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.warning.main,
              }}
            />
            <Typography variant="caption">Haut</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Balance sx={{ fontSize: 16, color: theme.palette.info.main }} />
            <Typography variant="caption">Équilibrage</Typography>
          </Box>
        </Box>
      </Paper>

      {/* Capteurs de température */}
      <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom>
          Capteurs de Température
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Grid container spacing={2}>
          {tempSensors.length > 0 ? (
            tempSensors.map((sensor, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={sensor.sensorNumber || index}>
                <TempSensor sensor={sensor} />
              </Grid>
            ))
          ) : (
            // Données de démonstration
            [...Array(4)].map((_, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={index}>
                <TempSensor
                  sensor={{
                    sensorNumber: index + 1,
                    value: 22 + Math.random() * 8,
                  }}
                />
              </Grid>
            ))
          )}
        </Grid>

        {/* Légende températures */}
        <Box display="flex" justifyContent="center" gap={3} mt={3}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.info.main,
              }}
            />
            <Typography variant="caption">&lt;10°C</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.success.main,
              }}
            />
            <Typography variant="caption">10-25°C</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.warning.main,
              }}
            />
            <Typography variant="caption">25-35°C</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 1,
                bgcolor: theme.palette.error.main,
              }}
            />
            <Typography variant="caption">&gt;35°C</Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default CellHeatmapView;
