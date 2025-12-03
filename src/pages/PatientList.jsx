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
  List,
  ListItem,
  ListItemText,
  Alert,
 LinearProgress,
} from '@mui/material';
import {
  Person,
  Warning,
  CheckCircle,
  Favorite,
  Thermostat,
  Air,
  BloodtypeTwoTone,
  Phone,
  VideoCall,
  TrendingUp,
  TrendingDown,
  Remove,
} from '@mui/icons-material';
import { patients } from '../mockData';
import VitalChart from '../components/VitalChart';

const PatientList = ({ onOpenPlaybook }) => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    setDialogOpen(true);

    // Auto-open playbook for alerted patients
    if (patient.status === 'alert' && patient.recommendedPlaybook && onOpenPlaybook) {
      onOpenPlaybook(patient.recommendedPlaybook);
    }
  };

  const handleClose = () => {
    setDialogOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'alert':
        return 'error';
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
      case 'alert':
        return <Warning />;
      case 'monitor':
        return <Remove />;
      case 'normal':
        return <CheckCircle />;
      default:
        return null;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'declining':
        return <TrendingDown color="error" />;
      case 'improving':
        return <TrendingUp color="success" />;
      case 'stable':
        return <Remove color="action" />;
      default:
        return null;
    }
  };

  const getVitalStatus = (vital, value) => {
    // Simple vital status checking
    if (vital === 'heartRate') {
      if (value > 100) return 'high';
      if (value < 60) return 'low';
      return 'normal';
    }
    if (vital === 'oxygenLevel') {
      if (value < 95) return 'low';
      return 'normal';
    }
    if (vital === 'temperature') {
      if (value > 99.5) return 'high';
      if (value < 97) return 'low';
      return 'normal';
    }
    return 'normal';
  };

  const handleVideoCall = () => {
    alert('Initiating video call with ground medical team...');
  };

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
          Passenger Medical Status
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click on any passenger to view detailed vitals and medical history
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {patients.map((patient) => (
          <Grid item xs={12} md={6} lg={4} key={patient.id}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: patient.status === 'alert' ? '2px solid #d32f2f' : '1px solid #e0e0e0',
                backgroundColor: patient.status === 'alert' ? '#ffebee' : 'white',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => handlePatientClick(patient)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Person sx={{ fontSize: 40, color: '#1976d2', mr: 1 }} />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {patient.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Seat {patient.seatNumber} • Age {patient.age}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip
                    icon={getStatusIcon(patient.status)}
                    label={patient.status.toUpperCase()}
                    color={getStatusColor(patient.status)}
                    size="small"
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Favorite sx={{ fontSize: 20, color: '#d32f2f', mr: 1 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Heart Rate
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            color: getVitalStatus('heartRate', patient.vitals.heartRate) === 'high' ? '#d32f2f' : 'inherit',
                          }}
                        >
                          {patient.vitals.heartRate} bpm
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignments: 'center', mb: 1 }}>
                      <Air sx={{ fontSize: 20, color: '#1976d2', mr: 1 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          O2 Saturation
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            color: getVitalStatus('oxygenLevel', patient.vitals.oxygenLevel) === 'low' ? '#d32f2f' : 'inherit',
                          }}
                        >
                          {patient.vitals.oxygenLevel}%
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Thermostat sx={{ fontSize: 20, color: '#ff9800', mr: 1 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Temperature
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            color: getVitalStatus('temperature', patient.vitals.temperature) === 'high' ? '#d32f2f' : 'inherit',
                          }}
                        >
                          {patient.vitals.temperature}°F
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <BloodtypeTwoTone sx={{ fontSize: 20, color: '#d32f2f', mr: 1 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Blood Type
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {patient.bloodType}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                {patient.status === 'alert' && patient.alerts && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                      {patient.alerts[0].type}
                    </Typography>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Patient Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        scroll="paper"
      >
        {selectedPatient && (
          <>
            <DialogTitle sx={{ backgroundColor: getStatusColor(selectedPatient.status) === 'error' ? '#d32f2f' : '#1976d2', color: 'white' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 1 }} />
                  Patient Vitals & Medical Record
                </Box>
                <Chip
                  icon={getTrendIcon(selectedPatient.vitals.trend)}
                  label={`Trend: ${selectedPatient.vitals.trend}`}
                  sx={{ backgroundColor: 'white', color: '#000' }}
                  size="small"
                />
              </Box>
            </DialogTitle>
            <DialogContent sx={{ mt: 3 }}>
              <Grid container spacing={3}>
                {/* Patient Info */}
                <Grid item xs={12}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {selectedPatient.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Seat {selectedPatient.seatNumber} • Age {selectedPatient.age} • Blood Type: {selectedPatient.bloodType}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                {/* Active Alerts */}
                {selectedPatient.alerts && selectedPatient.alerts.length > 0 && (
                  <>
                    <Grid item xs={12}>
                      <Alert severity="error" icon={<Warning />}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          Active Alert: {selectedPatient.alerts[0].type}
                        </Typography>
                        <Typography variant="body2">
                          {selectedPatient.alerts[0].description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Time: {selectedPatient.alerts[0].timestamp}
                        </Typography>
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
                      {selectedPatient.vitals.heartRate}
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
                      {selectedPatient.vitals.bloodPressure}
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
                      {selectedPatient.vitals.oxygenLevel}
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
                      {selectedPatient.vitals.temperature}
                    </Typography>
                    <Typography variant="caption">°F</Typography>
                  </Card>
                </Grid>

                {selectedPatient.vitals.respiratoryRate && (
                  <Grid item xs={6} md={3}>
                    <Card sx={{ backgroundColor: '#f5f5f5', textAlign: 'center', p: 2 }}>
                      <Air sx={{ fontSize: 40, color: '#4caf50', mb: 1 }} />
                      <Typography variant="caption" color="text.secondary">
                        Respiratory Rate
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
                        {selectedPatient.vitals.respiratoryRate}
                      </Typography>
                      <Typography variant="caption">/min</Typography>
                    </Card>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    Last Updated: {new Date(selectedPatient.vitals.lastUpdated).toLocaleString()}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                {/* Medical History */}
                <Grid item xs={12}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Medical History
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Allergies
                  </Typography>
                  <Box sx={{ mt: 1, mb: 2 }}>
                    {selectedPatient.allergies.map((allergy, idx) => (
                      <Chip key={idx} label={allergy} color="error" size="small" sx={{ mr: 1, mb: 1 }} />
                    ))}
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Current Medications
                  </Typography>
                  <List dense>
                    {selectedPatient.medications.map((med, idx) => (
                      <ListItem key={idx}>
                        <ListItemText primary={med} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Medical Conditions
                  </Typography>
                  <List dense>
                    {selectedPatient.conditions.map((condition, idx) => (
                      <ListItem key={idx}>
                        <ListItemText primary={condition} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                {/* Emergency Contact */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Phone sx={{ mr: 1, color: '#1976d2' }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      Emergency Contact
                    </Typography>
                  </Box>
                  <Typography variant="body1">
                    {selectedPatient.emergencyContact.name} ({selectedPatient.emergencyContact.relationship})
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedPatient.emergencyContact.phone}
                  </Typography>
                </Grid>

                {/* Vital Signs Progression Chart */}
                {selectedPatient.vitalHistory && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <VitalChart
                      vitalHistory={selectedPatient.vitalHistory}
                      patientName={selectedPatient.name}
                    />
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={handleClose}>Close</Button>
              <Button variant="contained" color="error" startIcon={<VideoCall />} onClick={handleVideoCall}>
                Contact Medical Team
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

export default PatientList;
