const express = require('express');
const router = express.Router();
const McqQuestion = require('../models/McqQuestion'); 
const SubjectiveQuestion = require('../models/SubjectiveQuestion'); 

// ==========================================
// MCQ ROUTES (Open Access)
// ==========================================

// GET all MCQs
router.get('/mcq', async (req, res) => {
  try {
    const questions = await McqQuestion.find().sort({ createdAt: -1 });
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching MCQs", error: error.message });
  }
});

// POST new MCQ
router.post('/mcq', async (req, res) => {
  try {
    const newQuestion = new McqQuestion(req.body);
    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (error) {
    res.status(400).json({ message: "Failed to create MCQ", error: error.message });
  }
});

// PUT update MCQ
router.put('/mcq/:id', async (req, res) => {
  try {
    const updatedQuestion = await McqQuestion.findByIdAndUpdate(
      req.params.id, 
      { $set: req.body }, 
      { new: true, runValidators: true }
    );
    if (!updatedQuestion) return res.status(404).json({ message: "Question not found" });
    res.status(200).json(updatedQuestion);
  } catch (error) {
    res.status(400).json({ message: "Failed to update MCQ", error: error.message });
  }
});

// DELETE MCQ
router.delete('/mcq/:id', async (req, res) => {
  try {
    await McqQuestion.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete MCQ", error: error.message });
  }
});

// ==========================================
// SUBJECTIVE ROUTES (Open Access)
// ==========================================

// GET all Subjective Questions
router.get('/subjective', async (req, res) => {
  try {
    const questions = await SubjectiveQuestion.find().sort({ createdAt: -1 });
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching Subjective questions", error: error.message });
  }
});

// POST new Subjective Question
router.post('/subjective', async (req, res) => {
  try {
    const newQuestion = new SubjectiveQuestion(req.body);
    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (error) {
    res.status(400).json({ message: "Failed to create Subjective question", error: error.message });
  }
});

// PUT update Subjective Question
router.put('/subjective/:id', async (req, res) => {
  try {
    const updatedQuestion = await SubjectiveQuestion.findByIdAndUpdate(
      req.params.id, 
      { $set: req.body }, 
      { new: true, runValidators: true }
    );
    if (!updatedQuestion) return res.status(404).json({ message: "Question not found" });
    res.status(200).json(updatedQuestion);
  } catch (error) {
    res.status(400).json({ message: "Failed to update Subjective question", error: error.message });
  }
});

// DELETE Subjective Question
router.delete('/subjective/:id', async (req, res) => {
  try {
    await SubjectiveQuestion.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete Subjective question", error: error.message });
  }
});

module.exports = router;