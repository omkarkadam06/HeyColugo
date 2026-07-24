// utils/scheduleGenerator.js
const TestSchedule = require('../models/TestSchedule'); 

// Put your massive catalog right here at the top (or import it from a config file)
const SYLLABUS_CATALOG = {
  cbse: {
    '7th': {
      maths: [{ chapter: "Chapter 1: Integers", topics: ["Properties of Addition", "Multiplication of Integers", "Division of Integers"] }, { chapter: "Chapter 2: Fractions and Decimals", topics: ["Multiplication of Fractions", "Division of Fractions"] }],
      science: [{ chapter: "Chapter 1: Nutrition in Plants", topics: ["Mode of Nutrition", "Photosynthesis"] }],
      english: [{ chapter: "Grammar: Tenses", topics: ["Simple Present", "Past Continuous", "Perfect Tenses"] }],
      social: [{ chapter: "Geography: Our Environment", topics: ["Ecosystem", "Human Environment"] }, { chapter: "History: Tracing Changes", topics: ["New and Old Terminologies"] }],
      other_sub: [{ chapter: "General Knowledge - Module 1", topics: ["Current Affairs", "Logical Reasoning"] }]
    },
    '10th': {
      maths: [{ chapter: "Chapter 1: Real Numbers", topics: ["Fundamental Theorem of Arithmetic", "Irrational Numbers"] }, { chapter: "Chapter 2: Polynomials", topics: ["Geometrical Meaning of Zeroes", "Relationship between Zeroes and Coefficients"] }],
      science: [{ chapter: "Chapter 1: Chemical Reactions", topics: ["Chemical Equations", "Types of Reactions"] }, { chapter: "Chapter 2: Acids, Bases and Salts", topics: ["Chemical Properties of Acids and Bases", "pH Scale", "Importance of pH", "More about Salts"] }],
      english: [{ chapter: "Literature: First Flight", topics: ["A Letter to God", "Nelson Mandela"] }],
      social: [{ chapter: "History: Nationalism in India", topics: ["Non-Cooperation Movement", "Civil Disobedience"] }],
      other_sub: [{ chapter: "Computer Applications", topics: ["Internet Basics", "HTML Elements"] }]
    },
    '12th': {
      physics: [{ chapter: "Chapter 1: Electric Charges and Fields", topics: ["Electric Charge", "Coulomb's Law", "Electric Field"] }],
      chemistry: [{ chapter: "Chapter 1: Solutions", topics: ["Types of Solutions", "Raoult's Law"] }],
      maths: [{ chapter: "Chapter 1: Relations and Functions", topics: ["Types of Relations", "Types of Functions"] }],
      biology: [{ chapter: "Chapter 1: Reproduction in Organisms", topics: ["Asexual Reproduction", "Sexual Reproduction"] }],
      english: [{ chapter: "Literature: Flamingo", topics: ["The Last Lesson", "Lost Spring"] }],
      cs: [{ chapter: "Chapter 1: Python Revision Tour", topics: ["Data Types", "Loops", "Functions"] }],
      other_sub: [{ chapter: "Physical Education", topics: ["Sports Planning", "Yoga and Lifestyle"] }]
    }
  },
  icse: {
    '7th': {
      maths: [{ chapter: "Chapter 1: Integers and Rational Numbers", topics: ["Properties of Integers", "Number Line"] }],
      science: [{ chapter: "Chapter 1: Plant and Animal Tissues", topics: ["Meristematic Tissue", "Permanent Tissue"] }],
      english: [{ chapter: "Grammar: Active and Passive Voice", topics: ["Rules of Conversion", "Practice Sentences"] }],
      social: [{ chapter: "History: The Medieval World", topics: ["Sources of History", "Major Dynasties"] }],
      other_sub: [{ chapter: "Moral Science", topics: ["Ethics", "Values"] }]
    },
    '10th': {
      maths: [{ chapter: "Chapter 1: GST", topics: ["Computation of Tax", "Input Tax Credit"] }],
      science: [{ chapter: "Chapter 1: Periodic Properties", topics: ["Periodic Table", "Atomic Radii"] }],
      english: [{ chapter: "Literature: Merchant of Venice", topics: ["Act 1", "Character Analysis"] }],
      social: [{ chapter: "History: The Indian National Movement", topics: ["First War of Independence", "Partition of Bengal"] }],
      other_sub: [{ chapter: "Commercial Applications", topics: ["Markets", "Public Relations"] }]
    }
  },
  state: {
    '7th': {
      maths: [{ chapter: "Chapter 1: Geometrical Constructions", topics: ["Angle Bisector", "Perpendicular Bisector"] }],
      science: [{ chapter: "Chapter 1: The Living World", topics: ["Adaptation in Plants", "Adaptation in Animals"] }],
      english: [{ chapter: "Unit 1: Prose & Poetry", topics: ["Reading Comprehension", "Vocabulary Building"] }],
      social: [{ chapter: "Civics: Our Constitution", topics: ["Preamble", "Fundamental Rights"] }],
      other_sub: [{ chapter: "Regional Language Basics", topics: ["Grammar", "Literature Extract"] }]
    },
    '10th': {
      maths: [{ chapter: "Chapter 1: Linear Equations in Two Variables", topics: ["Determinant Method", "Cramer's Rule"] }],
      science: [{ chapter: "Chapter 1: Gravitation", topics: ["Kepler's Laws", "Earth's Gravitational Force"] }],
      english: [{ chapter: "Coursebook Section 1", topics: ["A Teenager's Prayer", "An Encounter of a Special Kind"] }],
      social: [{ chapter: "History: Historiography", topics: ["Tradition of Indian Historiography"] }],
      other_sub: [{ chapter: "Environmental Studies", topics: ["Biodiversity", "Pollution Control"] }]
    },
    '12th': {
      physics: [{ chapter: "Chapter 1: Rotational Dynamics", topics: ["Circular Motion", "Moment of Inertia"] }],
      chemistry: [{ chapter: "Chapter 1: Solid State", topics: ["Crystalline Solids", "Crystal Lattice"] }],
      maths: [{ chapter: "Chapter 1: Mathematical Logic", topics: ["Statement", "Logical Connectives"] }],
      biology: [{ chapter: "Chapter 1: Reproduction in Lower and Higher Plants", topics: ["Microsporogenesis", "Pollination"] }],
      accounts: [{ chapter: "Chapter 1: Partnership Final Accounts", topics: ["Trading Account", "Balance Sheet"] }],
      economics: [{ chapter: "Chapter 1: Introduction to Micro & Macro Economics", topics: ["Features of Microeconomics", "Features of Macroeconomics"] }],
      english: [{ chapter: "Section 1: Prose", topics: ["An Astrologer's Day", "On Saying Please"] }],
      other_sub: [{ chapter: "Information Technology", topics: ["Advanced Web Designing", "SEO"] }]
    }
  }
};

// 👇 Notice we now accept board and grade as parameters!
const generateDefaultSchedule = async (userId, focusSubjects, freshestTime, board, grade) => {
  try {
    const subjectsToUse = (focusSubjects && focusSubjects.length > 0) ? focusSubjects : ['General Studies'];
    const subjectCount = subjectsToUse.length;
    
    let frequency = 2; 
    let days = ['Mon', 'Thu'];

    if (subjectCount === 1) { frequency = 2; days = ['Mon', 'Thu']; } 
    else if (subjectCount === 3) { frequency = 3; days = ['Mon', 'Wed', 'Fri']; } 
    else if (subjectCount === 4) { frequency = 4; days = ['Mon', 'Tue', 'Thu', 'Fri']; } 
    else if (subjectCount >= 5) { frequency = 5; days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']; }

    let timeConfig = 'Evening';
    if (freshestTime === 'morning') timeConfig = 'Morning';
    if (freshestTime === 'afternoon') timeConfig = 'Afternoon';
    if (freshestTime === 'night') timeConfig = 'Night';

    const dayAssignments = {};
    const subjectConfigs = {};

    days.forEach((day, index) => {
      dayAssignments[day] = subjectsToUse[index % subjectsToUse.length];
    });

    // 👇 SMART SYLLABUS INJECTION 👇
    subjectsToUse.forEach(subj => {
      let initialChapters = [];
      let initialTopics = [];

      // Safely look up the catalog using the student's board and grade
      const normalizedBoard = board?.toLowerCase();
      const normalizedGrade = grade?.toLowerCase();

      if (SYLLABUS_CATALOG[normalizedBoard] && SYLLABUS_CATALOG[normalizedBoard][normalizedGrade]) {
        const subjectData = SYLLABUS_CATALOG[normalizedBoard][normalizedGrade][subj.toLowerCase()];
        
        // If we found the subject, grab the very first chapter in the array
        if (subjectData && subjectData.length > 0) {
          initialChapters = [subjectData[0].chapter];
          initialTopics = subjectData[0].topics || [];
        }
      }

      subjectConfigs[subj] = {
        testType: 'AI Generated Paper',
        difficulty: 'Easy',
        format: '20 Marks', 
        focusType: 'Select Topics',
        chapters: initialChapters, // Populates Chapter 1 (or remains empty if not found)
        topics: initialTopics      // Populates the exact topics (or remains empty)
      };
    });

    await TestSchedule.findOneAndUpdate(
      { userId: userId, isActive: true },
      {
        userId,
        frequency,
        days,
        time: timeConfig,
        subjects: subjectsToUse,
        dayAssignments,
        subjectConfigs,
        isActive: true
      },
      { new: true, upsert: true, runValidators: true } 
    );

    console.log(`✅ Auto-Schedule generated for user: ${userId} with Chapter 1 logic!`);
  } catch (error) {
    console.error("❌ Failed to auto-generate schedule:", error);
  }
};

module.exports = { generateDefaultSchedule };