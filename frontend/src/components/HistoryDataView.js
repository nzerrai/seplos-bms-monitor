import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Search, FileDownload, ShowChart } from '@mui/icons-material';
import dayjs from 'dayjs';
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

const HistoryDataView = ({ snapshot, bmsData }) => {
  // Use snapshot if available, fallback to bmsData
  const data = snapshot || bmsData;
  const [startDate, setStartDate] = useState(dayjs().subtract(7, 'day'));
  const [endDate, setEndDate] = useState(dayjs());
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dataType, setDataType] = useState('all');
  const [viewMode, setViewMode] = useState('table');

  // Données d'exemple pour l'historique
  const generateHistoryData = () => {
    const data = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        id: i + 1,
        timestamp: dayjs().subtract(i * 2, 'hour').format('YYYY-MM-DD HH:mm:ss'),
        voltage: (53.0 + Math.random() * 2).toFixed(2),
        current: (-5 + Math.random() * 10).toFixed(2),
        soc: (90 + Math.random() * 10).toFixed(1),
        temperature: (12 + Math.random() * 5).toFixed(1),
        maxCellV: (3.32 + Math.random() * 0.05).toFixed(3),
        minCellV: (3.30 + Math.random() * 0.05).toFixed(3),
        alarms: Math.random() > 0.9 ? 'Temperature High' : 'None',
      });
    }
    return data;
  };

  const historyData = generateHistoryData();

  const handleSearch = () => {
    console.log('Searching from', startDate.format(), 'to', endDate.format());
  };

  const handleExport = () => {
    console.log('Exporting data...');
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const chartData = historyData.slice(0, 20).reverse().map(row => ({
    time: row.timestamp.split(' ')[1],
    voltage: parseFloat(row.voltage),
    current: parseFloat(row.current),
    soc: parseFloat(row.soc),
    temperature: parseFloat(row.temperature),
  }));

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        History Data
      </Typography>

      {/* Filtres de recherche */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Start Date"
              type="datetime-local"
              value={startDate.format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setStartDate(dayjs(e.target.value))}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              size="small"
              label="End Date"
              type="datetime-local"
              value={endDate.format('YYYY-MM-DDTHH:mm')}
              onChange={(e) => setEndDate(dayjs(e.target.value))}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Data Type</InputLabel>
              <Select
                value={dataType}
                label="Data Type"
                onChange={(e) => setDataType(e.target.value)}
              >
                <MenuItem value="all">All Data</MenuItem>
                <MenuItem value="voltage">Voltage</MenuItem>
                <MenuItem value="current">Current</MenuItem>
                <MenuItem value="temperature">Temperature</MenuItem>
                <MenuItem value="alarms">Alarms Only</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>View Mode</InputLabel>
              <Select
                value={viewMode}
                label="View Mode"
                onChange={(e) => setViewMode(e.target.value)}
              >
                <MenuItem value="table">Table</MenuItem>
                <MenuItem value="chart">Chart</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<Search />}
              onClick={handleSearch}
            >
              Search
            </Button>
          </Grid>
        </Grid>

        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<FileDownload />} size="small" onClick={handleExport}>
            Export CSV
          </Button>
          <Button variant="outlined" startIcon={<FileDownload />} size="small" onClick={handleExport}>
            Export Excel
          </Button>
          <Button variant="outlined" startIcon={<ShowChart />} size="small">
            Generate Report
          </Button>
        </Box>
      </Paper>

      {/* Vue tableau ou graphique */}
      {viewMode === 'table' ? (
        <Paper elevation={2}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'primary.main' }}>
                  <TableCell sx={{ color: 'white' }}>Timestamp</TableCell>
                  <TableCell sx={{ color: 'white' }}>Voltage (V)</TableCell>
                  <TableCell sx={{ color: 'white' }}>Current (A)</TableCell>
                  <TableCell sx={{ color: 'white' }}>SOC (%)</TableCell>
                  <TableCell sx={{ color: 'white' }}>Temp (°C)</TableCell>
                  <TableCell sx={{ color: 'white' }}>Max Cell V</TableCell>
                  <TableCell sx={{ color: 'white' }}>Min Cell V</TableCell>
                  <TableCell sx={{ color: 'white' }}>Alarms</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {historyData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.timestamp}</TableCell>
                      <TableCell>{row.voltage}</TableCell>
                      <TableCell>{row.current}</TableCell>
                      <TableCell>{row.soc}</TableCell>
                      <TableCell>{row.temperature}</TableCell>
                      <TableCell>{row.maxCellV}</TableCell>
                      <TableCell>{row.minCellV}</TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          color={row.alarms === 'None' ? 'success.main' : 'error.main'}
                        >
                          {row.alarms}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={historyData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      ) : (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Voltage & Current History
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="voltage" stroke="#1976d2" name="Voltage (V)" />
                  <Line yAxisId="right" type="monotone" dataKey="current" stroke="#ff9800" name="Current (A)" />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                SOC History
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="soc" stroke="#4caf50" name="SOC (%)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Temperature History
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="temperature" stroke="#f44336" name="Temperature (°C)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default HistoryDataView;
