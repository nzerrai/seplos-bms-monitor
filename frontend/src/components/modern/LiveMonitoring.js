import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import { useBmsSnapshot } from '../../hooks/useBmsSnapshot';

const LiveMonitoring = () => {
  const { data: snapshot } = useBmsSnapshot('SEPLOS-001');
  const [chartType, setChartType] = useState('line');
  const [historicalData, setHistoricalData] = useState([]);

  useEffect(() => {
    if (snapshot) {
      const newDataPoint = {
        timestamp: new Date().toLocaleTimeString(),
        voltage: snapshot.voltage?.totalVoltage || 0,
        current: snapshot.current?.current || 0,
        power: snapshot.current?.power || 0,
        soc: snapshot.capacity?.soc || 0,
        temperature: snapshot.temperature?.avgCellTemperature || 0,
      };

      setHistoricalData(prev => {
        const updated = [...prev, newDataPoint];
        return updated.slice(-30); // Garder 30 derniers points
      });
    }
  }, [snapshot]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Paper sx={{ p: 2, bgcolor: 'background.paper', border: '1px solid', borderColor: 'primary.main' }}>
          <Typography variant="body2" color="text.secondary">
            {label}
          </Typography>
          {payload.map((entry, index) => (
            <Typography key={index} variant="body2" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(2)} {entry.unit}
            </Typography>
          ))}
        </Paper>
      );
    }
    return null;
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Live Monitoring
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time data visualization with 30-second history
        </Typography>
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">Chart Type</Typography>
          <ToggleButtonGroup
            value={chartType}
            exclusive
            onChange={(e, newType) => newType && setChartType(newType)}
            size="small"
          >
            <ToggleButton value="line">Line</ToggleButton>
            <ToggleButton value="area">Area</ToggleButton>
            <ToggleButton value="bar">Bar</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Voltage & Current Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h6" mb={2}>
            Voltage & Current
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            {chartType === 'line' && (
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis yAxisId="left" stroke="#00d9ff" />
                <YAxis yAxisId="right" orientation="right" stroke="#ff00ff" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="voltage"
                  stroke="#00d9ff"
                  strokeWidth={2}
                  dot={false}
                  name="Voltage"
                  unit="V"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="current"
                  stroke="#ff00ff"
                  strokeWidth={2}
                  dot={false}
                  name="Current"
                  unit="A"
                />
              </LineChart>
            )}
            {chartType === 'area' && (
              <AreaChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis yAxisId="left" stroke="#00d9ff" />
                <YAxis yAxisId="right" orientation="right" stroke="#ff00ff" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="voltage"
                  fill="#00d9ff"
                  stroke="#00d9ff"
                  fillOpacity={0.3}
                  name="Voltage"
                  unit="V"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="current"
                  fill="#ff00ff"
                  stroke="#ff00ff"
                  fillOpacity={0.3}
                  name="Current"
                  unit="A"
                />
              </AreaChart>
            )}
            {chartType === 'bar' && (
              <BarChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="voltage" fill="#00d9ff" name="Voltage" unit="V" />
                <Bar dataKey="current" fill="#ff00ff" name="Current" unit="A" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </motion.div>
      </Paper>

      <Grid container spacing={3}>
        {/* Power Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              Power
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="power"
                  fill="#00ff88"
                  stroke="#00ff88"
                  fillOpacity={0.5}
                  name="Power"
                  unit="W"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* SOC Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              State of Charge
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis domain={[0, 100]} stroke="#888" />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="soc"
                  fill="#ffaa00"
                  stroke="#ffaa00"
                  fillOpacity={0.5}
                  name="SOC"
                  unit="%"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Temperature Chart */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              Temperature
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#ff3366"
                  strokeWidth={3}
                  dot={{ fill: '#ff3366', r: 4 }}
                  name="Temperature"
                  unit="°C"
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LiveMonitoring;
