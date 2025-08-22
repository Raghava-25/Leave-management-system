import React, { useState } from 'react';
import {
  Box, Button, CssBaseline, Drawer, TextField,
  Toolbar, AppBar, Typography, List, ListItem, ListItemText, Alert
} from '@mui/material';
import { useAuth } from '/context/AuthContext'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const ApplyLeave = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    from: '',
    to: '',
    reason: ''
  });

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.from || !formData.to || !formData.reason) {
      setErrorMsg('All fields are required.');
      setSuccessMsg('');
      return;
    }

    if (!user || !user._id) {
      setErrorMsg('User info missing. Please login again.');
      setSuccessMsg('');
      return;
    }

    try {
      const payload = {
        from: formData.from,
        to: formData.to,
        reason: formData.reason,
        employeeId: user._id 
      };

      const res = await axios.post('http://localhost:5000/api/leaves/apply', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setSuccessMsg(res.data.message || 'Leave applied successfully.');
      setErrorMsg('');
      setFormData({ from: '', to: '', reason: '' });
    } catch (err) {
      console.error('Apply leave error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to apply for leave.');
      setSuccessMsg('');
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Employee Dashboard
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItem button onClick={() => navigate('/employee/leaves')}>
              <ListItemText primary="My Leaves" />
            </ListItem>
            <ListItem button onClick={() => navigate('/employee/apply')}>
              <ListItemText primary="Apply Leave" />
            </ListItem>
            <ListItem button onClick={() => navigate('/employee/profile')}>
              <ListItemText primary="My Profile" />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography variant="h5" gutterBottom>Apply for Leave</Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 500 }}>
          {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}
          {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}

          <TextField
            label="From Date"
            name="from"
            type="date"
            value={formData.from}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            inputProps={{
            min: new Date().toISOString().split('T')[0] // disables past dates
            }}
          />

          <TextField
            label="To Date"
            name="to"
            type="date"
            value={formData.to}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            label="Reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            multiline
            rows={3}
            fullWidth
            margin="normal"
          />

          <Button variant="contained" type="submit" sx={{ mt: 2 }}>
            Submit Application
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ApplyLeave;
