const express = require('express');
const router = express.Router();
const Seed = require('../models/Seed'); // Reads from the Seed model where onboarding data lives!
const verifyToken = require('../middleware/authMiddleware');

// GET http://localhost:5000/api/students/profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    // Extract ID using the exact same pattern as your treeRoutes.js
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    if (!activeUserId) {
      return res.status(401).json({ message: "User validation failed. Invalid token properties structure." });
    }

    // Find the onboarding profile saved in the Seed collection
    const studentProfile = await Seed.findOne({ userId: activeUserId });
    
    if (!studentProfile) {
      return res.status(404).json({ message: "No onboarding profile found for this user." });
    }

    res.status(200).json(studentProfile);
  } catch (error) {
    console.error("❌ ERROR FETCHING STUDENT PROFILE:", error);
    res.status(500).json({ message: "Server error fetching profile data.", error: error.message });
  }
});

// Update or create today's mood
router.post('/mood', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const { date, mood } = req.body;

    // Use findOneAndUpdate to save the mood inside the Seed model's moodHistory dictionary
    // Assuming you add moodHistory: { type: Map, of: String, default: {} } to your Seed schema
    await Seed.findOneAndUpdate(
      { userId: activeUserId },
      { $set: { [`moodHistory.${date}`]: mood } }, // Updates only today's date key
      { new: true, upsert: true }
    );

    res.status(200).json({ message: "Mood logged successfully!" });
  } catch (error) {
    console.error("Error saving mood:", error);
    res.status(500).json({ message: "Server error saving mood." });
  }
});

// Add this new route to track mindful breaks
// router.post('/wellbeing-log', verifyToken, async (req, res) => {
//   try {
//     const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
//     const { activityType } = req.body;

//     if (!activityType) {
//       return res.status(400).json({ message: "Activity type is required." });
//     }

//     // Use $push to add the activity to the wellbeingHistory array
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

//     res.status(200).json({ message: "Wellbeing activity logged successfully!" });
//   } catch (error) {
//     console.error("Error logging wellbeing activity:", error);
//     res.status(500).json({ message: "Server error logging activity." });
//   }
// });

// Add this new route to track mindful breaks (Capped at 3 per day)
router.post('/wellbeing-log', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const { activityType } = req.body;

    if (!activityType) {
      return res.status(400).json({ message: "Activity type is required." });
    }

    // 1. Fetch the user profile
    const profile = await Seed.findOne({ userId: activeUserId });
    if (!profile) return res.status(404).json({ message: "Profile not found." });

    // 2. Define the start and end of "today"
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // 3. Count how many activities were logged today
    const todaysLogs = (profile.wellbeingHistory || []).filter(log => {
      const logDate = new Date(log.timestamp);
      return logDate >= startOfDay && logDate <= endOfDay;
    });

    // 4. Enforce the Cap (Max 3 per day)
    if (todaysLogs.length >= 3) {
      return res.status(429).json({ message: "Daily limit reached! You have already taken 3 breaks today." });
    }

    // 5. Use $push to add the activity if they are under the limit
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
      message: "Wellbeing activity logged successfully!",
      breaksRemaining: 2 - todaysLogs.length // e.g., 2, 1, or 0
    });
  } catch (error) {
    console.error("Error logging wellbeing activity:", error);
    res.status(500).json({ message: "Server error logging activity." });
  }
});

// Get mood history (Used when the dashboard loads)
router.get('/mood', verifyToken, async (req, res) => {
  try {
    const activeUserId = req.user?.userId || req.user?.id || req.user?._id; 
    const student = await Seed.findOne({ userId: activeUserId });
    
    // Return the mood dictionary so the frontend knows what colors to show
    res.status(200).json(student?.moodHistory || {});
  } catch (error) {
    res.status(500).json({ message: "Server error fetching mood history." });
  }
});

module.exports = router;