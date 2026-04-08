import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Grid,
  Alert,
  Collapse,
} from '@mui/material';
import {
  Warning,
  Error,
  CheckCircle,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';

const AlarmsWarningsCard = ({ alarms, warnings }) => {
  const [showAllAlarms, setShowAllAlarms] = React.useState(false);
  const [showAllWarnings, setShowAllWarnings] = React.useState(false);

  if (!alarms && !warnings) return null;

  const getActiveAlarms = () => {
    if (!alarms) return [];
    return Object.entries(alarms)
      .filter(([key, value]) => value === true && key !== 'hasActiveAlarms' && key !== 'activeAlarmCount')
      .map(([key]) => key);
  };

  const getActiveWarnings = () => {
    if (!warnings) return [];
    return Object.entries(warnings)
      .filter(([key, value]) => value === true && key !== 'hasActiveWarnings' && key !== 'activeWarningCount')
      .map(([key]) => key);
  };

  const formatAlarmName = (name) => {
    return name
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  const activeAlarms = getActiveAlarms();
  const activeWarnings = getActiveWarnings();
  const hasAlarms = activeAlarms.length > 0;
  const hasWarnings = activeWarnings.length > 0;

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          État du Système
        </Typography>

        {!hasAlarms && !hasWarnings && (
          <Alert severity="success" icon={<CheckCircle />}>
            Aucune alarme ou avertissement actif. Système en bon état.
          </Alert>
        )}

        {/* Alarmes */}
        {hasAlarms && (
          <Box mb={2}>
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
              <Box display="flex" alignItems="center">
                <Error color="error" sx={{ mr: 1 }} />
                <Typography variant="h6" color="error">
                  Alarmes ({activeAlarms.length})
                </Typography>
              </Box>
              <Chip
                label={showAllAlarms ? 'Réduire' : 'Afficher tout'}
                icon={showAllAlarms ? <ExpandLess /> : <ExpandMore />}
                onClick={() => setShowAllAlarms(!showAllAlarms)}
                size="small"
              />
            </Box>

            <Alert severity="error" sx={{ mb: 1 }}>
              Attention: Des alarmes critiques sont actives!
            </Alert>

            <Grid container spacing={1}>
              {activeAlarms.slice(0, showAllAlarms ? activeAlarms.length : 3).map((alarm) => (
                <Grid item xs={12} sm={6} md={4} key={alarm}>
                  <Chip
                    label={formatAlarmName(alarm)}
                    color="error"
                    size="small"
                    sx={{ width: '100%' }}
                  />
                </Grid>
              ))}
            </Grid>

            {activeAlarms.length > 3 && !showAllAlarms && (
              <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                et {activeAlarms.length - 3} autre(s)...
              </Typography>
            )}
          </Box>
        )}

        {/* Avertissements */}
        {hasWarnings && (
          <Box>
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
              <Box display="flex" alignItems="center">
                <Warning color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6" color="warning.dark">
                  Avertissements ({activeWarnings.length})
                </Typography>
              </Box>
              <Chip
                label={showAllWarnings ? 'Réduire' : 'Afficher tout'}
                icon={showAllWarnings ? <ExpandLess /> : <ExpandMore />}
                onClick={() => setShowAllWarnings(!showAllWarnings)}
                size="small"
              />
            </Box>

            <Collapse in={activeWarnings.length > 0}>
              <Grid container spacing={1}>
                {activeWarnings.slice(0, showAllWarnings ? activeWarnings.length : 4).map((warning) => (
                  <Grid item xs={12} sm={6} md={4} key={warning}>
                    <Chip
                      label={formatAlarmName(warning)}
                      color="warning"
                      size="small"
                      sx={{ width: '100%' }}
                    />
                  </Grid>
                ))}
              </Grid>

              {activeWarnings.length > 4 && !showAllWarnings && (
                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                  et {activeWarnings.length - 4} autre(s)...
                </Typography>
              )}
            </Collapse>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AlarmsWarningsCard;
