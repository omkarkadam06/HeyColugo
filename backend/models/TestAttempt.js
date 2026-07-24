// const mongoose = require('mongoose');

// const testAttemptSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   testPaperId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestPaper', required: true },
  
//   timeLeftSeconds: { type: Number, required: true },
//   status: { type: String, enum: ['in_progress', 'submitted', 'evaluated'], default: 'in_progress' },
//   checkMode: { type: String, enum: ['self', 'ai', 'expert'], default: 'ai' },
  
//   // 1. Used ONLY if they took a Subjective Test (stores photo/PDF link of written answers)
//   uploadedFileUrl: { type: String, default: "" }, 
  
//   // 2. Used ONLY if they took an MCQ Test (stores selected radio buttons)
//   // e.g., { "question_id_1": "Option A", "question_id_2": "Option C" }
//   mcqAnswers: { type: Map, of: String, default: {} },

//   scoreSecured: { type: Number, default: 0 },
//   aiFeedback: { type: String, default: "" }
// }, { timestamps: true });

// module.exports = mongoose.model('TestAttempt', testAttemptSchema);


const mongoose = require('mongoose');

const testAttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testPaperId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestPaper', required: true },
  
  timeLeftSeconds: { type: Number, required: true },
  status: { type: String, enum: ['in_progress', 'submitted', 'evaluated'], default: 'in_progress' },
  checkMode: { type: String, enum: ['self', 'ai', 'expert'], default: 'ai' },
  
  // 1. Used for Subjective Tests if they upload a photo/PDF of their answer sheet
  uploadedFileUrl: { type: String, default: "" }, 
  
  // 2. 👇 THE BIG UPGRADE: Replaces mcqAnswers. Handles BOTH MCQ and Subjective perfectly!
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
  }],
  // General feedback for the whole paper
}, { timestamps: true });

module.exports = mongoose.model('TestAttempt', testAttemptSchema);