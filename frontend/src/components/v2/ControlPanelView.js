import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Switch,
  Button,
  Chip,
  Card,
  CardContent,
  CardActions,
  Divider,
  Slider,
  useTheme,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  IconButton,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import {
  Power,
  BatteryChargingFull,
  BatterySaver,
  Balance,
  AcUnit,
  Whatshot,
  Settings,
  RestartAlt,
  Warning,
  Lock,
  LockOpen,
  PlayArrow,
  Stop,
  Info,
  TuneRounded,
  ElectricBolt,
  Security,
  ThermostatAuto,
} from '@mui/icons-material';

/**
 * Panneau de contrôle - Gestion des MOSFET, équilibrage, chauffage/refroidissement
 */
const ControlPanelView = ({ snapshot, bmsData }) => {
  const theme = useTheme();
  
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  const [confirmDialog, setConfirmDialog] = useState({ open: false, action: null });
  const [isLocked, setIsLocked] = useState(true);

  const functionData = data?.functionData;
  const settingsData = data?.settingsData;
  const currentData = data?.currentData;
  const controlStatus = data?.picData?.controlStatus;

  // Contrôle switch avec icône
  const ControlSwitch = ({
    label,
    description,
    value,
    onChange,
    icon: Icon,
    color = 'primary',
    disabled = false,
    danger = false,
  }) => (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 2,
        border: `1px solid ${alpha(danger ? theme.palette.error.main : theme.palette[color].main, 0.2)}`,
        bgcolor: value
          ? alpha(danger ? theme.palette.error.main : theme.palette[color].main, 0.05)
          : 'transparent',
        transition: 'all 0.3s ease',
        opacity: disabled || isLocked ? 0.6 : 1,
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: alpha(
                danger ? theme.palette.error.main : theme.palette[color].main,
                value ? 0.2 : 0.1
              ),
            }}
          >
            <Icon
              sx={{
                fontSize: 28,
                color: danger ? theme.palette.error.main : theme.palette[color].main,
              }}
            />
          </Box>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {label}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {description}
            </Typography>
          </Box>
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <Chip
            label={value ? 'ACTIF' : 'INACTIF'}
            size="small"
            color={value ? (danger ? 'error' : 'success') : 'default'}
          />
          <Switch
            checked={value}
            onChange={(e) => {
              if (danger) {
                setConfirmDialog({ open: true, action: { label, onChange, value: e.target.checked } });
              } else {
                onChange(e.target.checked);
              }
            }}
            disabled={disabled || isLocked}
            color={danger ? 'error' : color}
          />
        </Box>
      </Box>
    </Paper>
  );

  // Carte de paramètre avec slider
  const ParameterCard = ({ label, value, unit, min, max, step, icon: Icon, color = 'primary', onSave }) => {
    const [localValue, setLocalValue] = useState(value);

    return (
      <Card elevation={0} sx={{ borderRadius: 2, border: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Icon sx={{ color: theme.palette[color].main }} />
            <Typography variant="subtitle2" fontWeight="bold">
              {label}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            <Slider
              value={localValue}
              onChange={(e, val) => setLocalValue(val)}
              min={min}
              max={max}
              step={step}
              disabled={isLocked}
              valueLabelDisplay="auto"
              sx={{
                color: theme.palette[color].main,
                '& .MuiSlider-thumb': {
                  '&:hover, &.Mui-focusVisible': {
                    boxShadow: `0px 0px 0px 8px ${alpha(theme.palette[color].main, 0.16)}`,
                  },
                },
              }}
            />
            <Typography variant="h6" fontWeight="bold" sx={{ minWidth: 80, textAlign: 'right' }}>
              {localValue} {unit}
            </Typography>
          </Box>

          <Box display="flex" justifyContent="space-between" mt={1}>
            <Typography variant="caption" color="text.secondary">
              Min: {min} {unit}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Max: {max} {unit}
            </Typography>
          </Box>
        </CardContent>
        {!isLocked && localValue !== value && (
          <CardActions sx={{ pt: 0 }}>
            <Button size="small" onClick={() => setLocalValue(value)}>
              Annuler
            </Button>
            <Button size="small" variant="contained" onClick={() => onSave?.(localValue)}>
              Appliquer
            </Button>
          </CardActions>
        )}
      </Card>
    );
  };

  // Bouton d'action
  const ActionButton = ({ label, icon: Icon, color = 'primary', onClick, disabled, variant = 'outlined' }) => (
    <Button
      variant={variant}
      color={color}
      startIcon={<Icon />}
      onClick={onClick}
      disabled={disabled || isLocked}
      fullWidth
      sx={{
        py: 1.5,
        borderRadius: 2,
        ...(variant === 'contained' && {
          boxShadow: `0 4px 14px ${alpha(theme.palette[color].main, 0.4)}`,
        }),
      }}
    >
      {label}
    </Button>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header avec verrouillage */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={2}>
            <Settings sx={{ fontSize: 40, color: theme.palette.primary.main }} />
            <Box>
              <Typography variant="h5" fontWeight="bold">
                Panneau de Contrôle
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Gestion des fonctions BMS et paramètres de protection
              </Typography>
            </Box>
          </Box>

          <Box display="flex" gap={2} alignItems="center">
            {isLocked && (
              <Alert severity="info" sx={{ py: 0 }}>
                Mode lecture seule
              </Alert>
            )}
            <Button
              variant={isLocked ? 'contained' : 'outlined'}
              color={isLocked ? 'primary' : 'success'}
              startIcon={isLocked ? <Lock /> : <LockOpen />}
              onClick={() => setIsLocked(!isLocked)}
              sx={{ borderRadius: 2 }}
            >
              {isLocked ? 'Déverrouiller' : 'Verrouillé'}
            </Button>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Contrôle MOSFET */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Power sx={{ color: theme.palette.primary.main }} />
              <Typography variant="h6" fontWeight="bold">
                Contrôle MOSFET
              </Typography>
            </Box>

            <Box display="flex" flexDirection="column" gap={2}>
              <ControlSwitch
                label="MOSFET Charge"
                description="Active/désactive la charge de la batterie"
                value={controlStatus?.chargeFetOn || false}
                onChange={(val) => console.log('Charge FET:', val)}
                icon={BatteryChargingFull}
                color="success"
              />

              <ControlSwitch
                label="MOSFET Décharge"
                description="Active/désactive la décharge de la batterie"
                value={controlStatus?.dischargeFetOn || false}
                onChange={(val) => console.log('Discharge FET:', val)}
                icon={BatterySaver}
                color="warning"
              />

              <ControlSwitch
                label="Limitation de Courant"
                description="Active la limitation de courant"
                value={controlStatus?.currentLimitingFetOn || false}
                onChange={(val) => console.log('Current Limiting FET:', val)}
                icon={ElectricBolt}
                color="info"
              />

              <ControlSwitch
                label="Régulation Température"
                description="Active la régulation thermique"
                value={controlStatus?.tempRegulateFetOn || false}
                onChange={(val) => console.log('Temp Regulate FET:', val)}
                icon={ThermostatAuto}
                color="secondary"
              />
            </Box>

            {/* Indicateur mode courant */}
            <Paper
              elevation={0}
              sx={{
                p: 2,
                mt: 3,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.info.main, 0.05),
                border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" color="text.secondary">
                  Mode actuel:
                </Typography>
                <Chip
                  label={currentData?.mode || 'IDLE'}
                  color={
                    currentData?.mode === 'CHARGING'
                      ? 'success'
                      : currentData?.mode === 'DISCHARGING'
                      ? 'warning'
                      : 'default'
                  }
                />
              </Box>
            </Paper>
          </Paper>
        </Grid>

        {/* Fonctions actives */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <TuneRounded sx={{ color: theme.palette.secondary.main }} />
              <Typography variant="h6" fontWeight="bold">
                Fonctions Actives
              </Typography>
            </Box>

            <Box display="flex" flexDirection="column" gap={2}>
              <ControlSwitch
                label="Équilibrage"
                description="Équilibrage automatique des cellules"
                value={functionData?.balancingActive || settingsData?.balancingEnabled || false}
                onChange={(val) => console.log('Balancing:', val)}
                icon={Balance}
                color="info"
              />

              <ControlSwitch
                label="Chauffage"
                description="Système de chauffage batterie"
                value={functionData?.heatingActive || false}
                onChange={(val) => console.log('Heating:', val)}
                icon={Whatshot}
                color="error"
              />

              <ControlSwitch
                label="Refroidissement"
                description="Système de refroidissement batterie"
                value={functionData?.coolingActive || false}
                onChange={(val) => console.log('Cooling:', val)}
                icon={AcUnit}
                color="info"
              />
            </Box>

            {/* Équilibrage status */}
            {(functionData?.balancingActive || settingsData?.balancingEnabled) && (
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  mt: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.info.main, 0.05),
                  border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                }}
              >
                <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                  Seuil équilibrage
                </Typography>
                <Box display="flex" gap={2}>
                  <Chip
                    label={`Début: ${settingsData?.balancingStartVoltageDifference || 0} mV`}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={`Stop: ${settingsData?.balancingStopVoltageDifference || 0} mV`}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </Paper>
            )}
          </Paper>
        </Grid>

        {/* Paramètres de protection */}
        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Security sx={{ color: theme.palette.warning.main }} />
              <Typography variant="h6" fontWeight="bold">
                Seuils de Protection
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6} lg={3}>
                <ParameterCard
                  label="Surtension Cellule"
                  value={settingsData?.cellOverVoltageProtection || 3.65}
                  unit="V"
                  min={3.4}
                  max={3.8}
                  step={0.01}
                  icon={ElectricBolt}
                  color="error"
                />
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <ParameterCard
                  label="Sous-tension Cellule"
                  value={settingsData?.cellUnderVoltageProtection || 2.5}
                  unit="V"
                  min={2.0}
                  max={3.0}
                  step={0.01}
                  icon={ElectricBolt}
                  color="warning"
                />
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <ParameterCard
                  label="Sur-courant Charge"
                  value={settingsData?.chargeOverCurrentProtection || 100}
                  unit="A"
                  min={10}
                  max={200}
                  step={5}
                  icon={BatteryChargingFull}
                  color="success"
                />
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <ParameterCard
                  label="Sur-courant Décharge"
                  value={settingsData?.dischargeOverCurrentProtection || 150}
                  unit="A"
                  min={10}
                  max={300}
                  step={5}
                  icon={BatterySaver}
                  color="warning"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Actions d'urgence */}
        <Grid item xs={12}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
              bgcolor: alpha(theme.palette.error.main, 0.02),
            }}
          >
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Warning sx={{ color: theme.palette.error.main }} />
              <Typography variant="h6" fontWeight="bold" color="error">
                Actions d'Urgence
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <ActionButton
                  label="Arrêt d'Urgence"
                  icon={Stop}
                  color="error"
                  variant="contained"
                  onClick={() =>
                    setConfirmDialog({
                      open: true,
                      action: {
                        label: 'Arrêt d\'urgence',
                        description:
                          'Cette action va immédiatement couper toutes les sorties du BMS. Êtes-vous sûr?',
                        onConfirm: () => console.log('Emergency shutdown'),
                        danger: true,
                      },
                    })
                  }
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <ActionButton
                  label="Réinitialiser Alarmes"
                  icon={RestartAlt}
                  color="warning"
                  onClick={() => console.log('Reset alarms')}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <ActionButton
                  label="Forcer Calibration"
                  icon={TuneRounded}
                  color="info"
                  onClick={() => console.log('Force calibration')}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Commandes forcées */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <PlayArrow sx={{ color: theme.palette.primary.main }} />
              <Typography variant="h6" fontWeight="bold">
                Commandes Forcées
              </Typography>
            </Box>

            <Box display="flex" flexDirection="column" gap={2}>
              <ControlSwitch
                label="Forcer Charge"
                description="Force l'activation de la charge même si conditions non remplies"
                value={functionData?.forceChargeEnabled || false}
                onChange={(val) => console.log('Force Charge:', val)}
                icon={BatteryChargingFull}
                color="success"
                danger
              />

              <ControlSwitch
                label="Forcer Décharge"
                description="Force l'activation de la décharge même si conditions non remplies"
                value={functionData?.forceDischargeEnabled || false}
                onChange={(val) => console.log('Force Discharge:', val)}
                icon={BatterySaver}
                color="warning"
                danger
              />
            </Box>

            <Alert severity="warning" sx={{ mt: 2 }}>
              Les commandes forcées outrepassent les protections. Utilisez avec précaution!
            </Alert>
          </Paper>
        </Grid>

        {/* Mode opérationnel */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <Settings sx={{ color: theme.palette.info.main }} />
              <Typography variant="h6" fontWeight="bold">
                Mode Opérationnel
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {['AUTO', 'MANUAL', 'CALIBRATION', 'MAINTENANCE'].map((mode) => (
                <Grid item xs={6} key={mode}>
                  <Button
                    variant={functionData?.operatingMode === mode ? 'contained' : 'outlined'}
                    fullWidth
                    disabled={isLocked}
                    onClick={() => console.log('Set mode:', mode)}
                    sx={{
                      py: 2,
                      borderRadius: 2,
                    }}
                  >
                    {mode}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
              Mode actuel: <strong>{functionData?.operatingMode || 'AUTO'}</strong>
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Dialog de confirmation */}
      <Dialog open={confirmDialog.open} onClose={() => setConfirmDialog({ open: false, action: null })}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Warning color="warning" />
          Confirmation requise
        </DialogTitle>
        <DialogContent>
          <Typography>
            {confirmDialog.action?.description ||
              `Êtes-vous sûr de vouloir modifier "${confirmDialog.action?.label}"?`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog({ open: false, action: null })}>Annuler</Button>
          <Button
            variant="contained"
            color={confirmDialog.action?.danger ? 'error' : 'primary'}
            onClick={() => {
              confirmDialog.action?.onConfirm?.();
              confirmDialog.action?.onChange?.(confirmDialog.action?.value);
              setConfirmDialog({ open: false, action: null });
            }}
          >
            Confirmer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ControlPanelView;
