const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { auth, isTeacher, isSAO } = require('../middleware/auth');

// Get all students (Teachers and SAO only)
router.get('/', [auth, isTeacher], async (req, res) => {
  try {
    const { gradeLevel, section, strand, search } = req.query;
    let query = {};

    if (gradeLevel) query.gradeLevel = gradeLevel;
    if (section) query.section = section;
    if (strand && strand !== 'N/A') query.strand = strand;

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { lrn: { $regex: search, $options: 'i' } }
      ];
    }

    const students = await Student.find(query)
      .populate('userId', 'email')
      .sort({ lastName: 1, firstName: 1 });

    res.json(students);
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get student by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('userId', 'email');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update student
router.patch('/:id', [auth, isSAO], async (req, res) => {
  try {
    const updates = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('userId', 'email');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({
      message: 'Student updated successfully',
      student
    });
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get students by section
router.get('/section/:section', [auth, isTeacher], async (req, res) => {
  try {
    const students = await Student.find({ section: req.params.section })
      .populate('userId', 'email')
      .sort({ lastName: 1, firstName: 1 });

    res.json(students);
  } catch (error) {
    console.error('Get students by section error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
