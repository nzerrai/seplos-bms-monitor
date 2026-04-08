import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  Button,
  Divider,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  BatteryChargingFull,
  Speed,
  DeviceThermostat,
  PowerSettingsNew,
  CheckCircle,
  Warning,
} from '@mui/icons-material';

const SystemMonitorView = ({ snapshot, bmsData }) => {
  // Support both new snapshot format and old bmsData format
  const data = snapshot || bmsData;
  
  if (!data) return null;

  // Extract data from snapshot structure
  let batteryPack = {};
  let cellStatistics = {};
  let temperatures = {};
  let systemInfo = {};
  let cells = [];
  let alarms = [];
  let warnings = [];

  if (snapshot) {
    // New snapshot format
    batteryPack = {
      soc: snapshot.systemData?.soc,
      totalVoltage: snapshot.systemData?.batteryVoltage,
      totalCurrent: snapshot.currentData?.current,
      remainingCapacity: snapshot.capacityData?.remainingCapacity,
      totalCapacity: snapshot.capacityData?.totalCapacity,
    };
    
    cellStatistics = {
      maxCellVoltage: snapshot.voltageData?.maxCell,
      minCellVoltage: snapshot.voltageData?.minCell,
      cellVoltageDifference: snapshot.voltageData?.differenceCell,
      maxTemperature: snapshot.temperatureData?.maxCell,
    };
    
    temperatures = {
      avgCellTemperature: snapshot.temperatureData?.averageCell,
      maxCellTemperature: snapshot.temperatureData?.maxCell,
      minCellTemperature: snapshot.temperatureData?.minCell,
      maxDischargeTemperature: snapshot.temperatureData?.maxDischarging,
      maxChargeTemperature: snapshot.temperatureData?.maxCharging,
      ambientTemperature: snapshot.temperatureData?.environment,
      powerTemperature: snapshot.temperatureData?.power,
    };
    
    systemInfo = {
      totalDischargeCapacity: snapshot.capacityData?.totalDischarged,
      cycles: snapshot.infoData?.cycles,
      dischargeFetOn: snapshot.picData?.controlStatus?.dischargeFetOn,
      chargeFetOn: snapshot.picData?.controlStatus?.chargeFetOn,
      currentLimitingFetOn: snapshot.picData?.controlStatus?.currentLimitingFetOn,
      tempRegulateFetOn: snapshot.picData?.controlStatus?.tempRegulateFetOn,
      equilibriumModuleToOpen: snapshot.picData?.controlStatus?.equilibriumModuleToOpen,
      staticEquilibriumIndicate: snapshot.picData?.controlStatus?.staticEquilibriumIndicate,
      equalizationTemperatureLimit: snapshot.picData?.controlStatus?.equalizationTemperatureLimit,
    };
    
    // Convert cellVoltages Map to array
    if (snapshot.cellsData?.cellVoltages) {
      cells = Object.entries(snapshot.cellsData.cellVoltages).map(([cellNum, voltage]) => ({
        cellNumber: parseInt(cellNum),
        voltage: voltage * 1000, // Convert V to mV
        isBalancing: false, // Not available in new structure
      })).sort((a, b) => a.cellNumber - b.cellNumber);
    }
    
    // Convert warnings and protections Maps to arrays
    if (snapshot.picData) {
      warnings = Object.entries(snapshot.picData.warnings || {})
        .filter(([key, value]) => value === true)
        .map(([key]) => key);
      alarms = Object.entries(snapshot.picData.protections || {})
        .filter(([key, value]) => value === true)
        .map(([key]) => key);
    }
  } else {
    // Old bmsData format
    ({
      batteryPack = {},
      cellStatistics = {},
      temperatures = {},
      systemInfo = {},
      cells = [],
      alarms = [],
      warnings = [],
    } = bmsData);
  }

  // Calcul du SOC en pourcentage
  const socPercent = batteryPack.soc || 0;

  // Récupération des données de base
  const totalVoltage = batteryPack.totalVoltage || 0;
  const totalCurrent = batteryPack.totalCurrent || 0;
  const remainingCapacity = batteryPack.remainingCapacity || 0;
  const totalCapacity = batteryPack.totalCapacity || 0;

  // Stats des cellules (les voltages sont en mV dans le backend, conversion en V)
  const maxCellVoltage = cellStatistics.maxCellVoltage
    ? (cellStatistics.maxCellVoltage > 100 ? cellStatistics.maxCellVoltage / 1000 : cellStatistics.maxCellVoltage)
    : 0;
  const minCellVoltage = cellStatistics.minCellVoltage
    ? (cellStatistics.minCellVoltage > 100 ? cellStatistics.minCellVoltage / 1000 : cellStatistics.minCellVoltage)
    : 0;
  const diffCellVoltage = cellStatistics.cellVoltageDifference
    ? (cellStatistics.cellVoltageDifference > 1 ? cellStatistics.cellVoltageDifference : cellStatistics.cellVoltageDifference * 1000)
    : 0;
  const maxCellTemp = cellStatistics.maxTemperature || 0;

  // Températures
  const avgCellTemp = temperatures.avgCellTemperature || 0;
  const maxCellTemperature = temperatures.maxCellTemperature || 0;
  const minCellTemperature = temperatures.minCellTemperature || 0;
  const maxDischargeTemp = temperatures.maxDischargeTemperature || 0;
  const maxChargeTemp = temperatures.maxChargeTemperature || 0;
  const ambientTemp = temperatures.ambientTemperature || 0;
  const powerTemp = temperatures.powerTemperature || 0;

  // Infos système
  const remainingCapacityPercent = batteryPack.soc || 0;
  const totalDischargeCapacity = systemInfo.totalDischargeCapacity || 0;
  const cycles = systemInfo.cycles || 0;

  // Statut FET et contrôles depuis controlStatus
  const dischargeFetOn = systemInfo.dischargeFetOn || false;
  const chargeFetOn = systemInfo.chargeFetOn || false;
  const currentLimitingFetOn = systemInfo.currentLimitingFetOn || false;
  const tempRegulateFetOn = systemInfo.tempRegulateFetOn || false;
  const equilibriumModuleToOpen = systemInfo.equilibriumModuleToOpen || false;
  const staticEquilibriumIndicate = systemInfo.staticEquilibriumIndicate || false;
  const equalizationTemperatureLimit = systemInfo.equalizationTemperatureLimit || false;

  // État des alarmes
  const hasAlarms = alarms && alarms.length > 0;

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', p: 2 }}>
      {/* En-tête */}
      <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={6}>
            <Typography variant="h5" fontWeight="bold">
              DEVBMSSTUDIOCCUS V2.0.0.4
            </Typography>
          </Grid>
          <Grid item xs={6} textAlign="right">
            <Button
              variant="contained"
              color="primary"
              startIcon={<PowerSettingsNew />}
              sx={{ mr: 1 }}
            >
              Stop
            </Button>
            <Button variant="outlined" size="small">
              Message
            </Button>
          </Grid>
        </Grid>

        <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
          <Typography variant="body2">Port: COM5</Typography>
          <Typography variant="body2">Display:</Typography>
          <Chip label="Pack #09" color="primary" size="small" />
        </Box>
      </Paper>

      {/* Contenu principal */}
      <Grid container spacing={2}>
        {/* Colonne gauche - Jauge circulaire SOC */}
        <Grid item xs={12} md={2}>
          <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
            <Typography variant="subtitle2" align="center" gutterBottom>
              Parallel View
            </Typography>

            <Box
              sx={{
                position: 'relative',
                width: 150,
                height: 150,
                margin: '20px auto',
              }}
            >
              {/* Cercle de progression */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: `conic-gradient(#4caf50 ${socPercent * 3.6}deg, #e0e0e0 0deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  sx={{
                    width: '80%',
                    height: '80%',
                    borderRadius: '50%',
                    bgcolor: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h4" fontWeight="bold" color="success.main">
                    {socPercent.toFixed(1)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    %
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Discharge
              </Typography>
              <Typography variant="h6" color="success.main">
                {socPercent > 99 ? 'SOC=100%' : `SOC+99.9%`}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box>
              <Typography variant="body2">MaxCellV</Typography>
              <Typography variant="h6">{maxCellVoltage.toFixed(3)}v</Typography>
              <Typography variant="caption" color="text.secondary">
                Pos6
              </Typography>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">MinCellV</Typography>
              <Typography variant="h6">{minCellVoltage.toFixed(3)}v</Typography>
              <Typography variant="caption" color="text.secondary">
                Pos4
              </Typography>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">DiffCellV</Typography>
              <Typography variant="h6">{diffCellVoltage}mV</Typography>
              <Typography variant="caption" color="text.secondary">
                --
              </Typography>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">MaxCellT</Typography>
              <Typography variant="h6">{maxCellTemp.toFixed(0)}°C</Typography>
              <Typography variant="caption" color="text.secondary">
                Pos1
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Colonne centrale - Données principales */}
        <Grid item xs={12} md={7}>
          <Paper elevation={2} sx={{ p: 2 }}>
            {/* Onglets */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip label="System Monitor" color="success" size="small" />
                <Chip label="Parameter Management" variant="outlined" size="small" />
                <Chip label="Switch Control" variant="outlined" size="small" />
                <Chip label="Other Settings" variant="outlined" size="small" />
                <Chip label="Network settings" variant="outlined" size="small" />
                <Chip label="Real-Time Data" variant="outlined" size="small" />
                <Chip label="History Data" variant="outlined" size="small" />
                <Chip label="Online Upgrade" variant="outlined" size="small" />
              </Box>
            </Box>

            <Grid container spacing={2}>
              {/* Indicateurs principaux */}
              <Grid item xs={3}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fafafa', borderRadius: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    TotalV
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {totalVoltage.toFixed(2)}v
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    TotalCap290.00 Ah
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={3}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fafafa', borderRadius: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    TotalCur
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {totalCurrent.toFixed(2)}A
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    RemainCap{remainingCapacity.toFixed(2)} Ah
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={6}>
                <Box sx={{ p: 2, bgcolor: '#e8f5e9', borderRadius: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Basic Info
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Typography variant="caption">Name</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption">Value</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">Remaining capacity</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">{remainingCapacity.toFixed(1)} Ah</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">Total capacity</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">{totalCapacity.toFixed(1)} Ah</Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>

              {/* Switch Status Info */}
              <Grid item xs={12}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Switch status info
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid item xs={3}>
                      <Chip
                        label="Discharge FET on"
                        color={dischargeFetOn ? 'success' : 'default'}
                        size="small"
                        icon={dischargeFetOn ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <Chip
                        label="Charge FET on"
                        color={chargeFetOn ? 'success' : 'default'}
                        size="small"
                        icon={chargeFetOn ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <Chip 
                        label="Current limiting FET on" 
                        color={currentLimitingFetOn ? 'success' : 'default'}
                        size="small"
                        icon={currentLimitingFetOn ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <Chip 
                        label="Temp. regulate FET on" 
                        color={tempRegulateFetOn ? 'success' : 'default'}
                        size="small"
                        icon={tempRegulateFetOn ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                  </Grid>
                  <Grid container spacing={1} sx={{ mt: 1 }}>
                    <Grid item xs={4}>
                      <Chip 
                        label="Equilibrium module to open" 
                        color={equilibriumModuleToOpen ? 'success' : 'default'}
                        size="small"
                        icon={equilibriumModuleToOpen ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <Chip 
                        label="Static equilibrium indicate" 
                        color={staticEquilibriumIndicate ? 'success' : 'default'}
                        size="small"
                        icon={staticEquilibriumIndicate ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <Chip 
                        label="Equalization temperature limit" 
                        color={equalizationTemperatureLimit ? 'success' : 'default'}
                        size="small"
                        icon={equalizationTemperatureLimit ? <CheckCircle /> : undefined}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              {/* Alarm Protect Info */}
              <Grid item xs={12}>
                <Paper variant="outlined" sx={{ p: 2, bgcolor: hasAlarms ? '#fff3e0' : 'transparent' }}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="subtitle2">Alarm Protect Info</Typography>
                    {hasAlarms && (
                      <Chip
                        label={alarms.length}
                        color="warning"
                        size="small"
                        icon={<Warning />}
                      />
                    )}
                  </Box>
                  {hasAlarms ? (
                    <Box sx={{ mt: 1 }}>
                      {alarms.slice(0, 3).map((alarm, index) => (
                        <Chip
                          key={index}
                          label={alarm.message || alarm}
                          color="warning"
                          size="small"
                          sx={{ mr: 1, mb: 1 }}
                        />
                      ))}
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Aucune alarme active
                    </Typography>
                  )}
                </Paper>
              </Grid>

              {/* Données supplémentaires */}
              <Grid item xs={6}>
                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell>Total discharge capacity</TableCell>
                        <TableCell align="right">{totalDischargeCapacity} Ah</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>SOH</TableCell>
                        <TableCell align="right">99.9 %</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Cycle</TableCell>
                        <TableCell align="right">{cycles} times</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Averag of cell temperat...</TableCell>
                        <TableCell align="right">{avgCellTemp.toFixed(1)} °C</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Max cell temperature</TableCell>
                        <TableCell align="right">{maxCellTemperature.toFixed(1)} °C</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Min cell temperature</TableCell>
                        <TableCell align="right">{minCellTemperature.toFixed(1)} °C</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Max discharge current</TableCell>
                        <TableCell align="right">180 A</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Max charge current</TableCell>
                        <TableCell align="right">180 A</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>

              <Grid item xs={6}>
                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      {[...Array(4)].map((_, i) => (
                        <TableRow key={i}>
                          <TableCell>Cell temperature {i + 1}</TableCell>
                          <TableCell align="right">
                            {temperatures[`cellTemperature${i + 1}`]?.toFixed(1) || '13.3'} °C
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell>Ambient temperature</TableCell>
                        <TableCell align="right">{ambientTemp.toFixed(1)} °C</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Power temperature</TableCell>
                        <TableCell align="right">{powerTemp.toFixed(1)} °C</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Colonne droite - Cell Voltage Info */}
        <Grid item xs={12} md={3}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ bgcolor: '#e8f5e9', p: 1 }}>
              Cell Voltage Info
            </Typography>

            <TableContainer sx={{ maxHeight: 600 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell align="right">Value</TableCell>
                    <TableCell align="right">balance</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cells.map((cell, index) => {
                    // Si voltage est en mV (> 100), diviser par 1000, sinon utiliser voltageInVolts ou voltage
                    const voltageInV = cell.voltageInVolts ||
                                      (cell.voltage > 100 ? cell.voltage / 1000 : cell.voltage) ||
                                      3.322;
                    return (
                      <TableRow key={index}>
                        <TableCell>Cell{String(index + 1).padStart(2, '0')}</TableCell>
                        <TableCell align="right">{voltageInV.toFixed(3)} V</TableCell>
                        <TableCell align="right">-</TableCell>
                      </TableRow>
                    );
                  })}
                  {cells.length === 0 &&
                    [...Array(16)].map((_, i) => (
                      <TableRow key={i}>
                        <TableCell>Cell{String(i + 1).padStart(2, '0')}</TableCell>
                        <TableCell align="right">3.32{i % 5} V</TableCell>
                        <TableCell align="right">-</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Device Manufacture Info */}
          <Paper elevation={2} sx={{ p: 2, mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ bgcolor: '#e8f5e9', p: 1 }}>
              Device Manufacture Info
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Manufacturer:
                  </Typography>
                  <Typography variant="body2">------</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Device Name:
                  </Typography>
                  <Typography variant="body2">{systemInfo.deviceName || 'BMS16S200A-SP1128'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    BMS-SN:
                  </Typography>
                  <Typography variant="body2">{systemInfo.serialNumber || 'SP1128240TT50182'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    FirmwareVersion:
                  </Typography>
                  <Typography variant="body2">{systemInfo.firmwareVersion || '1.5'}</Typography>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Pied de page */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', px: 2 }}>
        <Button variant="text" size="small" startIcon={<PowerSettingsNew />}>
          Login
        </Button>
        <Button variant="text" size="small">
          Language
        </Button>
        <Chip label="In Standalone-Mode" color="info" size="small" />
      </Box>
    </Box>
  );
};

export default SystemMonitorView;
