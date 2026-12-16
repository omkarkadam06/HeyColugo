

const express = require('express');
const router = express.Router();
const TestSchedule = require('../models/TestSchedule');
const TestPaper = require('../models/TestPaper');
const TestAttempt = require('../models/TestAttempt');
const McqQuestion = require('../models/McqQuestion');
const SubjectiveQuestion = require('../models/SubjectiveQuestion');
const Seed = require('../models/Seed');
const { evaluateSubjectivePaper } = require('../services/aiGrader');
const { awardBadges } = require('../utils/badgeEngine');

// 🛡️ BULLETPROOF IMPORT: Handles both module.exports = verifyToken AND module.exports = { verifyToken }
const authImport = require('../middleware/authMiddleware');
const verifyToken = typeof authImport === 'function' ? authImport : (authImport.verifyToken || authImport.protect || authImport.default);

// ==========================================
// 1. SCHEDULE ROUTES
// ==========================================

router.route('/schedule')
  .post(verifyToken, async (req, res) => {
    try {
      const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
      if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

      const { frequency, days, time, subjects, dayAssignments, subjectConfigs } = req.body;

      if (!days || days.length !== frequency) return res.status(400).json({ message: `Please select exactly ${frequency} days.` });
      if (frequency > 6) return res.status(400).json({ message: "Maximum 6 tests per week." });

      let finalDayAssignments = dayAssignments || {};
      if (Object.keys(finalDayAssignments).length === 0 && days.length > 0 && subjects && subjects.length > 0) {
        days.forEach(day => {
          finalDayAssignments[day] = subjects[0];
        });
      }

      const scheduleData = {
        userId: activeUserId,
        frequency,
        days,
        time: time || 'Evening',
        subjects: Array.isArray(subjects) ? subjects : [],
        dayAssignments: finalDayAssignments,
        subjectConfigs: subjectConfigs || {},
        isActive: true
      };

      const savedSchedule = await TestSchedule.findOneAndUpdate(
        { userId: activeUserId, isActive: true },
        scheduleData,
        { new: true, upsert: true, runValidators: true }
      );

      res.status(200).json({ message: "Test schedule saved successfully!", data: savedSchedule });
    } catch (error) {
      console.error("❌ ERROR SAVING SCHEDULE:", error);
      res.status(500).json({ message: "Failed to save test schedule.", error: error.message });
    }
  })
  .get(verifyToken, async (req, res) => {
    try {
      let activeUserId = req.user?.userId || req.user?.id || req.user?._id;

      const requestedChildId = req.query.childId;

      // 🌟 PARENT-TO-CHILD RESOLUTION WRAPPER 🌟
      const User = require('../models/User'); // Ensure User model is required or available at top
      const currentUser = await User.findById(activeUserId);
      if (currentUser && currentUser.role === 'parent') {
          if (requestedChildId && currentUser.linkedChildren.some(id => id.toString() === requestedChildId)) {
              activeUserId = requestedChildId;
          } else if (currentUser.linkedChildren && currentUser.linkedChildren.length > 0) {
              activeUserId = currentUser.linkedChildren[0]; 
          } else {
              return res.status(200).json({ schedule: null, lockedDays: [] });
          }
      }

      let scheduleObj = await TestSchedule.findOne({ userId: activeUserId, isActive: true }).lean();

      if (!scheduleObj) return res.status(200).json({ schedule: null, lockedDays: [] }); 

      if (Object.keys(scheduleObj.dayAssignments || {}).length === 0 && scheduleObj.days?.length > 0 && scheduleObj.subjects?.length > 0) {
        scheduleObj.dayAssignments = {};
        scheduleObj.days.forEach(day => {
          scheduleObj.dayAssignments[day] = scheduleObj.subjects[0];
        });
      }

      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      const todaysAttempts = await TestAttempt.find({
        userId: activeUserId,
        createdAt: { $gte: startOfDay }
      })
      .populate('testPaperId')
      .sort({ createdAt: -1 }) 
      .lean();

      const completedSubjects = [];
      const completedAttemptsMap = {};

      todaysAttempts.forEach(attempt => {
        if (attempt.testPaperId) {
          const subject = attempt.testPaperId.subject.toLowerCase();
          
          if (!completedSubjects.includes(subject)) {
            completedSubjects.push(subject);
          }
          
          if (!completedAttemptsMap[subject]) {
            completedAttemptsMap[subject] = attempt; 
          }
        }
      });

      const today = new Date();
      const dayOfWeek = today.getDay(); 
      const diffToMonday = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); 
      
      const startOfWeek = new Date(today.setDate(diffToMonday));
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      const weeklyAttempts = await TestAttempt.find({
        userId: activeUserId,
        status: { $in: ['submitted', 'evaluated'] },
        createdAt: { $gte: startOfWeek, $lte: endOfWeek }
      });

      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const lockedDays = [];

      weeklyAttempts.forEach(attempt => {
        const testDate = new Date(attempt.createdAt);
        const dayStr = dayNames[testDate.getDay()]; 
        
        if (!lockedDays.includes(dayStr)) {
          lockedDays.push(dayStr);
        }
      });

      res.status(200).json({
        ...scheduleObj,
        completedSubjects: completedSubjects,     
        completedAttemptsMap: completedAttemptsMap, 
        lockedDays: lockedDays                  
      });

    } catch (error) {
      console.error("❌ ERROR FETCHING SCHEDULE:", error);
      res.status(500).json({ message: "Failed to fetch schedule.", error: error.message });
    }
  });

// ==========================================
// 2. ON-DEMAND TEST GENERATION ROUTE
// ==========================================
// router.post('/generate', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

//     const subject = req.body.subject;

//     let config = req.body;
//     if (req.body.subjectConfigs && req.body.subjectConfigs[subject]) {
//       config = req.body.subjectConfigs[subject];
//     } else if (req.body.config) {
//       config = req.body.config;
//     }

//     const testType = config.testType || req.body.testType;
//     const format = config.format || req.body.format;
//     const difficulty = config.difficulty || req.body.difficulty;
//     const focusType = config.focusType || req.body.focusType;
//     const board = config.board || req.body.board;
//     const grade = config.grade || req.body.grade;

//     const isMCQ = format && format.toUpperCase().includes('MCQ');
//     const paperFormat = isMCQ ? 'MCQ' : 'Subjective';

//     let selectedChapters = [];
//     if (Array.isArray(config.chapters) && config.chapters.length > 0) {
//       selectedChapters = config.chapters;
//     } else if (typeof config.chapters === 'string' && config.chapters.trim() !== '') {
//       selectedChapters = [config.chapters]; 
//     }

//     let selectedTopics = [];
//     if (Array.isArray(config.topics) && config.topics.length > 0) {
//       selectedTopics = config.topics;
//     } else if (typeof config.topics === 'string' && config.topics.trim() !== '') {
//       selectedTopics = [config.topics];
//     }

//     const MCQ_COUNT = 10;
//     const targetMarks = isMCQ ? MCQ_COUNT : (format ? parseInt(format.match(/\d+/)?.[0]) || 40 : 40);

//     let paperSubtitle = "Full Syllabus";
//     if (focusType === 'Select Topics' && selectedTopics.length > 0) {
//       paperSubtitle = selectedTopics.length === 1 ? selectedTopics[0] : `${selectedTopics.length} Topics`;
//     } else if (selectedChapters.length > 0) {
//       paperSubtitle = selectedChapters.length === 1 ? selectedChapters[0] : `${selectedChapters.length} Chapters`;
//     }
    
//     const paperTitle = `${subject.toUpperCase()} Test - ${paperSubtitle}`;

//     // --- Prevent Duplicates Today & Resume Active Tests ---
//     const todayStart = new Date();
//     todayStart.setHours(0, 0, 0, 0);

//     const existingPaper = await TestPaper.findOne({
//       userId: activeUserId,
//       subject: subject,
//       title: paperTitle,
//       createdAt: { $gte: todayStart }
//     }).populate('questions.questionId');

//     // 🌟 THE FIX: Track the attempt at generation! 🌟
//     if (existingPaper) {
//       let existingAttempt = await TestAttempt.findOne({ testPaperId: existingPaper._id, userId: activeUserId });
//       if (!existingAttempt) {
//         existingAttempt = await TestAttempt.create({
//           userId: activeUserId,
//           testPaperId: existingPaper._id,
//           timeLeftSeconds: existingPaper.durationSeconds,
//           status: 'in_progress',
//           checkMode: 'ai'
//         });
//       }
//       return res.status(200).json({ testPaper: existingPaper, attempt: existingAttempt });
//     }

//     const matchQuery = { subject, difficulty };
//     if (board) matchQuery.board = board;
//     if (grade) matchQuery.grade = grade;
//     if (testType === 'Previous Papers') matchQuery.isPYQ = true;

//     if (focusType === 'Select Topics' && selectedTopics.length > 0) {
//       matchQuery.topic = { $in: selectedTopics }; 
//     } else if (selectedChapters.length > 0) {
//       matchQuery.chapter = { $in: selectedChapters }; 
//     }

//     const QuestionModel = isMCQ ? McqQuestion : SubjectiveQuestion;
//     const questionPool = await QuestionModel.aggregate([
//       { $match: matchQuery },
//       { $sample: { size: 300 } } 
//     ]);

//     if (!questionPool || questionPool.length === 0) {
//       const pyqMsg = testType === 'Previous Papers' ? " Previous Year" : "";
//       return res.status(404).json({
//         message: `No${pyqMsg} questions found matching Difficulty: ${difficulty} for the selected syllabus.`
//       });
//     }

//     const distributionKey = (focusType === 'Select Topics') ? 'topic' : 'chapter';
//     const groupedQuestions = {};

//     questionPool.forEach(q => {
//       const key = q[distributionKey] || 'General';
//       if (!groupedQuestions[key]) groupedQuestions[key] = [];
//       groupedQuestions[key].push(q);
//     });

//     const groupKeys = Object.keys(groupedQuestions);
//     let allocatedMarksTracker = 0;
//     const formattedQuestions = [];

//     if (isMCQ) {
//       if (questionPool.length < MCQ_COUNT) {
//         return res.status(404).json({ message: `Not enough MCQ questions! Need ${MCQ_COUNT}, found ${questionPool.length}.` });
//       }

//       let currentGroupIdx = 0;
//       while (formattedQuestions.length < MCQ_COUNT) {
//         let foundAQuestion = false;

//         for (let i = 0; i < groupKeys.length; i++) {
//           const key = groupKeys[(currentGroupIdx + i) % groupKeys.length];
//           if (groupedQuestions[key].length > 0) {
//             const q = groupedQuestions[key].pop(); 
//             formattedQuestions.push({
//               questionId: q._id,
//               questionNumber: formattedQuestions.length + 1,
//               marksAllocated: q.marks || 1,
//               chapter: q.chapter || "General", 
//               topic: q.topic || "General"      
//             });
//             allocatedMarksTracker += (q.marks || 1);
//             currentGroupIdx = (currentGroupIdx + i + 1) % groupKeys.length; 
//             foundAQuestion = true;
//             break;
//           }
//         }
//         if (!foundAQuestion) break; 
//       }

//     } else {
//       const totalAvailableMarks = questionPool.reduce((sum, q) => sum + (q.marks || 2), 0);
//       if (totalAvailableMarks < targetMarks) {
//         return res.status(404).json({
//           message: `Not enough questions! You asked for a ${targetMarks}-mark paper, but the database only has ${totalAvailableMarks} marks available for this selection.`
//         });
//       }

//       groupKeys.forEach(k => groupedQuestions[k].sort((a, b) => (b.marks || 2) - (a.marks || 2)));

//       let currentGroupIdx = 0;
//       let stuckCount = 0; 

//       while (allocatedMarksTracker < targetMarks) {
//         const key = groupKeys[currentGroupIdx];
//         const group = groupedQuestions[key];
//         let addedQuestionThisTurn = false;

//         for (let i = 0; i < group.length; i++) {
//           const qMarks = group[i].marks || 2;

//           if (allocatedMarksTracker + qMarks <= targetMarks) {
//             const q = group.splice(i, 1)[0]; 
//             formattedQuestions.push({
//               questionId: q._id,
//               questionNumber: formattedQuestions.length + 1,
//               marksAllocated: qMarks,
//               chapter: q.chapter || "General", 
//               topic: q.topic || "General"
//             });
//             allocatedMarksTracker += qMarks;
//             addedQuestionThisTurn = true;
//             break;
//           }
//         }

//         if (!addedQuestionThisTurn) {
//           stuckCount++;
//         } else {
//           stuckCount = 0; 
//         }

//         if (stuckCount >= groupKeys.length) break;
//         currentGroupIdx = (currentGroupIdx + 1) % groupKeys.length; 
//       }
//     }

//     const newPaper = new TestPaper({
//       userId: activeUserId,
//       title: paperTitle,
//       subject,
//       testType: testType || 'AI Generated Paper',
//       paperFormat,
//       questionModelName: (paperFormat === 'MCQ') ? 'McqQuestion' : 'SubjectiveQuestion',
//       totalMarks: allocatedMarksTracker,
//       durationSeconds: isMCQ ? 1800 : (targetMarks * 120),
//       questions: formattedQuestions
//     });

//     const savedPaper = await newPaper.save();

//     // 🌟 THE FIX: Create the tracking attempt right away! 🌟
//     const newAttempt = new TestAttempt({
//       userId: activeUserId,
//       testPaperId: savedPaper._id,
//       timeLeftSeconds: savedPaper.durationSeconds,
//       status: 'in_progress',
//       checkMode: 'ai'
//     });
//     const savedAttempt = await newAttempt.save();

//     const finalPaper = await TestPaper.findById(savedPaper._id).populate('questions.questionId');
//     res.status(201).json({ testPaper: finalPaper, attempt: savedAttempt });

//   } catch (error) {
//     console.error("❌ ERROR GENERATING PAPER:", error);
//     res.status(500).json({ message: "Failed to generate paper.", error: error.message });
//   }
// });


router.post('/generate', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

    // 👇 1. PRINT INCOMING FRONTEND REQUEST TO TERMINAL 👇
    console.log("📥 === INCOMING GENERATE TEST REQUEST ===");
    console.log(JSON.stringify(req.body, null, 2));
    console.log("===========================================");

    const subject = req.body.subject;

    let config = req.body;
    if (req.body.subjectConfigs && req.body.subjectConfigs[subject]) {
      config = req.body.subjectConfigs[subject];
    } else if (req.body.config) {
      config = req.body.config;
    }

    const testType = config.testType || req.body.testType;
    const format = config.format || req.body.format;
    const difficulty = config.difficulty || req.body.difficulty;
    const focusType = config.focusType || req.body.focusType;
    const seedProfile = await Seed.findOne({ userId: activeUserId });
    const board = seedProfile?.educationBoard || config.board || req.body.board || 'cbse';
    const grade = seedProfile?.currentClass || config.grade || req.body.grade || '10th';

    const isMCQ = format && format.toUpperCase().includes('MCQ');
    const paperFormat = isMCQ ? 'MCQ' : 'Subjective';

    let selectedChapters = [];
    if (Array.isArray(config.chapters) && config.chapters.length > 0) {
      selectedChapters = config.chapters;
    } else if (typeof config.chapters === 'string' && config.chapters.trim() !== '') {
      selectedChapters = [config.chapters]; 
    }

    let selectedTopics = [];
    if (Array.isArray(config.topics) && config.topics.length > 0) {
      selectedTopics = config.topics;
    } else if (typeof config.topics === 'string' && config.topics.trim() !== '') {
      selectedTopics = [config.topics];
    }

    const MCQ_COUNT = 10;
    const targetMarks = isMCQ ? MCQ_COUNT : (format ? parseInt(format.match(/\d+/)?.[0]) || 40 : 40);

    let paperSubtitle = "Full Syllabus";
    if (focusType === 'Select Topics' && selectedTopics.length > 0) {
      paperSubtitle = selectedTopics.length === 1 ? selectedTopics[0] : `${selectedTopics.length} Topics`;
    } else if (selectedChapters.length > 0) {
      paperSubtitle = selectedChapters.length === 1 ? selectedChapters[0] : `${selectedChapters.length} Chapters`;
    }
    
    const paperTitle = `${subject.toUpperCase()} Test - ${paperSubtitle}`;

    // --- Prevent Duplicates Today & Resume Active Tests ---
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const existingPaper = await TestPaper.findOne({
      userId: activeUserId,
      subject: subject,
      title: paperTitle,
      createdAt: { $gte: todayStart }
    }).populate('questions.questionId');

    // Track the attempt at generation
    if (existingPaper) {
      let existingAttempt = await TestAttempt.findOne({ testPaperId: existingPaper._id, userId: activeUserId });
      if (!existingAttempt) {
        existingAttempt = await TestAttempt.create({
          userId: activeUserId,
          testPaperId: existingPaper._id,
          timeLeftSeconds: existingPaper.durationSeconds,
          status: 'in_progress',
          checkMode: 'ai'
        });
      }
      return res.status(200).json({ testPaper: existingPaper, attempt: existingAttempt });
    }

    // 🌟 SMART FUZZY MATCHER FOR EXCEL ENCODING ISSUES () 🌟
    const createFuzzyRegex = (text) => {
      // 1. Escape normal regex characters first
      let escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // 2. Replace hyphens, dashes, and quotes with wildcard '.'
      escaped = escaped.replace(/['"’‘\-–—]/g, '.');
      return new RegExp(`^${escaped}$`, 'i');
    };

    // 👇 2. SMART QUERY BUILDER (Regex & Cleaning) 👇
    const matchQuery = { 
      subject: { $regex: new RegExp(`^${subject}$`, 'i') }, 
      difficulty: { $regex: new RegExp(`^${difficulty}$`, 'i') } 
    };

    if (board) matchQuery.board = { $regex: new RegExp(`^${board}$`, 'i') };
    
    // Clean grade (e.g., '10th_cbse' becomes '10')
    if (grade) {
      const cleanGrade = String(grade).replace(/[^0-9]/g, '');
      if (cleanGrade) matchQuery.grade = cleanGrade;
    }
    
    if (testType === 'Previous Papers') matchQuery.isPYQ = true;

    // Apply Fuzzy Matcher to Topics and Chapters
    if (focusType === 'Select Topics' && selectedTopics.length > 0) {
      matchQuery.topic = { $in: selectedTopics.map(t => createFuzzyRegex(t)) }; 
    } else if (selectedChapters.length > 0) {
      matchQuery.chapter = { $in: selectedChapters.map(c => createFuzzyRegex(c)) }; 
    }

    console.log("🔍 Runing DB Match Query:", JSON.stringify(matchQuery, null, 2));

    const QuestionModel = isMCQ ? McqQuestion : SubjectiveQuestion;
    
    let questionPool = await QuestionModel.aggregate([
      { $match: matchQuery },
      { $sample: { size: 300 } } 
    ]);

    // 👇 3. INTELLIGENT FALLBACK 👇
    // If no questions found for exact difficulty, try fetching ANY difficulty for that chapter
    if (!questionPool || questionPool.length === 0) {
      console.log(`⚠️ No questions found for Difficulty: ${difficulty}. Retrying without difficulty filter...`);
      const fallbackQuery = { ...matchQuery };
      delete fallbackQuery.difficulty;
      
      questionPool = await QuestionModel.aggregate([
        { $match: fallbackQuery },
        { $sample: { size: 300 } }
      ]);
    }

    if (!questionPool || questionPool.length === 0) {
      console.log("❌ DB Returned 0 questions even after fallback.");
      const pyqMsg = testType === 'Previous Papers' ? " Previous Year" : "";
      return res.status(404).json({
        message: `No${pyqMsg} questions found in database for ${subject} (Grade: ${grade}). Please check chapter names.`
      });
    }

    const distributionKey = (focusType === 'Select Topics') ? 'topic' : 'chapter';
    const groupedQuestions = {};

    questionPool.forEach(q => {
      const key = q[distributionKey] || 'General';
      if (!groupedQuestions[key]) groupedQuestions[key] = [];
      groupedQuestions[key].push(q);
    });

    const groupKeys = Object.keys(groupedQuestions);
    let allocatedMarksTracker = 0;
    const formattedQuestions = [];

    if (isMCQ) {
      if (questionPool.length < MCQ_COUNT) {
        return res.status(404).json({ message: `Not enough MCQ questions! Need ${MCQ_COUNT}, found ${questionPool.length}.` });
      }

      let currentGroupIdx = 0;
      while (formattedQuestions.length < MCQ_COUNT) {
        let foundAQuestion = false;

        for (let i = 0; i < groupKeys.length; i++) {
          const key = groupKeys[(currentGroupIdx + i) % groupKeys.length];
          if (groupedQuestions[key].length > 0) {
            const q = groupedQuestions[key].pop(); 
            formattedQuestions.push({
              questionId: q._id,
              questionNumber: formattedQuestions.length + 1,
              marksAllocated: q.marks || 1,
              chapter: q.chapter || "General", 
              topic: q.topic || "General"      
            });
            allocatedMarksTracker += (q.marks || 1);
            currentGroupIdx = (currentGroupIdx + i + 1) % groupKeys.length; 
            foundAQuestion = true;
            break;
          }
        }
        if (!foundAQuestion) break; 
      }

    } else {
      const totalAvailableMarks = questionPool.reduce((sum, q) => sum + (q.marks || 2), 0);
      if (totalAvailableMarks < targetMarks) {
        return res.status(404).json({
          message: `Not enough questions! You asked for a ${targetMarks}-mark paper, but the database only has ${totalAvailableMarks} marks available for this selection.`
        });
      }

      groupKeys.forEach(k => groupedQuestions[k].sort((a, b) => (b.marks || 2) - (a.marks || 2)));

      let currentGroupIdx = 0;
      let stuckCount = 0; 

      while (allocatedMarksTracker < targetMarks) {
        const key = groupKeys[currentGroupIdx];
        const group = groupedQuestions[key];
        let addedQuestionThisTurn = false;

        for (let i = 0; i < group.length; i++) {
          const qMarks = group[i].marks || 2;

          if (allocatedMarksTracker + qMarks <= targetMarks) {
            const q = group.splice(i, 1)[0]; 
            formattedQuestions.push({
              questionId: q._id,
              questionNumber: formattedQuestions.length + 1,
              marksAllocated: qMarks,
              chapter: q.chapter || "General", 
              topic: q.topic || "General"
            });
            allocatedMarksTracker += qMarks;
            addedQuestionThisTurn = true;
            break;
          }
        }

        if (!addedQuestionThisTurn) {
          stuckCount++;
        } else {
          stuckCount = 0; 
        }

        if (stuckCount >= groupKeys.length) break;
        currentGroupIdx = (currentGroupIdx + 1) % groupKeys.length; 
      }
    }

    const newPaper = new TestPaper({
      userId: activeUserId,
      title: paperTitle,
      subject,
      testType: testType || 'AI Generated Paper',
      paperFormat,
      questionModelName: (paperFormat === 'MCQ') ? 'McqQuestion' : 'SubjectiveQuestion',
      totalMarks: allocatedMarksTracker,
      durationSeconds: isMCQ ? 1800 : (targetMarks * 120),
      questions: formattedQuestions
    });

    const savedPaper = await newPaper.save();

    // Create the tracking attempt right away
    const newAttempt = new TestAttempt({
      userId: activeUserId,
      testPaperId: savedPaper._id,
      timeLeftSeconds: savedPaper.durationSeconds,
      status: 'in_progress',
      checkMode: 'ai'
    });
    const savedAttempt = await newAttempt.save();

    const finalPaper = await TestPaper.findById(savedPaper._id).populate('questions.questionId');
    res.status(201).json({ testPaper: finalPaper, attempt: savedAttempt });

  } catch (error) {
    console.error("❌ ERROR GENERATING PAPER:", error);
    res.status(500).json({ message: "Failed to generate paper.", error: error.message });
  }
});

// ==========================================
// 3. SUBMIT TEST & INSTANT GRADING
// ==========================================
// router.post('/submit', verifyToken, async (req, res) => {
//   try {
//     // 🌟 THE FIX: Rely on testAttemptId sent from frontend 🌟
//     const { testAttemptId, responses, uploadedFileUrl, timeLeftSeconds, checkMode } = req.body;
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

//     const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId });
//     if (!attempt) return res.status(404).json({ message: "Test attempt not found." });

//     const testPaper = await TestPaper.findById(attempt.testPaperId).populate('questions.questionId');
//     if (!testPaper) return res.status(404).json({ message: "Test paper not found." });

//     let finalScore = 0;
//     let status = 'submitted';
    
//     const formattedResponses = [];
//     const frontendResponses = responses || []; // What the student just submitted

//     for (const paperQuestion of testPaper.questions) {
//       const actualDbQuestion = paperQuestion.questionId;
//       if (!actualDbQuestion) continue; 

//       // Find what the student answered for this question
//       const studentRes = frontendResponses.find(r => r.questionId.toString() === actualDbQuestion._id.toString());
      
//       const studentAnswer = studentRes ? studentRes.userAnswer : "";
//       const isAttempted = studentRes ? studentRes.isAttempted : false;
      
//       let isCorrect = false;
//       let marksAwarded = 0;

//       if (testPaper.paperFormat === 'MCQ' && isAttempted) {
//         if (studentAnswer === actualDbQuestion.correctAnswer) {
//           isCorrect = true;
//           marksAwarded = paperQuestion.marksAllocated || 1;
//           finalScore += marksAwarded;
//         }
//       }

//       formattedResponses.push({
//         questionId: actualDbQuestion._id,
//         userAnswer: studentAnswer,
//         isAttempted: isAttempted,
//         isCorrect: isCorrect,
//         marksAwarded: marksAwarded,
//         aiFeedback: "" 
//       });
//     }

//     if (testPaper.paperFormat === 'MCQ') {
//       status = 'evaluated'; 
//     }

//     // 🌟 THE FIX: UPDATE the existing attempt, don't create a new one! 🌟
//     attempt.timeLeftSeconds = timeLeftSeconds || 0;
//     attempt.responses = formattedResponses;
//     attempt.uploadedFileUrl = uploadedFileUrl || "";
//     attempt.status = status;
//     attempt.scoreSecured = finalScore;
//     attempt.checkMode = testPaper.paperFormat === 'MCQ' ? 'ai' : (checkMode || 'expert');

//     if (testPaper.paperFormat === 'MCQ' || checkMode === 'self') {
//       const newlyEarnedBadges = await awardBadges(activeUserId, attempt, testPaper);
//       attempt.earnedBadges = newlyEarnedBadges; 
//     }

//     await attempt.save();

//     if (checkMode === 'ai' && uploadedFileUrl) {
//       evaluateSubjectivePaper(attempt._id); 
//     }

//     res.status(200).json({
//       message: status === 'evaluated' ? "Test graded successfully!" : "Test submitted for review.",
//       scoreSecured: finalScore,
//       totalMarks: testPaper.totalMarks,
//       status: status
//     });

//   } catch (error) {
//     console.error("❌ ERROR SUBMITTING TEST:", error);
//     res.status(500).json({ message: "Failed to submit test.", error: error.message });
//   }
// });

// ==========================================
// 3. SUBMIT TEST & INSTANT GRADING
// ==========================================
router.post('/submit', verifyToken, async (req, res) => {
  try {
    const { testAttemptId, responses, uploadedFileUrl, timeLeftSeconds, checkMode } = req.body;
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

    const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId });
    if (!attempt) return res.status(404).json({ message: "Test attempt not found." });

    // Prevent double-counting if already submitted
    const wasAlreadySubmitted = ['submitted', 'evaluated', 'completed'].includes(attempt.status);

    const testPaper = await TestPaper.findById(attempt.testPaperId).populate('questions.questionId');
    if (!testPaper) return res.status(404).json({ message: "Test paper not found." });

    let finalScore = 0;
    let status = 'submitted';

    const formattedResponses = [];
    const frontendResponses = responses || [];

    for (const paperQuestion of testPaper.questions) {
      const actualDbQuestion = paperQuestion.questionId;
      if (!actualDbQuestion) continue;

      const studentRes = frontendResponses.find(r => r.questionId.toString() === actualDbQuestion._id.toString());

      const studentAnswer = studentRes ? studentRes.userAnswer : "";
      const isAttempted = studentRes ? studentRes.isAttempted : false;

      let isCorrect = false;
      let marksAwarded = 0;

      if (testPaper.paperFormat === 'MCQ' && isAttempted) {
        if (studentAnswer === actualDbQuestion.correctAnswer) {
          isCorrect = true;
          marksAwarded = paperQuestion.marksAllocated || 1;
          finalScore += marksAwarded;
        }
      }

      formattedResponses.push({
        questionId: actualDbQuestion._id,
        userAnswer: studentAnswer,
        isAttempted: isAttempted,
        isCorrect: isCorrect,
        marksAwarded: marksAwarded,
        aiFeedback: ""
      });
    }

    if (testPaper.paperFormat === 'MCQ') {
      status = 'evaluated';
    }

    attempt.timeLeftSeconds = timeLeftSeconds || 0;
    attempt.responses = formattedResponses;
    attempt.uploadedFileUrl = uploadedFileUrl || "";
    attempt.status = status;
    attempt.scoreSecured = finalScore;
    attempt.checkMode = testPaper.paperFormat === 'MCQ' ? 'ai' : (checkMode || 'expert');

    if (testPaper.paperFormat === 'MCQ' || checkMode === 'self') {
      const newlyEarnedBadges = await awardBadges(activeUserId, attempt, testPaper);
      attempt.earnedBadges = newlyEarnedBadges;
    }

    await attempt.save();

    // 🌸 TREE REWARD: Award 1 flower per test AFTER crossing 300 XP
    let flowerAwarded = false;
    if (!wasAlreadySubmitted) {
      const seedProfile = await Seed.findOne({ userId: activeUserId });
      if (seedProfile) {
        const lifetimeTests = await TestAttempt.countDocuments({
          userId: activeUserId,
          status: { $in: ['submitted', 'evaluated', 'completed'] }
        });

        // Calculate Meditation XP (1 XP each, max 3/day in IST)
        const meditationByDate = {};
        (seedProfile.wellbeingHistory || []).forEach((entry) => {
          const dayKey = new Date(entry.timestamp || new Date()).toLocaleDateString('en-CA', {
            timeZone: 'Asia/Kolkata'
          });
          meditationByDate[dayKey] = (meditationByDate[dayKey] || 0) + 1;
        });

        const meditationXP = Object.values(meditationByDate).reduce(
          (sum, count) => sum + Math.min(count, 3),
          0
        );

        const totalXP = (lifetimeTests * 10) + meditationXP;

        if (totalXP > 300) {
          await Seed.updateOne(
            { _id: seedProfile._id },
            { $inc: { flowerTestsCount: 1 } }
          );
          flowerAwarded = true;
        }
      }
    }

    if (checkMode === 'ai' && uploadedFileUrl) {
      evaluateSubjectivePaper(attempt._id);
    }

    res.status(200).json({
      message: status === 'evaluated' ? "Test graded successfully!" : "Test submitted for review.",
      scoreSecured: finalScore,
      totalMarks: testPaper.totalMarks,
      status: status,
      flowerAwarded: flowerAwarded
    });

  } catch (error) {
    console.error("❌ ERROR SUBMITTING TEST:", error);
    res.status(500).json({ message: "Failed to submit test.", error: error.message });
  }
});

// ==========================================
// 5. GET ALL COMPLETED TESTS (HISTORY LIST)
// ==========================================
router.get('/history', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    
    const attempts = await TestAttempt.find({ 
      userId: activeUserId, 
      status: 'evaluated' 
    })
    .populate('testPaperId', 'title subject totalMarks paperFormat')
    .sort({ createdAt: -1 });

    const formattedHistory = attempts.map(att => ({
      attemptId: att._id,
      title: att.testPaperId?.title || 'Unknown Test',
      subject: att.testPaperId?.subject || 'general',
      scoreSecured: att.scoreSecured,
      totalMarks: att.testPaperId?.totalMarks || 100,
      date: att.createdAt
    }));

    res.status(200).json(formattedHistory);
  } catch (error) {
    console.error("❌ ERROR FETCHING HISTORY:", error);
    res.status(500).json({ message: "Failed to fetch test history." });
  }
});


// ==========================================
// 4. GET DETAILED TEST RESULT
// ==========================================
router.get('/result/:attemptId', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

    const attempt = await TestAttempt.findOne({ 
      _id: req.params.attemptId,
      userId: activeUserId 
    }).populate('testPaperId');

    if (!attempt) return res.status(404).json({ message: "Test attempt not found." });

    const paper = attempt.testPaperId;

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    const chapterStats = {};

    paper.questions.forEach(paperQ => {
      const chapName = paperQ.chapter || "General";
      
      if (!chapterStats[chapName]) {
        chapterStats[chapName] = { 
          totalMarks: 0, 
          securedMarks: 0, 
          totalQuestions: 0 
        };
      }

      chapterStats[chapName].totalMarks += paperQ.marksAllocated;
      chapterStats[chapName].totalQuestions += 1;

      const studentRes = attempt.responses.find(r => 
        r.questionId.toString() === paperQ.questionId.toString()
      );

      if (studentRes) {
        chapterStats[chapName].securedMarks += studentRes.marksAwarded;

        if (studentRes.isAttempted) {
          attempted++;
          if (studentRes.isCorrect) correct++;
          else incorrect++;
        } else {
          unattempted++;
        }
      } else {
        unattempted++;
      }
    });

    const strengths = [];
    const areasToCareFor = [];

    Object.keys(chapterStats).forEach(chap => {
      const stats = chapterStats[chap];
      const percentage = stats.totalMarks > 0 ? (stats.securedMarks / stats.totalMarks) * 100 : 0;
      
      if (percentage >= 75) {
        strengths.push(chap); 
      } else if (percentage <= 40) {
        areasToCareFor.push(chap); 
      }
    });

    res.status(200).json({
      title: paper.title,
      subject: paper.subject,
      overallScore: attempt.scoreSecured,
      totalMarks: paper.totalMarks,

      earnedBadges: attempt.earnedBadges || [], 
      checkMode: attempt.checkMode,
      overallAiFeedback: attempt.overallAiFeedback,

      stats: {
        totalQuestions: paper.questions.length,
        attempted,
        correct,
        incorrect,
        unattempted
      },
      chapterPerformance: chapterStats, 
      strengths,
      areasToCareFor
    });

  } catch (error) {
    console.error("❌ ERROR FETCHING RESULT DETAILS:", error);
    res.status(500).json({ message: "Failed to fetch test details.", error: error.message });
  }
});


// ==========================================
// PAUSE TEST
// ==========================================
router.post('/pause', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    const { testAttemptId, timeLeftSeconds, responses } = req.body;

    if (!testAttemptId) {
      return res.status(400).json({ message: "Test attempt ID is required." });
    }

    const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId });
    if (!attempt) {
      return res.status(404).json({ message: "Test attempt not found." });
    }

    if (attempt.status === 'submitted' || attempt.status === 'evaluated') {
      return res.status(400).json({ message: "Cannot pause a submitted test." });
    }

    attempt.status = 'paused';
    attempt.timeLeftSeconds = timeLeftSeconds ?? attempt.timeLeftSeconds;
    
    if (Array.isArray(responses) && responses.length > 0) {
      attempt.responses = responses;
    }

    await attempt.save();

    res.status(200).json({ 
      message: "Test paused successfully.", 
      status: attempt.status,
      timeLeftSeconds: attempt.timeLeftSeconds 
    });
  } catch (error) {
    console.error("❌ ERROR PAUSING TEST:", error);
    res.status(500).json({ message: "Failed to pause test.", error: error.message });
  }
});

// ==========================================
// RESUME TEST
// ==========================================
router.post('/resume', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    const { testAttemptId } = req.body;

    if (!testAttemptId) {
      return res.status(400).json({ message: "Test attempt ID is required." });
    }

    const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId })
      .populate({
        path: 'testPaperId',
        populate: { path: 'questions.questionId' }
      });

    if (!attempt) {
      return res.status(404).json({ message: "Test attempt not found." });
    }

    if (attempt.status !== 'paused') {
      return res.status(400).json({ message: `Cannot resume a test with status: ${attempt.status}` });
    }

    attempt.status = 'in_progress';
    await attempt.save();

    res.status(200).json({ 
      message: "Test resumed successfully.", 
      attempt 
    });
  } catch (error) {
    console.error("❌ ERROR RESUMING TEST:", error);
    res.status(500).json({ message: "Failed to resume test.", error: error.message });
  }
});

module.exports = router;