import { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  Alert,
  LinearProgress,
  Paper,
} from '@mui/material';
import {
  Person,
  Warning,
  CheckCircle,
  Favorite,
  Thermostat,
  Air,
  VisibilityOff,
  HotelOutlined,
  AccessTime,
  TrendingUp,
  Speed,
  Remove,
} from '@mui/icons-material';
import { pilots } from '../mockData';
import VitalChart from '../components/VitalChart';

const PilotMonitoring = () => {
  const [selectedPilot, setSelectedPilot] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handlePilotClick = (pilot) => {
    setSelectedPilot(pilot);
    setDialogOpen(true);
  };

  const handleClose = () => {
    setDialogOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'monitor':
        return 'warning';
      case 'normal':
        return 'success';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'monitor':
        return <Warning />;
      case 'normal':
        return <CheckCircle />;
      default:
        return null;
    }
  };

  const getAlertnessBadge = (level) => {
    if (level >= 85) return { color: 'success', label: 'Optimal' };
    if (level >= 75) return { color: 'warning', label: 'Monitor' };
    return { color: 'error', label: 'Fatigued' };
  };

  const getAttentionBadge = (level) => {
    if (level >= 85) return { color: 'success', label: 'Excellent' };
    if (level >= 75) return { color: 'warning', label: 'Fair' };
    return { color: 'error', label: 'Poor' };
  };

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
          Flight Crew Monitoring
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time monitoring of pilot vitals, fatigue levels, and attention metrics
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {pilots.map((pilot) => {
          const alertnessBadge = getAlertnessBadge(pilot.actigraphData.alertnessLevel);
          const attentionBadge = getAttentionBadge(pilot.smartEyeData.attentionLevel);

          return (
            <Grid item xs={12} md={6} key={pilot.id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  border: pilot.status === 'monitor' ? '2px solid #ff9800' : '1px solid #e0e0e0',
                  backgroundColor: pilot.status === 'monitor' ? '#fff3e0' : 'white',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
                onClick={() => handlePilotClick(pilot)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Person sx={{ fontSize: 40, color: '#1976d2', mr: 1 }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {pilot.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {pilot.role} • License: {pilot.licenseNumber}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      icon={getStatusIcon(pilot.status)}
                      label={pilot.status.toUpperCase()}
                      color={getStatusColor(pilot.status)}
                      size="small"
                    />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Vital Signs Summary */}
                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Favorite sx={{ fontSize: 24, color: '#d32f2f', mb: 0.5 }} />
                        <Typography variant="caption" color="text.secondary" display="block">
                          HR
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {pilot.vitals.heartRate}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Air sx={{ fontSize: 24, color: '#1976d2', mb: 0.5 }} />
                        <Typography variant="caption" color="text.secondary" display="block">
                          O2
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {pilot.vitals.oxygenLevel}%
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Thermostat sx={{ fontSize: 24, color: '#ff9800', mb: 0.5 }} />
                        <Typography variant="caption" color="text.secondary" display="block">
                          Temp
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {pilot.vitals.temperature}°F
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 2 }} />

                  {/* Actigraph Data */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center' }}>
                      <TrendingUp sx={{ mr: 0.5, fontSize: 18 }} />
                      Actigraph Monitoring
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Alertness Level
                      </Typography>
                      <Chip
                        label={`${pilot.actigraphData.alertnessLevel}% ${alertnessBadge.label}`}
                        color={alertnessBadge.color}
                        size="small"
                      />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pilot.actigraphData.alertnessLevel}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        mb: 1,
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: alertnessBadge.color === 'success' ? '#4caf50' : alertnessBadge.color === 'warning' ? '#ff9800' : '#d32f2f',
                        },
                      }}
                    />
                    <Grid container spacing={1} sx={{ mt: 1 }}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Reaction Time: {pilot.actigraphData.reactionTime}ms
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Sleep: {pilot.actigraphData.lastSleepDuration}h ({pilot.actigraphData.lastSleepQuality})
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Smart Eye Data */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center' }}>
                      <VisibilityOff sx={{ mr: 0.5, fontSize: 18 }} />
                      Smart Eye Sensor
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Attention Level
                      </Typography>
                      <Chip
                        label={`${pilot.smartEyeData.attentionLevel}% ${attentionBadge.label}`}
                        color={attentionBadge.color}
                        size="small"
                      />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pilot.smartEyeData.attentionLevel}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        mb: 1,
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: attentionBadge.color === 'success' ? '#4caf50' : attentionBadge.color === 'warning' ? '#ff9800' : '#d32f2f',
                        },
                      }}
                    />
                    <Grid container spacing={1} sx={{ mt: 1 }}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Blink Rate: {pilot.smartEyeData.eyeBlinkRate}/min
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Microsleeps: {pilot.smartEyeData.microsleepEvents}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Fatigue Warnings */}
                  {pilot.fatigueWarnings && pilot.fatigueWarnings.length > 0 && (
                    <Alert severity="warning" sx={{ mt: 2 }}>
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {pilot.fatigueWarnings.length} Fatigue Warning(s)
                      </Typography>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Pilot Details Dialog */}
      <Dialog open={dialogOpen} onClose={handleClose} maxWidth="lg" fullWidth scroll="paper">
        {selectedPilot && (
          <>
            <DialogTitle
              sx={{ backgroundColor: getStatusColor(selectedPilot.status) === 'warning' ? '#ff9800' : '#1976d2', color: 'white' }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 1 }} />
                  Pilot Monitoring Dashboard
                </Box>
                <Chip icon={getStatusIcon(selectedPilot.status)} label={selectedPilot.status.toUpperCase()} sx={{ backgroundColor: 'white', color: '#000' }} size="small" />
              </Box>
            </DialogTitle>
            <DialogContent sx={{ mt: 3 }}>
              <Grid container spacing={3}>
                {/* Pilot Info */}
                <Grid item xs={12}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {selectedPilot.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {selectedPilot.role} • License: {selectedPilot.licenseNumber} • Flight: {selectedPilot.flightId}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                {/* Fatigue Warnings */}
                {selectedPilot.fatigueWarnings && selectedPilot.fatigueWarnings.length > 0 && (
                  <>
                    <Grid item xs={12}>
                      <Alert severity="warning" icon={<Warning />}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                          Fatigue Warnings Detected
                        </Typography>
                        {selectedPilot.fatigueWarnings.map((warning, idx) => (
                          <Typography key={idx} variant="body2">
                            • {warning}
                          </Typography>
                        ))}
                      </Alert>
                    </Grid>
                  </>
                )}

                {/* Vital Signs */}
                <Grid item xs={12}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Current Vital Signs
                  </Typography>
                </Grid>

                <Grid item xs={6} md={3}>
                  <Card sx={{ backgroundColor: '#f5f5f5', textAlign: 'center', p: 2 }}>
                    <Favorite sx={{ fontSize: 40, color: '#d32f2f', mb: 1 }} />
                    <Typography variant="caption" color="text.secondary">
                      Heart Rate
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
                      {selectedPilot.vitals.heartRate}
                    </Typography>
                    <Typography variant="caption">bpm</Typography>
                  </Card>
                </Grid>

                <Grid item xs={6} md={3}>
                  <Card sx={{ backgroundColor: '#f5f5f5', textAlign: 'center', p: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Blood Pressure
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
                      {selectedPilot.vitals.bloodPressure}
                    </Typography>
                    <Typography variant="caption">mmHg</Typography>
                  </Card>
                </Grid>

                <Grid item xs={6} md={3}>
                  <Card sx={{ backgroundColor: '#f5f5f5', textAlign: 'center', p: 2 }}>
                    <Air sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                    <Typography variant="caption" color="text.secondary">
                      O2 Saturation
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
                      {selectedPilot.vitals.oxygenLevel}
                    </Typography>
                    <Typography variant="caption">%</Typography>
                  </Card>
                </Grid>

                <Grid item xs={6} md={3}>
                  <Card sx={{ backgroundColor: '#f5f5f5', textAlign: 'center', p: 2 }}>
                    <Thermostat sx={{ fontSize: 40, color: '#ff9800', mb: 1 }} />
                    <Typography variant="caption" color="text.secondary">
                      Temperature
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
                      {selectedPilot.vitals.temperature}
                    </Typography>
                    <Typography variant="caption">°F</Typography>
                  </Card>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                {/* Actigraph Detailed Data */}
                <Grid item xs={12} md={6}>
                  <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center' }}>
                      <TrendingUp sx={{ mr: 1 }} />
                      Actigraph Analysis
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Alertness Level
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={selectedPilot.actigraphData.alertnessLevel}
                          sx={{
                            flexGrow: 1,
                            height: 12,
                            borderRadius: 6,
                            mr: 2,
                            backgroundColor: '#e0e0e0',
                          }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 'bold', minWidth: 50 }}>
                          {selectedPilot.actigraphData.alertnessLevel}%
                        </Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Speed sx={{ mr: 1, color: '#1976d2' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              Reaction Time
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                              {selectedPilot.actigraphData.reactionTime}ms
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <TrendingUp sx={{ mr: 1, color: '#4caf50' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              Activity Score
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                              {selectedPilot.actigraphData.currentActivity}/100
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <HotelOutlined sx={{ mr: 1, color: '#9c27b0' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              Last Sleep
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                              {selectedPilot.actigraphData.lastSleepDuration}h
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              ({selectedPilot.actigraphData.lastSleepQuality})
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <AccessTime sx={{ mr: 1, color: '#ff9800' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              Hours on Duty
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                              {selectedPilot.actigraphData.hoursOnDuty}/{selectedPilot.actigraphData.maxDutyHours}h
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Smart Eye Detailed Data */}
                <Grid item xs={12} md={6}>
                  <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center' }}>
                      <VisibilityOff sx={{ mr: 1 }} />
                      Smart Eye Analysis
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Attention Level
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={selectedPilot.smartEyeData.attentionLevel}
                          sx={{
                            flexGrow: 1,
                            height: 12,
                            borderRadius: 6,
                            mr: 2,
                            backgroundColor: '#e0e0e0',
                          }}
                        />
                        <Typography variant="h6" sx={{ fontWeight: 'bold', minWidth: 50 }}>
                          {selectedPilot.smartEyeData.attentionLevel}%
                        </Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Eye Blink Rate
                          </Typography>
                          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                            {selectedPilot.smartEyeData.eyeBlinkRate}
                            <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                              blinks/min
                            </Typography>
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Normal range: 15-20 blinks/min
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Microsleep Events
                          </Typography>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 'bold',
                              color: selectedPilot.smartEyeData.microsleepEvents > 0 ? '#d32f2f' : '#4caf50',
                            }}
                          >
                            {selectedPilot.smartEyeData.microsleepEvents}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Last hour
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Gaze Direction
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {selectedPilot.smartEyeData.gazeDirection}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Head Position
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {selectedPilot.smartEyeData.headPosition}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Vital Signs Progression Chart */}
                {selectedPilot.vitalHistory && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <VitalChart vitalHistory={selectedPilot.vitalHistory} patientName={selectedPilot.name} />
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={handleClose}>Close</Button>
              <Button variant="contained" color="warning">
                Alert Flight Operations
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

export default PilotMonitoring;
