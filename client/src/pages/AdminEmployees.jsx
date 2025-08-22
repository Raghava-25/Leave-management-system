import React, { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Button, CssBaseline,
  Drawer, List, ListItem, ListItemText, Table, TableHead,
  TableRow, TableCell, TableBody, IconButton
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '/context/AuthContext';

const drawerWidth = 240;

const AdminEmployees = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/employees/all');
      setEmployees(res.data);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Admin - Manage Employees
          </Typography>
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
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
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
        <Typography variant="h5" gutterBottom>All Employees</Typography>
        <Table sx={{ minWidth: 650, border: '1px solid #ccc' }}>
  <TableHead>
    <TableRow sx={{ backgroundColor: '#1976d2' }}>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Email</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Employee ID</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Gender</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>DOB</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
    </TableRow>
  </TableHead>

  <TableBody>
    {employees.map((emp, index) => (
      <TableRow
        key={emp._id}
        sx={{
          backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white',
          '&:hover': { backgroundColor: '#e0f7fa' }
        }}
      >
        <TableCell>{emp.username}</TableCell>
        <TableCell>{emp.email}</TableCell>
        <TableCell>{emp.employeeId}</TableCell>
        <TableCell>{emp.gender}</TableCell>
        <TableCell>{emp.dob?.slice(0, 10)}</TableCell>
        <TableCell>
          <IconButton onClick={() => deleteEmployee(emp._id)} color="error">
            <Delete />
          </IconButton>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

      </Box>
    </Box>
  );
};

export default AdminEmployees;
