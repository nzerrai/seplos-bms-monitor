import React, { useState } from 'react';
import {
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Badge,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  BubbleChart as BubbleChartIcon,
  ShowChart as ShowChartIcon,
  Warning as WarningIcon,
  Analytics as AnalyticsIcon,
  SettingsRemote as SettingsRemoteIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

import MainDashboard from './components/modern/MainDashboard';
import CellVisualization3D from './components/modern/CellVisualization3D';
import LiveMonitoring from './components/modern/LiveMonitoring';
import AlarmCenter from './components/modern/AlarmCenter';
import AdvancedAnalytics from './components/modern/AdvancedAnalytics';
import ControlCenter from './components/modern/ControlCenter';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00d9ff',
      light: '#5dffff',
      dark: '#00a7cc',
    },
    secondary: {
      main: '#ff00ff',
      light: '#ff5dff',
      dark: '#cc00cc',
    },
    background: {
      default: '#0a0e27',
      paper: '#141b3d',
    },
    success: {
      main: '#00ff88',
    },
    warning: {
      main: '#ffaa00',
    },
    error: {
      main: '#ff3366',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          backdropFilter: 'blur(10px)',
        },
      },
    },
  },
});

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, component: MainDashboard },
  { id: 'cells3d', label: '3D Cells', icon: <BubbleChartIcon />, component: CellVisualization3D },
  { id: 'monitoring', label: 'Live Monitoring', icon: <ShowChartIcon />, component: LiveMonitoring },
  { id: 'alarms', label: 'Alarm Center', icon: <WarningIcon />, component: AlarmCenter },
  { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon />, component: AdvancedAnalytics },
  { id: 'control', label: 'Control Center', icon: <SettingsRemoteIcon />, component: ControlCenter },
];

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [alarmCount, setAlarmCount] = useState(0);

  const CurrentComponent = menuItems.find(item => item.id === currentView)?.component || MainDashboard;

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        {/* AppBar */}
        <AppBar
          position="fixed"
          sx={{
            zIndex: theme => theme.zIndex.drawer + 1,
            background: 'linear-gradient(90deg, rgba(0,217,255,0.1) 0%, rgba(255,0,255,0.1) 100%)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,217,255,0.2)',
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setDrawerOpen(!drawerOpen)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700 }}>
                SEPLOS BMS <span style={{ color: '#00d9ff' }}>PRO</span>
              </Typography>
            </motion.div>
            <Box sx={{ flexGrow: 1 }} />
            <Badge badgeContent={alarmCount} color="error">
              <WarningIcon />
            </Badge>
          </Toolbar>
        </AppBar>

        {/* Drawer */}
        <Drawer
          variant="temporary"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{
            width: 240,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 240,
              boxSizing: 'border-box',
              background: 'rgba(20, 27, 61, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(0,217,255,0.2)',
            },
          }}
        >
          <Toolbar />
          <Box sx={{ overflow: 'auto', mt: 2 }}>
            <List>
              {menuItems.map((item) => (
                <ListItem key={item.id} disablePadding>
                  <ListItemButton
                    selected={currentView === item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setDrawerOpen(false);
                    }}
                    sx={{
                      mx: 1,
                      mb: 0.5,
                      borderRadius: 2,
                      '&.Mui-selected': {
                        background: 'linear-gradient(90deg, rgba(0,217,255,0.2) 0%, rgba(255,0,255,0.2) 100%)',
                        '&:hover': {
                          background: 'linear-gradient(90deg, rgba(0,217,255,0.3) 0%, rgba(255,0,255,0.3) 100%)',
                        },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ color: currentView === item.id ? 'primary.main' : 'inherit' }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            mt: 8,
            overflow: 'auto',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentComponent onAlarmCountChange={setAlarmCount} />
            </motion.div>
          </AnimatePresence>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Alert severity="error">
            Erreur lors du chargement des données: {error}
          </Alert>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'grey.100', minHeight: '100vh', py: 4 }}>
        <Container maxWidth="xl">
          {/* En-tête */}
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h3" component="h1" gutterBottom>
                  Seplos BMS Monitor
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  Surveillance en temps réel du système de gestion de batterie
                </Typography>
              </Box>
              <Box textAlign="right">
                <Chip
                  icon={connected ? <Wifi /> : <WifiOff />}
                  label={connected ? 'Connecté' : 'Déconnecté'}
                  color={connected ? 'success' : 'error'}
                  sx={{ mb: 1 }}
                />
                {bmsData && (
                  <>
                    <Typography variant="body2" color="text.secondary">
                      Device: {bmsData.deviceId}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Dernière mise à jour: {new Date(bmsData.timestamp).toLocaleString('fr-FR')}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Paper>

          {bmsData ? (
            <Grid container spacing={3}>
              {/* Pack de batteries */}
              <Grid item xs={12}>
                <BatteryPackCard
                  batteryPack={bmsData.batteryPack}
                  cellStatistics={bmsData.cellStatistics}
                />
              </Grid>

              {/* Alarmes et avertissements */}
              <Grid item xs={12}>
                <AlarmsWarningsCard
                  alarms={bmsData.alarms}
                  warnings={bmsData.warnings}
                />
              </Grid>

              {/* Graphique des cellules */}
              <Grid item xs={12}>
                <CellsChart cells={bmsData.cells} />
              </Grid>

              {/* Températures */}
              <Grid item xs={12}>
                <TemperatureCard
                  temperatures={bmsData.temperatures}
                  cellStatistics={bmsData.cellStatistics}
                />
              </Grid>

              {/* Informations système */}
              <Grid item xs={12}>
                <SystemInfoCard systemInfo={bmsData.systemInfo} />
              </Grid>
            </Grid>
          ) : (
            <Alert severity="info">
              Aucune donnée disponible. En attente des données du BMS...
            </Alert>
          )}

          {/* Pied de page */}
          <Box mt={4} py={3} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Seplos BMS Monitor - Système de surveillance de batterie
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Connecté au serveur MQTT: vzbenslimane.serveuttp.com
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
