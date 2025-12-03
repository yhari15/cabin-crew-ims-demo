import { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Alert,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import {
  Search,
  CheckCircle,
  Warning,
  Error,
  LocalHospital,
  Medication,
  Healing,
  MonitorHeart,
  AirlineSeatFlat,
  Info,
} from '@mui/icons-material';
import { inventory } from '../mockData';

const InventoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const categories = ['All', 'Emergency Equipment', 'Medications', 'First Aid', 'Oxygen & Breathing', 'Monitoring Devices'];

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setDialogOpen(true);
  };

  const handleClose = () => {
    setDialogOpen(false);
  };

  const handleMarkUsed = () => {
    alert(`Marked ${selectedItem.item} as used. Stock updated.`);
    handleClose();
  };

  const handleRequestRestock = () => {
    alert(`Restock request sent for ${selectedItem.item}`);
    handleClose();
  };

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch = item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'success';
      case 'low':
        return 'warning';
      case 'out':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available':
        return <CheckCircle color="success" />;
      case 'low':
        return <Warning color="warning" />;
      case 'out':
        return <Error color="error" />;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Emergency Equipment':
        return <LocalHospital sx={{ fontSize: 40, color: '#d32f2f' }} />;
      case 'Medications':
        return <Medication sx={{ fontSize: 40, color: '#1976d2' }} />;
      case 'First Aid':
        return <Healing sx={{ fontSize: 40, color: '#ff9800' }} />;
      case 'Monitoring Devices':
        return <MonitorHeart sx={{ fontSize: 40, color: '#388e3c' }} />;
      case 'Oxygen & Breathing':
        return <AirlineSeatFlat sx={{ fontSize: 40, color: '#9c27b0' }} />;
      default:
        return null;
    }
  };

  const isExpiringSoon = (expiryDate) => {
    if (expiryDate === 'N/A') return false;
    const expiry = new Date(expiryDate);
    const today = new Date();
    const monthsUntilExpiry = (expiry - today) / (1000 * 60 * 60 * 24 * 30);
    return monthsUntilExpiry < 6 && monthsUntilExpiry > 0;
  };

  const availableCount = inventory.filter(i => i.status === 'available').length;
  const lowStockCount = inventory.filter(i => i.status === 'low').length;
  const inUseCount = inventory.filter(i => i.inUse).length;
  const expiringSoonCount = inventory.filter(i => isExpiringSoon(i.expiryDate)).length;

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
          Medical Kit Inventory
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Track medical equipment, medications, and supplies
        </Typography>

        {/* Summary Cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <Card sx={{ backgroundColor: '#e8f5e9' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <CheckCircle sx={{ fontSize: 40, color: '#4caf50', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                  {availableCount}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Available
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} md={3}>
            <Card sx={{ backgroundColor: '#fff3e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Warning sx={{ fontSize: 40, color: '#ff9800', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#ff9800' }}>
                  {lowStockCount}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Low Stock
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} md={3}>
            <Card sx={{ backgroundColor: '#e3f2fd' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  {inUseCount}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Currently In Use
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} md={3}>
            <Card sx={{ backgroundColor: '#ffebee' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#d32f2f' }}>
                  {expiringSoonCount}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Expiring Soon
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Alerts */}
        {(lowStockCount > 0 || expiringSoonCount > 0) && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            <Typography variant="body2">
              {lowStockCount > 0 && `${lowStockCount} item(s) have low stock. `}
              {expiringSoonCount > 0 && `${expiringSoonCount} item(s) expiring within 6 months.`}
            </Typography>
          </Alert>
        )}

        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search inventory by name or category..."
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

      {/* Category Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={categoryFilter}
          onChange={(e, newValue) => setCategoryFilter(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          {categories.map((category) => (
            <Tab key={category} label={category} value={category} />
          ))}
        </Tabs>
      </Paper>

      {/* Inventory Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell sx={{ fontWeight: 'bold' }}>Item</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Quantity</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Expiry Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Last Checked</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredInventory.map((item) => (
              <TableRow
                key={item.id}
                hover
                onClick={() => handleItemClick(item)}
                sx={{
                  cursor: 'pointer',
                  backgroundColor: item.inUse ? '#e3f2fd' : 'inherit',
                  '&:hover': {
                    backgroundColor: item.inUse ? '#bbdefb' : '#f5f5f5',
                  },
                }}
              >
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {getCategoryIcon(item.category)}
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {item.item}
                      </Typography>
                      {item.inUse && (
                        <Chip
                          label={`In Use: ${item.usedBy}`}
                          size="small"
                          color="info"
                          sx={{ mt: 0.5 }}
                        />
                      )}
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip label={item.category} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {item.quantity}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(item.status)}
                    label={item.status.toUpperCase()}
                    color={getStatusColor(item.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>
                  <Typography
                    variant="body2"
                    color={isExpiringSoon(item.expiryDate) ? 'error' : 'text.primary'}
                    sx={{ fontWeight: isExpiringSoon(item.expiryDate) ? 'bold' : 'normal' }}
                  >
                    {item.expiryDate}
                  </Typography>
                  {isExpiringSoon(item.expiryDate) && (
                    <Chip label="Expiring Soon" color="error" size="small" sx={{ mt: 0.5 }} />
                  )}
                </TableCell>
                <TableCell>{item.lastChecked}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {filteredInventory.length === 0 && (
        <Paper sx={{ p: 6, textAlign: 'center', mt: 3 }}>
          <Typography variant="h6" color="text.secondary">
            No items found
          </Typography>
        </Paper>
      )}

      {/* Item Details Dialog */}
      <Dialog open={dialogOpen} onClose={handleClose} maxWidth="sm" fullWidth>
        {selectedItem && (
          <>
            <DialogTitle sx={{ backgroundColor: '#1976d2', color: 'white' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {getCategoryIcon(selectedItem.category)}
                <Typography variant="h6" sx={{ ml: 2, fontWeight: 'bold' }}>
                  {selectedItem.item}
                </Typography>
              </Box>
            </DialogTitle>
            <DialogContent sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Chip label={selectedItem.category} color="primary" />
                  <Chip
                    icon={getStatusIcon(selectedItem.status)}
                    label={selectedItem.status.toUpperCase()}
                    color={getStatusColor(selectedItem.status)}
                    sx={{ ml: 1 }}
                  />
                  {selectedItem.inUse && (
                    <Chip label="IN USE" color="info" sx={{ ml: 1 }} />
                  )}
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Quantity
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    {selectedItem.quantity}
                  </Typography>
                </Grid>

                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Location
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {selectedItem.location}
                  </Typography>
                </Grid>

                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Expiry Date
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 'bold',
                      color: isExpiringSoon(selectedItem.expiryDate) ? '#d32f2f' : 'inherit',
                    }}
                  >
                    {selectedItem.expiryDate}
                  </Typography>
                  {isExpiringSoon(selectedItem.expiryDate) && (
                    <Chip label="Expiring Soon" color="error" size="small" sx={{ mt: 0.5 }} />
                  )}
                </Grid>

                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Last Checked
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {selectedItem.lastChecked}
                  </Typography>
                </Grid>

                {selectedItem.inUse && (
                  <>
                    <Grid item xs={12}>
                      <Alert severity="info" icon={<Info />}>
                        <Typography variant="body2">
                          Currently in use by: <strong>{selectedItem.usedBy}</strong>
                        </Typography>
                      </Alert>
                    </Grid>
                  </>
                )}

                {selectedItem.alert && (
                  <Grid item xs={12}>
                    <Alert severity="warning">
                      <Typography variant="body2">{selectedItem.alert}</Typography>
                    </Alert>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={handleClose}>Close</Button>
              <Button variant="outlined" onClick={handleMarkUsed}>
                Mark as Used
              </Button>
              <Button variant="contained" color="warning" onClick={handleRequestRestock}>
                Request Restock
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

export default InventoryManagement;
