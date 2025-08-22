// server/routes/reportRoutes.js

const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Leave = require('../models/Leave');

// Admin summary report
router.get('/summary', async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const totalLeaves = await Leave.countDocuments();

    const approved = await Leave.countDocuments({ status: 'approved' });
    const pending = await Leave.countDocuments({ status: 'pending' });
    const rejected = await Leave.countDocuments({ status: 'rejected' });

    res.status(200).json({
      totalEmployees,
      totalLeaves,
      approved,
      pending,
      rejected
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch report', error: err.message });
  }
});

module.exports = router;
