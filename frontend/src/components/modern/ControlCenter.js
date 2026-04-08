import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Switch,
  FormControlLabel,
  Button,
  Slider,
  Chip,
  Divider,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  PowerSettingsNew,
  OfflineBolt,
  Settings,
  TrendingUp,
  TrendingDown,
  Refresh,
  PlayArrow,
  Stop,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useBmsSnapshot } from '../../hooks/useBmsSnapshot';

const ControlCard = ({ title, icon, color, children }) => (
  <Paper
    sx={{
      p: 3,
      background: `linear-gradient(135deg, rgba(${color},0.15) 0%, rgba(${color},0.05) 100%)`,
      border: `1px solid rgba(${color},0.3)`,
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Box
        sx={{
          mr: 2,
          p: 1.5,
          borderRadius: 2,
          bgcolor: `rgba(${color},0.2)`,
          display: 'flex',
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" fontWeight="bold">
        {title}
      </Typography>
    </Box>
    {children}
  </Paper>
);

const StatusIndicator = ({ label, active, color }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
    <Typography variant="body2">{label}</Typography>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Box
        sx={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          bgcolor: active ? color : '#333',
          mr: 1,
          boxShadow: active ? `0 0 10px ${color}` : 'none',
          animation: active ? 'pulse 2s infinite' : 'none',
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.5 },
          },
        }}
      />
      <Typography variant="caption" color={active ? color : 'text.secondary'}>
        {active ? 'ON' : 'OFF'}
      </Typography>
    </Box>
  </Box>
);

const ControlCenter = () => {
  const { data: snapshot } = useBmsSnapshot('SEPLOS-001');
  const [localControls, setLocalControls] = useState({
    chargeFET: true,
    dischargeFET: true,
    balancing: false,
    heating: false,
    cooling: false,
  });
  const [currentLimit, setCurrentLimit] = useState(50);
  const [showSuccess, setShowSuccess] = useState(false);

  const functionData = snapshot?.function;
  const currentData = snapshot?.current;
  const settings = snapshot?.settings;

  const handleToggle = (control) => {
    setLocalControls(prev => ({
      ...prev,
      [control]: !prev[control],
    }));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleApply = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Control Center
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time control of BMS functions and parameters
        </Typography>
      </Box>

      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <Alert severity="success" sx={{ mb: 3 }} onClose={() => setShowSuccess(false)}>
            Settings applied successfully!
          </Alert>
        </motion.div>
      )}

      {/* MOSFET Controls */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <ControlCard
              title="MOSFET Control"
              icon={<PowerSettingsNew sx={{ fontSize: 32, color: '#00d9ff' }} />}
              color="0,217,255"
            >
              <Box sx={{ mb: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localControls.chargeFET}
                      onChange={() => handleToggle('chargeFET')}
                      color="primary"
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TrendingUp sx={{ mr: 1, fontSize: 20 }} />
                      <Typography>Charge FET</Typography>
                    </Box>
                  }
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localControls.dischargeFET}
                      onChange={() => handleToggle('dischargeFET')}
                      color="primary"
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TrendingDown sx={{ mr: 1, fontSize: 20 }} />
                      <Typography>Discharge FET</Typography>
                    </Box>
                  }
                />
              </Box>

              <Divider sx={{ my: 2 }} />

              <StatusIndicator
                label="Charge FET Status"
                active={functionData?.chargeFetOn ?? localControls.chargeFET}
                color="#00ff88"
              />
              <StatusIndicator
                label="Discharge FET Status"
                active={functionData?.dischargeFetOn ?? localControls.dischargeFET}
                color="#ff3366"
              />
            </ControlCard>
          </motion.div>
        </Grid>

        {/* Balancing Control */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <ControlCard
              title="Cell Balancing"
              icon={<OfflineBolt sx={{ fontSize: 32, color: '#ff00ff' }} />}
              color="255,0,255"
            >
              <Box sx={{ mb: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localControls.balancing}
                      onChange={() => handleToggle('balancing')}
                      color="secondary"
                    />
                  }
                  label="Enable Balancing"
                />
              </Box>

              <Typography variant="body2" color="text.secondary" mb={1}>
                Balancing Threshold: {settings?.balancingVoltageDifference || 10} mV
              </Typography>

              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2, mt: 2 }}>
                <StatusIndicator
                  label="Balancing Active"
                  active={functionData?.balancingActive ?? localControls.balancing}
                  color="#ff00ff"
                />
                <Typography variant="caption" color="text.secondary">
                  Auto mode: Activates when cell difference exceeds threshold
                </Typography>
              </Box>
            </ControlCard>
          </motion.div>
        </Grid>

        {/* Current Limits */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <ControlCard
              title="Current Limits"
              icon={<Settings sx={{ fontSize: 32, color: '#00ff88' }} />}
              color="0,255,136"
            >
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" gutterBottom>
                  Max Charge Current: {currentLimit} A
                </Typography>
                <Slider
                  value={currentLimit}
                  onChange={(e, value) => setCurrentLimit(value)}
                  min={0}
                  max={100}
                  step={5}
                  marks={[
                    { value: 0, label: '0A' },
                    { value: 50, label: '50A' },
                    { value: 100, label: '100A' },
                  ]}
                  valueLabelDisplay="auto"
                  sx={{
                    color: '#00ff88',
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20,
                    },
                  }}
                />
              </Box>

              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Current Status
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="body2">
                    Charge: {(currentData?.maxChargeCurrent || 0).toFixed(1)} A
                  </Typography>
                  <Typography variant="body2">
                    Discharge: {(currentData?.maxDischargeCurrent || 0).toFixed(1)} A
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleApply}
                startIcon={<Refresh />}
              >
                Apply Settings
              </Button>
            </ControlCard>
          </motion.div>
        </Grid>

        {/* Thermal Management */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <ControlCard
              title="Thermal Management"
              icon={<Settings sx={{ fontSize: 32, color: '#ffaa00' }} />}
              color="255,170,0"
            >
              <Box sx={{ mb: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localControls.heating}
                      onChange={() => handleToggle('heating')}
                      color="warning"
                    />
                  }
                  label="Heating"
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localControls.cooling}
                      onChange={() => handleToggle('cooling')}
                      color="info"
                    />
                  }
                  label="Cooling"
                />
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary" gutterBottom>
                  Temperature Limits
                </Typography>
                <Grid container spacing={1} mt={1}>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      Min: {settings?.lowTempAlarm || -10}°C
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      Max: {settings?.highTempAlarm || 60}°C
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </ControlCard>
          </motion.div>
        </Grid>
      </Grid>

      {/* System Status */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={3}>
          System Status
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Operating Mode
              </Typography>
              <Chip
                label={functionData?.operatingMode || 'NORMAL'}
                color="primary"
                size="large"
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Charge Enabled
              </Typography>
              <Chip
                label={currentData?.chargeEnabled ? 'YES' : 'NO'}
                color={currentData?.chargeEnabled ? 'success' : 'default'}
                size="large"
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Discharge Enabled
              </Typography>
              <Chip
                label={currentData?.dischargeEnabled ? 'YES' : 'NO'}
                color={currentData?.dischargeEnabled ? 'success' : 'default'}
                size="large"
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Current Mode
              </Typography>
              <Chip
                label={currentData?.mode || 'IDLE'}
                color="secondary"
                size="large"
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ControlCenter;
