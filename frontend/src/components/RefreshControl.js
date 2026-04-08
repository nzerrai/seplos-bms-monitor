import React from 'react';
import {
  Box,
  IconButton,
  Slider,
  Typography,
  Switch,
  FormControlLabel,
  Tooltip,
  Chip,
  Paper,
} from '@mui/material';
import {
  Refresh,
  PlayArrow,
  Pause,
  Schedule,
} from '@mui/icons-material';

/**
 * Composant de contrôle du rafraîchissement automatique
 */
const RefreshControl = ({
  autoRefresh,
  onAutoRefreshChange,
  refreshInterval,
  onRefreshIntervalChange,
  onManualRefresh,
  lastUpdate,
  connected,
}) => {
  // Convertir millisecondes en secondes pour l'affichage
  const intervalInSeconds = refreshInterval / 1000;

  const handleSliderChange = (event, newValue) => {
    // Convertir secondes en millisecondes
    onRefreshIntervalChange(newValue * 1000);
  };

  const formatLastUpdate = () => {
    if (!lastUpdate) return 'Jamais';
    const now = new Date();
    const diff = Math.floor((now - lastUpdate) / 1000); // différence en secondes

    if (diff < 1) return 'À l\'instant';
    if (diff < 60) return `Il y a ${diff}s`;
    const minutes = Math.floor(diff / 60);
    return `Il y a ${minutes}min`;
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        flexWrap: 'wrap',
        bgcolor: 'background.paper',
      }}
    >
      {/* Toggle Auto-refresh */}
      <FormControlLabel
        control={
          <Switch
            checked={autoRefresh}
            onChange={(e) => onAutoRefreshChange(e.target.checked)}
            color="primary"
            icon={<Pause />}
            checkedIcon={<PlayArrow />}
          />
        }
        label={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Schedule fontSize="small" />
            <Typography variant="body2">
              Auto-refresh
            </Typography>
          </Box>
        }
      />

      {/* Slider pour l'intervalle */}
      <Box sx={{ minWidth: 200, flex: 1 }}>
        <Typography variant="caption" color="text.secondary" gutterBottom>
          Intervalle: {intervalInSeconds}s
        </Typography>
        <Slider
          value={intervalInSeconds}
          onChange={handleSliderChange}
          min={1}
          max={10}
          step={1}
          marks={[
            { value: 1, label: '1s' },
            { value: 5, label: '5s' },
            { value: 10, label: '10s' },
          ]}
          disabled={!autoRefresh}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value}s`}
          sx={{ maxWidth: 300 }}
        />
      </Box>

      {/* Bouton refresh manuel */}
      <Tooltip title="Rafraîchir maintenant">
        <IconButton
          onClick={onManualRefresh}
          color="primary"
          size="small"
          sx={{
            border: 1,
            borderColor: 'primary.main',
          }}
        >
          <Refresh />
        </IconButton>
      </Tooltip>

      {/* Statut de connexion */}
      <Chip
        label={connected ? 'Connecté' : 'Déconnecté'}
        color={connected ? 'success' : 'error'}
        size="small"
        variant="outlined"
      />

      {/* Dernière mise à jour */}
      <Chip
        label={formatLastUpdate()}
        size="small"
        variant="outlined"
        icon={<Schedule />}
      />
    </Paper>
  );
};

export default RefreshControl;
