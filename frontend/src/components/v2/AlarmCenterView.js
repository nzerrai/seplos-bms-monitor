import React, { useState, useMemo } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Badge,
  Tabs,
  Tab,
  Card,
  CardContent,
  useTheme,
  alpha,
  IconButton,
  Collapse,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import {
  Warning,
  Error,
  CheckCircle,
  NotificationsActive,
  History,
  ExpandMore,
  ExpandLess,
  BatteryAlert,
  Thermostat,
  ElectricBolt,
  Memory,
  Cable,
  Shield,
  Refresh,
  Security,
} from '@mui/icons-material';

/**
 * Centre d'alertes avec timeline et catégorisation
 */
const AlarmCenterView = ({ snapshot, bmsData }) => {
  const theme = useTheme();
  
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  const [activeTab, setActiveTab] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const { picData, infoData } = data || {};
  const warnings = picData?.warnings || {};
  const protections = picData?.protections || {};

  // Définition des alarmes (warnings) avec leurs métadonnées
  const warningDefinitions = useMemo(
    () => ({
      voltage: {
        label: 'Tension',
        icon: ElectricBolt,
        color: theme.palette.primary.main,
        alarms: [
          { key: 'batteryHighVoltageAlarm', label: 'Alarme haute tension batterie', severity: 'high' },
          { key: 'batteryLowVoltageAlarm', label: 'Alarme basse tension batterie', severity: 'high' },
          { key: 'cellHighVoltageAlarm', label: 'Alarme haute tension cellule', severity: 'high' },
          { key: 'cellLowVoltageAlarm', label: 'Alarme basse tension cellule', severity: 'high' },
          { key: 'cellDiffAlarm', label: 'Alarme différence tension cellules', severity: 'medium' },
        ],
      },
      current: {
        label: 'Courant',
        icon: BatteryAlert,
        color: theme.palette.warning.main,
        alarms: [
          { key: 'chargeCurrentAlarm', label: 'Alarme courant de charge', severity: 'high' },
          { key: 'dischargeCurrentAlarm', label: 'Alarme courant de décharge', severity: 'high' },
        ],
      },
      temperature: {
        label: 'Température',
        icon: Thermostat,
        color: theme.palette.error.main,
        alarms: [
          { key: 'chargeHighTemperatureAlarm', label: 'Alarme surchauffe charge', severity: 'high' },
          { key: 'chargeLowTemperatureAlarm', label: 'Alarme temp. charge basse', severity: 'medium' },
          { key: 'dischargeHighTemperatureAlarm', label: 'Alarme surchauffe décharge', severity: 'high' },
          { key: 'dischargeLowTemperatureAlarm', label: 'Alarme temp. décharge basse', severity: 'medium' },
          { key: 'highAmbientTemperatureAlarm', label: 'Alarme temp. ambiante élevée', severity: 'medium' },
          { key: 'lowAmbientTemperatureAlarm', label: 'Alarme temp. ambiante basse', severity: 'medium' },
          { key: 'highPowerTemperatureAlarm', label: 'Alarme surchauffe puissance', severity: 'high' },
          { key: 'cellTemperatureLowHeating', label: 'Temp. cellule basse - chauffage', severity: 'low' },
        ],
      },
      system: {
        label: 'Système',
        icon: Memory,
        color: theme.palette.secondary.main,
        alarms: [
          { key: 'cellFailureAlarm', label: 'Alarme défaillance cellule', severity: 'critical' },
          { key: 'socAlarm', label: 'Alarme SOC', severity: 'medium' },
          { key: 'staticEquilibriumOvertime', label: 'Équilibre statique prolongé', severity: 'low' },
          { key: 'zeroPointUncalibrated', label: 'Point zéro non calibré', severity: 'medium' },
        ],
      },
    }),
    [theme]
  );

  // Définition des protections avec leurs métadonnées
  const protectionDefinitions = useMemo(
    () => ({
      voltage: {
        label: 'Protection Tension',
        icon: Shield,
        color: theme.palette.error.main,
        protections: [
          { key: 'batteryOverVoltageProtection', label: 'Protection surtension batterie', severity: 'critical' },
          { key: 'batteryUnderVoltageProtection', label: 'Protection sous-tension batterie', severity: 'critical' },
          { key: 'cellOverVoltageProtection', label: 'Protection surtension cellule', severity: 'critical' },
          { key: 'cellUnderVoltageProtection', label: 'Protection sous-tension cellule', severity: 'critical' },
        ],
      },
      current: {
        label: 'Protection Courant',
        icon: ElectricBolt,
        color: theme.palette.error.main,
        protections: [
          { key: 'chargeOverCurrentProtection', label: 'Protection surintensité charge', severity: 'critical' },
          { key: 'dischargeOverCurrentProtection', label: 'Protection surintensité décharge', severity: 'critical' },
          { key: 'secondaryChargeOverCurrentProtection', label: 'Protection secondaire charge', severity: 'critical' },
          { key: 'secondaryDischargeOverCurrentProtection', label: 'Protection secondaire décharge', severity: 'critical' },
          { key: 'secondaryChargeOverCurrentLock', label: 'Verrouillage charge secondaire', severity: 'critical' },
          { key: 'secondaryDischargeOverCurrentLock', label: 'Verrouillage décharge secondaire', severity: 'critical' },
          { key: 'outputShortCircuitProtection', label: 'Protection court-circuit sortie', severity: 'critical' },
          { key: 'outputShortCircuitLock', label: 'Verrouillage court-circuit', severity: 'critical' },
          { key: 'inverseCurrentProtection', label: 'Protection courant inversé', severity: 'critical' },
        ],
      },
      temperature: {
        label: 'Protection Température',
        icon: Thermostat,
        color: theme.palette.error.main,
        protections: [
          { key: 'chargeOverTemperatureProtection', label: 'Protection surchauffe charge', severity: 'critical' },
          { key: 'chargeUnderTemperatureProtection', label: 'Protection temp. charge basse', severity: 'high' },
          { key: 'dischargeOverTemperatureProtection', label: 'Protection surchauffe décharge', severity: 'critical' },
          { key: 'dischargeUnderTemperatureProtection', label: 'Protection temp. décharge basse', severity: 'high' },
          { key: 'overAmbientTemperatureProtection', label: 'Protection temp. ambiante élevée', severity: 'high' },
          { key: 'underAmbientTemperatureProtection', label: 'Protection temp. ambiante basse', severity: 'high' },
          { key: 'overPowerTemperatureProtection', label: 'Protection surchauffe puissance', severity: 'critical' },
        ],
      },
      hardware: {
        label: 'Protection Matériel',
        icon: Memory,
        color: theme.palette.error.main,
        protections: [
          { key: 'afeFailure', label: 'Défaillance AFE', severity: 'critical' },
          { key: 'ntcFailure', label: 'Défaillance NTC', severity: 'high' },
          { key: 'chargeMosfetsFailure', label: 'Défaillance MOSFET charge', severity: 'critical' },
          { key: 'dischargeMosfetsFailure', label: 'Défaillance MOSFET décharge', severity: 'critical' },
          { key: 'keyFailure', label: 'Défaillance touche', severity: 'medium' },
          { key: 'celldiffFailure', label: 'Défaillance différence cellule', severity: 'high' },
          { key: 'breakLineFailure', label: 'Défaillance ligne rupture', severity: 'critical' },
        ],
      },
      system: {
        label: 'Protection Système',
        icon: Security,
        color: theme.palette.error.main,
        protections: [
          { key: 'socProtection', label: 'Protection SOC', severity: 'high' },
          { key: 'aerosolAlarm', label: 'Alarme aérosol', severity: 'critical' },
        ],
      },
    }),
    [theme]
  );

  // Compter les alarmes/warnings actifs par catégorie
  const alarmStats = useMemo(() => {
    const stats = {
      total: { warnings: 0, protections: 0 },
      byCategory: {},
    };

    if (!warnings || !protections) return stats;

    // Compter les warnings par catégorie
    Object.entries(warningDefinitions).forEach(([category, def]) => {
      const activeWarnings = def.alarms.filter((a) => warnings[a.key] === true);
      stats.byCategory[category] = {
        warnings: activeWarnings.length,
        protections: 0,
        activeWarnings,
        activeProtections: [],
      };
      stats.total.warnings += activeWarnings.length;
    });

    // Compter les protections par catégorie
    Object.entries(protectionDefinitions).forEach(([category, def]) => {
      const activeProtections = def.protections.filter((p) => protections[p.key] === true);
      if (!stats.byCategory[category]) {
        stats.byCategory[category] = {
          warnings: 0,
          protections: 0,
          activeWarnings: [],
          activeProtections: [],
        };
      }
      stats.byCategory[category].protections = activeProtections.length;
      stats.byCategory[category].activeProtections = activeProtections;
      stats.total.protections += activeProtections.length;
    });

    return stats;
  }, [warnings, protections, warningDefinitions, protectionDefinitions]);

  // Obtenir la couleur selon la sévérité
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return theme.palette.error.main;
      case 'high':
        return theme.palette.warning.main;
      case 'medium':
        return theme.palette.info.main;
      case 'low':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };

  // Composant catégorie d'alarmes/protections
  const AlarmCategory = ({ categoryKey, warningDef, protectionDef }) => {
    const CategoryIcon = warningDef?.icon || protectionDef?.icon;
    const categoryLabel = warningDef?.label || protectionDef?.label;
    const categoryColor = warningDef?.color || protectionDef?.color;
    const categoryStats = alarmStats.byCategory[categoryKey];
    const isExpanded = expandedCategory === categoryKey;
    const hasActiveAlarms = (categoryStats?.warnings || 0) > 0 || (categoryStats?.protections || 0) > 0;

    // Combiner warnings et protections pour cette catégorie
    const allItems = [
      ...(warningDef?.alarms || []).map(item => ({ ...item, type: 'warning', source: warnings })),
      ...(protectionDef?.protections || []).map(item => ({ ...item, type: 'protection', source: protections })),
    ];

    return (
      <Paper
        elevation={0}
        sx={{
          mb: 2,
          borderRadius: 2,
          border: `1px solid ${alpha(categoryColor, hasActiveAlarms ? 0.5 : 0.1)}`,
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          ...(hasActiveAlarms && {
            boxShadow: `0 0 20px ${alpha(categoryColor, 0.2)}`,
          }),
        }}
      >
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            bgcolor: hasActiveAlarms ? alpha(categoryColor, 0.05) : 'transparent',
            '&:hover': {
              bgcolor: alpha(categoryColor, 0.08),
            },
          }}
          onClick={() => setExpandedCategory(isExpanded ? null : categoryKey)}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Badge
              badgeContent={(categoryStats?.warnings || 0) + (categoryStats?.protections || 0)}
              color="error"
              max={99}
            >
              <CategoryIcon sx={{ fontSize: 28, color: categoryColor }} />
            </Badge>
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                {categoryLabel}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {allItems.length} éléments surveillés
              </Typography>
            </Box>
          </Box>

          <Box display="flex" alignItems="center" gap={1}>
            {(categoryStats?.warnings || 0) > 0 && (
              <Chip
                label={`${categoryStats.warnings} Warnings`}
                color="warning"
                size="small"
              />
            )}
            {(categoryStats?.protections || 0) > 0 && (
              <Chip
                label={`${categoryStats.protections} Protections`}
                color="error"
                size="small"
              />
            )}
            <IconButton size="small">
              {isExpanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Collapse in={isExpanded}>
          <Divider />
          <List dense sx={{ py: 0 }}>
            {allItems.map((item) => {
              const isActive = item.source?.[item.key] === true;

              return (
                <ListItem
                  key={item.key}
                  sx={{
                    borderLeft: `3px solid ${
                      isActive ? getSeverityColor(item.severity) : 'transparent'
                    }`,
                    bgcolor: isActive ? alpha(getSeverityColor(item.severity), 0.05) : 'transparent',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    {isActive ? (
                      <Error sx={{ color: getSeverityColor(item.severity) }} />
                    ) : (
                      <CheckCircle sx={{ color: theme.palette.success.main }} />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    secondary={
                      <Box display="flex" gap={0.5} alignItems="center">
                        <Chip
                          label={item.severity.toUpperCase()}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '0.65rem',
                            bgcolor: alpha(getSeverityColor(item.severity), 0.1),
                            color: getSeverityColor(item.severity),
                          }}
                        />
                        <Chip
                          label={item.type === 'warning' ? 'WARNING' : 'PROTECTION'}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '0.65rem',
                            bgcolor: alpha(item.type === 'warning' ? theme.palette.warning.main : theme.palette.error.main, 0.1),
                            color: item.type === 'warning' ? theme.palette.warning.main : theme.palette.error.main,
                          }}
                        />
                      </Box>
                    }
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      color: isActive ? getSeverityColor(item.severity) : theme.palette.success.main,
                      fontWeight: isActive ? 'bold' : 'normal',
                    }}
                  >
                    {isActive ? 'ACTIF' : 'OK'}
                  </Typography>
                </ListItem>
              );
            })}
          </List>
        </Collapse>
      </Paper>
    );
  };

  // Vue résumé
  const SummaryView = () => (
    <Grid container spacing={3}>
      {/* Stats cards */}
      <Grid item xs={12} md={4}>
        <Card
          elevation={0}
          sx={{
            background:
              alarmStats.total.warnings > 0
                ? `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.1)} 0%, ${alpha(
                    theme.palette.warning.main,
                    0.05
                  )} 100%)`
                : `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.1)} 0%, ${alpha(
                    theme.palette.success.main,
                    0.05
                  )} 100%)`,
            border: `1px solid ${alpha(
              alarmStats.total.warnings > 0 ? theme.palette.warning.main : theme.palette.success.main,
              0.2
            )}`,
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ textAlign: 'center' }}>
            <Warning
              sx={{
                fontSize: 48,
                color: alarmStats.total.warnings > 0 ? theme.palette.warning.main : theme.palette.success.main,
                mb: 1,
              }}
            />
            <Typography variant="h2" fontWeight="bold">
              {alarmStats.total.warnings}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Warnings Actifs
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card
          elevation={0}
          sx={{
            background:
              alarmStats.total.protections > 0
                ? `linear-gradient(135deg, ${alpha(theme.palette.error.main, 0.1)} 0%, ${alpha(
                    theme.palette.error.main,
                    0.05
                  )} 100%)`
                : `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.1)} 0%, ${alpha(
                    theme.palette.success.main,
                    0.05
                  )} 100%)`,
            border: `1px solid ${alpha(
              alarmStats.total.protections > 0 ? theme.palette.error.main : theme.palette.success.main,
              0.2
            )}`,
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ textAlign: 'center' }}>
            <Error
              sx={{
                fontSize: 48,
                color:
                  alarmStats.total.protections > 0 ? theme.palette.error.main : theme.palette.success.main,
                mb: 1,
              }}
            />
            <Typography variant="h2" fontWeight="bold">
              {alarmStats.total.protections}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Protections Actives
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card
          elevation={0}
          sx={{
            background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.1)} 0%, ${alpha(
              theme.palette.info.main,
              0.05
            )} 100%)`,
            border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ textAlign: 'center' }}>
            <Shield
              sx={{
                fontSize: 48,
                color: theme.palette.info.main,
                mb: 1,
              }}
            />
            <Typography variant="h2" fontWeight="bold">
              {infoData?.status || 'N/A'}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              État Système
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      {/* Dernière alarme */}
      {infoData?.lastAlarmDescription && (
        <Grid item xs={12}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.error.main, 0.05),
              border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
            }}
          >
            <Box display="flex" alignItems="center" gap={2}>
              <History sx={{ color: theme.palette.error.main }} />
              <Box flex={1}>
                <Typography variant="subtitle2" color="error.main">
                  Dernière alarme
                </Typography>
                <Typography variant="body1">{infoData.lastAlarmDescription}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                {infoData.lastAlarmTime
                  ? new Date(infoData.lastAlarmTime).toLocaleString('fr-FR')
                  : 'N/A'}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      )}
    </Grid>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={2}>
            <Badge badgeContent={alarmStats.total.warnings + alarmStats.total.protections} color="error" max={99}>
              <NotificationsActive sx={{ fontSize: 40, color: theme.palette.primary.main }} />
            </Badge>
            <Box>
              <Typography variant="h5" fontWeight="bold">
                Centre d'Alertes
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Surveillance en temps réel - {Object.keys(warnings).length} warnings + {Object.keys(protections).length} protections
              </Typography>
            </Box>
          </Box>

          <Box display="flex" gap={1}>
            <Chip
              icon={<CheckCircle />}
              label={`${
                Object.keys(warnings).length + Object.keys(protections).length -
                alarmStats.total.warnings - alarmStats.total.protections
              } OK`}
              color="success"
              variant="outlined"
            />
          </Box>
        </Box>
      </Paper>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onChange={(e, v) => setActiveTab(v)}
        sx={{ mb: 3 }}
        variant="fullWidth"
      >
        <Tab label="Vue d'ensemble" icon={<Shield />} iconPosition="start" />
        <Tab label="Détails par catégorie" icon={<Warning />} iconPosition="start" />
      </Tabs>

      {activeTab === 0 && <SummaryView />}

      {activeTab === 1 && (
        <Box>
          {/* Render categories that exist in either warnings or protections */}
          {['voltage', 'current', 'temperature', 'hardware', 'system'].map((categoryKey) => {
            const warningDef = warningDefinitions[categoryKey];
            const protectionDef = protectionDefinitions[categoryKey];
            
            // Skip if neither definition exists
            if (!warningDef && !protectionDef) return null;
            
            return (
              <AlarmCategory 
                key={categoryKey} 
                categoryKey={categoryKey} 
                warningDef={warningDef}
                protectionDef={protectionDef}
              />
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default AlarmCenterView;
