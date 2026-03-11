// ============================================
// TEACHER MODEL - Teacher profile information
// ============================================
const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  advisorySection: {
    type: String,
    default: null
  },
  office: {
    type: String,
    required: true,
    enum: [
      'Admin Office', 'Bursar', 'Isolation Room', 'Tech Hub', 'Registrar',
      'TLE 1', 'TLE 2', 'Clinic', 'Canteen', 'MAPEH Room', 'Guidance Office',
      'Students Affairs Office (SAO)', 'Faculty', 'Science Laboratory 1',
      'Science Laboratory 2', 'Library Main', 'Library Extension', 'Computer Laboratory'
    ]
  },
  subjectsHandled: [{
    subjectName: String,
    section: String,
    background: String
  }],
  profilePicture: {
    type: String,
    default: null
  },
  isSAO: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Automatically set isSAO if office is SAO
teacherSchema.pre('save', function(next) {
  if (this.office === 'Students Affairs Office (SAO)') {
    this.isSAO = true;
  }
  next();
});

module.exports = mongoose.model('Teacher', teacherSchema);
