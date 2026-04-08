import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Warning, Error as ErrorIcon, CheckCircle } from '@mui/icons-material';

const AlarmsWarningsCardV2 = ({ snapshot }) => {
  if (!snapshot || !snapshot.picData) return null;

  const { picData } = snapshot;
  
  // Extract warnings and protections from picData (Map<String, Boolean>)
  const warnings = Object.entries(picData.warnings || {})
    .filter(([_, value]) => value === true)
    .map(([key, _]) => key);
    
  const protections = Object.entries(picData.protections || {})
    .filter(([_, value]) => value === true)
    .map(([key, _]) => key);

  const hasAlarms = protections.length > 0;
  const hasWarnings = warnings.length > 0;
  const isOk = !hasAlarms && !hasWarnings;

  // Format alarm/warning names for display
  const formatName = (name) => {
    return name
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .trim()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
    <Card elevation={3}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" component="div">
            {isOk ? <CheckCircle sx={{ mr: 1, verticalAlign: 'middle', color: 'success.main' }} /> : 
             hasAlarms ? <ErrorIcon sx={{ mr: 1, verticalAlign: 'middle', color: 'error.main' }} /> : 
             <Warning sx={{ mr: 1, verticalAlign: 'middle', color: 'warning.main' }} />}
            Alarmes et Avertissements
          </Typography>
          <Box>
            {hasAlarms && (
              <Chip
                label={`${protections.length} Alarme${protections.length > 1 ? 's' : ''}`}
                color="error"
                size="small"
                sx={{ mr: 1 }}
              />
            )}
            {hasWarnings && (
              <Chip
                label={`${warnings.length} Avertissement${warnings.length > 1 ? 's' : ''}`}
                color="warning"
                size="small"
              />
            )}
            {isOk && (
              <Chip
                label="Tout est OK"
                color="success"
                size="small"
              />
            )}
          </Box>
        </Box>

        <Grid container spacing={2}>
          {/* Alarmes (Protections) */}
          {hasAlarms && (
            <Grid item xs={12} md={6}>
              <Alert severity="error" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Alarmes Actives
                </Typography>
                <List dense>
                  {protections.map((alarm, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <ErrorIcon color="error" />
                      </ListItemIcon>
                      <ListItemText primary={formatName(alarm)} />
                    </ListItem>
                  ))}
                </List>
              </Alert>
            </Grid>
          )}

          {/* Avertissements (Warnings) */}
          {hasWarnings && (
            <Grid item xs={12} md={hasAlarms ? 6 : 12}>
              <Alert severity="warning" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Avertissements Actifs
                </Typography>
                <List dense>
                  {warnings.map((warning, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Warning color="warning" />
                      </ListItemIcon>
                      <ListItemText primary={formatName(warning)} />
                    </ListItem>
                  ))}
                </List>
              </Alert>
            </Grid>
          )}

          {/* Message si tout est OK */}
          {isOk && (
            <Grid item xs={12}>
              <Alert severity="success">
                <Typography variant="body1">
                  <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Aucune alarme ou avertissement actif. Le système fonctionne normalement.
                </Typography>
              </Alert>
            </Grid>
          )}

          {/* État du système BMS */}
          <Grid item xs={12}>
            <Box mt={2} p={2} bgcolor="grey.100" borderRadius={2}>
              <Typography variant="subtitle2" gutterBottom>
                État du Système
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Charge
                  </Typography>
                  <Chip
                    label={picData.charge ? 'Activée' : 'Désactivée'}
                    color={picData.charge ? 'success' : 'default'}
                    size="small"
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Décharge
                  </Typography>
                  <Chip
                    label={picData.discharge ? 'Activée' : 'Désactivée'}
                    color={picData.discharge ? 'success' : 'default'}
                    size="small"
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Équilibrage
                  </Typography>
                  <Chip
                    label={picData.balancing ? 'Actif' : 'Inactif'}
                    color={picData.balancing ? 'info' : 'default'}
                    size="small"
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" color="text.secondary">
                    Précharge
                  </Typography>
                  <Chip
                    label={picData.precharge ? 'Active' : 'Inactive'}
                    color={picData.precharge ? 'info' : 'default'}
                    size="small"
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default AlarmsWarningsCardV2;
