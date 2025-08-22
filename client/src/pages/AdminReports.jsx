import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Table, TableHead, TableRow, TableCell, TableBody,
  Button, CssBaseline, Drawer, List, ListItem, ListItemText, Toolbar, AppBar
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const AdminReports = () => {
  const [leaves, setLeaves] = useState([]);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const fetchLeaves = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/leaves/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeaves(res.data);
    } catch (err) {
      console.error('Error fetching leaves', err);
    }
  };

  useEffect(() => {
    if (token) fetchLeaves();
  }, [token]);

  const formatDate = (isoString) => {
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const exportCSV = () => {
  const headers = ['Employee', 'From', 'To', 'Reason', 'Status'];
  const rows = leaves.map((leave) => [
    leave.employee?.username || '',
    leave.from ? formatDate(leave.from) : '',
    leave.to ? formatDate(leave.to) : '',
    leave.reason || '',
    leave.status || ''
  ]);

  let csvContent = "data:text/csv;charset=utf-8," +
    [headers, ...rows].map(e => e.join(",")).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "leave_report.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Admin - Leave Reports
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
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
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Typography variant="h5" gutterBottom>Leave Reports</Typography>
        <Button variant="contained" sx={{ mb: 2 }} onClick={exportCSV}>Export CSV</Button>
        <Table sx={{ minWidth: 650, border: '1px solid #ccc' }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#1976d2' }}>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Employee</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>From</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>To</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Reason</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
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
                <TableCell>{leave.from?.slice(0, 10)}</TableCell>
                <TableCell>{leave.to?.slice(0, 10)}</TableCell>
                <TableCell>{leave.reason}</TableCell>
                <TableCell>{leave.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default AdminReports;
