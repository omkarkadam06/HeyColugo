const mongoose = require('mongoose');

// Sub-schema for individual subject configurations
const subjectConfigSchema = new mongoose.Schema({
  testType: {
    type: String,
    enum: ['Previous Papers', 'Sample Papers', 'AI Generated Paper', 'Improvement Test'],
    default: 'AI Generated Paper',
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Moderate', 'High'],
    default: 'Moderate',
  },
  format: {
    type: String,
    required: true, 
  },
  chapters: {
    type: [String], // Now accepts an array of strings!
    required: true,
    default: [],
  },
  focusType: {
    type: String,
    enum: ['Full Chapter', 'Select Topics'],
    default: 'Select Topics',
  },
  topics: {
    type: [String],
    default: [],
  }
}, { _id: false });

const testScheduleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    frequency: {
      type: Number,
      required: true,
      min: 1,
      max: 6, // Enforces the mandatory 1-day break at the database level!
      default: 2,
    },
    days: {
      type: [String],
      enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      required: true,
    },
    time: {
      type: String,
      enum: ['Morning', 'Afternoon', 'Evening', 'Night'],
      required: true,
      default: 'Evening',
    },
    subjects: {
      type: [String],
      required: true,
    },
    // Maps each day to a specific subject (e.g., { "Tue": "maths", "Fri": "english" })
    dayAssignments: {
      type: Map,
      of: String,
      default: {},
    },
    // Maps each subject to its custom rules (e.g., { "maths": { difficulty: "High", ... } })
    subjectConfigs: {
      type: Map,
      of: subjectConfigSchema,
      default: {},
    },
    isActive: {
      type: Boolean,
      default: true,
    }
  },
  { timestamps: true }
);

testScheduleSchema.index({ userId: 1, isActive: 1 });

module.exports = mongoose.model('TestSchedule', testScheduleSchema);