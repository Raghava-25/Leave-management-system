const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/leaves/apply
// @desc    Employee applies for leave
// @access  Private
router.post('/apply', authMiddleware, async (req, res) => {
  try {
    const { from, to, reason, employeeId } = req.body;

    if (!from || !to || !reason || !employeeId) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const leave = new Leave({
      from,
      to,
      reason,
      employee: employeeId, // Must match the Leave schema's field
    });

    await leave.save();
    res.status(201).json({ message: 'Leave request submitted successfully.', leave });

  } catch (err) {
    console.error('Error applying leave:', err);
    res.status(500).json({ message: 'Failed to submit leave.', error: err.message });
  }
});

// @route   GET /api/leaves/my
// @desc    Get leaves of the logged-in employee
// @access  Private
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(leaves);
  } catch (err) {
    console.error('Error fetching employee leaves:', err);
    res.status(500).json({ message: 'Failed to fetch your leaves.', error: err.message });
  }
});

// @route   GET /api/leaves/all
// @desc    Admin: Get all leave requests with employee info
// @access  Private
router.get('/all', authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('employee', 'username email employeeId') // Populate employee info
      .sort({ createdAt: -1 });

    res.status(200).json(leaves);
  } catch (err) {
    console.error('Error fetching all leaves:', err);
    res.status(500).json({ message: 'Failed to fetch all leave requests.', error: err.message });
  }
});

// @route   PUT /api/leaves/:id
// @desc    Admin: Approve or reject a leave request
// @access  Private
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updatedLeave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('employee', 'username email employeeId');

    if (!updatedLeave) {
      return res.status(404).json({ message: 'Leave request not found.' });
    }

    res.status(200).json({ message: 'Leave status updated.', leave: updatedLeave });
  } catch (err) {
    console.error('Error updating leave:', err);
    res.status(500).json({ message: 'Failed to update leave request.', error: err.message });
  }
});

module.exports = router;
