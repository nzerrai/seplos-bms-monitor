import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Snackbar,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import {
  Save,
  Refresh,
  Wifi,
  Cloud,
  Router,
  Security,
  CheckCircle,
  Error as ErrorIcon,
} from '@mui/icons-material';

const NetworkSettingsView = () => {
  const [settings, setSettings] = useState({
    // MQTT Settings
    mqttEnabled: true,
    mqttBroker: 'vzbenslimane.serveuttp.com',
    mqttPort: '1883',
    mqttUsername: 'seplos',
    mqttPassword: '********',
    mqttTopic: 'seplos/bms/data',
    mqttClientId: 'seplos-bms-001',
    mqttQos: '1',
    mqttRetain: false,
    mqttCleanSession: true,

    // WebSocket Settings
    wsEnabled: true,
    wsPort: '8080',
    wsPath: '/ws',

    // API Settings
    apiEnabled: true,
    apiPort: '8080',
    apiBasePath: '/api',
    apiCorsEnabled: true,

    // Network Settings
    staticIp: false,
    ipAddress: '192.168.1.100',
    subnet: '255.255.255.0',
    gateway: '192.168.1.1',
    dns1: '8.8.8.8',
    dns2: '8.8.4.4',
  });

  const [connectionStatus, setConnectionStatus] = useState({
    mqtt: true,
    websocket: true,
    api: true,
    network: true,
  });

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Network settings saved successfully', severity: 'success' });
  };

  const handleTest = (service) => {
    setSnackbar({ open: true, message: `Testing ${service} connection...`, severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: `${service} connection successful`, severity: 'success' });
    }, 2000);
  };

  const StatusCard = ({ title, icon, status, service }) => (
    <Card elevation={2}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {icon}
            <Typography variant="subtitle1" fontWeight="bold">
              {title}
            </Typography>
          </Box>
          <Chip
            icon={status ? <CheckCircle /> : <ErrorIcon />}
            label={status ? 'Connected' : 'Disconnected'}
            color={status ? 'success' : 'error'}
            size="small"
          />
        </Box>
        <Button
          variant="outlined"
          size="small"
          fullWidth
          onClick={() => handleTest(service)}
        >
          Test Connection
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" fontWeight="bold">
          Network Settings
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Refresh />} size="small">
            Reset
          </Button>
          <Button variant="contained" startIcon={<Save />} onClick={handleSave} size="small">
            Save
          </Button>
        </Box>
      </Box>

      {/* Connection Status Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard
            title="MQTT Broker"
            icon={<Cloud color="primary" />}
            status={connectionStatus.mqtt}
            service="MQTT"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard
            title="WebSocket"
            icon={<Wifi color="primary" />}
            status={connectionStatus.websocket}
            service="WebSocket"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard
            title="REST API"
            icon={<Router color="primary" />}
            status={connectionStatus.api}
            service="API"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard
            title="Network"
            icon={<Security color="primary" />}
            status={connectionStatus.network}
            service="Network"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* MQTT Configuration */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" color="primary">
                MQTT Configuration
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.mqttEnabled}
                    onChange={handleChange('mqttEnabled')}
                    color="primary"
                  />
                }
                label="Enable"
              />
            </Box>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="MQTT Broker"
                  value={settings.mqttBroker}
                  onChange={handleChange('mqttBroker')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Port"
                  value={settings.mqttPort}
                  onChange={handleChange('mqttPort')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="QoS"
                  value={settings.mqttQos}
                  onChange={handleChange('mqttQos')}
                  disabled={!settings.mqttEnabled}
                  select
                  SelectProps={{ native: true }}
                >
                  <option value="0">0 - At most once</option>
                  <option value="1">1 - At least once</option>
                  <option value="2">2 - Exactly once</option>
                </TextField>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Username"
                  value={settings.mqttUsername}
                  onChange={handleChange('mqttUsername')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Password"
                  type="password"
                  value={settings.mqttPassword}
                  onChange={handleChange('mqttPassword')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Topic"
                  value={settings.mqttTopic}
                  onChange={handleChange('mqttTopic')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Client ID"
                  value={settings.mqttClientId}
                  onChange={handleChange('mqttClientId')}
                  disabled={!settings.mqttEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.mqttRetain}
                      onChange={handleChange('mqttRetain')}
                      disabled={!settings.mqttEnabled}
                    />
                  }
                  label="Retain Messages"
                />
              </Grid>
              <Grid item xs={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.mqttCleanSession}
                      onChange={handleChange('mqttCleanSession')}
                      disabled={!settings.mqttEnabled}
                    />
                  }
                  label="Clean Session"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* WebSocket Configuration */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" color="primary">
                WebSocket Configuration
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.wsEnabled}
                    onChange={handleChange('wsEnabled')}
                    color="primary"
                  />
                }
                label="Enable"
              />
            </Box>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Port"
                  value={settings.wsPort}
                  onChange={handleChange('wsPort')}
                  disabled={!settings.wsEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Path"
                  value={settings.wsPath}
                  onChange={handleChange('wsPath')}
                  disabled={!settings.wsEnabled}
                />
              </Grid>
            </Grid>

            <Alert severity="info" sx={{ mt: 2 }}>
              WebSocket endpoint: ws://localhost:{settings.wsPort}{settings.wsPath}
            </Alert>
          </Paper>

          {/* API Configuration */}
          <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" color="primary">
                REST API Configuration
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.apiEnabled}
                    onChange={handleChange('apiEnabled')}
                    color="primary"
                  />
                }
                label="Enable"
              />
            </Box>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Port"
                  value={settings.apiPort}
                  onChange={handleChange('apiPort')}
                  disabled={!settings.apiEnabled}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Base Path"
                  value={settings.apiBasePath}
                  onChange={handleChange('apiBasePath')}
                  disabled={!settings.apiEnabled}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.apiCorsEnabled}
                      onChange={handleChange('apiCorsEnabled')}
                      disabled={!settings.apiEnabled}
                    />
                  }
                  label="Enable CORS"
                />
              </Grid>
            </Grid>

            <Alert severity="info" sx={{ mt: 2 }}>
              API endpoint: http://localhost:{settings.apiPort}{settings.apiBasePath}
            </Alert>
          </Paper>
        </Grid>

        {/* Network Configuration */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6" color="primary">
                Network Configuration
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.staticIp}
                    onChange={handleChange('staticIp')}
                    color="primary"
                  />
                }
                label="Static IP"
              />
            </Box>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="IP Address"
                  value={settings.ipAddress}
                  onChange={handleChange('ipAddress')}
                  disabled={!settings.staticIp}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Subnet Mask"
                  value={settings.subnet}
                  onChange={handleChange('subnet')}
                  disabled={!settings.staticIp}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Gateway"
                  value={settings.gateway}
                  onChange={handleChange('gateway')}
                  disabled={!settings.staticIp}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Primary DNS"
                  value={settings.dns1}
                  onChange={handleChange('dns1')}
                  disabled={!settings.staticIp}
                />
              </Grid>
            </Grid>

            {!settings.staticIp && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Network is configured to use DHCP (automatic IP assignment)
              </Alert>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NetworkSettingsView;
