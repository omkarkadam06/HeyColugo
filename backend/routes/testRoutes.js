// const express = require('express');
// const router = express.Router();
// const TestSchedule = require('../models/TestSchedule');
// const TestPaper = require('../models/TestPaper');
// const TestAttempt = require('../models/TestAttempt');
// const McqQuestion = require('../models/McqQuestion');
// const SubjectiveQuestion = require('../models/SubjectiveQuestion');
// const { evaluateSubjectivePaper } = require('../services/aiGrader');
// const { awardBadges } = require('../utils/badgeEngine');

// // 🛡️ BULLETPROOF IMPORT: Handles both module.exports = verifyToken AND module.exports = { verifyToken }
// const authImport = require('../middleware/authMiddleware');
// const verifyToken = typeof authImport === 'function' ? authImport : (authImport.verifyToken || authImport.protect || authImport.default);

// // ==========================================
// // 1. SCHEDULE ROUTES
// // ==========================================

// router.route('/schedule')
//   .post(verifyToken, async (req, res) => {
//     try {
//       const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//       if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

//       const { frequency, days, time, subjects, dayAssignments, subjectConfigs } = req.body;

//       if (!days || days.length !== frequency) return res.status(400).json({ message: `Please select exactly ${frequency} days.` });
//       if (frequency > 6) return res.status(400).json({ message: "Maximum 6 tests per week." });

//       // --- THE PERMANENT FIX FOR NEW SAVES ---
//       // If dayAssignments is empty but days/subjects exist, build it before saving!
//       let finalDayAssignments = dayAssignments || {};
//       if (Object.keys(finalDayAssignments).length === 0 && days.length > 0 && subjects && subjects.length > 0) {
//         days.forEach(day => {
//           finalDayAssignments[day] = subjects[0]; // Auto-assign the first subject to all days
//         });
//       }

//       const scheduleData = {
//         userId: activeUserId,
//         frequency,
//         days,
//         time: time || 'Evening',
//         subjects: Array.isArray(subjects) ? subjects : [],
//         dayAssignments: finalDayAssignments, // 👈 Save the fixed assignments to DB
//         subjectConfigs: subjectConfigs || {},
//         isActive: true
//       };

//       const savedSchedule = await TestSchedule.findOneAndUpdate(
//         { userId: activeUserId, isActive: true },
//         scheduleData,
//         { new: true, upsert: true, runValidators: true }
//       );

//       res.status(200).json({ message: "Test schedule saved successfully!", data: savedSchedule });
//     } catch (error) {
//       console.error("❌ ERROR SAVING SCHEDULE:", error);
//       res.status(500).json({ message: "Failed to save test schedule.", error: error.message });
//     }
//   })
//   // .get(verifyToken, async (req, res) => {
//   //   try {
//   //     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

//   //     // 1. Get the schedule using .lean()
//   //     let scheduleObj = await TestSchedule.findOne({ userId: activeUserId, isActive: true }).lean();

//   //     if (!scheduleObj) return res.status(404).json({ message: "No active test schedule found." });

//   //     // 2. SMART FIX FOR OLD DATABASE RECORDS
//   //     if (Object.keys(scheduleObj.dayAssignments || {}).length === 0 && scheduleObj.days?.length > 0 && scheduleObj.subjects?.length > 0) {
//   //       scheduleObj.dayAssignments = {};
//   //       scheduleObj.days.forEach(day => {
//   //         scheduleObj.dayAssignments[day] = scheduleObj.subjects[0];
//   //       });
//   //     }

//   //     // 3. Get today's completed attempts
//   //     const startOfDay = new Date();
//   //     startOfDay.setHours(0, 0, 0, 0);

//   //     const todaysAttempts = await TestAttempt.find({
//   //       userId: activeUserId,
//   //       createdAt: { $gte: startOfDay }
//   //     })
//   //     .populate('testPaperId')
//   //     .sort({ createdAt: -1 }) // 👈 CRITICAL: Sorts newest first so the AI report is always the latest!
//   //     .lean();

//   //     // 4. Extract subjects AND the full attempt data!
//   //     const completedSubjects = [];
//   //     const completedAttemptsMap = {};

//   //     todaysAttempts.forEach(attempt => {
//   //       if (attempt.testPaperId) {
//   //         const subject = attempt.testPaperId.subject.toLowerCase();
          
//   //         if (!completedSubjects.includes(subject)) {
//   //           completedSubjects.push(subject);
//   //         }
          
//   //         // 👈 Creates a dictionary with the full object (Score, Status, Feedback)
//   //         if (!completedAttemptsMap[subject]) {
//   //           completedAttemptsMap[subject] = attempt; 
//   //         }
//   //       }
//   //     });

//   //     // 5. Return everything to React
//   //     res.status(200).json({
//   //       ...scheduleObj,
//   //       completedSubjects: completedSubjects,
//   //       completedAttemptsMap: completedAttemptsMap // 👈 The magic payload
//   //     });

//   //   } catch (error) {
//   //     res.status(500).json({ message: "Failed to fetch schedule.", error: error.message });
//   //   }
//   // });
//   .get(verifyToken, async (req, res) => {
//     try {
//       const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

//       // 1. Get the schedule using .lean()
//       let scheduleObj = await TestSchedule.findOne({ userId: activeUserId, isActive: true }).lean();

//       if (!scheduleObj) return res.status(200).json({ schedule: null, lockedDays: [] }); // Updated to return null safely if no schedule

//       // 2. SMART FIX FOR OLD DATABASE RECORDS
//       if (Object.keys(scheduleObj.dayAssignments || {}).length === 0 && scheduleObj.days?.length > 0 && scheduleObj.subjects?.length > 0) {
//         scheduleObj.dayAssignments = {};
//         scheduleObj.days.forEach(day => {
//           scheduleObj.dayAssignments[day] = scheduleObj.subjects[0];
//         });
//       }

//       // ==========================================
//       // 3A. DASHBOARD LOGIC (TODAY'S ATTEMPTS)
//       // ==========================================
//       const startOfDay = new Date();
//       startOfDay.setHours(0, 0, 0, 0);

//       const todaysAttempts = await TestAttempt.find({
//         userId: activeUserId,
//         createdAt: { $gte: startOfDay }
//       })
//       .populate('testPaperId')
//       .sort({ createdAt: -1 }) 
//       .lean();

//       const completedSubjects = [];
//       const completedAttemptsMap = {};

//       todaysAttempts.forEach(attempt => {
//         if (attempt.testPaperId) {
//           const subject = attempt.testPaperId.subject.toLowerCase();
          
//           if (!completedSubjects.includes(subject)) {
//             completedSubjects.push(subject);
//           }
          
//           if (!completedAttemptsMap[subject]) {
//             completedAttemptsMap[subject] = attempt; 
//           }
//         }
//       });

//       // ==========================================
//       // 3B. SCHEDULE LOCKING LOGIC (THIS WEEK'S ATTEMPTS)
//       // ==========================================
//       const today = new Date();
//       const dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday
//       const diffToMonday = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); 
      
//       const startOfWeek = new Date(today.setDate(diffToMonday));
//       startOfWeek.setHours(0, 0, 0, 0);

//       const endOfWeek = new Date(startOfWeek);
//       endOfWeek.setDate(startOfWeek.getDate() + 6);
//       endOfWeek.setHours(23, 59, 59, 999);

//       // Find tests submitted THIS WEEK (No need to populate subject anymore!)
//       const weeklyAttempts = await TestAttempt.find({
//         userId: activeUserId,
//         status: { $in: ['submitted', 'evaluated'] },
//         createdAt: { $gte: startOfWeek, $lte: endOfWeek }
//       });

//       // 👇 THE SMART FIX: Lock based on the exact day the test was taken! 👇
//       const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
//       const lockedDays = [];

//       weeklyAttempts.forEach(attempt => {
//         // Look at the exact timestamp the student hit "Submit"
//         const testDate = new Date(attempt.createdAt);
//         const dayStr = dayNames[testDate.getDay()]; // Converts date to 'Mon', 'Tue', etc.
        
//         // Push the actual day they took the test into the locked array
//         if (!lockedDays.includes(dayStr)) {
//           lockedDays.push(dayStr);
//         }
//       });

//       // ==========================================
//       // 4. RETURN EVERYTHING TO REACT
//       // ==========================================
//       res.status(200).json({
//         ...scheduleObj,
//         completedSubjects: completedSubjects,     // For Dashboard UI
//         completedAttemptsMap: completedAttemptsMap, // For Dashboard UI
//         lockedDays: lockedDays                    // Output is strictly exact days!
//       });

//     } catch (error) {
//       console.error("❌ ERROR FETCHING SCHEDULE:", error);
//       res.status(500).json({ message: "Failed to fetch schedule.", error: error.message });
//     }
//   });

// // ==========================================
// // 2. ON-DEMAND TEST GENERATION ROUTE
// // ==========================================
// router.post('/generate', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

//     // 1. Extract the subject first, because we need it to find the nested data
//     const subject = req.body.subject;

//     // 🛡️ 2. THE ULTIMATE PAYLOAD EXTRACTOR
//     // This looks at the root of req.body, BUT if it sees 'subjectConfigs' (like your database object), 
//     // it automatically drills down into the correct subject!
//     let config = req.body;
//     if (req.body.subjectConfigs && req.body.subjectConfigs[subject]) {
//       config = req.body.subjectConfigs[subject];
//     } else if (req.body.config) {
//       config = req.body.config;
//     }

//     // Now extract variables from our smart 'config' object
//     const testType = config.testType || req.body.testType;
//     const format = config.format || req.body.format;
//     const difficulty = config.difficulty || req.body.difficulty;
//     const focusType = config.focusType || req.body.focusType;
//     const board = config.board || req.body.board;
//     const grade = config.grade || req.body.grade;

//     const isMCQ = format && format.toUpperCase().includes('MCQ');
//     const paperFormat = isMCQ ? 'MCQ' : 'Subjective';

//     // Extract Arrays safely
//     let selectedChapters = [];
//     if (Array.isArray(config.chapters) && config.chapters.length > 0) {
//       selectedChapters = config.chapters;
//     } else if (typeof config.chapters === 'string' && config.chapters.trim() !== '') {
//       selectedChapters = [config.chapters]; // Fallback if it's just a string
//     }

//     let selectedTopics = [];
//     if (Array.isArray(config.topics) && config.topics.length > 0) {
//       selectedTopics = config.topics;
//     } else if (typeof config.topics === 'string' && config.topics.trim() !== '') {
//       selectedTopics = [config.topics];
//     }

//     // --- Constants ---
//     const MCQ_COUNT = 10;
//     const targetMarks = isMCQ ? MCQ_COUNT : (format ? parseInt(format.match(/\d+/)?.[0]) || 40 : 40);

//     // --- 3. DYNAMIC TITLE GENERATION BASED ON FOCUS TYPE ---
//     let paperSubtitle = "Full Syllabus";
    
//     if (focusType === 'Select Topics' && selectedTopics.length > 0) {
//       paperSubtitle = selectedTopics.length === 1 ? selectedTopics[0] : `${selectedTopics.length} Topics`;
//     } else if (selectedChapters.length > 0) {
//       paperSubtitle = selectedChapters.length === 1 ? selectedChapters[0] : `${selectedChapters.length} Chapters`;
//     }
    
//     const paperTitle = `${subject.toUpperCase()} Test - ${paperSubtitle}`;

//     // --- Prevent Duplicates Today ---
//     const todayStart = new Date();
//     todayStart.setHours(0, 0, 0, 0);

//     const existingPaper = await TestPaper.findOne({
//       userId: activeUserId,
//       subject: subject,
//       title: paperTitle,
//       createdAt: { $gte: todayStart }
//     }).populate('questions.questionId');

//     if (existingPaper) return res.status(200).json(existingPaper);

//     // ==========================================
//     // 4. BUILD MATCH QUERY (STRICT FILTERING)
//     // ==========================================
//     const matchQuery = { subject, difficulty };
//     if (board) matchQuery.board = board;
//     if (grade) matchQuery.grade = grade;

//     if (testType === 'Previous Papers') matchQuery.isPYQ = true;

//     // STRICT FOCUS FILTERING
//     if (focusType === 'Select Topics' && selectedTopics.length > 0) {
//       matchQuery.topic = { $in: selectedTopics }; // 👈 Strict Topic Match
//     } else if (selectedChapters.length > 0) {
//       matchQuery.chapter = { $in: selectedChapters }; // 👈 Strict Chapter Match
//     }

//     // Fetch a large pool of randomized questions to pick from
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

//     // ==========================================
//     // 3. 👈 EQUAL DISTRIBUTION ALGORITHM (Round-Robin)
//     // ==========================================

//     // Group questions by Chapter (or Topic if they selected specific topics)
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

//       // Pick 1 from Group A, 1 from Group B, etc. until we hit MCQ_COUNT
//       let currentGroupIdx = 0;
//       while (formattedQuestions.length < MCQ_COUNT) {
//         let foundAQuestion = false;

//         for (let i = 0; i < groupKeys.length; i++) {
//           const key = groupKeys[(currentGroupIdx + i) % groupKeys.length];
//           if (groupedQuestions[key].length > 0) {
//             const q = groupedQuestions[key].pop(); // Take a question out of this group
//             formattedQuestions.push({
//               questionId: q._id,
//               questionNumber: formattedQuestions.length + 1,
//               marksAllocated: q.marks || 1,
//               chapter: q.chapter || "General", // 👈 NEW
//               topic: q.topic || "General"      // 👈 NEW
//             });
//             allocatedMarksTracker += (q.marks || 1);
//             currentGroupIdx = (currentGroupIdx + i + 1) % groupKeys.length; // Move to next group for next turn
//             foundAQuestion = true;
//             break;
//           }
//         }
//         if (!foundAQuestion) break; // We ran out of questions completely
//       }

//     } else {
//       // SUBJECTIVE LOGIC
//       const totalAvailableMarks = questionPool.reduce((sum, q) => sum + (q.marks || 2), 0);
//       if (totalAvailableMarks < targetMarks) {
//         return res.status(404).json({
//           message: `Not enough questions! You asked for a ${targetMarks}-mark paper, but the database only has ${totalAvailableMarks} marks available for this selection.`
//         });
//       }

//       // Sort each group so we pick big mark questions first (makes hitting target easier)
//       groupKeys.forEach(k => groupedQuestions[k].sort((a, b) => (b.marks || 2) - (a.marks || 2)));

//       let currentGroupIdx = 0;
//       let stuckCount = 0; // Tracks if we can't fit any questions from any group

//       // Round-Robin for Subjective marks
//       while (allocatedMarksTracker < targetMarks) {
//         const key = groupKeys[currentGroupIdx];
//         const group = groupedQuestions[key];
//         let addedQuestionThisTurn = false;

//         for (let i = 0; i < group.length; i++) {
//           const qMarks = group[i].marks || 2;

//           // Only add if it doesn't push us over the target marks!
//           if (allocatedMarksTracker + qMarks <= targetMarks) {
//             const q = group.splice(i, 1)[0]; // Remove from group pool
//             formattedQuestions.push({
//               questionId: q._id,
//               questionNumber: formattedQuestions.length + 1,
//               marksAllocated: qMarks,
//               chapter: q.chapter || "General", // 👈 NEW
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
//           stuckCount = 0; // Reset because we successfully added one
//         }

//         // If we checked all groups and couldn't fit a single question without going over the limit
//         if (stuckCount >= groupKeys.length) break;

//         currentGroupIdx = (currentGroupIdx + 1) % groupKeys.length; // Next group's turn!
//       }
//     }

//     // --- Save Paper ---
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

//     // --- Return populated paper ---
//     const finalPaper = await TestPaper.findById(savedPaper._id).populate('questions.questionId');
//     res.status(201).json(finalPaper);

//   } catch (error) {
//     console.error("❌ ERROR GENERATING PAPER:", error);
//     res.status(500).json({ message: "Failed to generate paper.", error: error.message });
//   }
// });

// // // ==========================================
// // // 3. SUBMIT TEST & INSTANT GRADING
// // // ==========================================
// // router.post('/submit', verifyToken, async (req, res) => {
// //   try {
// //     const { testPaperId, mcqAnswers, uploadedFileUrl, timeLeftSeconds } = req.body;
// //     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

// //     const testPaper = await TestPaper.findById(testPaperId);
// //     if (!testPaper) return res.status(404).json({ message: "Test paper not found." });

// //     let finalScore = 0;
// //     let status = 'submitted';

// //     // A. Instant Evaluation for MCQs
// //     // This ONLY runs when the user clicks the final "Submit" button!
// //     if (testPaper.paperFormat === 'MCQ' && mcqAnswers) {
// //       const questionIds = Object.keys(mcqAnswers);
// //       const questions = await McqQuestion.find({ _id: { $in: questionIds } });

// //       questions.forEach(q => {
// //         const studentAnswer = mcqAnswers[q._id.toString()];
// //         if (studentAnswer === q.correctAnswer) {
// //           finalScore += (q.marks || 1);
// //         }
// //       });
// //       status = 'evaluated'; // Mark as completely finished!
// //     }

// //     // B. Save the Attempt
// //     const newAttempt = new TestAttempt({
// //       userId: activeUserId,
// //       testPaperId,
// //       timeLeftSeconds: timeLeftSeconds || 0,
// //       mcqAnswers: mcqAnswers || {},
// //       uploadedFileUrl: uploadedFileUrl || "",
// //       status,
// //       scoreSecured: finalScore,
// //       checkMode: testPaper.paperFormat === 'MCQ' ? 'ai' : 'expert' // We will overwrite this if user passes custom checkMode later
// //     });

// //     await newAttempt.save();

// //     res.status(200).json({
// //       message: status === 'evaluated' ? "Test graded successfully!" : "Test submitted for review.",
// //       scoreSecured: finalScore,
// //       totalMarks: testPaper.totalMarks,
// //       status: status
// //     });

// //   } catch (error) {
// //     console.error("❌ ERROR SUBMITTING TEST:", error);
// //     res.status(500).json({ message: "Failed to submit test.", error: error.message });
// //   }
// // });

// // module.exports = router;

// // ==========================================
// // 3. SUBMIT TEST & INSTANT GRADING
// // ==========================================
// router.post('/submit', verifyToken, async (req, res) => {
//   try {
//     // 🛡️ Added checkMode to the extracted request body items!
//     const { testPaperId, mcqAnswers, uploadedFileUrl, timeLeftSeconds, checkMode } = req.body;
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

//     // 1. Fetch Test Paper WITH populated questions so we have the correct answers ready
//     const testPaper = await TestPaper.findById(testPaperId).populate('questions.questionId');
//     if (!testPaper) return res.status(404).json({ message: "Test paper not found." });

//     let finalScore = 0;
//     let status = 'submitted';
    
//     // This will hold our new detailed array
//     const formattedResponses = [];
//     const incomingAnswers = mcqAnswers || {};

//     // 2. Loop through ALL questions in the test paper (to catch Unattempted ones)
//     for (const paperQuestion of testPaper.questions) {
//       const actualDbQuestion = paperQuestion.questionId;
//       if (!actualDbQuestion) continue; // Safety check if question was deleted from DB

//       const qIdStr = actualDbQuestion._id.toString();
//       const studentAnswer = incomingAnswers[qIdStr] || ""; // What student clicked/typed
//       const isAttempted = studentAnswer.trim() !== "";
      
//       let isCorrect = false;
//       let marksAwarded = 0;

//       // 3. Instant Evaluation (Only if it's an MCQ test and they attempted it)
//       if (testPaper.paperFormat === 'MCQ' && isAttempted) {
//         // Compare against correct answer
//         if (studentAnswer === actualDbQuestion.correctAnswer) {
//           isCorrect = true;
//           marksAwarded = paperQuestion.marksAllocated || 1;
//           finalScore += marksAwarded;
//         }
//       }

//       // 4. Build the detailed response object for this specific question
//       formattedResponses.push({
//         questionId: actualDbQuestion._id,
//         userAnswer: studentAnswer,
//         isAttempted: isAttempted,
//         isCorrect: isCorrect,
//         marksAwarded: marksAwarded,
//         aiFeedback: "" // Blank for now, ready for Subjective AI checking
//       });
//     }

//     // Mark MCQ tests as fully finished immediately
//     if (testPaper.paperFormat === 'MCQ') {
//       status = 'evaluated'; 
//     }

//     // 5. Save the Attempt with the dynamic checkMode from the frontend!
//     const newAttempt = new TestAttempt({
//       userId: activeUserId,
//       testPaperId,
//       timeLeftSeconds: timeLeftSeconds || 0,
//       responses: formattedResponses,
//       uploadedFileUrl: uploadedFileUrl || "",
//       status,
//       scoreSecured: finalScore,
//       // 🛡️ FIX: Uses frontend value ('ai', 'expert', 'self'), falling back to 'ai' for MCQ
//       checkMode: testPaper.paperFormat === 'MCQ' ? 'ai' : (checkMode || 'expert') 
//     });

//     // 🌟 THE BADGE INTEGRATION 🌟
//     // Award badges instantly for MCQs and Self-Check tests (since they don't wait for AI)
//     if (testPaper.paperFormat === 'MCQ' || checkMode === 'self') {
//       const newlyEarnedBadges = await awardBadges(activeUserId, newAttempt, testPaper);
//       newAttempt.earnedBadges = newlyEarnedBadges; 
//     }

//     await newAttempt.save();

//     // 🌟 ADD THIS: If it's an AI check, trigger the background evaluation worker!
//     if (checkMode === 'ai' && uploadedFileUrl) {
//       // We import or call your AI grader function here in the background
//       // (Make sure to pass the newAttempt._id so it knows which record to update)
//       evaluateSubjectivePaper(newAttempt._id); 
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


// // ==========================================
// // 5. GET ALL COMPLETED TESTS (HISTORY LIST)
// // ==========================================
// router.get('/history', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    
//     // Find all evaluated attempts
//     const attempts = await TestAttempt.find({ 
//       userId: activeUserId, 
//       status: 'evaluated' 
//     })
//     .populate('testPaperId', 'title subject totalMarks paperFormat')
//     .sort({ createdAt: -1 }); // Sort by newest first

//     // Format it cleanly for the frontend dropdown
//     const formattedHistory = attempts.map(att => ({
//       attemptId: att._id,
//       title: att.testPaperId?.title || 'Unknown Test',
//       subject: att.testPaperId?.subject || 'general',
//       scoreSecured: att.scoreSecured,
//       totalMarks: att.testPaperId?.totalMarks || 100,
//       date: att.createdAt
//     }));

//     res.status(200).json(formattedHistory);
//   } catch (error) {
//     console.error("❌ ERROR FETCHING HISTORY:", error);
//     res.status(500).json({ message: "Failed to fetch test history." });
//   }
// });

// // ... your existing router.get('/result/:attemptId'...) stays exactly here ...

// // ==========================================
// // 4. GET DETAILED TEST RESULT
// // ==========================================
// router.get('/result/:attemptId', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

//     // 1. Fetch the Attempt and deeply populate the Test Paper
//     const attempt = await TestAttempt.findOne({ 
//       _id: req.params.attemptId,
//       userId: activeUserId 
//     }).populate('testPaperId');

//     if (!attempt) return res.status(404).json({ message: "Test attempt not found." });

//     const paper = attempt.testPaperId;

//     // 2. Initialize Counters for Client UI
//     let attempted = 0;
//     let correct = 0;
//     let incorrect = 0;
//     let unattempted = 0;

//     // Tracker for "Performance by Chapter"
//     const chapterStats = {};

//     // 3. Loop through the actual Paper to calculate everything
//     paper.questions.forEach(paperQ => {
//       const chapName = paperQ.chapter || "General";
      
//       // Setup the chapter bucket if it doesn't exist yet
//       if (!chapterStats[chapName]) {
//         chapterStats[chapName] = { 
//           totalMarks: 0, 
//           securedMarks: 0, 
//           totalQuestions: 0 
//         };
//       }

//       // Add the paper's max marks to the chapter bucket
//       chapterStats[chapName].totalMarks += paperQ.marksAllocated;
//       chapterStats[chapName].totalQuestions += 1;

//       // Find the student's response for this specific question
//       const studentRes = attempt.responses.find(r => 
//         r.questionId.toString() === paperQ.questionId.toString()
//       );

//       if (studentRes) {
//         // Add their earned marks to the chapter bucket
//         chapterStats[chapName].securedMarks += studentRes.marksAwarded;

//         // Tally up the basic stats
//         if (studentRes.isAttempted) {
//           attempted++;
//           if (studentRes.isCorrect) correct++;
//           else incorrect++;
//         } else {
//           unattempted++;
//         }
//       } else {
//         // If they didn't even have a response object, they skipped it
//         unattempted++;
//       }
//     });

//     // 4. Determine "Strengths" and "Areas to Care For"
//     const strengths = [];
//     const areasToCareFor = [];

//     // Calculate percentage for each chapter to categorize them
//     Object.keys(chapterStats).forEach(chap => {
//       const stats = chapterStats[chap];
//       // Avoid dividing by zero just in case
//       const percentage = stats.totalMarks > 0 ? (stats.securedMarks / stats.totalMarks) * 100 : 0;
      
//       if (percentage >= 75) {
//         strengths.push(chap); // Scored 75% or higher
//       } else if (percentage <= 40) {
//         areasToCareFor.push(chap); // Scored 40% or lower
//       }
//     });

//     // 5. Send the perfect payload to the frontend!
//     res.status(200).json({
//       title: paper.title,
//       subject: paper.subject,
//       overallScore: attempt.scoreSecured,
//       totalMarks: paper.totalMarks,

//       // // 👇 ADD THESE THREE LINES 👇
//       earnedBadges: attempt.earnedBadges || [], 
//       checkMode: attempt.checkMode,
//       overallAiFeedback: attempt.overallAiFeedback,
    

//       stats: {
//         totalQuestions: paper.questions.length,
//         attempted,
//         correct,
//         incorrect,
//         unattempted
//       },
//       chapterPerformance: chapterStats, // e.g., { "Chapter 2": { secured: 8, total: 10 } }
//       strengths,
//       areasToCareFor
//     });

//   } catch (error) {
//     console.error("❌ ERROR FETCHING RESULT DETAILS:", error);
//     res.status(500).json({ message: "Failed to fetch test details.", error: error.message });
//   }
// });


//   // ==========================================
// // PAUSE TEST
// // ==========================================
// router.post('/pause', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     const { testAttemptId, timeLeftSeconds, responses } = req.body;

//     if (!testAttemptId) {
//       return res.status(400).json({ message: "Test attempt ID is required." });
//     }

//     const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId });
//     if (!attempt) {
//       return res.status(404).json({ message: "Test attempt not found." });
//     }

//     if (attempt.status === 'submitted' || attempt.status === 'evaluated') {
//       return res.status(400).json({ message: "Cannot pause a submitted test." });
//     }

//     attempt.status = 'paused';
//     attempt.timeLeftSeconds = timeLeftSeconds ?? attempt.timeLeftSeconds;
    
//     // Save partial answers so student progress is preserved
//     if (Array.isArray(responses) && responses.length > 0) {
//       attempt.responses = responses;
//     }

//     await attempt.save();

//     res.status(200).json({ 
//       message: "Test paused successfully.", 
//       status: attempt.status,
//       timeLeftSeconds: attempt.timeLeftSeconds 
//     });
//   } catch (error) {
//     console.error("❌ ERROR PAUSING TEST:", error);
//     res.status(500).json({ message: "Failed to pause test.", error: error.message });
//   }
// });

// // ==========================================
// // RESUME TEST
// // ==========================================
// router.post('/resume', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     const { testAttemptId } = req.body;

//     if (!testAttemptId) {
//       return res.status(400).json({ message: "Test attempt ID is required." });
//     }

//     const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId })
//       .populate({
//         path: 'testPaperId',
//         populate: { path: 'questions.questionId' }
//       });

//     if (!attempt) {
//       return res.status(404).json({ message: "Test attempt not found." });
//     }

//     if (attempt.status !== 'paused') {
//       return res.status(400).json({ message: `Cannot resume a test with status: ${attempt.status}` });
//     }

//     attempt.status = 'in_progress';
//     await attempt.save();

//     res.status(200).json({ 
//       message: "Test resumed successfully.", 
//       attempt 
//     });
//   } catch (error) {
//     console.error("❌ ERROR RESUMING TEST:", error);
//     res.status(500).json({ message: "Failed to resume test.", error: error.message });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const TestSchedule = require('../models/TestSchedule');
const TestPaper = require('../models/TestPaper');
const TestAttempt = require('../models/TestAttempt');
const McqQuestion = require('../models/McqQuestion');
const SubjectiveQuestion = require('../models/SubjectiveQuestion');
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
router.post('/generate', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    if (!activeUserId) return res.status(401).json({ message: "User validation failed." });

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
    const board = config.board || req.body.board;
    const grade = config.grade || req.body.grade;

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

    // 🌟 THE FIX: Track the attempt at generation! 🌟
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

    const matchQuery = { subject, difficulty };
    if (board) matchQuery.board = board;
    if (grade) matchQuery.grade = grade;
    if (testType === 'Previous Papers') matchQuery.isPYQ = true;

    if (focusType === 'Select Topics' && selectedTopics.length > 0) {
      matchQuery.topic = { $in: selectedTopics }; 
    } else if (selectedChapters.length > 0) {
      matchQuery.chapter = { $in: selectedChapters }; 
    }

    const QuestionModel = isMCQ ? McqQuestion : SubjectiveQuestion;
    const questionPool = await QuestionModel.aggregate([
      { $match: matchQuery },
      { $sample: { size: 300 } } 
    ]);

    if (!questionPool || questionPool.length === 0) {
      const pyqMsg = testType === 'Previous Papers' ? " Previous Year" : "";
      return res.status(404).json({
        message: `No${pyqMsg} questions found matching Difficulty: ${difficulty} for the selected syllabus.`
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

    // 🌟 THE FIX: Create the tracking attempt right away! 🌟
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
router.post('/submit', verifyToken, async (req, res) => {
  try {
    // 🌟 THE FIX: Rely on testAttemptId sent from frontend 🌟
    const { testAttemptId, responses, uploadedFileUrl, timeLeftSeconds, checkMode } = req.body;
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;

    const attempt = await TestAttempt.findOne({ _id: testAttemptId, userId: activeUserId });
    if (!attempt) return res.status(404).json({ message: "Test attempt not found." });

    const testPaper = await TestPaper.findById(attempt.testPaperId).populate('questions.questionId');
    if (!testPaper) return res.status(404).json({ message: "Test paper not found." });

    let finalScore = 0;
    let status = 'submitted';
    
    const formattedResponses = [];
    const frontendResponses = responses || []; // What the student just submitted

    for (const paperQuestion of testPaper.questions) {
      const actualDbQuestion = paperQuestion.questionId;
      if (!actualDbQuestion) continue; 

      // Find what the student answered for this question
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

    // 🌟 THE FIX: UPDATE the existing attempt, don't create a new one! 🌟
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

    if (checkMode === 'ai' && uploadedFileUrl) {
      evaluateSubjectivePaper(attempt._id); 
    }

    res.status(200).json({
      message: status === 'evaluated' ? "Test graded successfully!" : "Test submitted for review.",
      scoreSecured: finalScore,
      totalMarks: testPaper.totalMarks,
      status: status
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