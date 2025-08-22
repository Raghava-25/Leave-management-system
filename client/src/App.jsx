import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ProtectedRoute from '../routes/ProtectedRoute.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';

// Admin pages
import AdminEmployees from './pages/AdminEmployees';
import AdminLeaves from './pages/AdminLeaves';
import AdminReports from './pages/AdminReports';

// Employee pages
import EmployeeLeaves from './pages/EmployeeLeaves';
import ApplyLeave from './pages/ApplyLeave';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/employees" element={<ProtectedRoute allowedRole="admin"><AdminEmployees /></ProtectedRoute>} />
          <Route path="/admin/leaves" element={<ProtectedRoute allowedRole="admin"><AdminLeaves /></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute allowedRole="admin"><AdminReports /></ProtectedRoute>} />

          {/* Employee Routes */}
          <Route path="/employee" element={<ProtectedRoute allowedRole="employee"><EmployeeDashboard /></ProtectedRoute>} />
          <Route path="/employee/leaves" element={<ProtectedRoute allowedRole="employee"><EmployeeLeaves /></ProtectedRoute>} />
          <Route path="/employee/apply" element={<ProtectedRoute allowedRole="employee"><ApplyLeave /></ProtectedRoute>} />
          <Route path="/employee/profile" element={<ProtectedRoute allowedRole="employee"><Profile /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
