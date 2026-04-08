import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Box, CircularProgress, Alert, Button, Paper, Container } from '@mui/material';
import { Dashboard, ViewCarousel, RocketLaunch } from '@mui/icons-material';

import { ThemeProvider, useThemeMode } from './contexts/ThemeContext';
import { useBmsSnapshot } from './hooks/useBmsSnapshot';
import TabbedSystemView from './components/TabbedSystemView';
import RefreshControl from './components/RefreshControl';

// Import de la nouvelle interface V2
import { ModernAppLayout } from './components/v2';

// Import des vues originales - maintenant mis à jour pour snapshot
import BatteryPackCard from './components/BatteryPackCard';
import CellsChart from './components/CellsChart';
import TemperatureCard from './components/TemperatureCard';
import AlarmsWarningsCard from './components/AlarmsWarningsCard.v2';
import SystemInfoCard from './components/SystemInfoCard.v2';
import { Grid, Typography, Chip } from '@mui/material';
import { Wifi, WifiOff } from '@mui/icons-material';

// Vue originale (cards)
const OriginalView = ({ snapshot }) => {
  const connected = !!snapshot;
  
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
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
              {snapshot && (
                <>
                  <Typography variant="body2" color="text.secondary">
                    Device: {snapshot.deviceId}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Dernière mise à jour: {new Date(snapshot.timestamp).toLocaleString('fr-FR')}
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        </Paper>

        {snapshot ? (
          <Grid container spacing={3}>
            {/* Pack de batteries */}
            <Grid item xs={12}>
              <BatteryPackCard snapshot={snapshot} />
            </Grid>

            {/* Alarmes et avertissements */}
            <Grid item xs={12}>
              <AlarmsWarningsCard snapshot={snapshot} />
            </Grid>

            {/* Graphique des cellules */}
            <Grid item xs={12}>
              <CellsChart snapshot={snapshot} />
            </Grid>

            {/* Températures */}
            <Grid item xs={12}>
              <TemperatureCard snapshot={snapshot} />
            </Grid>

            {/* Informations système */}
            <Grid item xs={12}>
              <SystemInfoCard snapshot={snapshot} />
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
  );
};

// Menu de navigation
const ViewSelector = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        position: 'fixed',
        top: 20,
        right: 20,
        p: 2,
        zIndex: 1000,
        display: 'flex',
        gap: 1,
        bgcolor: 'background.paper',
      }}
    >
      <Button
        component={Link}
        to="/v2"
        variant="contained"
        size="small"
        color="secondary"
        startIcon={<RocketLaunch />}
      >
        V2 Modern
      </Button>
      <Button
        component={Link}
        to="/cards"
        variant="outlined"
        size="small"
        startIcon={<Dashboard />}
      >
        Cards View
      </Button>
      <Button
        component={Link}
        to="/system"
        variant="outlined"
        size="small"
        startIcon={<ViewCarousel />}
      >
        System View
      </Button>
    </Paper>
  );
};

function AppMain() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(2000); // 2 secondes pour correspondre à MQTT

  const { snapshot, loading, error } = useBmsSnapshot('SEPLOS-001', refreshInterval);
  
  const connected = !!snapshot;
  const lastUpdate = snapshot?.timestamp;

  // Afficher erreur uniquement si c'est une vraie erreur (pas juste "pas de données")
  if (error && !loading) {
    return (
      <ThemeProvider>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          p={4}
        >
          <Alert severity="error" sx={{ maxWidth: 600 }}>
            Erreur lors du chargement des données: {error}
          </Alert>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Nouvelle interface V2 */}
          <Route
            path="/v2/*"
            element={
              <ModernV2Wrapper
                snapshot={snapshot}
                loading={loading}
                connected={connected}
                lastUpdate={lastUpdate}
                autoRefresh={autoRefresh}
                onAutoRefreshChange={setAutoRefresh}
                refreshInterval={refreshInterval}
                onRefreshIntervalChange={setRefreshInterval}
              />
            }
          />
          {/* Anciennes vues avec ViewSelector */}
          <Route
            path="/cards"
            element={
              <>
                <ViewSelector />
                <OriginalView snapshot={snapshot} />
              </>
            }
          />
          <Route
            path="/system"
            element={
              <>
                <ViewSelector />
                <TabbedSystemView snapshot={snapshot} />
              </>
            }
          />
          <Route path="/" element={<Navigate to="/v2" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

// Wrapper pour la V2 qui utilise le contexte du thème
const ModernV2Wrapper = ({
  snapshot,
  loading,
  connected,
  lastUpdate,
  autoRefresh,
  onAutoRefreshChange,
  refreshInterval,
  onRefreshIntervalChange,
}) => {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <ModernAppLayout
      snapshot={snapshot}
      loading={loading}
      connected={connected}
      lastUpdate={lastUpdate}
      autoRefresh={autoRefresh}
      onAutoRefreshChange={onAutoRefreshChange}
      refreshInterval={refreshInterval}
      onRefreshIntervalChange={onRefreshIntervalChange}
      isDarkMode={mode === 'dark'}
      onToggleTheme={toggleTheme}
    />
  );
}

export default AppMain;
