import React, { useState } from 'react';
import {
  Box,
  Paper,
  Tabs,
  Tab,
  IconButton,
  Typography,
  Chip,
  Button,
  Tooltip,
} from '@mui/material';
import {
  Dashboard,
  Settings,
  BarChart,
  History,
  NetworkCheck,
  PowerSettingsNew,
  Brightness4,
  Brightness7,
  Wifi,
  WifiOff,
  Message,
} from '@mui/icons-material';

import SystemMonitorView from './SystemMonitorView';
import ParameterManagementView from './ParameterManagementView';
import RealTimeDataView from './RealTimeDataView';
import HistoryDataView from './HistoryDataView';
import NetworkSettingsView from './NetworkSettingsView';
import { useThemeMode } from '../contexts/ThemeContext';

const TabbedSystemView = ({ snapshot }) => {
  const [currentTab, setCurrentTab] = useState(0);
  const { mode, toggleTheme } = useThemeMode();
  const connected = !!snapshot;

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const tabs = [
    { label: 'System Monitor', icon: <Dashboard />, component: SystemMonitorView },
    { label: 'Parameter Management', icon: <Settings />, component: ParameterManagementView },
    { label: 'Real-Time Data', icon: <BarChart />, component: RealTimeDataView },
    { label: 'History Data', icon: <History />, component: HistoryDataView },
    { label: 'Network Settings', icon: <NetworkCheck />, component: NetworkSettingsView },
  ];

  const CurrentComponent = tabs[currentTab].component;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* En-tête global */}
      <Paper elevation={3} sx={{ borderRadius: 0 }}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                SEPLOS BMS MONITOR V2.0
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Battery Management System - Real-time Monitoring & Control
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Chip
                icon={connected ? <Wifi /> : <WifiOff />}
                label={connected ? 'Connected' : 'Disconnected'}
                color={connected ? 'success' : 'error'}
                size="small"
              />
              {snapshot && (
                <Typography variant="caption" color="text.secondary">
                  Device: {snapshot.deviceId}
                </Typography>
              )}
              <Tooltip title={mode === 'light' ? 'Dark Mode' : 'Light Mode'}>
                <IconButton onClick={toggleTheme} color="primary" size="small">
                  {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
                </IconButton>
              </Tooltip>
              <Button
                variant="outlined"
                size="small"
                startIcon={<Message />}
              >
                Message
              </Button>
              <Button
                variant="contained"
                size="small"
                startIcon={<PowerSettingsNew />}
                color="primary"
              >
                Stop
              </Button>
            </Box>
          </Box>

          {/* Barre d'onglets */}
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              '& .MuiTab-root': {
                minHeight: 48,
                textTransform: 'none',
                fontWeight: 500,
              },
            }}
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                label={tab.label}
                icon={tab.icon}
                iconPosition="start"
              />
            ))}
          </Tabs>
        </Box>
      </Paper>

      {/* Contenu de l'onglet actif */}
      <Box sx={{ p: 0 }}>
        <CurrentComponent snapshot={snapshot} connected={connected} />
      </Box>

      {/* Pied de page */}
      <Paper elevation={2} sx={{ p: 2, mt: 2, borderRadius: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Seplos BMS Monitor - Battery Management System
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Typography variant="caption" color="text.secondary">
              MQTT: vzbenslimane.serveuttp.com
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Last update: {snapshot?.timestamp ? new Date(snapshot.timestamp).toLocaleString('fr-FR') : 'N/A'}
            </Typography>
          </Box>
          <Chip
            label="In Standalone-Mode"
            color="info"
            size="small"
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default TabbedSystemView;
