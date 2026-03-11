// ============================================
// CLASS OFFICER MODEL - Student officer positions
// ============================================
const mongoose = require('mongoose');

const classOfficerSchema = new mongoose.Schema({
  section: {
    type: String,
    required: true
  },
  boardOfDirectors: {
    chairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    viceChairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    secretary: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }]
  },
  supervisoryCommittee: {
    chairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    viceChairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    secretary: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null }
  },
  creditCommittee: {
    chairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    viceChairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    secretary: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null }
  },
  electionCommittee: {
    chairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    viceChairperson: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    secretary: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null }
  },
  muse: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
  prince: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ClassOfficer', classOfficerSchema);
