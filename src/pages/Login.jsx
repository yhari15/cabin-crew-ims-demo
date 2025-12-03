import { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Card,
  CardContent,
} from '@mui/material';
import {
  Login as LoginIcon,
  Person,
  Lock,
  Info,
  Flight,
} from '@mui/icons-material';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  // Demo credentials for cabin crew
  const demoAccounts = [
    { username: 'crew@demo.com', password: 'crew123', name: 'Sarah Johnson' },
    { username: 'attendant@demo.com', password: 'attendant123', name: 'Michael Chen' },
    { username: 'staff@demo.com', password: 'staff123', name: 'Emily Rodriguez' },
  ];

  const handleChange = (field) => (event) => {
    setCredentials({ ...credentials, [field]: event.target.value });
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const account = demoAccounts.find(
      (acc) => acc.username === credentials.username && acc.password === credentials.password
    );

    if (account) {
      onLogin(account.name);
    } else {
      setError('Invalid credentials. Please use one of the demo accounts below.');
    }
  };

  const quickLogin = (username, password, name) => {
    setCredentials({ username, password });
    setTimeout(() => onLogin(name), 300);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Flight sx={{ fontSize: 60, color: '#1976d2', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Cabin Crew Medical Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Flight AA202 • CHI → MIA
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Demo Login
          </Typography>
        </Box>

        {/* Demo Credentials Info */}
        <Alert severity="info" icon={<Info />} sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
            🎯 Demo Access - Use These Credentials:
          </Typography>
          <Box sx={{ pl: 2 }}>
            {demoAccounts.map((account, idx) => (
              <Box key={idx} sx={{ mb: 1 }}>
                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                  <strong>{account.name}:</strong> {account.username} / {account.password}
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ ml: 2, py: 0, px: 1, fontSize: '0.7rem' }}
                    onClick={() => quickLogin(account.username, account.password, account.name)}
                  >
                    Auto-Fill
                  </Button>
                </Typography>
              </Box>
            ))}
          </Box>
        </Alert>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Login Form */}
        <Box component="form" onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Username / Email"
            value={credentials.username}
            onChange={handleChange('username')}
            margin="normal"
            variant="outlined"
            InputProps={{
              startAdornment: <Person sx={{ mr: 1, color: '#757575' }} />,
            }}
            placeholder="e.g., crew@demo.com"
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={credentials.password}
            onChange={handleChange('password')}
            margin="normal"
            variant="outlined"
            InputProps={{
              startAdornment: <Lock sx={{ mr: 1, color: '#757575' }} />,
            }}
            placeholder="Enter password"
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            type="submit"
            sx={{ mt: 3, py: 1.5 }}
            startIcon={<LoginIcon />}
          >
            Access Dashboard
          </Button>
        </Box>

        {/* Quick Access Cards */}
        <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 4, mb: 2, textAlign: 'center' }}>
          Quick Access (Click to auto-login):
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          {demoAccounts.map((account, idx) => (
            <Card
              key={idx}
              sx={{
                minWidth: 150,
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => quickLogin(account.username, account.password, account.name)}
            >
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  {account.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Cabin Crew
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
          Demo Version - All data is simulated for demonstration purposes
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
