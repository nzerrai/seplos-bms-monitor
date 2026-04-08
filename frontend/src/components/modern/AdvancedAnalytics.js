import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Speed,
  BatteryChargingFull,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useBmsSnapshot } from '../../hooks/useBmsSnapshot';

const MetricCard = ({ title, value, unit, trend, trendValue, icon, color }) => (
  <Paper
    sx={{
      p: 3,
      height: '100%',
      background: `linear-gradient(135deg, rgba(${color},0.1) 0%, rgba(${color},0.05) 100%)`,
      border: `1px solid rgba(${color},0.3)`,
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
      <Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h4" fontWeight="bold" mt={1}>
          {value}
          <Typography component="span" variant="body1" color="text.secondary" ml={1}>
            {unit}
          </Typography>
        </Typography>
      </Box>
      <Box sx={{ color: `rgb(${color})` }}>{icon}</Box>
    </Box>
    {trend && (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {trend === 'up' ? (
          <TrendingUp sx={{ color: 'success.main', mr: 0.5 }} />
        ) : (
          <TrendingDown sx={{ color: 'error.main', mr: 0.5 }} />
        )}
        <Typography variant="body2" color={trend === 'up' ? 'success.main' : 'error.main'}>
          {trendValue}
        </Typography>
      </Box>
    )}
  </Paper>
);

const AdvancedAnalytics = () => {
  const { data: snapshot } = useBmsSnapshot('SEPLOS-001');

  const capacity = snapshot?.capacity;
  const cells = snapshot?.cells?.cells || [];
  const temperature = snapshot?.temperature;
  const voltage = snapshot?.voltage;

  // Données pour le radar chart - Health Score
  const healthData = [
    { metric: 'SOH', value: capacity?.soh || 100, fullMark: 100 },
    { metric: 'Cell Balance', value: 85, fullMark: 100 },
    { metric: 'Temperature', value: temperature?.avgCellTemperature < 40 ? 90 : 60, fullMark: 100 },
    { metric: 'Voltage', value: 92, fullMark: 100 },
    { metric: 'Cycles', value: Math.max(0, 100 - (capacity?.totalCycles || 0) / 50), fullMark: 100 },
  ];

  // Données pour le pie chart - Capacity Distribution
  const capacityData = [
    { name: 'Used', value: (capacity?.totalCapacity || 100) - (capacity?.remainingCapacity || 0), color: '#ff3366' },
    { name: 'Available', value: capacity?.remainingCapacity || 0, color: '#00ff88' },
  ];

  // Cell voltage distribution
  const cellVoltageDistribution = cells.reduce((acc, cell) => {
    const voltage = Math.floor(cell.voltage / 100) * 100;
    acc[voltage] = (acc[voltage] || 0) + 1;
    return acc;
  }, {});

  // Statistiques des cellules
  const cellStats = {
    maxVoltage: Math.max(...cells.map(c => c.voltage)),
    minVoltage: Math.min(...cells.map(c => c.voltage)),
    avgVoltage: cells.reduce((sum, c) => sum + c.voltage, 0) / cells.length,
    balancingCount: cells.filter(c => c.isBalancing).length,
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Advanced Analytics
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Comprehensive analysis of battery performance and health
        </Typography>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <MetricCard
              title="State of Health"
              value={capacity?.soh || 100}
              unit="%"
              trend="up"
              trendValue="+2.3%"
              icon={<BatteryChargingFull sx={{ fontSize: 40 }} />}
              color="0,255,136"
            />
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <MetricCard
              title="Total Cycles"
              value={capacity?.totalCycles || 0}
              unit="cycles"
              trend="up"
              trendValue="+12"
              icon={<Speed sx={{ fontSize: 40 }} />}
              color="0,217,255"
            />
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <MetricCard
              title="Energy Charged"
              value={(capacity?.totalEnergyCharged || 0).toFixed(1)}
              unit="kWh"
              icon={<TrendingUp sx={{ fontSize: 40 }} />}
              color="255,0,255"
            />
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <MetricCard
              title="Energy Discharged"
              value={(capacity?.totalEnergyDischarged || 0).toFixed(1)}
              unit="kWh"
              icon={<TrendingDown sx={{ fontSize: 40 }} />}
              color="255,170,0"
            />
          </motion.div>
        </Grid>
      </Grid>

      <Grid container spacing={3} mb={3}>
        {/* Health Radar Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              System Health Score
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={healthData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="metric" stroke="#888" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#888" />
                <Radar
                  name="Health"
                  dataKey="value"
                  stroke="#00d9ff"
                  fill="#00d9ff"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Capacity Pie Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              Capacity Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={capacityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {capacityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Remaining: {(capacity?.remainingCapacity || 0).toFixed(1)} Ah / Total: {(capacity?.totalCapacity || 0).toFixed(1)} Ah
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Cell Statistics */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" mb={3}>
          Cell Statistics
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="body2" color="text.secondary">
              Max Voltage
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="success.main">
              {(cellStats.maxVoltage / 1000).toFixed(3)} V
            </Typography>
            <LinearProgress
              variant="determinate"
              value={90}
              sx={{ mt: 1, height: 8, borderRadius: 4, bgcolor: 'rgba(0,255,136,0.1)' }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="body2" color="text.secondary">
              Min Voltage
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="warning.main">
              {(cellStats.minVoltage / 1000).toFixed(3)} V
            </Typography>
            <LinearProgress
              variant="determinate"
              value={85}
              sx={{ mt: 1, height: 8, borderRadius: 4, bgcolor: 'rgba(255,170,0,0.1)' }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="body2" color="text.secondary">
              Average Voltage
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="primary.main">
              {(cellStats.avgVoltage / 1000).toFixed(3)} V
            </Typography>
            <LinearProgress
              variant="determinate"
              value={87}
              sx={{ mt: 1, height: 8, borderRadius: 4, bgcolor: 'rgba(0,217,255,0.1)' }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="body2" color="text.secondary">
              Balancing Active
            </Typography>
            <Typography variant="h5" fontWeight="bold" color="secondary.main">
              {cellStats.balancingCount} / {cells.length}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={(cellStats.balancingCount / cells.length) * 100}
              sx={{ mt: 1, height: 8, borderRadius: 4, bgcolor: 'rgba(255,0,255,0.1)' }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Performance Indicators */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={3}>
          Performance Indicators
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Efficiency</Typography>
                <Typography variant="body2" fontWeight="bold">95%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={95}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  bgcolor: 'rgba(0,255,136,0.1)',
                  '& .MuiLinearProgress-bar': { bgcolor: '#00ff88', borderRadius: 5 },
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Balance Quality</Typography>
                <Typography variant="body2" fontWeight="bold">88%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={88}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  bgcolor: 'rgba(0,217,255,0.1)',
                  '& .MuiLinearProgress-bar': { bgcolor: '#00d9ff', borderRadius: 5 },
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Thermal Management</Typography>
                <Typography variant="body2" fontWeight="bold">92%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={92}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  bgcolor: 'rgba(255,0,255,0.1)',
                  '& .MuiLinearProgress-bar': { bgcolor: '#ff00ff', borderRadius: 5 },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default AdvancedAnalytics;
