import React from 'react';
import {
  Box, Typography, Paper, CssBaseline, Drawer, AppBar,
  Toolbar, List, ListItem, ListItemText, Button
} from '@mui/material';
import { useAuth } from '/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* ✅ AppBar with Logout */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Employee - My Profile
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Typography variant="body2" sx={{ mr: 2 }}>
            {user?.email}
          </Typography>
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
        </Box>
      </Drawer>

      {/* Profile Details */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography variant="h5" gutterBottom>My Profile</Typography>

        <Paper sx={{ p: 3, width: '60%', boxShadow: 3 }}>
          <Typography variant="subtitle1"><strong>Name:</strong> {user?.username}</Typography>
          <Typography variant="subtitle1"><strong>Email:</strong> {user?.email}</Typography>
          <Typography variant="subtitle1"><strong>Employee ID:</strong> {user?.employeeId}</Typography>
          <Typography variant="subtitle1"><strong>Gender:</strong> {user?.gender}</Typography>
          <Typography variant="subtitle1"><strong>Date of Birth:</strong> {user?.dob?.slice(0, 10)}</Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default Profile;
