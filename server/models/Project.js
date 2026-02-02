const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  // Student Information
  studentId: {
    type: String,
    required: [true, 'Student ID is required'],
    trim: true
  },
  studentName: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true
  },
  branch: {
    type: String,
    required: [true, 'Branch is required'],
    enum: ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'],
    trim: true
  },
  
  // Project Information
  projectTitle: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 500
  },
  
  // Project Phase
  phase: {
    type: String,
    required: true,
    enum: ['Design', 'Development', 'Testing', 'Completed'],
    default: 'Design'
  },
  
  // Guide Approval
  approvalStatus: {
    type: String,
    required: true,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  guideComments: {
    type: String,
    maxlength: 200,
    default: ''
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on every save
projectSchema.pre('save', function(next) {
  this.lastUpdated = Date.now();
  next();
});

module.exports = mongoose.model('Project', projectSchema);