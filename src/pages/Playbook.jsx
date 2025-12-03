import { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  InputAdornment,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Search,
  LocalHospital,
  CheckCircle,
  Warning,
  VideoCall,
  ArrowForward,
  CheckBoxOutlineBlank,
  CheckBox,
} from '@mui/icons-material';
import { playbooks } from '../mockData';

const Playbook = ({ autoOpenPlaybook, onClearAutoOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlaybook, setSelectedPlaybook] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  // Auto-open playbook when requested from another tab (e.g., clicking alerted patient)
  useEffect(() => {
    if (autoOpenPlaybook) {
      const playbook = playbooks.find(p => p.title === autoOpenPlaybook);
      if (playbook) {
        handlePlaybookClick(playbook);
      }
      // Clear the auto-open request
      if (onClearAutoOpen) {
        onClearAutoOpen();
      }
    }
  }, [autoOpenPlaybook, onClearAutoOpen]);

  const handlePlaybookClick = (playbook) => {
    setSelectedPlaybook(playbook);
    setActiveStep(0);
    setCompletedSteps([]);
    setDialogOpen(true);
  };

  const handleClose = () => {
    setDialogOpen(false);
  };

  const handleNext = () => {
    setCompletedSteps([...completedSteps, activeStep]);
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const toggleStepComplete = (stepIndex) => {
    if (completedSteps.includes(stepIndex)) {
      setCompletedSteps(completedSteps.filter((s) => s !== stepIndex));
    } else {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const handleVideoCall = () => {
    alert('Connecting to ground medical team for real-time guidance...');
  };

  const filteredPlaybooks = playbooks.filter((playbook) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      playbook.title.toLowerCase().includes(searchLower) ||
      playbook.category.toLowerCase().includes(searchLower) ||
      playbook.symptoms.some((symptom) => symptom.toLowerCase().includes(searchLower))
    );
  });

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Critical':
        return 'error';
      case 'High Priority':
        return 'warning';
      case 'Medium Priority':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
          Interactive Medical Playbook
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Step-by-step emergency procedures and medical guidelines
        </Typography>

        <TextField
          fullWidth
          placeholder="Search by symptoms, condition, or procedure (e.g., chest pain, asthma, cardiac)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ backgroundColor: 'white' }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredPlaybooks.map((playbook) => (
          <Grid item xs={12} md={6} key={playbook.id}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: playbook.category === 'Critical' ? '2px solid #d32f2f' : '1px solid #e0e0e0',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => handlePlaybookClick(playbook)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'start' }}>
                    <LocalHospital sx={{ fontSize: 40, color: '#d32f2f', mr: 2 }} />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {playbook.title}
                      </Typography>
                      <Chip
                        label={playbook.category}
                        color={getCategoryColor(playbook.category)}
                        size="small"
                      />
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                  Common Symptoms:
                </Typography>
                <Box>
                  {playbook.symptoms.slice(0, 3).map((symptom, idx) => (
                    <Chip
                      key={idx}
                      label={symptom}
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                      variant="outlined"
                    />
                  ))}
                </Box>

                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', color: '#1976d2' }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {playbook.steps.length} Steps
                  </Typography>
                  <ArrowForward sx={{ ml: 1, fontSize: 20 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {filteredPlaybooks.length === 0 && (
          <Grid item xs={12}>
            <Card sx={{ p: 6, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary">
                No playbooks found matching "{searchTerm}"
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Try searching for: chest pain, asthma, seizure, allergic reaction
              </Typography>
            </Card>
          </Grid>
        )}
      </Grid>

      {/* Playbook Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        {selectedPlaybook && (
          <>
            <DialogTitle sx={{ backgroundColor: getCategoryColor(selectedPlaybook.category) === 'error' ? '#d32f2f' : '#ff9800', color: 'white' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {selectedPlaybook.title}
                  </Typography>
                  <Chip
                    label={selectedPlaybook.category}
                    size="small"
                    sx={{ mt: 1, backgroundColor: 'white', color: '#000' }}
                  />
                </Box>
                <Button
                  variant="contained"
                  sx={{ backgroundColor: 'white', color: '#d32f2f' }}
                  startIcon={<VideoCall />}
                  onClick={handleVideoCall}
                >
                  Call Medical Team
                </Button>
              </Box>
            </DialogTitle>
            <DialogContent sx={{ mt: 3 }}>
              <Alert severity="info" sx={{ mb: 3 }}>
                <Typography variant="body2">
                  Follow these steps in order. Check off each step as completed. Critical steps are marked with a warning icon.
                </Typography>
              </Alert>

              <Stepper activeStep={activeStep} orientation="vertical">
                {selectedPlaybook.steps.map((step, index) => (
                  <Step key={index} completed={completedSteps.includes(index)}>
                    <StepLabel
                      error={step.critical}
                      icon={
                        completedSteps.includes(index) ? (
                          <CheckCircle color="success" />
                        ) : step.critical ? (
                          <Warning color="error" />
                        ) : (
                          index + 1
                        )
                      }
                      onClick={() => setActiveStep(index)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          Step {step.step}: {step.title}
                        </Typography>
                        {step.critical && (
                          <Chip label="CRITICAL" color="error" size="small" />
                        )}
                      </Box>
                    </StepLabel>
                    <StepContent>
                      <Typography variant="body1" sx={{ mb: 2 }}>
                        {step.description}
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Button
                          variant={completedSteps.includes(index) ? 'outlined' : 'contained'}
                          color={completedSteps.includes(index) ? 'success' : 'primary'}
                          startIcon={completedSteps.includes(index) ? <CheckBox /> : <CheckBoxOutlineBlank />}
                          onClick={() => toggleStepComplete(index)}
                          sx={{ mr: 1 }}
                        >
                          {completedSteps.includes(index) ? 'Completed' : 'Mark as Complete'}
                        </Button>

                        {index < selectedPlaybook.steps.length - 1 && (
                          <Button
                            variant="outlined"
                            onClick={handleNext}
                          >
                            Next Step
                          </Button>
                        )}
                      </Box>
                    </StepContent>
                  </Step>
                ))}
              </Stepper>

              {completedSteps.length === selectedPlaybook.steps.length && (
                <Alert severity="success" sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    All Steps Completed!
                  </Typography>
                  <Typography variant="body2">
                    Continue monitoring the patient and stay in contact with the ground medical team.
                  </Typography>
                </Alert>
              )}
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

export default Playbook;
