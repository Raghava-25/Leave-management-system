import React from 'react';
import {
  Box, Button, CssBaseline, Drawer, List, ListItem, ListItemText,
  Toolbar, AppBar, Typography, Paper, Divider
} from '@mui/material';
import { useAuth } from '/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const EmployeeDashboard = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Employee Dashboard
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer variant="permanent" sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}>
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
          <Divider />
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#f4f6f8' }}>
        <Toolbar />
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h4" gutterBottom>
            Welcome, {user?.username || 'Employee'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            You can manage your leaves, apply for new ones, or check your profile using the options on the left sidebar.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default EmployeeDashboard;
