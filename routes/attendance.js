const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const { auth, isTeacher } = require('../middleware/auth');
const { sendAttendanceAlert } = require('../utils/emailService');

// Submit daily attendance
router.post('/', [auth, isTeacher], [
  body('date').isISO8601(),
  body('section').notEmpty(),
  body('records').isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { date, section, records } = req.body;

    // Check if attendance already exists for this date and section
    const existing = await Attendance.findOne({ date, section });
    if (existing) {
      return res.status(400).json({ message: 'Attendance already submitted for this date' });
    }

    // Create attendance record
    const attendance = new Attendance({
      date,
      section,
      records,
      submittedBy: req.userId
    });
    await attendance.save();

    // Check for consecutive absences and send alerts
    for (const record of records) {
      if (record.status === 'absent') {
        const student = await Student.findById(record.studentId).populate('userId');
        if (student && student.parentGuardian && student.parentGuardian.email) {
          // Count consecutive absences
          const recentAttendance = await Attendance.find({
            section,
            date: { $lte: date },
            'records.studentId': record.studentId
          }).sort({ date: -1 }).limit(5);

          let consecutiveDays = 0;
          for (const att of recentAttendance) {
            const studentRecord = att.records.find(r => r.studentId.toString() === record.studentId.toString());
            if (studentRecord && studentRecord.status === 'absent') {
              consecutiveDays++;
            } else {
              break;
            }
          }

          // Send alert if 3 or more consecutive absences
          if (consecutiveDays >= 3) {
            const studentName = `${student.firstName} ${student.lastName}`;
            await sendAttendanceAlert(
              student.parentGuardian.email,
              student.parentGuardian.name,
              studentName,
              new Date(date).toLocaleDateString(),
              'absent',
              consecutiveDays
            );
          }
        }
      }
    }

    res.status(201).json({
      message: 'Attendance submitted successfully',
      attendance
    });
  } catch (error) {
    console.error('Submit attendance error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
