// @ts-nocheck
const express = require('express');
const router = express.Router();
const User = require('../models/User'); 
const TestAttempt = require('../models/TestAttempt'); 

// GET /api/admin/growth
router.get('/', async (req, res) => {
  try {
    // 1. Fetch Raw Data
    const students = await User.find({ role: { $ne: 'admin' } }).lean(); 
    
    // Fetch attempts from the last 60 days to calculate velocity and "stuck" status
    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

    const recentAttempts = await TestAttempt.find({ 
      status: { $in: ['submitted', 'evaluated'] },
      createdAt: { $gte: sixtyDaysAgo }
    })
    .populate('testPaperId', 'subject chapter topic')
    .sort({ createdAt: -1 })
    .lean();

    // 2. Process Student Data & Assign Gamification Stages
    const studentMap = {};
    const stageCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0 };
    const stuckStudentsList = [];
    let fullyGrownCount = 0;

    // Initialize students
    students.forEach((s) => {
      // Determine tree type based on grade for consistent UI mapping
      let tree = 'Neem Tree';
      if (s.grade === '8') tree = 'Mango Tree';
      if (s.grade === '9') tree = 'Banyan Tree';

      studentMap[s._id.toString()] = {
        _id: s._id,
        name: s.fullName || s.name || 'Unknown Student',
        grade: s.grade || "10",
        tree: tree,
        testsTaken: 0,
        lastAttemptDate: null,
        lastFailedTopic: 'General Concepts'
      };
    });

    // Process attempts to calculate stages and find struggling topics
    recentAttempts.forEach((att) => {
      const studentId = att.userId.toString();
      if (!studentMap[studentId]) return;

      const student = studentMap[studentId];
      student.testsTaken += 1;

      // Track the most recent attempt date
      if (!student.lastAttemptDate) {
        student.lastAttemptDate = att.createdAt;
      }

      // If they scored low, log the topic so we know what they are stuck on
      const testPaper = att.testPaperId || {};
      const percentage = Math.round((att.scoreSecured / (testPaper.totalMarks || 100)) * 100);
      if (percentage < 50 && student.lastFailedTopic === 'General Concepts') {
        student.lastFailedTopic = testPaper.topic || testPaper.chapter || testPaper.subject || 'Core Concepts';
      }
    });

    // Calculate Stages and identify Stuck Students
    Object.values(studentMap).forEach((student) => {
      // Dynamic Stage Calculation: 1 stage per 2 tests taken (max stage 10)
      // (If you add a real 'stage' field to your User model later, replace this math with student.stage)
      const calculatedStage = Math.min(10, Math.max(1, Math.floor(student.testsTaken / 2) + 1));
      
      stageCounts[calculatedStage] += 1;
      
      if (calculatedStage === 10) {
        fullyGrownCount += 1;
      }

      // Determine if a student is "Stuck" (Has taken tests, but nothing in the last 7 days)
      if (student.testsTaken > 0) {
        const lastDate = new Date(student.lastAttemptDate).getTime();
        const daysSinceLastTest = Math.floor((Date.now() - lastDate) / (1000 * 60 * 60 * 24));

        if (daysSinceLastTest >= 7 && calculatedStage < 10) {
          stuckStudentsList.push({
            _id: student._id,
            name: student.name,
            grade: student.grade,
            tree: student.tree,
            currentStage: calculatedStage,
            daysStuck: daysSinceLastTest,
            topic: student.lastFailedTopic
          });
        }
      }
    });

    // Format Stage Distribution for Recharts
    const stageDistribution = Object.keys(stageCounts).map(key => ({
      stage: `Stage ${key}`,
      students: stageCounts[key]
    }));

    // 3. Generate Growth Velocity (Last 6 Weeks)
    const velocityMap = { 6: 0, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }; // 1 is current week, 6 is oldest
    const now = Date.now();
    const msInWeek = 1000 * 60 * 60 * 24 * 7;

    recentAttempts.forEach((att) => {
      const attemptTime = new Date(att.createdAt).getTime();
      const weeksAgo = Math.floor((now - attemptTime) / msInWeek) + 1; // 1 to 6
      
      if (weeksAgo >= 1 && weeksAgo <= 6) {
        velocityMap[weeksAgo] += 1;
      }
    });

    // Format Velocity for Recharts (Oldest week first)
    const growthVelocity = [
      { week: 'Wk 1', rate: velocityMap[6] },
      { week: 'Wk 2', rate: velocityMap[5] },
      { week: 'Wk 3', rate: velocityMap[4] },
      { week: 'Wk 4', rate: velocityMap[3] },
      { week: 'Wk 5', rate: velocityMap[2] },
      { week: 'Wk 6', rate: velocityMap[1] } // Current Week
    ];

    // 4. Assemble Final Payload
    // Calculating average weekly progression based on recent velocity
    const totalRecentUpgrades = Object.values(velocityMap).reduce((a, b) => a + b, 0);
    const avgProgression = (totalRecentUpgrades / (students.length || 1) / 6).toFixed(1);

    const responsePayload = {
      kpis: {
        fullyGrown: fullyGrownCount,
        avgProgression: parseFloat(avgProgression),
        avgTimeToFruit: 45 // Static mock for now, requires historical cohort tracking to calculate dynamically
      },
      stageDistribution,
      growthVelocity,
      stuckStudents: stuckStudentsList
    };

    res.status(200).json(responsePayload);

  } catch (error) {
    console.error("Growth Analytics Error:", error);
    res.status(500).json({ message: "Server error generating growth data.", error: error.message });
  }
});

module.exports = router;