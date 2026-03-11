// ============================================
// STUDENT MODEL - Student profile information
// ============================================
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lrn: {
    type: String,
    required: true,
    unique: true
  },
  fullName: {
    type: String,
    required: true
  },
  gradeLevel: {
    type: String,
    required: true,
    enum: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']
  },
  section: {
    type: String,
    required: true
  },
  sectionPin: {
    type: String,
    required: true
  },
  strand: {
    type: String,
    default: null
  },
  email: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female']
  },
  parentGuardian: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    contactNumber: { type: String, required: true },
    relationship: { type: String, required: true, enum: ['Mother', 'Father', 'Guardian'] },
    homeAddress: { type: String, required: true },
    parentalConsent: { type: Boolean, required: true, default: false }
  },
  position: {
    type: String,
    default: null
  },
  profilePicture: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Student', studentSchema);
