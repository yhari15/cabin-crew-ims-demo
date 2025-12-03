import { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Tabs,
  Tab,
  Badge,
  Button,
  Chip,
} from '@mui/material';
import {
  People,
  MenuBook,
  Inventory2,
  Logout,
  Flight,
} from '@mui/icons-material';
import Login from './pages/Login';
import PatientList from './pages/PatientList';
import Playbook from './pages/Playbook';
import InventoryManagement from './pages/InventoryManagement';
import PilotMonitoring from './pages/PilotMonitoring';
import { patients, inventory, pilots } from './mockData';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#ff9800',
    },
    error: {
      main: '#d32f2f',
    },
    success: {
      main: '#388e3c',
    },
    warning: {
      main: '#ffa726',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const [currentTab, setCurrentTab] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [autoOpenPlaybook, setAutoOpenPlaybook] = useState(null);

  // Count alerts for badge
  const alertCount = patients.filter(p => p.status === 'alert').length;
  const lowStockCount = inventory.filter(i => i.status === 'low').length;
  const pilotWarningCount = pilots.filter(p => p.fatigueWarnings && p.fatigueWarnings.length > 0).length;

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
    // Clear auto-open playbook when manually switching tabs
    if (newValue !== 1) {
      setAutoOpenPlaybook(null);
    }
  };

  const handleOpenPlaybook = (playbookTitle) => {
    setAutoOpenPlaybook(playbookTitle);
    setCurrentTab(1); // Switch to Playbook tab
  };

  const handleLogin = (name) => {
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setCurrentTab(0);
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login onLogin={handleLogin} />
      </ThemeProvider>
    );
  }

  // Show dashboard if logged in
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
        <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
          <Toolbar>
            <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              Cabin Crew Medical Dashboard
            </Typography>
            <Typography variant="body1" sx={{ mr: 2 }}>
              Flight AA202 • CHI → MIA
            </Typography>
            <Chip
              label={userName}
              color="secondary"
              sx={{ mr: 2 }}
            />
            <Button
              color="inherit"
              startIcon={<Logout />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Toolbar>
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            variant="fullWidth"
            sx={{ backgroundColor: '#1565c0' }}
          >
            <Tab
              icon={
                <Badge badgeContent={alertCount} color="error">
                  <People />
                </Badge>
              }
              label="Patient List"
              iconPosition="start"
            />
            <Tab
              icon={<MenuBook />}
              label="Interactive Playbook"
              iconPosition="start"
            />
            <Tab
              icon={
                <Badge badgeContent={lowStockCount} color="warning">
                  <Inventory2 />
                </Badge>
              }
              label="Inventory"
              iconPosition="start"
            />
            <Tab
              icon={
                <Badge badgeContent={pilotWarningCount} color="warning">
                  <Flight />
                </Badge>
              }
              label="Pilot Monitoring"
              iconPosition="start"
            />
          </Tabs>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 3, mb: 4 }}>
          {currentTab === 0 && <PatientList onOpenPlaybook={handleOpenPlaybook} />}
          {currentTab === 1 && <Playbook autoOpenPlaybook={autoOpenPlaybook} onClearAutoOpen={() => setAutoOpenPlaybook(null)} />}
          {currentTab === 2 && <InventoryManagement />}
          {currentTab === 3 && <PilotMonitoring />}
        </Container>

        {/* Footer with Data Source Disclaimer */}
        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: 'auto',
            backgroundColor: '#f5f5f5',
            borderTop: '1px solid #e0e0e0',
          }}
        >
          <Container maxWidth="xl">
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 1 }}>
              <strong>Data Source Disclaimer:</strong> Vital signs reference ranges sourced from:
            </Typography>
            <Typography variant="caption" color="text.secondary" align="center" display="block">
              Johns Hopkins Medicine (
              <a
                href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/vital-signs-body-temperature-pulse-rate-respiration-rate-blood-pressure"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2' }}
              >
                Link
              </a>
              ) • MedlinePlus (
              <a
                href="https://medlineplus.gov/ency/article/002341.htm"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2' }}
              >
                Link
              </a>
              ) • NCBI StatPearls (
              <a
                href="https://www.ncbi.nlm.nih.gov/books/NBK553213/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2' }}
              >
                Link
              </a>
              )
            </Typography>
            <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 1 }}>
              Demo Application • Simulated data for demonstration purposes only
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
