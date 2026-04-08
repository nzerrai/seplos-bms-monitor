import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, Battery90, DeviceThermostat, Speed } from '@mui/icons-material';

const RealTimeDataView = ({ snapshot, bmsData }) => {
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  // Données simulées pour les graphiques temps réel
  const [currentData, setCurrentData] = React.useState([]);
  const [cellVoltagesData, setCellVoltagesData] = React.useState([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('fr-FR');

      if (data) {
        // Courant (charge/décharge)
        setCurrentData(prev => {
          const newData = [
            ...prev,
            {
              time: timeStr,
              current: data.systemData?.current || 0,
            }
          ];
          return newData.slice(-40);
        });

        // Tensions des 16 cellules
        setCellVoltagesData(prev => {
          const cellVoltages = Object.values(data.cellsData?.cellVoltages || {});
          const newData = [
            ...prev,
            {
              time: timeStr,
              ...Object.fromEntries(cellVoltages.map((v, i) => [`cell${i + 1}`, v]))
            }
          ];
          return newData.slice(-40);
        });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [data]);

  if (!data) {
    return (
      <Box p={3}>
        <Typography>Aucune donnée disponible</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {/* Graphique du courant en temps réel */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <TrendingUp sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Courant en Temps Réel</Typography>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="#8884d8"
                  strokeWidth={2}
                  dot={false}
                  name="Courant (A)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Graphique des tensions cellules */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <Battery90 sx={{ mr: 1, color: 'success.main' }} />
              <Typography variant="h6">Tensions des Cellules</Typography>
            </Box>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={cellVoltagesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Tooltip />
                <Legend />
                {Array.from({ length: 16 }, (_, i) => (
                  <Line
                    key={i}
                    type="monotone"
                    dataKey={`cell${i + 1}`}
                    stroke={`hsl(${(i * 360) / 16}, 70%, 50%)`}
                    strokeWidth={1}
                    dot={false}
                    name={`Cellule ${i + 1}`}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RealTimeDataView;
