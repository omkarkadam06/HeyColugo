// const express = require('express');
// const router = express.Router();
// const Seed = require('../models/Seed'); // Reads from the Seed model where onboarding data lives!
// const verifyToken = require('../middleware/authMiddleware');

// // GET http://localhost:5000/api/students/profile
// router.get('/profile', verifyToken, async (req, res) => {
//   try {
//     // Extract ID using the exact same pattern as your treeRoutes.js
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     if (!activeUserId) {
//       return res.status(401).json({ message: "User validation failed. Invalid token properties structure." });
//     }

//     // Find the onboarding profile saved in the Seed collection
//     const studentProfile = await Seed.findOne({ userId: activeUserId });
    
//     if (!studentProfile) {
//       return res.status(404).json({ message: "No onboarding profile found for this user." });
//     }

//     res.status(200).json(studentProfile);
//   } catch (error) {
//     console.error("❌ ERROR FETCHING STUDENT PROFILE:", error);
//     res.status(500).json({ message: "Server error fetching profile data.", error: error.message });
//   }
// });

// // Update or create today's mood
// router.post('/mood', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     const { date, mood } = req.body;

//     // Use findOneAndUpdate to save the mood inside the Seed model's moodHistory dictionary
//     // Assuming you add moodHistory: { type: Map, of: String, default: {} } to your Seed schema
//     await Seed.findOneAndUpdate(
//       { userId: activeUserId },
//       { $set: { [`moodHistory.${date}`]: mood } }, // Updates only today's date key
//       { new: true, upsert: true }
//     );

//     res.status(200).json({ message: "Mood logged successfully!" });
//   } catch (error) {
//     console.error("Error saving mood:", error);
//     res.status(500).json({ message: "Server error saving mood." });
//   }
// });


// // Add this new route to track mindful breaks (Capped at 3 per day)
// router.post('/wellbeing-log', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     const { activityType } = req.body;

//     if (!activityType) {
//       return res.status(400).json({ message: "Activity type is required." });
//     }

//     // 1. Fetch the user profile
//     const profile = await Seed.findOne({ userId: activeUserId });
//     if (!profile) return res.status(404).json({ message: "Profile not found." });

//     // 2. Define the start and end of "today"
//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);
//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     // 3. Count how many activities were logged today
//     const todaysLogs = (profile.wellbeingHistory || []).filter(log => {
//       const logDate = new Date(log.timestamp);
//       return logDate >= startOfDay && logDate <= endOfDay;
//     });

//     // 4. Enforce the Cap (Max 3 per day)
//     if (todaysLogs.length >= 3) {
//       return res.status(429).json({ message: "Daily limit reached! You have already taken 3 breaks today." });
//     }

//     // 5. Use $push to add the activity if they are under the limit
//     await Seed.findOneAndUpdate(
//       { userId: activeUserId },
//       { 
//         $push: { 
//           wellbeingHistory: { 
//             activityType, 
//             timestamp: new Date() 
//           } 
//         } 
//       },
//       { new: true }
//     );

//     res.status(200).json({ 
//       message: "Wellbeing activity logged successfully!",
//       breaksRemaining: 2 - todaysLogs.length // e.g., 2, 1, or 0
//     });
//   } catch (error) {
//     console.error("Error logging wellbeing activity:", error);
//     res.status(500).json({ message: "Server error logging activity." });
//   }
// });

// // Get mood history (Used when the dashboard loads)
// router.get('/mood', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     const student = await Seed.findOne({ userId: activeUserId });
    
//     // Return the mood dictionary so the frontend knows what colors to show
//     res.status(200).json(student?.moodHistory || {});
//   } catch (error) {
//     res.status(500).json({ message: "Server error fetching mood history." });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const Seed = require('../models/Seed'); 
const User = require('../models/User'); // 👈 ADDED: Import the User model
const verifyToken = require('../middleware/authMiddleware');

// ==========================================
// 1. GET PROFILE (Merged User + Seed Data)
// ==========================================
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    if (!activeUserId) {
      return res.status(401).json({ message: "User validation failed. Invalid token properties structure." });
    }

    // Fetch both the User identity and Seed onboarding profile simultaneously
    const user = await User.findById(activeUserId);
    const studentProfile = await Seed.findOne({ userId: activeUserId });
    
    if (!user) {
      return res.status(404).json({ message: "User account not found." });
    }

    // Combine data perfectly for the React frontend
    res.status(200).json({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      avatarUrl: user.avatarUrl || '',
      currentClass: studentProfile ? studentProfile.currentClass : '10th',
      educationBoard: studentProfile ? studentProfile.educationBoard : 'cbse',
      focusSubjects: studentProfile ? studentProfile.focusSubjects : []
    });
  } catch (error) {
    console.error("❌ ERROR FETCHING STUDENT PROFILE:", error);
    res.status(500).json({ message: "Server error fetching profile data.", error: error.message });
  }
});

// ==========================================
// 2. PUT PROFILE (Save User + Seed Data)
// ==========================================
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const { fullName, phone, avatarUrl, currentClass, educationBoard, focusSubjects } = req.body;

    // 1. Update Personal Details in User Model
    await User.findByIdAndUpdate(
      activeUserId,
      { $set: { fullName, phone, avatarUrl } },
      { new: true, runValidators: true }
    );

    // 2. Update Learning Preferences in Seed Model (upsert handles users who skipped onboarding)
    // await Seed.findOneAndUpdate(
    //   { userId: activeUserId },
    //   { $set: { currentClass, educationBoard, focusSubjects } },
    //   { new: true, upsert: true, runValidators: true }
    // );

    res.status(200).json({ message: 'Profile updated successfully!' });
  } catch (error) {
    console.error('❌ ERROR UPDATING PROFILE:', error);
    res.status(500).json({ message: 'Internal server error while saving profile.' });
  }
});


// ==========================================
// 3. LOG MOOD
// ==========================================
router.post('/mood', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const { date, mood } = req.body;

    await Seed.findOneAndUpdate(
      { userId: activeUserId },
      { $set: { [`moodHistory.${date}`]: mood } }, 
      { new: true, upsert: true }
    );

    res.status(200).json({ message: "Mood logged successfully!" });
  } catch (error) {
    console.error("Error saving mood:", error);
    res.status(500).json({ message: "Server error saving mood." });
  }
});


// ==========================================
// 4. GET MOOD HISTORY
// ==========================================
router.get('/mood', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const student = await Seed.findOne({ userId: activeUserId });
    
    res.status(200).json(student?.moodHistory || {});
  } catch (error) {
    res.status(500).json({ message: "Server error fetching mood history." });
  }
});


// ==========================================
// 5. MINDFUL BREAKS (Wellbeing Log)
// ==========================================
// router.post('/wellbeing-log', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     const { activityType } = req.body;

//     if (!activityType) {
//       return res.status(400).json({ message: "Activity type is required." });
//     }

//     const profile = await Seed.findOne({ userId: activeUserId });
//     if (!profile) return res.status(404).json({ message: "Profile not found." });

//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);
//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     const todaysLogs = (profile.wellbeingHistory || []).filter(log => {
//       const logDate = new Date(log.timestamp);
//       return logDate >= startOfDay && logDate <= endOfDay;
//     });

//     if (todaysLogs.length >= 3) {
//       return res.status(429).json({ message: "Daily limit reached! You have already taken 3 breaks today." });
//     }

//     await Seed.findOneAndUpdate(
//       { userId: activeUserId },
//       { 
//         $push: { 
//           wellbeingHistory: { 
//             activityType, 
//             timestamp: new Date() 
//           } 
//         } 
//       },
//       { new: true }
//     );

//     res.status(200).json({ 
//       message: "Wellbeing activity logged successfully!",
//       breaksRemaining: 2 - todaysLogs.length
//     });
//   } catch (error) {
//     console.error("Error logging wellbeing activity:", error);
//     res.status(500).json({ message: "Server error logging activity." });
//   }
// });

router.post('/wellbeing-log', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id;
    const { activityType } = req.body;

    if (!activityType) {
      return res.status(400).json({ message: "Activity type is required." });
    }

    const profile = await Seed.findOne({ userId: activeUserId });
    if (!profile) return res.status(404).json({ message: "Profile not found." });

    // 🌟 Match IST date logic used in dashboardController.js
    const toISTDate = (date = new Date()) =>
      new Date(date).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

    const todayIST = toISTDate();
    const todaysLogs = (profile.wellbeingHistory || []).filter(
      (log) => toISTDate(log.timestamp) === todayIST
    );

    if (todaysLogs.length >= 3) {
      return res.status(429).json({
        message: "Daily limit reached! You have already taken 3 breaks today.",
        xpAwarded: 0
      });
    }

    await Seed.findOneAndUpdate(
      { userId: activeUserId },
      {
        $push: {
          wellbeingHistory: {
            activityType,
            timestamp: new Date()
          }
        }
      },
      { new: true }
    );

    res.status(200).json({
      message: "Wellbeing activity logged! +1 XP added to your tree.",
      xpAwarded: 1,
      breaksRemaining: 2 - todaysLogs.length
    });
  } catch (error) {
    console.error("Error logging wellbeing activity:", error);
    res.status(500).json({ message: "Server error logging activity." });
  }
});

module.exports = router;