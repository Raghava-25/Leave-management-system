import React, { useEffect, useState } from 'react';
import {
  Box, CssBaseline, Drawer, Toolbar, AppBar, Typography,
  List, ListItem, ListItemText, Table, TableHead, TableRow,
  TableCell, TableBody, Paper, Button, Alert
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const MyLeaves = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/leaves/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLeaves(res.data);
      } catch (err) {
        console.error("Error fetching leaves:", err);
        setError('Failed to load leave data.');
      }
    };

    if (user) fetchLeaves();
  }, [user, token]);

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
        <Typography variant="h5" gutterBottom>My Leave Requests</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Paper elevation={3} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>From</TableCell>
                <TableCell>To</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaves.map((leave) => (
                <TableRow key={leave._id}>
                  <TableCell>{new Date(leave.from).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(leave.to).toLocaleDateString()}</TableCell>
                  <TableCell>{leave.reason}</TableCell>
                  <TableCell>{leave.status}</TableCell>
                </TableRow>
              ))}
              {leaves.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">No leave records found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>
    </Box>
  );
};

export default MyLeaves;
