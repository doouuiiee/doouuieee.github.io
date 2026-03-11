// ============================================
// APPOINTMENT MODEL - SAO appointments
// ============================================
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Violation', 'Attendance Matters']
  },
  violationType: {
    type: String,
    enum: [
      'Academic Dishonesty',
      'Behavioral Misconduct',
      'Physical Violence & Aggression',
      'Bullying & Harassment',
      'Substance Use & Possession',
      'Vandalism & Theft',
      'Weapons Violation',
      'Policy Violations',
      null
    ],
    default: null
  },
  attendanceConcern: {
    type: String,
    enum: ['3x Late', '5x Late', '3x Absent', '5x Absent', null],
    default: null
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Cancelled', 'Rescheduled', 'Done'],
    default: 'Pending'
  },
  emailSent: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent editing if status is 'Done'
appointmentSchema.pre('save', function(next) {
  if (this.status === 'Done' && !this.isNew) {
    return next(new Error('Cannot edit completed appointments'));
  }
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
