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

const CellsChartV2 = ({ snapshot }) => {
  if (!snapshot || !snapshot.cellsData || !snapshot.cellsData.cellVoltages) return null;

  const { cellsData, voltageData } = snapshot;
  
  // Convert Map to array of chart data
  const chartData = Object.entries(cellsData.cellVoltages || {}).map(([cellNum, voltage]) => ({
    cellNumber: parseInt(cellNum),
    voltage: voltage * 1000, // Convert to mV
    label: `C${cellNum}`,
  })).sort((a, b) => a.cellNumber - b.cellNumber);

  if (chartData.length === 0) return null;

  const avgVoltage = voltageData?.averageCell ? voltageData.averageCell * 1000 : null;
  const minVoltage = voltageData?.minCell ? voltageData.minCell * 1000 : null;
  const maxVoltage = voltageData?.maxCell ? voltageData.maxCell * 1000 : null;

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Tensions des Cellules
        </Typography>

        {/* Statistiques */}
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

        {/* Graphique */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              label={{ value: 'Numéro de cellule', position: 'insideBottom', offset: -10 }}
            />
            <YAxis
              label={{ value: 'Tension (mV)', angle: -90, position: 'insideLeft' }}
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip
              formatter={(value) => [`${value.toFixed(1)}mV`, 'Tension']}
              labelFormatter={(label) => `Cellule ${label}`}
            />
            <Legend />
            {avgVoltage && (
              <ReferenceLine
                y={avgVoltage}
                label="Moyenne"
                stroke="#4caf50"
                strokeDasharray="3 3"
              />
            )}
            <Bar
              dataKey="voltage"
              fill="#2196f3"
              name="Tension"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>

        {/* Légende des couleurs */}
        <Box mt={2} p={2} bgcolor="grey.100" borderRadius={2}>
          <Typography variant="caption" color="text.secondary">
            Différence max-min: {maxVoltage && minVoltage ? (maxVoltage - minVoltage).toFixed(1) : 'N/A'}mV
            {maxVoltage && minVoltage && avgVoltage && (
              <> ({(((maxVoltage - minVoltage) / avgVoltage) * 100).toFixed(2)}%)</>
            )}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CellsChartV2;
