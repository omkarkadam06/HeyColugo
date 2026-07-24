const mongoose = require('mongoose');

const mcqQuestionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }], // Array of 4 strings: ["A) Photosynthesis", "B) Respiration"...]
  correctAnswer: { type: String, required: true }, // Exactly matches the correct string
  explanation: { type: String, default: "" },
  
  // 👈 1. Exactly ONE hint stored directly here
  hint: { type: String, default: "" }, 
  marks: { type: Number, required: true, default: 1 },

  board: { type: String, default: 'CBSE' },
  grade: { type: String, required: true },
  subject: { type: String, required: true },
  chapter: { type: String, required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'High'], required: true },

  // 👈 3. Shows if this is from a Previous Year Question paper
  isPYQ: { type: Boolean, default: false }, 
  pyqDetails: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model('McqQuestion', mcqQuestionSchema);