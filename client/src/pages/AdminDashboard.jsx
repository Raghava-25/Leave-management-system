import React from 'react';
import {
  Box, Button, CssBaseline, Drawer, List, ListItem, ListItemText,
  Toolbar, AppBar, Typography, Paper, Divider
} from '@mui/material';
import { useAuth } from '/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />

      {/* AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Admin Dashboard
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>
            Logout
          </Button>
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
            <ListItem button onClick={() => navigate('/admin/employees')}>
              <ListItemText primary="Manage Employees" />
            </ListItem>
            <ListItem button onClick={() => navigate('/admin/leaves')}>
              <ListItemText primary="Leaves Management" />
            </ListItem>
            <ListItem button onClick={() => navigate('/admin/reports')}>
              <ListItemText primary="Reports" />
            </ListItem>
          </List>
          <Divider />
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#f4f6f8' }}>
        <Toolbar />
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h4" gutterBottom>
            Welcome, Admin!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Use the sidebar to manage employees, leaves, and view reports. You are in full control of the system.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
