import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  LinearProgress,
  Chip,
  Card,
  CardContent,
  alpha,
} from '@mui/material';
import {
  BatteryChargingFull,
  Speed,
  Thermostat,
  ElectricBolt,
  BatteryAlert,
  CheckCircle,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import GaugeChart from 'react-gauge-chart';
import { useBmsSnapshot, useBmsSummary } from '../../hooks/useBmsSnapshot';

const StatCard = ({ title, value, unit, icon, color, progress }) => (
  <motion.div
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    <Paper
      sx={{
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(color, 0.05)} 100%)`,
        border: `1px solid ${alpha(color, 0.3)}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              mr: 2,
              p: 1,
              borderRadius: 2,
              bgcolor: alpha(color, 0.2),
              display: 'flex',
            }}
          >
            {icon}
          </Box>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
        </Box>
        <Typography variant="h3" fontWeight="bold" color={color}>
          {value}
          <Typography component="span" variant="h5" color="text.secondary" ml={1}>
            {unit}
          </Typography>
        </Typography>
        {progress !== undefined && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: alpha(color, 0.1),
                '& .MuiLinearProgress-bar': {
                  bgcolor: color,
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        )}
      </Box>
      <Box
        sx={{
          position: 'absolute',
          right: -20,
          bottom: -20,
          opacity: 0.1,
          transform: 'rotate(-15deg)',
          fontSize: '120px',
        }}
      >
        {icon}
      </Box>
    </Paper>
  </motion.div>
);

const CellGrid = ({ cells }) => {
  if (!cells || cells.length === 0) return null;

  const getVoltageColor = (voltage) => {
    if (voltage > 3300) return '#00ff88';
    if (voltage > 3200) return '#ffaa00';
    return '#ff3366';
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={3}>
        Cell Voltages
      </Typography>
      <Grid container spacing={1}>
        {cells.map((cell) => (
          <Grid item xs={3} sm={2} md={1.5} key={cell.cellNumber}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: alpha(getVoltageColor(cell.voltage), 0.1),
                  border: `2px solid ${getVoltageColor(cell.voltage)}`,
                  textAlign: 'center',
                  position: 'relative',
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  #{cell.cellNumber}
                </Typography>
                <Typography variant="body2" fontWeight="bold" color={getVoltageColor(cell.voltage)}>
                  {(cell.voltage / 1000).toFixed(3)}V
                </Typography>
                {cell.isBalancing && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 2,
                      right: 2,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#00d9ff',
                      animation: 'pulse 2s infinite',
                      '@keyframes pulse': {
                        '0%, 100%': { opacity: 1 },
                        '50%': { opacity: 0.3 },
                      },
                    }}
                  />
                )}
              </Box>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

const MainDashboard = ({ onAlarmCountChange }) => {
  const { data: snapshot, loading, error } = useBmsSnapshot('SEPLOS-001');
  const { data: summary } = useBmsSummary('SEPLOS-001');

  useEffect(() => {
    if (snapshot?.picData) {
      const warnings = snapshot.picData.warnings || {};
      const protections = snapshot.picData.protections || {};
      
      const warningCount = Object.values(warnings).filter(v => v === true).length;
      const protectionCount = Object.values(protections).filter(v => v === true).length;
      const alarmCount = warningCount + protectionCount;
      
      onAlarmCountChange?.(alarmCount);
    }
  }, [snapshot, onAlarmCountChange]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <ElectricBolt sx={{ fontSize: 60, color: 'primary.main' }} />
        </motion.div>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">Error: {error}</Typography>
      </Box>
    );
  }

  const capacity = snapshot?.capacity;
  const voltage = snapshot?.voltage;
  const current = snapshot?.current;
  const temperature = snapshot?.temperature;
  const cells = snapshot?.cells?.cells;
  const info = snapshot?.info;

  return (
    <Box>
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Battery Management System
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Device: SEPLOS-001 • {new Date().toLocaleString()}
            </Typography>
          </Box>
          <Chip
            icon={info?.connectionStatus === 'CONNECTED' ? <CheckCircle /> : <BatteryAlert />}
            label={info?.connectionStatus || 'UNKNOWN'}
            color={info?.connectionStatus === 'CONNECTED' ? 'success' : 'error'}
            variant="outlined"
          />
        </Box>
      </motion.div>

      {/* SOC Gauge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Paper sx={{ p: 4, mb: 3, textAlign: 'center' }}>
          <Typography variant="h6" mb={2}>
            State of Charge
          </Typography>
          <Box sx={{ maxWidth: 400, mx: 'auto' }}>
            <GaugeChart
              id="soc-gauge"
              nrOfLevels={20}
              colors={['#ff3366', '#ffaa00', '#00ff88']}
              arcWidth={0.3}
              percent={(capacity?.soc || 0) / 100}
              textColor="#ffffff"
              formatTextValue={() => `${(capacity?.soc || 0).toFixed(1)}%`}
              needleColor="#00d9ff"
              needleBaseColor="#00d9ff"
            />
          </Box>
          <Grid container spacing={2} mt={2}>
            <Grid item xs={4}>
              <Typography variant="body2" color="text.secondary">
                Remaining
              </Typography>
              <Typography variant="h6" color="primary.main">
                {(capacity?.remainingCapacity || 0).toFixed(1)} Ah
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography variant="body2" color="text.secondary">
                Total
              </Typography>
              <Typography variant="h6">
                {(capacity?.totalCapacity || 0).toFixed(1)} Ah
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography variant="body2" color="text.secondary">
                Cycles
              </Typography>
              <Typography variant="h6">
                {capacity?.totalCycles || 0}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Stats Grid */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pack Voltage"
            value={(voltage?.totalVoltage || 0).toFixed(2)}
            unit="V"
            icon={<ElectricBolt sx={{ fontSize: 32, color: '#00d9ff' }} />}
            color="#00d9ff"
            progress={(voltage?.totalVoltage || 0) / 60 * 100}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Current"
            value={(current?.current || 0).toFixed(2)}
            unit="A"
            icon={<Speed sx={{ fontSize: 32, color: '#ff00ff' }} />}
            color="#ff00ff"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Power"
            value={(current?.power || 0).toFixed(2)}
            unit="W"
            icon={<BatteryChargingFull sx={{ fontSize: 32, color: '#00ff88' }} />}
            color="#00ff88"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Temperature"
            value={(temperature?.avgCellTemperature || 0).toFixed(1)}
            unit="°C"
            icon={<Thermostat sx={{ fontSize: 32, color: '#ffaa00' }} />}
            color="#ffaa00"
            progress={(temperature?.avgCellTemperature || 0) / 60 * 100}
          />
        </Grid>
      </Grid>

      {/* Cell Grid */}
      {cells && <CellGrid cells={cells} />}
    </Box>
  );
};

export default MainDashboard;
