import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Snackbar,
} from '@mui/material';
import { Save, Refresh, Upload, Download } from '@mui/icons-material';

const ParameterManagementView = ({ snapshot, bmsData }) => {
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Paramètres sauvegardés avec succès', severity: 'success' });
  };

  const handleReset = () => {
    setSnackbar({ open: true, message: 'Paramètres réinitialisés', severity: 'info' });
  };

  const parameters = [
    { category: 'Voltage', name: 'Cell Over Voltage Protection', value: '3.65', unit: 'V', min: '3.00', max: '4.00' },
    { category: 'Voltage', name: 'Cell Under Voltage Protection', value: '2.50', unit: 'V', min: '2.00', max: '3.00' },
    { category: 'Voltage', name: 'Pack Over Voltage Protection', value: '58.40', unit: 'V', min: '48.00', max: '64.00' },
    { category: 'Voltage', name: 'Pack Under Voltage Protection', value: '40.00', unit: 'V', min: '32.00', max: '48.00' },
    { category: 'Current', name: 'Charge Over Current Protection', value: '180', unit: 'A', min: '0', max: '300' },
    { category: 'Current', name: 'Discharge Over Current Protection', value: '180', unit: 'A', min: '0', max: '300' },
    { category: 'Temperature', name: 'Charge Over Temperature Protection', value: '55', unit: '°C', min: '40', max: '70' },
    { category: 'Temperature', name: 'Charge Under Temperature Protection', value: '0', unit: '°C', min: '-20', max: '10' },
    { category: 'Temperature', name: 'Discharge Over Temperature Protection', value: '55', unit: '°C', min: '40', max: '70' },
    { category: 'Temperature', name: 'Discharge Under Temperature Protection', value: '-20', unit: '°C', min: '-40', max: '0' },
    { category: 'Balance', name: 'Balance Start Voltage', value: '3.40', unit: 'V', min: '3.00', max: '3.65' },
    { category: 'Balance', name: 'Balance Voltage Difference', value: '0.010', unit: 'V', min: '0.005', max: '0.050' },
  ];

  const groupedParams = parameters.reduce((acc, param) => {
    if (!acc[param.category]) {
      acc[param.category] = [];
    }
    acc[param.category].push(param);
    return acc;
  }, {});

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" fontWeight="bold">
          Parameter Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Download />} size="small">
            Export
          </Button>
          <Button variant="outlined" startIcon={<Upload />} size="small">
            Import
          </Button>
          <Button variant="outlined" startIcon={<Refresh />} onClick={handleReset} size="small">
            Reset
          </Button>
          <Button variant="contained" startIcon={<Save />} onClick={handleSave} size="small">
            Save
          </Button>
        </Box>
      </Box>

      <Alert severity="warning" sx={{ mb: 3 }}>
        Attention: Modifier ces paramètres peut affecter la protection et la durée de vie de la batterie.
        Consultez la documentation avant toute modification.
      </Alert>

      <Grid container spacing={3}>
        {Object.entries(groupedParams).map(([category, params]) => (
          <Grid item xs={12} key={category}>
            <Paper elevation={2} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom color="primary">
                {category} Parameters
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell width="40%">Parameter</TableCell>
                      <TableCell width="20%">Current Value</TableCell>
                      <TableCell width="15%">Min</TableCell>
                      <TableCell width="15%">Max</TableCell>
                      <TableCell width="10%">Unit</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {params.map((param, index) => (
                      <TableRow key={index} hover>
                        <TableCell>{param.name}</TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            variant="outlined"
                            defaultValue={param.value}
                            type="number"
                            inputProps={{
                              min: param.min,
                              max: param.max,
                              step: param.category === 'Voltage' ? '0.01' : '1'
                            }}
                            sx={{ width: '100px' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {param.min}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {param.max}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{param.unit}</Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ParameterManagementView;
