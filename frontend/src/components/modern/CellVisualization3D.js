import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
  alpha,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useBmsSnapshot } from '../../hooks/useBmsSnapshot';

const CellVisualization3D = () => {
  const { data: snapshot } = useBmsSnapshot('SEPLOS-001');
  const [viewMode, setViewMode] = useState('voltage');

  const cells = snapshot?.cells?.cells || [];

  const getColorByVoltage = (voltage) => {
    const normalized = (voltage - 3100) / (3400 - 3100);
    if (normalized > 0.8) return '#00ff88';
    if (normalized > 0.5) return '#ffaa00';
    return '#ff3366';
  };

  const getColorByTemperature = (cellNumber) => {
    const tempSensors = snapshot?.cellTemperature?.sensors || [];
    const temp = tempSensors.find(s => s.sensorNumber === cellNumber)?.temperatureValue || 25;
    if (temp < 30) return '#00d9ff';
    if (temp < 40) return '#ffaa00';
    return '#ff3366';
  };

  const getCellColor = (cell) => {
    if (viewMode === 'voltage') return getColorByVoltage(cell.voltage);
    if (viewMode === 'balancing') return cell.isBalancing ? '#00d9ff' : '#333333';
    if (viewMode === 'temperature') return getColorByTemperature(cell.cellNumber);
    return '#00d9ff';
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          3D Cell Visualization
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Interactive 3D view of battery cells with real-time data
        </Typography>
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">View Mode</Typography>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="voltage">Voltage</ToggleButton>
            <ToggleButton value="temperature">Temperature</ToggleButton>
            <ToggleButton value="balancing">Balancing</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* 3D Grid avec perspective CSS */}
        <Box
          sx={{
            perspective: '1000px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '500px',
          }}
        >
          <motion.div
            style={{
              transformStyle: 'preserve-3d',
              transform: 'rotateX(15deg) rotateY(0deg)',
            }}
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Grid
              container
              spacing={2}
              sx={{
                maxWidth: 600,
                transformStyle: 'preserve-3d',
              }}
            >
              {cells.map((cell, index) => {
                const row = Math.floor(index / 4);
                const col = index % 4;
                
                return (
                  <Grid item xs={3} key={cell.cellNumber}>
                    <motion.div
                      initial={{ scale: 0, rotateY: -180 }}
                      animate={{ scale: 1, rotateY: 0 }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.6,
                        type: 'spring',
                      }}
                      whileHover={{
                        scale: 1.2,
                        z: 50,
                        transition: { duration: 0.2 },
                      }}
                    >
                      <Box
                        sx={{
                          height: 120,
                          background: `linear-gradient(135deg, ${getCellColor(cell)} 0%, ${alpha(getCellColor(cell), 0.6)} 100%)`,
                          borderRadius: 2,
                          border: `2px solid ${getCellColor(cell)}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          position: 'relative',
                          transform: `translateZ(${row * 20}px)`,
                          boxShadow: `0 ${row * 5}px ${row * 10}px rgba(0,0,0,0.3)`,
                          cursor: 'pointer',
                        }}
                      >
                        <Typography variant="caption" color="text.secondary" fontWeight="bold">
                          CELL #{cell.cellNumber}
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color={getCellColor(cell)}>
                          {(cell.voltage / 1000).toFixed(3)}V
                        </Typography>
                        {cell.isBalancing && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              bgcolor: '#00d9ff',
                              boxShadow: '0 0 10px #00d9ff',
                              animation: 'pulse 1s infinite',
                              '@keyframes pulse': {
                                '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                                '50%': { opacity: 0.5, transform: 'scale(1.2)' },
                              },
                            }}
                          />
                        )}
                      </Box>
                    </motion.div>
                  </Grid>
                );
              })}
            </Grid>
          </motion.div>
        </Box>
      </Paper>

      {/* Légende */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          Color Legend
        </Typography>
        <Grid container spacing={2}>
          {viewMode === 'voltage' && (
            <>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#00ff88', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">&gt; 3.30V (Good)</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#ffaa00', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">3.20 - 3.30V (Normal)</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#ff3366', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">&lt; 3.20V (Low)</Typography>
                </Box>
              </Grid>
            </>
          )}
          {viewMode === 'temperature' && (
            <>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#00d9ff', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">&lt; 30°C (Cool)</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#ffaa00', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">30 - 40°C (Warm)</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#ff3366', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">&gt; 40°C (Hot)</Typography>
                </Box>
              </Grid>
            </>
          )}
          {viewMode === 'balancing' && (
            <>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#00d9ff', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">Balancing Active</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 24, height: 24, bgcolor: '#333333', borderRadius: 1, mr: 1 }} />
                  <Typography variant="body2">Inactive</Typography>
                </Box>
              </Grid>
            </>
          )}
        </Grid>
      </Paper>
    </Box>
  );
};

export default CellVisualization3D;
