import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const CellsChart = ({ cells, snapshot }) => {
  // Support both old array format and new snapshot format
  let cellsData = [];
  let avgVoltage = 0;
  
  if (snapshot && snapshot.cellsData && snapshot.cellsData.cellVoltages) {
    // New format: cellVoltages is a Map<Integer, Double>
    cellsData = Object.entries(snapshot.cellsData.cellVoltages || {}).map(([cellNum, voltage]) => ({
      name: `Cell ${cellNum}`,
      voltage: voltage * 1000, // Convert to mV
      cellNumber: parseInt(cellNum),
    })).sort((a, b) => a.cellNumber - b.cellNumber);
    
    avgVoltage = snapshot.voltageData?.averageCell ? snapshot.voltageData.averageCell * 1000 : 0;
  } else if (cells && cells.length > 0) {
    // Old format: array of cells
    cellsData = cells.map((cell) => ({
      name: `Cell ${cell.cellNumber}`,
      voltage: cell.voltage,
      balancing: cell.isBalancing ? cell.voltage : null,
    }));
    avgVoltage = cells.reduce((sum, cell) => sum + cell.voltage, 0) / cells.length;
  }

  if (cellsData.length === 0) return null;

  const maxVoltage = snapshot?.voltageData?.maxCell ? snapshot.voltageData.maxCell * 1000 : null;
  const minVoltage = snapshot?.voltageData?.minCell ? snapshot.voltageData.minCell * 1000 : null;

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Tensions des Cellules
        </Typography>

        {/* Statistiques */}
        {snapshot && (
          <Box mb={2}>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Box textAlign="center" p={1} bgcolor="success.light" borderRadius={1}>
                  <Typography variant="caption" color="text.secondary">
                    Moyenne
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {avgVoltage?.toFixed(0)}mV
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box textAlign="center" p={1} bgcolor="info.light" borderRadius={1}>
                  <Typography variant="caption" color="text.secondary">
                    Max
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {maxVoltage?.toFixed(0)}mV
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box textAlign="center" p={1} bgcolor="warning.light" borderRadius={1}>
                  <Typography variant="caption" color="text.secondary">
                    Min
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {minVoltage?.toFixed(0)}mV
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={cellsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis
              label={{ value: 'Tension (mV)', angle: -90, position: 'insideLeft' }}
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip
              formatter={(value, name) => {
                if (name === 'voltage') return [`${value.toFixed(1)} mV`, 'Tension'];
                if (name === 'balancing') return [`En équilibrage`, ''];
                return value;
              }}
            />
            <Legend />
            {avgVoltage > 0 && (
              <ReferenceLine
                y={avgVoltage}
                stroke="red"
                strokeDasharray="3 3"
                label="Moyenne"
              />
            )}
            <Bar dataKey="voltage" fill="#8884d8" name="Tension" />
            {cellsData[0]?.balancing !== undefined && (
              <Bar dataKey="balancing" fill="#82ca9d" name="Équilibrage" />
            )}
          </BarChart>
        </ResponsiveContainer>

        <Box mt={2} display="flex" justifyContent="space-around" flexWrap="wrap">
          <Box textAlign="center">
            <Typography variant="caption" color="text.secondary">
              Tension Moyenne
            </Typography>
            <Typography variant="h6">{avgVoltage.toFixed(0)} mV</Typography>
          </Box>
          {snapshot && maxVoltage && minVoltage && (
            <>
              <Box textAlign="center">
                <Typography variant="caption" color="text.secondary">
                  Différence Max-Min
                </Typography>
                <Typography variant="h6">{(maxVoltage - minVoltage).toFixed(1)} mV</Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="caption" color="text.secondary">
                  Total Cellules
                </Typography>
                <Typography variant="h6">{cellsData.length}</Typography>
              </Box>
            </>
          )}
          {!snapshot && cells && (
            <>
              <Box textAlign="center">
                <Typography variant="caption" color="text.secondary">
                  Cellules en Équilibrage
                </Typography>
                <Typography variant="h6">
                  {cells.filter((c) => c.isBalancing).length}
                </Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="caption" color="text.secondary">
                  Total Cellules
                </Typography>
                <Typography variant="h6">{cells.length}</Typography>
              </Box>
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default CellsChart;
