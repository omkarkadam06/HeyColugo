// // controllers/dashboardController.js

// const User = require('../models/User');
// const Seed = require('../models/Seed');                 
// const TestSchedule = require('../models/TestSchedule');     
// const TestPaper = require('../models/TestPaper');           
// const TestAttempt = require('../models/TestAttempt'); 

// exports.getTopicStats = async (req, res) => {
//   try {
//     // const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     let activeUserId = req.user?.userId || req.user?.id || req.user?._id;
//     // if (!activeUserId) return res.status(401).json({ message: "Unauthorized" });
//     const requestedChildId = req.query.childId;

//     // 🌟 NEW: If this is a Parent logging in, fetch their Child's data instead!
//     const currentUser = await User.findById(activeUserId);
//     if (currentUser && currentUser.role === 'parent') {
//         if (!currentUser.linkedChildren || currentUser.linkedChildren.length === 0) {
//             // Return empty dashboard if no child is linked yet
//             return res.status(200).json({ garden: [], rhythm: {}, weeklyStats: {}, companionTree: null, earnedBadges: [] });
//         }
//         // Switch the active ID to the first connected child!
//        // 🌟 NEW: If frontend sends a specific childId, use it! Otherwise, use the first child.
//     // 🌟 FIX: Convert MongoDB ObjectId to String before comparing!
//     if (requestedChildId && currentUser.linkedChildren.some(id => id.toString() === requestedChildId)) {
//       activeUserId = requestedChildId;
//   } else {
//       activeUserId = currentUser.linkedChildren[0]; 
//   }
//     }

//     // ==========================================
//     // 1. GATHER ALL SUBJECTS (Seed Profile + Schedule)
//     // ==========================================
    
//     // .populate() fetches the actual Tree document using the treeLibraryId!
//     const profile = await Seed.findOne({ userId: activeUserId }).populate('treeLibraryId');

//     const focusSubjects = profile?.focusSubjects?.map(s => s.toLowerCase()) || [];

//     const schedules = await TestSchedule.find({ userId: activeUserId, isActive: true });
//     let scheduledSubjects = [];
//     schedules.forEach(schedule => {
//       if (schedule.subjects && Array.isArray(schedule.subjects)) {
//         const subs = schedule.subjects.map(s => s.toLowerCase());
//         scheduledSubjects.push(...subs);
//       }
//     });

//     const mergedSubjects = [...new Set([...focusSubjects, ...scheduledSubjects])];

//     // ==========================================
//     // 2. CALCULATE "WATERING" STATS PER SUBJECT
//     // ==========================================
//     const topicStats = [];
//     const now = new Date();

//     for (const subject of mergedSubjects) {
//       // Step A: Find all papers that belong to this subject
//       const papers = await TestPaper.find({ 
//         subject: { $regex: new RegExp(`^${subject}$`, 'i') } 
//       }).select('_id totalMarks');

//       // Create an array of Paper IDs and a map to remember their total marks
//       const paperIds = papers.map(p => p._id);
//       const paperMarksMap = {};
//       papers.forEach(p => {
//         paperMarksMap[p._id.toString()] = p.totalMarks || 100; // Fallback to 100
//       });

//       // Step B: Find all ATTEMPTS by this user for those specific papers!
//       // 🌟 FIX: Added 'completed' to catch instant MCQ saves
//       const attempts = await TestAttempt.find({
//         userId: activeUserId,
//         testPaperId: { $in: paperIds },
//         status: { $in: ['submitted', 'evaluated', 'completed'] } 
//       }).sort({ updatedAt: -1 }); 

//       let avgScore = 70; 
//       let daysSinceLast = 0; 
//       let hasTakenTest = false; 

//       if (attempts.length > 0) {
//         hasTakenTest = true;
        
//         // Calculate Days Since Last Attempt
//         const lastAttemptDate = new Date(attempts[0].updatedAt);
//         const timeDifference = now - lastAttemptDate;
//         daysSinceLast = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

//         // 🌟 THE CRITICAL FIX: Only average tests that actually have real grades
//         const gradedAttempts = attempts.filter(a => {
//           // 1. Must have a valid number
//           if (typeof a.scoreSecured !== 'number') return false;
          
//           // 2. Count AI/Expert tests that are fully graded
//           if (a.status === 'evaluated') return true;
          
//           // 3. Count MCQs (which are marked 'completed'), but IGNORE Self-Check!
//           if (a.status === 'completed' && a.checkMode !== 'self') return true;
          
//           return false;
//         });
        
//         if (gradedAttempts.length > 0) {
//           let totalPercentage = 0;
//           gradedAttempts.forEach(attempt => {
//             const totalMarks = paperMarksMap[attempt.testPaperId.toString()] || 100; 
//             const percent = (attempt.scoreSecured / totalMarks) * 100;
//             totalPercentage += percent;
//           });
//           avgScore = Math.round(totalPercentage / gradedAttempts.length);
//         } else {
//           // They only have 'submitted' subjective tests waiting for an expert
//           avgScore = 70; 
//         }
//       }

//       topicStats.push({
//         subject: subject,
//         avgScore: avgScore,
//         daysSinceLast: daysSinceLast,
//         hasTakenTest: hasTakenTest 
//       });
//     }

//     // ==========================================
//     // 3. EXTRACT LEARNING RHYTHM & SMART STREAK
//     // ==========================================
//     let focusTime = profile?.freshestTime || "Evening"; 
//     let testPreference = profile?.testPreference || "Balanced"; 
//     let smartStreak = 0; 
    
//     if (schedules && schedules.length > 0) {
//       const activeSchedule = schedules[0];
//       const scheduledDays = activeSchedule.days || []; 

//       if (activeSchedule.time) {
//         focusTime = activeSchedule.time; 
//       }
      
//       // This correctly extracts values from a Mongoose Map!
//       const configs = activeSchedule.subjectConfigs ? Array.from(activeSchedule.subjectConfigs.values()) : [];
//       const hasMCQ = configs.some(c => c?.format?.includes('MCQ'));
//       const hasSubjective = configs.some(c => c?.format?.includes('Marks') || c?.format?.includes('Long'));
      
//       if (hasMCQ && hasSubjective) testPreference = "Mixed Tests";
//       else if (hasMCQ) testPreference = "MCQs";
//       else if (hasSubjective) testPreference = "Long Form";

//       // ----------------------------------------------------
//       // 🧠 SMART STREAK ENGINE (Using TestAttempt!)
//       // ----------------------------------------------------
//       // 🌟 FIX: Added 'completed' to count MCQs and Self-Check towards streaks
//       const allUserAttempts = await TestAttempt.find({
//         userId: activeUserId,
//         status: { $in: ['submitted', 'evaluated', 'completed'] }
//       }).select('updatedAt'); 

//       const testDates = new Set();
//       allUserAttempts.forEach(attempt => {
//         testDates.add(attempt.updatedAt.toISOString().split('T')[0]); 
//       });

//       const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
//       let cursorDate = new Date(); 
//       const todayString = cursorDate.toISOString().split('T')[0];

//       for (let i = 0; i < 365; i++) { 
//         const dateString = cursorDate.toISOString().split('T')[0];
//         const dayOfWeek = dayNames[cursorDate.getDay()]; 
        
//         const isScheduled = scheduledDays.includes(dayOfWeek);
//         const tookTest = testDates.has(dateString);

//         if (tookTest) {
//           smartStreak++;
//         } else {
//           if (isScheduled && dateString !== todayString) {
//             break; 
//           }
//         }

//         cursorDate.setDate(cursorDate.getDate() - 1);
//       }
//     }

//     const rhythmData = {
//       focusTime: focusTime,
//       testPreference: testPreference,
//       streak: smartStreak 
//     };

//     // ==========================================
//     // 3.5 CALCULATE WEEKLY STATS (New Dynamic Section)
//     // ==========================================
    
//     // A. Tests Taken in the last 7 days
//     // 🌟 FIX: Added 'completed' to weekly test count
//     const sevenDaysAgo = new Date();
//     sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
//     const testsTaken = await TestAttempt.countDocuments({
//       userId: activeUserId,
//       status: { $in: ['submitted', 'evaluated', 'completed'] }
//     });

//     // B. Topics Improving (Any topic with an average score >= 70)
//     // const topicsImproving = topicStats.filter(t => t.avgScore >= 70).length;
//     // ✅ New: Only count subjects where at least 1 test was actually taken
// const topicsImproving = topicStats.filter(t => t.hasTakenTest && t.avgScore >= 70).length;

//     // C. Mindful Breaks (Count from Seed profile)
//     const mindfulBreaks = profile?.wellbeingHistory?.length || 0;

//     // ==========================================
//     // 3.8 EXTRACT COMPANION TREE DATA & EVOLUTION
//     // ==========================================
//     // let companionTree = null;
    
//     // if (profile && profile.treeLibraryId) {
//     //   const treeBase = profile.treeLibraryId;
//     //   const allStages = treeBase.stages || [];
      
//     //   // 🌟 LIFETIME XP ENGINE 🌟
//     //   // 🌟 FIX: Added 'completed' so MCQs and Self-Checks grant XP
//     //   const lifetimeTests = await TestAttempt.countDocuments({
//     //     userId: activeUserId,
//     //     status: { $in: ['submitted', 'evaluated', 'completed'] }
//     //   });
      
//     //   const lifetimeBreaks = profile?.wellbeingHistory?.length || 0;

//     //   // Calculate Total XP
//     //   const totalXP = (lifetimeTests * 10) + (lifetimeBreaks * 2);

//     //   // Define Level Milestones
//     //   const xpGoals = [0, 50, 150, 300, 500, 800, 1200, 1700, 2500, 4000];

//     //   // Figure out current level based on XP
//     //   let calculatedLevel = 1;
//     //   for (let i = 0; i < xpGoals.length; i++) {
//     //     if (totalXP >= xpGoals[i]) {
//     //       calculatedLevel = i + 1; 
//     //     } else {
//     //       break; 
//     //     }
//     //   }

//     //   // Ensure we don't go past maximum stages in database
//     //   const maxLevel = allStages.length > 0 ? allStages.length : 1;
//     //   if (calculatedLevel > maxLevel) calculatedLevel = maxLevel;

//     //   const currentStage = allStages.length > 0 ? allStages[calculatedLevel - 1] : {};

//     //   // Send data to frontend
//     //   companionTree = {
//     //     customName: profile.seedName || "My Tree",
//     //     species: treeBase.name || "Mystery Tree",
//     //     subtitle: treeBase.subtitle || "Every effort bears fruit",

//     //     logo: treeBase.logo || "",
        
//     //     currentLevel: calculatedLevel,
//     //     maxLevel: maxLevel,
//     //     totalXP: totalXP, 
//     //     nextLevelXP: xpGoals[calculatedLevel] || "Max", 
        
//     //     stageLabel: currentStage.label || "Seedling", 
//     //     stageImage: currentStage.img || treeBase.logo || "", 
        
//     //     allStages: allStages 
//     //   };
//     // }


//     // ==========================================
//     // 3.8 EXTRACT COMPANION TREE DATA & EVOLUTION (Updated for SVG Tree)
//     // ==========================================
//     let companionTree = null;
    
//     if (profile && profile.treeLibraryId) {
//       const treeBase = profile.treeLibraryId;
      
//       // 🌟 LIFETIME XP ENGINE 🌟
//       const lifetimeTests = await TestAttempt.countDocuments({
//         userId: activeUserId,
//         status: { $in: ['submitted', 'evaluated', 'completed'] }
//       });
      
//       const lifetimeBreaks = profile?.wellbeingHistory?.length || 0;

//       // Calculate Total XP
//       const totalXP = (lifetimeTests * 10) + (lifetimeBreaks * 2);

//       // 🌟 NEW: Adjusted for MyTree.jsx (6 Stages: 0 to 5) 🌟
//       const xpGoals = [0, 50, 150, 350, 700, 1200]; // 6 Milestones

//       // Figure out current SVG stage (0 to 5)
//       let svgStage = 0;
//       for (let i = 0; i < xpGoals.length; i++) {
//         if (totalXP >= xpGoals[i]) {
//           svgStage = i; 
//         } else {
//           break; 
//         }
//       }

//       // 🌟 MAP DB TREE NAME TO SVG TYPES 🌟
//       // MyTree supports: 'mango', 'apple', 'orange', 'cherry', 'gulmohar'
//       const dbTreeName = (treeBase.name || "").toLowerCase();
//       let svgTreeType = "apple"; // Default fallback
//       if (dbTreeName.includes("mango")) svgTreeType = "mango";
//       else if (dbTreeName.includes("orange")) svgTreeType = "orange";
//       else if (dbTreeName.includes("cherry")) svgTreeType = "cherry";
//       else if (dbTreeName.includes("gulmohar") || dbTreeName.includes("flower")) svgTreeType = "gulmohar";

//       const STAGES_LABELS = ["Seed", "Germination", "Sapling", "Young tree", "Growing tree", "Full tree"];

//       // Send data to frontend
//       companionTree = {
//         customName: profile.seedName || "My Tree",
//         species: treeBase.name || "Mystery Tree",
//         subtitle: treeBase.subtitle || "Every effort bears fruit",
        
//         // 👇 NEW PROPS FOR MyTree.jsx 👇
//         svgStage: svgStage,         // Number: 0 to 5
//         svgTreeType: svgTreeType,   // String: "mango", "apple", etc.
//         stageLabel: STAGES_LABELS[svgStage], // String: "Growing tree"
        
//         currentLevel: svgStage + 1,
//         maxLevel: xpGoals.length,
//         totalXP: totalXP, 
//         nextLevelXP: xpGoals[svgStage + 1] || "Max"
//       };
//     }

//     // ==========================================
//     // 4. SEND ALL DATA TO FRONTEND
//     // ==========================================
//     res.status(200).json({ 
//       garden: topicStats, 
//       rhythm: rhythmData,
//       weeklyStats: {
//         testsTaken: testsTaken,
//         daysConsistent: smartStreak,
//         topicsImproving: topicsImproving,
//         mindfulBreaks: mindfulBreaks
//       },
//       companionTree: companionTree ,
//       // 👇 ADD THIS LINE TO SEND LIFETIME BADGES 👇
//       earnedBadges: profile?.earnedBadges || [],
//       moodHistory: profile?.moodHistory || {} ,
//       familyNotes: (profile?.familyNotes || []).slice().reverse() // 👈 Newest first
//     });
    
//   } catch (error) {
//     console.error("❌ Error fetching topic stats:", error);
//     res.status(500).json({ message: "Failed to load topic stats", error: error.message });
//   }
// };

// // ==========================================
// // PARENT: GIVE BADGE TO CHILD
// // ==========================================
// exports.giveBadgeToChild = async (req, res) => {
//   try {
//       const { childId, badgeId, badgeName, senderName } = req.body;

//       // Find the child's Seed profile
//       const childSeed = await Seed.findOne({ userId: childId });
//       if (!childSeed) {
//           return res.status(404).json({ message: "Child's garden not found." });
//       }

//       // Add the new badge with sender details
//       childSeed.earnedBadges.push({
//           badgeId: badgeId,
//           badgeName: badgeName,
//           senderType: 'parent', 
//           senderName: senderName,
//           count: 1
//       });

//       await childSeed.save();

//       res.status(200).json({ message: "Badge sent successfully!", updatedBadges: childSeed.earnedBadges });
//   } catch (error) {
//       console.error("Give Badge Error:", error);
//       res.status(500).json({ message: "Server error saving badge." });
//   }
// };

// // ==========================================
// // PARENT: ADD NOTE TO FAMILY WALL
// // ==========================================
// exports.addFamilyNote = async (req, res) => {
//   try {
//     const { childId, text, author, bg, rotation } = req.body;

//     if (!childId || !text || !author) {
//       return res.status(400).json({ message: "Child ID, note text, and author are required." });
//     }

//     const childSeed = await Seed.findOne({ userId: childId });
//     if (!childSeed) {
//       return res.status(404).json({ message: "Child's garden not found." });
//     }

//     const newNote = {
//       text: text.trim(),
//       author: author.trim(),
//       bg: bg || "bg-yellow-100",
//       rotation: rotation || "rotate-1",
//       createdAt: new Date()
//     };

//     childSeed.familyNotes.push(newNote);
//     await childSeed.save();

//     res.status(200).json({
//       message: "Note added successfully!",
//       note: childSeed.familyNotes[childSeed.familyNotes.length - 1]
//     });
//   } catch (error) {
//     console.error("Add Family Note Error:", error);
//     res.status(500).json({ message: "Server error saving note." });
//   }
// };






//new code

// controllers/dashboardController.js

const User = require('../models/User');
const Seed = require('../models/Seed');
const TestSchedule = require('../models/TestSchedule');
const TestPaper = require('../models/TestPaper');
const TestAttempt = require('../models/TestAttempt');

// Helper: Get YYYY-MM-DD in IST so daily limits reset at 12:00 AM India time
const toISTDate = (date = new Date()) =>
  new Date(date).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

exports.getTopicStats = async (req, res) => {
  try {
    let activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    const requestedChildId = req.query.childId;

    // 🌟 If this is a Parent logging in, fetch their Child's data instead
    const currentUser = await User.findById(activeUserId);
    if (currentUser && currentUser.role === 'parent') {
      if (!currentUser.linkedChildren || currentUser.linkedChildren.length === 0) {
        return res.status(200).json({
          garden: [],
          rhythm: {},
          weeklyStats: {},
          companionTree: null,
          earnedBadges: []
        });
      }

      if (requestedChildId && currentUser.linkedChildren.some(id => id.toString() === requestedChildId)) {
        activeUserId = requestedChildId;
      } else {
        activeUserId = currentUser.linkedChildren[0];
      }
    }

    // ==========================================
    // 1. GATHER ALL SUBJECTS (Seed Profile + Schedule)
    // ==========================================
    const profile = await Seed.findOne({ userId: activeUserId }).populate('treeLibraryId');

    // 🌟 Record today's login (only when the student themselves opens the dashboard)
    if (profile && currentUser?.role === 'student') {
      const todayIST = toISTDate();
      if (!profile.loginDates?.includes(todayIST)) {
        await Seed.updateOne(
          { _id: profile._id },
          { $addToSet: { loginDates: todayIST } }
        );
        profile.loginDates = [...(profile.loginDates || []), todayIST];
      }
    }

    const focusSubjects = profile?.focusSubjects?.map(s => s.toLowerCase()) || [];

    const schedules = await TestSchedule.find({ userId: activeUserId, isActive: true });
    let scheduledSubjects = [];
    schedules.forEach(schedule => {
      if (schedule.subjects && Array.isArray(schedule.subjects)) {
        const subs = schedule.subjects.map(s => s.toLowerCase());
        scheduledSubjects.push(...subs);
      }
    });

    const mergedSubjects = [...new Set([...focusSubjects, ...scheduledSubjects])];

    // ==========================================
    // 2. CALCULATE "WATERING" STATS PER SUBJECT
    // ==========================================
    const topicStats = [];
    const now = new Date();

    for (const subject of mergedSubjects) {
      const papers = await TestPaper.find({
        subject: { $regex: new RegExp(`^${subject}$`, 'i') }
      }).select('_id totalMarks');

      const paperIds = papers.map(p => p._id);
      const paperMarksMap = {};
      papers.forEach(p => {
        paperMarksMap[p._id.toString()] = p.totalMarks || 100;
      });

      const attempts = await TestAttempt.find({
        userId: activeUserId,
        testPaperId: { $in: paperIds },
        status: { $in: ['submitted', 'evaluated', 'completed'] }
      }).sort({ updatedAt: -1 });

      let avgScore = 70;
      let daysSinceLast = 0;
      let hasTakenTest = false;

      if (attempts.length > 0) {
        hasTakenTest = true;

        const lastAttemptDate = new Date(attempts[0].updatedAt);
        const timeDifference = now - lastAttemptDate;
        daysSinceLast = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

        // Only average tests that actually have real grades
        const gradedAttempts = attempts.filter(a => {
          if (typeof a.scoreSecured !== 'number') return false;
          if (a.status === 'evaluated') return true;
          if (a.status === 'completed' && a.checkMode !== 'self') return true;
          return false;
        });

        if (gradedAttempts.length > 0) {
          let totalPercentage = 0;
          gradedAttempts.forEach(attempt => {
            const totalMarks = paperMarksMap[attempt.testPaperId.toString()] || 100;
            const percent = (attempt.scoreSecured / totalMarks) * 100;
            totalPercentage += percent;
          });
          avgScore = Math.round(totalPercentage / gradedAttempts.length);
        } else {
          avgScore = 70;
        }
      }

      topicStats.push({
        subject: subject,
        avgScore: avgScore,
        daysSinceLast: daysSinceLast,
        hasTakenTest: hasTakenTest
      });
    }

    // ==========================================
    // 3. EXTRACT LEARNING RHYTHM & SMART STREAK
    // ==========================================
    let focusTime = profile?.freshestTime || "Evening";
    let testPreference = profile?.testPreference || "Balanced";
    let smartStreak = 0;

    if (schedules && schedules.length > 0) {
      const activeSchedule = schedules[0];
      const scheduledDays = activeSchedule.days || [];

      if (activeSchedule.time) {
        focusTime = activeSchedule.time;
      }

      const configs = activeSchedule.subjectConfigs ? Array.from(activeSchedule.subjectConfigs.values()) : [];
      const hasMCQ = configs.some(c => c?.format?.includes('MCQ'));
      const hasSubjective = configs.some(c => c?.format?.includes('Marks') || c?.format?.includes('Long'));

      if (hasMCQ && hasSubjective) testPreference = "Mixed Tests";
      else if (hasMCQ) testPreference = "MCQs";
      else if (hasSubjective) testPreference = "Long Form";

      // Smart Streak Engine
      const allUserAttempts = await TestAttempt.find({
        userId: activeUserId,
        status: { $in: ['submitted', 'evaluated', 'completed'] }
      }).select('updatedAt');

      const testDates = new Set();
      allUserAttempts.forEach(attempt => {
        testDates.add(attempt.updatedAt.toISOString().split('T')[0]);
      });

      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let cursorDate = new Date();
      const todayString = cursorDate.toISOString().split('T')[0];

      for (let i = 0; i < 365; i++) {
        const dateString = cursorDate.toISOString().split('T')[0];
        const dayOfWeek = dayNames[cursorDate.getDay()];

        const isScheduled = scheduledDays.includes(dayOfWeek);
        const tookTest = testDates.has(dateString);

        if (tookTest) {
          smartStreak++;
        } else {
          if (isScheduled && dateString !== todayString) {
            break;
          }
        }

        cursorDate.setDate(cursorDate.getDate() - 1);
      }
    }

    const rhythmData = {
      focusTime: focusTime,
      testPreference: testPreference,
      streak: smartStreak
    };

    // ==========================================
    // 3.5 CALCULATE WEEKLY STATS
    // ==========================================
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const testsTaken = await TestAttempt.countDocuments({
      userId: activeUserId,
      status: { $in: ['submitted', 'evaluated', 'completed'] }
    });

    // Only count subjects where at least 1 test was actually taken AND avgScore >= 70
    const topicsImproving = topicStats.filter(t => t.hasTakenTest && t.avgScore >= 70).length;

    const mindfulBreaks = profile?.wellbeingHistory?.length || 0;

    // ==========================================
    // 3.8 EXTRACT COMPANION TREE DATA & EVOLUTION (600 XP Max)
    // ==========================================
    let companionTree = null;

    if (profile && profile.treeLibraryId) {
      const treeBase = profile.treeLibraryId;

      // 1. Lifetime Tests (10 XP each)
      const lifetimeTests = await TestAttempt.countDocuments({
        userId: activeUserId,
        status: { $in: ['submitted', 'evaluated', 'completed'] }
      });

      // 2. Meditation XP (1 XP each, max 3 per day) + Unique Meditation Days
      const meditationByDate = {};
      (profile.wellbeingHistory || []).forEach((entry) => {
        const dayKey = toISTDate(entry.timestamp || new Date());
        meditationByDate[dayKey] = (meditationByDate[dayKey] || 0) + 1;
      });

      const uniqueMeditationDays = Object.keys(meditationByDate).length;
      const meditationXP = Object.values(meditationByDate).reduce(
        (sum, count) => sum + Math.min(count, 3),
        0
      );

      // 3. Unique Login Days
      const uniqueLoginDays = (profile.loginDates || []).length;

      // 4. Total XP (Capped at 600 XP for tree growth)
      const rawXP = (lifetimeTests * 10) + meditationXP;
      const totalXP = Math.min(rawXP, 600);

      // 5. Tree Rewards
      // Flowers start ONLY after 300 XP (tracked via profile.flowerTestsCount)
      const post300Tests = profile.flowerTestsCount || 0;
      const fruits = Math.min(Math.floor(post300Tests / 25), 18);             // 25 flowers -> 1 fruit
      const flowers = post300Tests % 25;                                      // 26th test -> 1 fruit + 1 flower
      const butterflies = Math.min(Math.floor(uniqueMeditationDays / 75), 3); // 75 meditation days -> 1 butterfly
      const birds = Math.min(Math.floor(uniqueLoginDays / 75), 3);            // 75 login days -> 1 bird

      // 6. SVG Stages (0 to 5, scaled to 600 XP max)
      const xpGoals = [0, 40, 120, 240, 420, 600];
      let svgStage = 0;
      for (let i = 0; i < xpGoals.length; i++) {
        if (totalXP >= xpGoals[i]) svgStage = i;
        else break;
      }

      const dbTreeName = (treeBase.name || "").toLowerCase();
      let svgTreeType = "apple";
      if (dbTreeName.includes("mango")) svgTreeType = "mango";
      else if (dbTreeName.includes("orange")) svgTreeType = "orange";
      else if (dbTreeName.includes("cherry")) svgTreeType = "cherry";
      else if (dbTreeName.includes("gulmohar") || dbTreeName.includes("flower")) svgTreeType = "gulmohar";

      const STAGES_LABELS = ["Seed", "Germination", "Sapling", "Young tree", "Growing tree", "Full tree"];

      companionTree = {
        customName: profile.seedName || "My Tree",
        species: treeBase.name || "Mystery Tree",
        subtitle: treeBase.subtitle || "Every effort bears fruit",
        svgStage,
        svgTreeType,
        stageLabel: STAGES_LABELS[svgStage],
        currentLevel: svgStage + 1,
        maxLevel: xpGoals.length,
        totalXP,
        maxXP: 600,
        nextLevelXP: xpGoals[svgStage + 1] || "Max",
        treeRewards: {
          flowers,
          fruits,
          butterflies,
          birds,
          post300Tests,
          uniqueMeditationDays,
          uniqueLoginDays
        }
      };
    }

    // ==========================================
    // 4. SEND ALL DATA TO FRONTEND
    // ==========================================
    res.status(200).json({
      garden: topicStats,
      rhythm: rhythmData,
      weeklyStats: {
        testsTaken: testsTaken,
        daysConsistent: smartStreak,
        topicsImproving: topicsImproving,
        mindfulBreaks: mindfulBreaks
      },
      companionTree: companionTree,
      earnedBadges: profile?.earnedBadges || [],
      moodHistory: profile?.moodHistory || {},
      familyNotes: (profile?.familyNotes || []).slice().reverse()
    });

  } catch (error) {
    console.error("❌ Error fetching topic stats:", error);
    res.status(500).json({ message: "Failed to load topic stats", error: error.message });
  }
};

// ==========================================
// PARENT: GIVE BADGE TO CHILD
// ==========================================
exports.giveBadgeToChild = async (req, res) => {
  try {
    const { childId, badgeId, badgeName, senderName } = req.body;

    const childSeed = await Seed.findOne({ userId: childId });
    if (!childSeed) {
      return res.status(404).json({ message: "Child's garden not found." });
    }

    childSeed.earnedBadges.push({
      badgeId: badgeId,
      badgeName: badgeName,
      senderType: 'parent',
      senderName: senderName,
      count: 1
    });

    await childSeed.save();

    res.status(200).json({ message: "Badge sent successfully!", updatedBadges: childSeed.earnedBadges });
  } catch (error) {
    console.error("Give Badge Error:", error);
    res.status(500).json({ message: "Server error saving badge." });
  }
};

// ==========================================
// PARENT: ADD NOTE TO FAMILY WALL
// ==========================================
exports.addFamilyNote = async (req, res) => {
  try {
    const { childId, text, author, bg, rotation } = req.body;

    if (!childId || !text || !author) {
      return res.status(400).json({ message: "Child ID, note text, and author are required." });
    }

    const childSeed = await Seed.findOne({ userId: childId });
    if (!childSeed) {
      return res.status(404).json({ message: "Child's garden not found." });
    }

    const newNote = {
      text: text.trim(),
      author: author.trim(),
      bg: bg || "bg-yellow-100",
      rotation: rotation || "rotate-1",
      createdAt: new Date()
    };

    childSeed.familyNotes.push(newNote);
    await childSeed.save();

    res.status(200).json({
      message: "Note added successfully!",
      note: childSeed.familyNotes[childSeed.familyNotes.length - 1]
    });
  } catch (error) {
    console.error("Add Family Note Error:", error);
    res.status(500).json({ message: "Server error saving note." });
  }
};