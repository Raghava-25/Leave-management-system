const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Leave = require('../models/Leave'); // ✅ Required to delete leaves
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const ADMIN_EMAIL = 'admin@login.com';
const ADMIN_PASSWORD = 'admin';

// @route   POST /api/employees/login
// @desc    Login for admin or employee
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign(
        { role: 'admin', email },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );
      return res.status(200).json({
        message: 'Admin logged in',
        token,
        role: 'admin'
      });
    }

    // Employee login
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { role: 'employee', id: employee._id, email: employee.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      message: 'Employee logged in',
      token,
      role: 'employee',
      user: {
        _id: employee._id, // ✅ Required for leave reference
        username: employee.username,
        email: employee.email,
        employeeId: employee.employeeId,
        gender: employee.gender,
        dob: employee.dob,
      }
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// @route   POST /api/employees/register
// @desc    Register new employee
router.post('/register', async (req, res) => {
  const { username, email, password, employeeId, dob, gender } = req.body;

  try {
    const existingUser = await Employee.findOne({
      $or: [{ email }, { employeeId }]
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Email or Employee ID already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = new Employee({
      username,
      email,
      password: hashedPassword,
      employeeId,
      dob,
      gender
    });

    await newEmployee.save();

    res.status(201).json({ message: 'Employee registered successfully' });

  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// @route   GET /api/employees/all
// @desc    Get all employees
router.get('/all', async (req, res) => {
  try {
    const employees = await Employee.find().select('-password');
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching employees', error: err.message });
  }
});

// @route   DELETE /api/employees/:id
// @desc    Delete employee by ID + associated leaves
router.delete('/:id', async (req, res) => {
  try {
    // Delete the employee
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Delete all leaves associated with the employee
    await Leave.deleteMany({ employee: req.params.id });

    res.status(200).json({ message: 'Employee and associated leaves deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting employee', error: err.message });
  }
});

module.exports = router;
