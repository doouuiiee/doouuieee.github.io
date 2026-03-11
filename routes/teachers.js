const express = require('express');
const router = express.Router();
const Teacher = require('../models/Teacher');
const { auth, isSAO } = require('../middleware/auth');

// Get all teachers
router.get('/', [auth, isSAO], async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate('userId', 'email')
      .sort({ lastName: 1, firstName: 1 });

    res.json(teachers);
  } catch (error) {
    console.error('Get teachers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get teacher by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate('userId', 'email');

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json(teacher);
  } catch (error) {
    console.error('Get teacher error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update teacher
router.patch('/:id', [auth, isSAO], async (req, res) => {
  try {
    const updates = req.body;
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('userId', 'email');

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json({
      message: 'Teacher updated successfully',
      teacher
    });
  } catch (error) {
    console.error('Update teacher error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
