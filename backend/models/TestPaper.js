const mongoose = require('mongoose');

const testPaperSchema = new mongoose.Schema({
  // 👈 1. ADD THIS LINE SO IT REMEMBERS WHO CREATED IT
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  title: { type: String, required: true },
  subject: { type: String, required: true },
  testType: { type: String, required: true },
  
  paperFormat: { type: String, enum: ['MCQ', 'Subjective'], required: true },
  
  // Changed to not be required in the schema, we will set it in the route
  questionModelName: { type: String, enum: ['McqQuestion', 'SubjectiveQuestion'] },

  totalMarks: { type: Number, required: true },
  durationSeconds: { type: Number, required: true },

  questions: [{
    questionId: { 
      type: mongoose.Schema.Types.ObjectId, 
      required: true, 
      refPath: 'questionModelName' 
    },
    questionNumber: { type: Number, required: true },
    marksAllocated: { type: Number, required: true },

    // 👇 ADD THESE TWO LINES
    chapter: { type: String, default: "General" },
    topic: { type: String, default: "General" }

  }]
}, { timestamps: true });

// REMOVED the problematic .pre('validate') hook.
// We will set questionModelName in the route instead.

module.exports = mongoose.model('TestPaper', testPaperSchema);