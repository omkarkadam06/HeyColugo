
// const Seed = require('../models/Seed');
// const { createNotification } = require('./notificationHelper'); // Make sure path is correct!

// const awardBadges = async (userId, attempt, paper) => {
//   try {
//     const profile = await Seed.findOne({ userId });
//     if (!profile) return [];

//     let newBadges = [];
//     const accuracy = (attempt.scoreSecured / (paper.totalMarks || 1)) * 100;

//     // 1. Evaluate Understanding Badges
//     if (accuracy >= 80) {
//       newBadges.push("Deep Thinker"); // Concept-based understanding
//     } else if (accuracy <= 50) {
//       newBadges.push("Resilient Learner"); // Improving after setbacks
//     } else {
//       newBadges.push("Growing Mind"); // General improvement/effort
//     }

//     // 2. Evaluate Learning Habits
//     if (paper.difficulty === 'Hard' || paper.difficulty === 'Moderate') {
//       newBadges.push("Curious Explorer"); // Attempting challenging questions
//     } else {
//       newBadges.push("Strong Roots"); // Revising topics
//     }
    
//     // 3. Always award consistency for finishing the test
//     newBadges.push("Consistency Champion"); 

//     // Ensure we only award a max of 3 badges per test to fit the UI perfectly
//     newBadges = newBadges.slice(0, 3);

//     // 4. Save to Seed Database & Trigger Notifications (Using for...of for Async safety)
//     for (const badge of newBadges) {
//       const existingBadgeIndex = profile.earnedBadges.findIndex(b => b.badgeName === badge);
      
//       if (existingBadgeIndex >= 0) {
//         // If they already have it, just increase the multiplier count!
//         profile.earnedBadges[existingBadgeIndex].count += 1;
//         profile.earnedBadges[existingBadgeIndex].lastEarned = new Date();
//       } else {
//         // Brand new badge! Add it to their profile.
//         profile.earnedBadges.push({ badgeName: badge, count: 1 });

//         // 👇 TRIGGER AUTOMATIC NOTIFICATION 👇
//         await createNotification(
//           userId,
//           'achievement',
//           'New Badge Unlocked! 🏆',
//           `Amazing work! You just earned the '${badge}' badge.`
//         );
//       }
//     }

//     // Save the updated profile to the database
//     await profile.save();
    
//     // Return the array of badge names so it can be saved to the TestAttempt record
//     return newBadges; 

//   } catch (error) {
//     console.error("❌ Badge Engine Error:", error);
//     return [];
//   }
// };

// module.exports = { awardBadges };



const Seed = require('../models/Seed');
const { createNotification } = require('./notificationHelper'); // Make sure path is correct!

const awardBadges = async (userId, attempt, paper) => {
  try {
    const profile = await Seed.findOne({ userId });
    if (!profile) return [];

    let newBadges = [];
    const accuracy = (attempt.scoreSecured / (paper.totalMarks || 1)) * 100;

    // 1. Evaluate Understanding Badges
    if (accuracy >= 80) {
      newBadges.push("Deep Thinker"); // Concept-based understanding
    } else if (accuracy <= 50) {
      newBadges.push("Resilient Learner"); // Improving after setbacks
    } else {
      newBadges.push("Growing Mind"); // General improvement/effort
    }

    // 2. Evaluate Learning Habits (supports both 'Hard' and 'High' difficulty labels)
    if (['Hard', 'High', 'Moderate'].includes(paper.difficulty)) {
      newBadges.push("Curious Explorer"); // Attempting challenging questions
    } else {
      newBadges.push("Strong Roots"); // Revising topics
    }

    // 3. Always award consistency for finishing the test
    newBadges.push("Consistency Champion");

    // Ensure we only award a max of 3 badges per test to fit the UI perfectly
    newBadges = newBadges.slice(0, 3);

    // 4. Save to Seed Database & Trigger Notifications (Using for...of for Async safety)
    for (const badge of newBadges) {
      const existingBadgeIndex = profile.earnedBadges.findIndex(b => b.badgeName === badge);

      if (existingBadgeIndex >= 0) {
        // Already owned: increment multiplier count and update timestamp
        profile.earnedBadges[existingBadgeIndex].count += 1;
        profile.earnedBadges[existingBadgeIndex].lastEarned = new Date();
      } else {
        // Brand new badge: include lastEarned so Dashboard highlights it & auto-opens Growth tab
        profile.earnedBadges.push({
          badgeName: badge,
          count: 1,
          lastEarned: new Date()
        });

        // 👇 TRIGGER AUTOMATIC NOTIFICATION 👇
        await createNotification(
          userId,
          'achievement',
          'New Badge Unlocked! 🏆',
          `Amazing work! You just earned the '${badge}' badge.`
        );
      }
    }

    // Save the updated profile to the database
    await profile.save();

    // Return the array of badge names so it can be saved to the TestAttempt record
    return newBadges;

  } catch (error) {
    console.error("❌ Badge Engine Error:", error);
    return [];
  }
};

module.exports = { awardBadges };