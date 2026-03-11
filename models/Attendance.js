// ============================================
// ATTENDANCE MODEL - Daily attendance records
// ============================================
const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  section: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Present', 'Absent', 'Late', 'Excused']
  },
  lateMinutes: {
    type: Number,
    default: 0
  },
  excuseReason: {
    type: String,
    default: null
  },
  documentationImage: {
    type: String,
    default: null
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  isEditable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Make attendance non-editable after submission
attendanceSchema.pre('save', function(next) {
  if (this.isNew) {
    this.isEditable = false;
  }
  next();
});

module.exports = mongoose.model('Attendance', attendanceSchema);
