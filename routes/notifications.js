const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { sendClassOfficerAppointment } = require('../utils/emailService');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');

// Send class officer appointment notification
router.post('/class-officer', auth, async (req, res) => {
  try {
    const { studentId, position, section } = req.body;

    const student = await Student.findById(studentId).populate('userId');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const teacher = await Teacher.findOne({ userId: req.userId });
    const teacherName = teacher ? `${teacher.firstName} ${teacher.lastName}` : 'Your Adviser';
    const studentName = `${student.firstName} ${student.lastName}`;

    await sendClassOfficerAppointment(
      student.userId.email,
      studentName,
      position,
      section,
      teacherName
    );

    res.json({ message: 'Notification sent successfully' });
  } catch (error) {
    console.error('Send notification error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
