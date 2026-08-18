const express = require('express');
const router = express.Router();
const Tree = require('../models/Tree');
const Seed = require('../models/Seed');
// 👇 1. IMPORT THE AUTH MIDDLEWARE HERE
const { generateDefaultSchedule } = require('../utils/scheduleGenerator');
const TestSchedule = require('../models/TestSchedule');
const verifyToken = require('../middleware/authMiddleware');

// 1. FETCH ALL TREES (For both Admin and Onboarding)
router.get('/list', async (req, res) => {
  try {
    const trees = await Tree.find();
    res.status(200).json(trees);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch trees", error: error.message });
  }
});

// 2. SAVE/SYNC ALL TREES (Bulk update from Admin Panel)
router.post('/save-all', async (req, res) => {
  try {
    const { trees } = req.body;

    // To keep it simple for the admin settings sync:
    // Clear the old collection configurations and insert the newly updated array
    await Tree.deleteMany({});
    
    // Clean data format to match MongoDB IDs
    const formattedTrees = trees.map(t => {
      const { id, ...rest } = t; 
      // If id is a standard timestamp from Date.now(), don't pass it as _id
      return rest;
    });

    const savedTrees = await Tree.insertMany(formattedTrees);
    res.status(200).json({ message: "Tree library synced successfully!", data: savedTrees });
  } catch (error) {
    res.status(500).json({ message: "Failed to sync tree database", error: error.message });
  }
});

// 👇 2. ADD 'verifyToken' AS THE SECOND PARAMETER TO PROTECT THIS ROUTE
// routes/treeRoutes.js

router.post('/complete-onboarding', verifyToken, async (req, res) => {
  try {
    // 1. Log incoming data to your terminal window for auditing
    console.log("Incoming Onboarding Payload Body:", req.body);
    console.log("Decoded Token User Information Data:", req.user);

    const activeUserId = req.user?.userId || req.user?.id; 
    if (!activeUserId) {
      return res.status(401).json({ message: "User validation failed. Invalid token properties structure." });
    }

    // 👇 2. SAFETY CHOKEPOINT: Block multiple entries for the same user account 👇
    const alreadyExists = await Seed.findOne({ userId: activeUserId });
    if (alreadyExists) {
      return res.status(400).json({ 
        message: "Profile onboarding already completed. Redirecting to your active garden companion.",
        data: alreadyExists // Sends back the existing seed so the frontend can recover gracefully
      });
    }

    const {
      treeLibraryId, 
      seedName,
      role,
      currentClass,
      educationBoard,
      preparingFor,
      studyFeeling,
      freshestTime,
      bestLearningMethod,
      focusSubjects,
      testPreference,
      additionalNotes
    } = req.body;

    // 3. Fallback safety wrappers to prevent required schema fields from hitting MongoDB as empty strings
    const newSeed = new Seed({
      userId: activeUserId, // Securely bound to the checked token session
      treeLibraryId,
      seedName: seedName || "My Companion Sprout",
      role: role || "student", 
      currentClass: currentClass || "Not Specified",
      educationBoard: educationBoard || "Not Specified",
      preparingFor: preparingFor || [],
      studyFeeling: studyFeeling || "Neutral",
      freshestTime: freshestTime || "morning", 
      bestLearningMethod: bestLearningMethod || "Mixed",
      focusSubjects: focusSubjects || [],
      testPreference: testPreference || "balanced", 
      additionalNotes: additionalNotes || ""
    });

    await newSeed.save();
    res.status(201).json({ message: "🎉 Onboarding profiles saved successfully!", data: newSeed });

    await generateDefaultSchedule(
      activeUserId, 
      newSeed.focusSubjects, 
      newSeed.freshestTime,
      newSeed.educationBoard, // e.g., 'cbse'
      newSeed.currentClass    // e.g., '10th'
    );
    
  } catch (error) {
    console.error("❌ CRITICAL DATABASE REJECTION SAVING SEED PROFILE ERROR:", error);
    res.status(500).json({ 
      message: "Failed to save onboarding data due to structural properties.", 
      error: error.message 
    });
  }
});

// POST & GET http://localhost:5000/api/tests/schedule
router.route('/schedule')
  .post(verifyToken, async (req, res) => {
    try {
      const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
      if (!activeUserId) {
        return res.status(401).json({ message: "User validation failed. Invalid token properties structure." });
      }

      const { frequency, days, time, subjects, dayAssignments, subjectConfigs } = req.body;

      if (!days || days.length !== frequency) {
        return res.status(400).json({ message: `Please select exactly ${frequency} days (1 paper per day).` });
      }

      if (frequency > 6) {
        return res.status(400).json({ message: "You must leave at least 1 day off for rest! Maximum 6 tests per week." });
      }

      const scheduleData = {
        userId: activeUserId,
        frequency,
        days,
        time: time || 'Evening',
        subjects: Array.isArray(subjects) ? subjects : [],
        dayAssignments: dayAssignments || {},
        subjectConfigs: subjectConfigs || {},
        isActive: true
      };

      // Atomic Upsert: Updates existing schedule or creates a new one
      const savedSchedule = await TestSchedule.findOneAndUpdate(
        { userId: activeUserId, isActive: true },
        scheduleData,
        { new: true, upsert: true, runValidators: true }
      );

      res.status(200).json({ message: "🎉 Test schedule saved successfully!", data: savedSchedule });
    } catch (error) {
      console.error("❌ ERROR SAVING TEST SCHEDULE:", error);
      res.status(500).json({ message: "Failed to save test schedule.", error: error.message });
    }
  })
  .get(verifyToken, async (req, res) => {
    try {
      const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
      const schedule = await TestSchedule.findOne({ userId: activeUserId, isActive: true });
      
      if (!schedule) {
        return res.status(404).json({ message: "No active test schedule found." });
      }
      res.status(200).json(schedule);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedule.", error: error.message });
    }
  });



module.exports = router;