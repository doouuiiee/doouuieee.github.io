const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { auth, isTeacher, isSAO } = require('../middleware/auth');
const { 
  sendAppointmentConfirmation, 
  sendParentNotification,
  sendAppointmentReminder,
  sendAppointmentCancellation,
  sendAppointmentReschedule
} = require('../utils/emailService');

// Create appointment
router.post('/', [auth, isTeacher], [
  body('studentId').notEmpty(),
  body('date').isISO8601(),
  body('time').notEmpty(),
  body('category').isIn(['Violation', 'Attendance Matters']),
  body('reason').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { studentId, date, time, category, reason, violationType, attendanceConcern, notes } = req.body;

    // Validate that appropriate fields are provided based on category
    if (category === 'Violation' && !violationType) {
      return res.status(400).json({ message: 'Violation type is required for violation appointments' });
    }
    if (category === 'Attendance Matters' && !attendanceConcern) {
      return res.status(400).json({ message: 'Attendance concern type is required for attendance appointments' });
    }

    // Get teacher info
    const teacher = await Teacher.findOne({ userId: req.userId });
    if (!teacher) {
      return res.status(404).json({ message: 'Teacher profile not found' });
    }

    // Get student info
    const student = await Student.findById(studentId).populate('userId');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Create appointment
    const appointment = new Appointment({
      studentId,
      teacherId: teacher._id,
      category,
      reason,
      violationType: category === 'Violation' ? violationType : null,
      attendanceConcern: category === 'Attendance Matters' ? attendanceConcern : null,
      date,
      time,
      status: 'Pending'
    });
    await appointment.save();

    // Prepare email details
    const studentName = `${student.firstName} ${student.lastName}`;
    const teacherName = `${teacher.firstName} ${teacher.lastName}`;
    const appointmentReason = category === 'Violation' ? violationType : `Attendance: ${attendanceConcern}`;

    // Send confirmation email to student
    await sendAppointmentConfirmation(
      student.userId.email,
      studentName,
      teacherName,
      new Date(date).toLocaleDateString(),
      time,
      appointmentReason
    );

    // Send notification to parent
    if (student.parentGuardian && student.parentGuardian.email) {
      await sendParentNotification(
        student.parentGuardian.email,
        student.parentGuardian.name,
        studentName,
        teacherName,
        new Date(date).toLocaleDateString(),
        time,
        appointmentReason
      );
    }

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all appointments (for teachers/SAO)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'teacher') {
      const teacher = await Teacher.findOne({ userId: req.userId });
      query.teacherId = teacher._id;
    }

    const appointments = await Appointment.find(query)
      .populate({
        path: 'studentId',
        populate: { path: 'userId', select: 'email' }
      })
      .populate({
        path: 'teacherId',
        populate: { path: 'userId', select: 'email' }
      })
      .sort({ date: -1 });

    res.json(appointments);
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get student appointments
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const appointments = await Appointment.find({ studentId: req.params.studentId })
      .populate({
        path: 'teacherId',
        populate: { path: 'userId', select: 'email' }
      })
      .sort({ date: -1 });

    res.json(appointments);
  } catch (error) {
    console.error('Get student appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment status
router.patch('/:id/status', [auth, isTeacher], async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate({
        path: 'studentId',
        populate: { path: 'userId', select: 'email' }
      })
      .populate('teacherId');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    appointment.status = status;
    await appointment.save();

    res.json({
      message: 'Appointment status updated',
      appointment
    });
  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel appointment
router.delete('/:id', [auth, isTeacher], async (req, res) => {
  try {
    const { reason } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate({
        path: 'studentId',
        populate: { path: 'userId', select: 'email' }
      })
      .populate('teacherId');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Send cancellation email
    const studentName = `${appointment.studentId.firstName} ${appointment.studentId.lastName}`;
    const teacherName = `${appointment.teacherId.firstName} ${appointment.teacherId.lastName}`;
    await sendAppointmentCancellation(
      appointment.studentId.userId.email,
      studentName,
      teacherName,
      new Date(appointment.date).toLocaleDateString(),
      appointment.time,
      reason || 'No reason provided'
    );

    await Appointment.findByIdAndDelete(req.params.id);

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reschedule appointment
router.patch('/:id/reschedule', [auth, isTeacher], [
  body('newDate').isISO8601(),
  body('newTime').notEmpty()
], async (req, res) => {
  try {
    const { newDate, newTime } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate({
        path: 'studentId',
        populate: { path: 'userId', select: 'email' }
      })
      .populate('teacherId');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const oldDate = new Date(appointment.date).toLocaleDateString();
    const oldTime = appointment.time;

    // Send reschedule email
    const studentName = `${appointment.studentId.firstName} ${appointment.studentId.lastName}`;
    const teacherName = `${appointment.teacherId.firstName} ${appointment.teacherId.lastName}`;
    await sendAppointmentReschedule(
      appointment.studentId.userId.email,
      studentName,
      teacherName,
      oldDate,
      oldTime,
      new Date(newDate).toLocaleDateString(),
      newTime
    );

    appointment.date = newDate;
    appointment.time = newTime;
    await appointment.save();

    res.json({
      message: 'Appointment rescheduled successfully',
      appointment
    });
  } catch (error) {
    console.error('Reschedule appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
