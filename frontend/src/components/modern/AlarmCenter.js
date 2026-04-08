import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
  Alert,
  AlertTitle,
  Badge,
  IconButton,
  Collapse,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  ExpandMore as ExpandMoreIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useBmsSnapshot } from '../../hooks/useBmsSnapshot';

const AlarmCenter = ({ onAlarmCountChange }) => {
  const { data: snapshot } = useBmsSnapshot('SEPLOS-001');
  const [alarmHistory, setAlarmHistory] = useState([]);
  const [expandedAlarms, setExpandedAlarms] = useState(new Set());

  useEffect(() => {
    if (snapshot?.picData) {
      const warnings = snapshot.picData.warnings || {};
      const protections = snapshot.picData.protections || {};
      const alarms = [];
      const warningsList = [];

      // Scan warnings
      Object.entries(warnings).forEach(([key, value]) => {
        if (value === true) {
          const item = {
            id: `warning-${key}-${Date.now()}`,
            type: 'warning',
            key,
            message: key.replace(/([A-Z])/g, ' $1').trim(),
            timestamp: new Date(),
            active: true,
          };
          warningsList.push(item);
        }
      });

      // Scan protections (treated as alarms - more critical)
      Object.entries(protections).forEach(([key, value]) => {
        if (value === true) {
          const item = {
            id: `protection-${key}-${Date.now()}`,
            type: 'alarm',
            key,
            message: key.replace(/([A-Z])/g, ' $1').trim(),
            timestamp: new Date(),
            active: true,
          };
          alarms.push(item);
        }
      });

      const activeCount = alarms.length + warningsList.length;
      onAlarmCountChange?.(activeCount);

      // Ajouter à l'historique
      if (alarms.length > 0 || warningsList.length > 0) {
        setAlarmHistory(prev => {
          const newItems = [...alarms, ...warningsList];
          const updated = [...newItems, ...prev];
          return updated.slice(0, 50); // Garder 50 derniers
        });
      }
    }
  }, [snapshot, onAlarmCountChange]);

  const activeAlarms = alarmHistory.filter(item => item.type === 'alarm' && item.active);
  const activeWarnings = alarmHistory.filter(item => item.type === 'warning' && item.active);

  const toggleExpand = (id) => {
    setExpandedAlarms(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const getSeverityColor = (type) => {
    return type === 'alarm' ? 'error' : 'warning';
  };

  const getSeverityIcon = (type) => {
    return type === 'alarm' ? <ErrorIcon /> : <WarningIcon />;
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Alarm Center
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time monitoring of system alarms and warnings
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, rgba(255,51,102,0.2) 0%, rgba(255,51,102,0.05) 100%)',
                border: '1px solid rgba(255,51,102,0.5)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Active Alarms
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="error.main">
                    {activeAlarms.length}
                  </Typography>
                </Box>
                <ErrorIcon sx={{ fontSize: 60, color: 'error.main', opacity: 0.3 }} />
              </Box>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, rgba(255,170,0,0.2) 0%, rgba(255,170,0,0.05) 100%)',
                border: '1px solid rgba(255,170,0,0.5)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Warnings
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="warning.main">
                    {activeWarnings.length}
                  </Typography>
                </Box>
                <WarningIcon sx={{ fontSize: 60, color: 'warning.main', opacity: 0.3 }} />
              </Box>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, rgba(0,255,136,0.2) 0%, rgba(0,255,136,0.05) 100%)',
                border: '1px solid rgba(0,255,136,0.5)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Events
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="success.main">
                    {alarmHistory.length}
                  </Typography>
                </Box>
                <NotificationsIcon sx={{ fontSize: 60, color: 'success.main', opacity: 0.3 }} />
              </Box>
            </Paper>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, rgba(0,217,255,0.2) 0%, rgba(0,217,255,0.05) 100%)',
                border: '1px solid rgba(0,217,255,0.5)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Status
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" color="primary.main">
                    {activeAlarms.length === 0 ? 'NORMAL' : 'CRITICAL'}
                  </Typography>
                </Box>
                <CheckCircleIcon sx={{ fontSize: 60, color: 'primary.main', opacity: 0.3 }} />
              </Box>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>

      {/* Active Alarms */}
      {activeAlarms.length > 0 && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" mb={2} color="error">
            Critical Alarms
          </Typography>
          <AnimatePresence>
            {activeAlarms.map((alarm) => (
              <motion.div
                key={alarm.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Alert
                  severity="error"
                  icon={<ErrorIcon />}
                  sx={{ mb: 2 }}
                >
                  <AlertTitle>{alarm.message}</AlertTitle>
                  {alarm.timestamp.toLocaleString()}
                </Alert>
              </motion.div>
            ))}
          </AnimatePresence>
        </Paper>
      )}

      {/* Timeline */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={3}>
          Event Timeline
        </Typography>

        {alarmHistory.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CheckCircleIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" color="success.main">
              No Events
            </Typography>
            <Typography variant="body2" color="text.secondary">
              System is operating normally
            </Typography>
          </Box>
        ) : (
          <Timeline position="alternate">
            {alarmHistory.slice(0, 20).map((item, index) => (
              <TimelineItem key={item.id}>
                <TimelineOppositeContent color="text.secondary">
                  {item.timestamp.toLocaleTimeString()}
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot color={getSeverityColor(item.type)}>
                    {getSeverityIcon(item.type)}
                  </TimelineDot>
                  {index < alarmHistory.slice(0, 20).length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent>
                  <Paper
                    elevation={3}
                    sx={{
                      p: 2,
                      background: `linear-gradient(135deg, rgba(${
                        item.type === 'alarm' ? '255,51,102' : '255,170,0'
                      },0.1) 0%, rgba(${
                        item.type === 'alarm' ? '255,51,102' : '255,170,0'
                      },0.05) 100%)`,
                    }}
                  >
                    <Typography variant="body1" fontWeight="bold">
                      {item.message}
                    </Typography>
                    <Chip
                      label={item.type.toUpperCase()}
                      size="small"
                      color={getSeverityColor(item.type)}
                      sx={{ mt: 1 }}
                    />
                  </Paper>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        )}
      </Paper>
    </Box>
  );
};

export default AlarmCenter;
