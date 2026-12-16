const mongoose = require('mongoose');

const SeedSchema = new mongoose.Schema({
    // Links this seed profile back to the User who owns it
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true,
        index: true 
    },
    
    // 👇 DYNAMIC LINK: Stores the _id of the tree from your Admin Tree Library (e.g., Mango's ID or Rose's ID)
    treeLibraryId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Tree', 
        required: true
    },
    
    // The custom nickname the user typed in for their plant (e.g., "My Buddy")
    seedName: { 
        type: String, 
        required: true,
        trim: true,
        maxlength: 20
    },

    // --- 10 ONBOARDING ANSWERS ---
    role: { 
        type: String, 
        required: true,
        enum: ['student', 'parent', 'teacher']
    },
    currentClass: { 
        type: String, 
        required: true
    },
    educationBoard: { 
        type: String, 
        required: true
    },
    preparingFor: { 
        type: [String], 
        default: []
    },
    studyFeeling: { 
        type: String, 
        required: true
    },
    freshestTime: { 
        type: String, 
        required: true,
        enum: ['morning', 'evening']
    },
    bestLearningMethod: { 
        type: String, 
        required: true
    },
    focusSubjects: { 
        type: [String], 
        default: []
    },
    testPreference: { 
        type: String, 
        required: true,
        enum: ['short', 'balanced', 'long']
    },
    additionalNotes: { 
        type: String, 
        default: "",
        trim: true
    },
    // 👇 ADD THIS NEW FIELD FOR THE DASHBOARD MOOD TRACKER 👇
  moodHistory: {
    type: Map,
    of: String, // Stores strings like "Great", "Tired", "Stressed"
    default: {} // Defaults to an empty object {}
  },
// 👇 UPDATED: Now tracks WHO sent the badge and WHAT type they are
earnedBadges: [{
    badgeId: { type: String }, // e.g., 'kept_going', 'consistency'
    badgeName: { type: String, required: true }, // e.g., 'Kept Going Badge'
    senderType: { 
        type: String, 
        enum: ['platform', 'parent', 'teacher'], 
        default: 'platform' 
    },
    senderName: { type: String, default: "HeyColugo" }, // e.g., "Mom", "Dad", "Mr. Arjun"
    count: { type: Number, default: 1 },
    lastEarned: { type: Date, default: Date.now }
}],
  // 👇 ADD THIS NEW FIELD FOR TRACKING MINDFUL BREAKS
  wellbeingHistory: [{
    activityType: { 
        type: String, 
        required: true 
    },
    timestamp: { 
        type: Date, 
        default: Date.now 
    }
}],
// 👇 NEW: FAMILY NOTE WALL (Parent -> Student)
familyNotes: [{
    text: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    bg: { type: String, default: "bg-yellow-100" },
    rotation: { type: String, default: "-rotate-2" },
    createdAt: { type: Date, default: Date.now }
  }],

  // 👇 NEW: Tracks unique days the student logged in (YYYY-MM-DD) for the 75-day Bird reward
  loginDates: {
      type: [String],
      default: []
  },
  
  // 👇 NEW: Tracks tests completed AFTER reaching 300 XP (1 test = 1 flower, 25 flowers = 1 fruit)
  flowerTestsCount: {
      type: Number,
      default: 0
  }
  }, { 
      timestamps: true 
  });

module.exports = mongoose.model('Seed', SeedSchema);