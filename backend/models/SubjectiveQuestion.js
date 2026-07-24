const mongoose = require('mongoose');

const subjectiveQuestionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  sampleAnswer: { type: String, required: true },
  explanation: { type: String, default: "" },
  
  // 👈 1. Exactly ONE hint stored directly here
  hint: { type: String, default: "" }, 
  marks: { type: Number, required: true, default: 2 }, // 2, 5, or 10

  board: { type: String, default: 'CBSE' },
  grade: { type: String, required: true },
  subject: { type: String, required: true },
  chapter: { type: String, required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'High'], required: true },
  questionType: { type: String, enum: ['Short Answer', 'Long Answer'], required: true },

  // 👈 3. Shows if this is from a Previous Year Question paper
  isPYQ: { type: Boolean, default: false }, 
  pyqDetails: { type: String, default: "" } // e.g., "CBSE Board 2024"
}, { timestamps: true });

module.exports = mongoose.model('SubjectiveQuestion', subjectiveQuestionSchema);