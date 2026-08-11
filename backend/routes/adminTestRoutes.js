const express = require('express');
const router = express.Router();
const TestPaper = require('../models/TestPaper'); 
// Make sure your McqQuestion and SubjectiveQuestion models are required here 
// so Mongoose knows what to populate!
require('../models/McqQuestion');
require('../models/SubjectiveQuestion');

// ==========================================
// TEST LIBRARY ROUTES (Open Access for now)
// ==========================================

// 1. GET all tests for the Test Library page
// 1. GET all tests for the Test Library page
router.get('/', async (req, res) => {
    try {
      const tests = await TestPaper.find()
        .populate('questions.questionId')
        .sort({ createdAt: -1 });
  
      const formattedTests = tests.map(test => {
        // 1. Extract unique chapters
        const uniqueChapters = [...new Set(test.questions.map(q => q.chapter))].filter(c => c !== 'General');
        const displayChapters = uniqueChapters.length > 0 ? uniqueChapters.join(', ') : test.testType;
  
        // 2. Safely grab the first question's data to act as the metadata for the whole paper
        const firstQuestionData = test.questions[0]?.questionId || {};
  
        return {
          _id: test._id,
          title: test.title,
          subject: test.subject,
          format: test.paperFormat, // "MCQ" or "Subjective"
          
          // 3. Dynamically map from the first question
          grade: firstQuestionData.grade || "N/A",
          board: firstQuestionData.board?.toUpperCase() || "N/A",
          difficulty: firstQuestionData.difficulty || "Moderate",
          
          duration: Math.round(test.durationSeconds / 60),
          marks: test.totalMarks,
          chapters: displayChapters,
          createdAt: test.createdAt,
          
          // 4. Map questions and include options for MCQs
          questions: test.questions.map(q => {
            const questionData = q.questionId || {}; 
            return {
              _id: questionData._id,
              questionText: questionData.questionText || "Question text missing",
              marks: q.marksAllocated,
              options: questionData.options || [], // Will be populated for MCQs, empty for Subjective
              sampleAnswer: questionData.correctAnswer || questionData.sampleAnswer || "Answer not provided", 
              chapter: q.chapter,
              topic: q.topic
            };
          })
        };
      });
  
      res.status(200).json(formattedTests);
    } catch (error) {
      console.error("Test fetch error:", error);
      res.status(500).json({ message: "Error fetching tests", error: error.message });
    }
  });

// 2. DELETE a test
router.delete('/:id', async (req, res) => {
  try {
    await TestPaper.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Test deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete test", error: error.message });
  }
});

module.exports = router;