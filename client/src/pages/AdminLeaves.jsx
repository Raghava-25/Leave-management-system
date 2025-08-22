import React, { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Button, CssBaseline,
  Drawer, List, ListItem, ListItemText, Table, TableHead,
  TableRow, TableCell, TableBody, Select, MenuItem
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '/context/AuthContext';
import axios from 'axios';

const drawerWidth = 240;

const AdminLeaves = () => {
  const { logout, token } = useAuth();
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/leaves/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeaves(res.data);
    } catch (err) {
      console.error('Failed to fetch leaves', err);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leaves/${id}`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchLeaves();
    } catch (err) {
      console.error('Update status failed', err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, [token]);

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6">Admin - Leaves Management</Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer variant="permanent" sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
      }}>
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
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography variant="h5" gutterBottom>
          All Leave Requests
        </Typography>

        <Table sx={{ minWidth: 650, border: '1px solid #ccc' }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#1976d2' }}>
              {['Employee', 'Email', 'From', 'To', 'Reason', 'Status', 'Actions']
                .map(col => (
                  <TableCell
                    key={col}
                    sx={{ color: 'white', fontWeight: 'bold' }}
                  >
                    {col}
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {leaves.map((leave, index) => (
              <TableRow
                key={leave._id}
                sx={{
                  backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white',
                  '&:hover': { backgroundColor: '#e0f7fa' }
                }}
              >
                <TableCell>{leave.employee?.username || 'N/A'}</TableCell>
                <TableCell>{leave.employee?.email || '—'}</TableCell>
                <TableCell>{leave.from?.slice(0, 10)}</TableCell>
                <TableCell>{leave.to?.slice(0, 10)}</TableCell>
                <TableCell>{leave.reason}</TableCell>
                <TableCell>{leave.status}</TableCell>
                <TableCell>
                  <Select
                    value={leave.status}
                    onChange={e => updateStatus(leave._id, e.target.value)}
                    size="small"
                    sx={{ backgroundColor: 'white' }}
                  >
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Approved">Approved</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default AdminLeaves;
