
const mongoose = require('mongoose');

const testAttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testPaperId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestPaper', required: true },
  
  timeLeftSeconds: { type: Number, required: true },
  
  // 👇 UPDATED: Added 'evaluation_failed' to the allowed statuses
  status: { type: String, enum: ['in_progress', 'paused','submitted', 'evaluated', 'evaluation_failed'], default: 'in_progress' },
  checkMode: { type: String, enum: ['self', 'ai', 'expert'], default: 'ai' },
  
  // 1. Used for Subjective Tests if they upload a photo/PDF of their answer sheet
  uploadedFileUrl: { type: String, default: "" }, 
  
  // 👇 NEW: Captures the exact reason the AI rejected the document
  failureReason: { type: String, default: "" },

  // 2. THE BIG UPGRADE: Replaces mcqAnswers. Handles BOTH MCQ and Subjective perfectly!
  responses: [{
    questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
    userAnswer: { type: String, default: "" }, // What they clicked (MCQ) or typed (Subjective)
    
    // Detailed Evaluation Data (Crucial for the Client's Detail Page)
    isAttempted: { type: Boolean, default: false },
    isCorrect: { type: Boolean, default: false }, // For MCQ
    marksAwarded: { type: Number, default: 0 },   // e.g., 1 for MCQ, or 8.5 for Subjective
    
    // AI feedback for THIS specific question
    aiFeedback: { type: String, default: "" } 
  }],

  // Overall Test Data
  scoreSecured: { type: Number, default: 0 },
  overallAiFeedback: { type: String, default: "" } ,
  
  earnedBadges: [{ 
    type: String 
  }]
}, { timestamps: true });

module.exports = mongoose.model('TestAttempt', testAttemptSchema);
