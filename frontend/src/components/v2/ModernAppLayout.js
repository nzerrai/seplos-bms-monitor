import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useTheme,
  alpha,
  Chip,
  Avatar,
  Divider,
  Badge,
  Tooltip,
  Switch,
  FormControlLabel,
  Slider,
  Paper,
  Collapse,
} from '@mui/material';
import {
  Dashboard,
  GridView,
  Timeline,
  NotificationsActive,
  Settings,
  Analytics,
  Menu,
  ChevronLeft,
  Brightness4,
  Brightness7,
  Refresh,
  BatteryChargingFull,
  Wifi,
  WifiOff,
  ExpandMore,
  ExpandLess,
  Speed,
} from '@mui/icons-material';

// Import des vues
import UnifiedDashboard from './UnifiedDashboard';
import ModernDashboard from './ModernDashboard';
import CellHeatmapView from './CellHeatmapView';
import AdvancedChartsView from './AdvancedChartsView';
import AlarmCenterView from './AlarmCenterView';
import ControlPanelView from './ControlPanelView';
import SystemAnalyticsView from './SystemAnalyticsView';

const drawerWidth = 280;
const collapsedWidth = 72;

/**
 * Layout principal moderne avec navigation latérale
 */
const ModernAppLayout = ({
  snapshot,
  bmsData,
  loading,
  systemStatus,
  connected,
  lastUpdate,
  autoRefresh,
  onAutoRefreshChange,
  refreshInterval,
  onRefreshIntervalChange,
  onManualRefresh,
  isDarkMode,
  onToggleTheme,
}) => {
  const theme = useTheme();
  const [activeView, setActiveView] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [refreshPanelOpen, setRefreshPanelOpen] = useState(false);

  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;

  // Compteur d'alarmes
  const alarmCount = data?.picData?.activeAlarmCount || 0;
  const warningCount = data?.picData?.activeWarningCount || 0;

  // Menu de navigation
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Dashboard,
      description: 'Vue d\'ensemble',
    },
    {
      id: 'cells',
      label: 'Cellules',
      icon: GridView,
      description: 'Heatmap des cellules',
    },
    {
      id: 'charts',
      label: 'Graphiques',
      icon: Timeline,
      description: 'Données temps réel',
    },
    {
      id: 'alarms',
      label: 'Alertes',
      icon: NotificationsActive,
      badge: alarmCount + warningCount,
      description: 'Centre d\'alertes',
    },
    {
      id: 'control',
      label: 'Contrôle',
      icon: Settings,
      description: 'Panneau de contrôle',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: Analytics,
      description: 'Statistiques système',
    },
  ];

  // Rendu de la vue active
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <UnifiedDashboard snapshot={data} loading={loading} systemStatus={systemStatus} />;
      case 'cells':
        return <CellHeatmapView snapshot={data} loading={loading} systemStatus={systemStatus} />;
      case 'charts':
        return <AdvancedChartsView snapshot={data} loading={loading} systemStatus={systemStatus} />;
      case 'alarms':
        return <AlarmCenterView snapshot={data} loading={loading} systemStatus={systemStatus} />;
      case 'control':
        return <ControlPanelView snapshot={data} loading={loading} systemStatus={systemStatus} />;
      case 'analytics':
        return <SystemAnalyticsView snapshot={data} loading={loading} systemStatus={systemStatus} />;
      default:
        return <UnifiedDashboard snapshot={data} loading={loading} systemStatus={systemStatus} />;
    }
  };

  // Format du dernier update
  const formatLastUpdate = () => {
    if (!lastUpdate) return 'N/A';
    // Convert timestamp string to Date if needed
    const updateTime = typeof lastUpdate === 'string' ? new Date(lastUpdate) : lastUpdate;
    const seconds = Math.floor((Date.now() - updateTime.getTime()) / 1000);
    if (seconds < 60) return `Il y a ${seconds}s`;
    return `Il y a ${Math.floor(seconds / 60)}m`;
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Drawer latéral */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerOpen ? drawerWidth : collapsedWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerOpen ? drawerWidth : collapsedWidth,
            boxSizing: 'border-box',
            border: 'none',
            bgcolor: theme.palette.mode === 'dark' ? alpha('#000', 0.4) : alpha('#fff', 0.9),
            backdropFilter: 'blur(20px)',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {/* Logo et titre */}
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: theme.palette.primary.main,
              boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
            }}
          >
            <BatteryChargingFull />
          </Avatar>
          {drawerOpen && (
            <Box>
              <Typography variant="h6" fontWeight="bold" noWrap>
                SEPLOS BMS
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                Monitor V2.0
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ mx: 2, my: 1 }} />

        {/* Navigation */}
        <List sx={{ px: 1, flex: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <Tooltip
                key={item.id}
                title={!drawerOpen ? item.label : ''}
                placement="right"
              >
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => setActiveView(item.id)}
                    sx={{
                      borderRadius: 2,
                      minHeight: 48,
                      justifyContent: drawerOpen ? 'initial' : 'center',
                      px: 2,
                      bgcolor: isActive
                        ? alpha(theme.palette.primary.main, 0.1)
                        : 'transparent',
                      border: isActive
                        ? `1px solid ${alpha(theme.palette.primary.main, 0.3)}`
                        : '1px solid transparent',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: drawerOpen ? 2 : 'auto',
                        justifyContent: 'center',
                        color: isActive
                          ? theme.palette.primary.main
                          : theme.palette.text.secondary,
                      }}
                    >
                      {item.badge ? (
                        <Badge badgeContent={item.badge} color="error" max={99}>
                          <Icon />
                        </Badge>
                      ) : (
                        <Icon />
                      )}
                    </ListItemIcon>
                    {drawerOpen && (
                      <ListItemText
                        primary={item.label}
                        secondary={item.description}
                        primaryTypographyProps={{
                          fontWeight: isActive ? 'bold' : 'normal',
                          color: isActive ? 'primary' : 'textPrimary',
                        }}
                        secondaryTypographyProps={{
                          variant: 'caption',
                          noWrap: true,
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              </Tooltip>
            );
          })}
        </List>

        <Divider sx={{ mx: 2 }} />

        {/* Panneau refresh */}
        {drawerOpen && (
          <Box sx={{ p: 2 }}>
            <ListItemButton
              onClick={() => setRefreshPanelOpen(!refreshPanelOpen)}
              sx={{ borderRadius: 2, mb: 1 }}
            >
              <ListItemIcon>
                <Speed />
              </ListItemIcon>
              <ListItemText primary="Rafraîchissement" />
              {refreshPanelOpen ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>

            <Collapse in={refreshPanelOpen}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.05),
                }}
              >
                <FormControlLabel
                  control={
                    <Switch
                      checked={autoRefresh}
                      onChange={(e) => onAutoRefreshChange?.(e.target.checked)}
                      size="small"
                    />
                  }
                  label="Auto-refresh"
                  sx={{ mb: 1 }}
                />

                <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                  Intervalle: {refreshInterval / 1000}s
                </Typography>
                <Slider
                  value={refreshInterval / 1000}
                  onChange={(e, val) => onRefreshIntervalChange?.(val * 1000)}
                  min={1}
                  max={10}
                  step={1}
                  marks={[
                    { value: 1, label: '1s' },
                    { value: 5, label: '5s' },
                    { value: 10, label: '10s' },
                  ]}
                  disabled={!autoRefresh}
                  size="small"
                  sx={{ mb: 1 }}
                />

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" color="text.secondary">
                    {formatLastUpdate()}
                  </Typography>
                  <IconButton size="small" onClick={onManualRefresh}>
                    <Refresh fontSize="small" />
                  </IconButton>
                </Box>
              </Paper>
            </Collapse>
          </Box>
        )}

        {/* Footer drawer */}
        <Box sx={{ p: 2 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <IconButton onClick={() => setDrawerOpen(!drawerOpen)}>
              {drawerOpen ? <ChevronLeft /> : <Menu />}
            </IconButton>

            {drawerOpen && (
              <IconButton onClick={onToggleTheme}>
                {isDarkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            )}
          </Box>
        </Box>
      </Drawer>

      {/* Contenu principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          overflow: 'auto',
        }}
      >
        {/* Header */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: theme.palette.mode === 'dark' ? alpha('#000', 0.4) : alpha('#fff', 0.9),
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          <Toolbar>
            <Typography variant="h6" color="text.primary" fontWeight="bold" sx={{ flex: 1 }}>
              {menuItems.find((m) => m.id === activeView)?.label || 'Dashboard'}
            </Typography>

            <Box display="flex" alignItems="center" gap={2}>
              {/* Indicateur de connexion */}
              <Chip
                icon={connected ? <Wifi /> : <WifiOff />}
                label={connected ? 'Connecté' : 'Déconnecté'}
                color={connected ? 'success' : 'error'}
                size="small"
                variant="outlined"
              />

              {/* SOC rapide */}
              {data?.systemData?.soc && (
                <Chip
                  icon={<BatteryChargingFull />}
                  label={`SOC: ${data.systemData.soc.toFixed(0)}%`}
                  color="primary"
                  size="small"
                />
              )}

              {/* Alarmes */}
              {alarmCount > 0 && (
                <Chip
                  icon={<NotificationsActive />}
                  label={`${alarmCount} Alarmes`}
                  color="error"
                  size="small"
                  onClick={() => setActiveView('alarms')}
                  sx={{ cursor: 'pointer' }}
                />
              )}

              {/* Device ID */}
              <Typography variant="caption" color="text.secondary">
                {bmsData?.systemData?.deviceId || bmsData?.deviceId || 'SEPLOS-001'}
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Zone de contenu */}
        <Box
          sx={{
            p: { xs: 1, md: 2 },
            bgcolor: 'background.default',
            minHeight: 'calc(100vh - 64px)',
          }}
        >
          {renderActiveView()}
        </Box>
      </Box>
    </Box>
  );
};

export default ModernAppLayout;
