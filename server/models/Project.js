const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['Team Leader', 'Developer', 'Designer', 'Tester'],
    default: 'Developer'
  }
}, { _id: false });

const guideSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    trim: true
  }
}, { _id: false });

const projectSchema = new mongoose.Schema({
  // Team Information
  teamName: {
    type: String,
    required: [true, 'Team name is required'],
    trim: true
  },
  teamMembers: {
    type: [teamMemberSchema],
    validate: {
      validator: function(v) {
        return v && v.length > 0 && v.length <= 5;
      },
      message: 'Team must have 1-5 members'
    }
  },
  
  // Guide Information
  guide: {
    type: guideSchema,
    required: [true, 'Guide information is required']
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
    maxlength: 1000
  },
  branch: {
    type: String,
    required: [true, 'Branch is required'],
    enum: ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL']
  },
  
  // Project Phase
  phase: {
    type: String,
    required: true,
    enum: ['Planning', 'Design', 'Development', 'Testing', 'Completed'],
    default: 'Planning'
  },
  
  // Guide Approval
  approvalStatus: {
    type: String,
    required: true,
    enum: ['Pending', 'Approved', 'Rejected', 'Needs Revision'],
    default: 'Pending'
  },
  guideComments: {
    type: String,
    maxlength: 500,
    default: ''
  },
  
  // Technology Stack
  technologies: {
    type: [String],
    default: []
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