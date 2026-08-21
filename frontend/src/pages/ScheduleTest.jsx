


// //NEW UI MOBILE FRIENDLY  *************************************8

// import React, { useState, useEffect } from 'react';
// import {
//   ArrowLeft, X, Check, Sun, Sunrise, Sunset, Moon,
//   Atom, FlaskConical, Sprout, Pi, BookOpenText, Landmark, Shapes,
//   FileText, Copy, Cpu, TrendingUp, Sparkles, Mountain, Pickaxe,
//   Download, Printer, ChevronDown, Calendar, Target,
//   Lock, Globe, Microscope, MoreHorizontal, Pencil, Star,
//   Calculator, Briefcase
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// // --- API CONFIGURATION ---
// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// const STEPS = [
//   { id: 1, title: 'How often & when?' },
//   { id: 2, title: 'Subjects' },
//   { id: 3, title: 'Test Type' },
//   { id: 4, title: 'Difficulty' },
//   { id: 5, title: 'Format' },
//   { id: 6, title: 'Focus' },
//   { id: 7, title: 'Review' }
// ];

// // --- SUBJECT METADATA HELPER ---
// const SUBJECT_META = {
//   science: { label: "Science", icon: Microscope },
//   maths: { label: "Mathematics", icon: Pi },
//   english: { label: "English", icon: BookOpenText },
//   social: { label: "Social Science", icon: Globe },
//   physics: { label: "Physics", icon: Atom },
//   chemistry: { label: "Chemistry", icon: FlaskConical },
//   biology: { label: "Biology", icon: Sprout },
//   history: { label: "History", icon: Landmark },
//   accounts: { label: "Accountancy", icon: Calculator },
//   economics: { label: "Economics", icon: TrendingUp },
//   cs: { label: "Computer Science", icon: Cpu },
//   business: { label: "Business Mgmt", icon: Briefcase },
//   other_sub: { label: "Other", icon: MoreHorizontal }
// };

// // --- FULL CURRICULUM CATALOG ---
// const SUBJECT_MAP_COMBINED = {
//   '6th': ['science', 'maths', 'english', 'social', 'other_sub'],
//   '7th': ['science', 'maths', 'english', 'social', 'other_sub'],
//   '8th': ['science', 'maths', 'english', 'social', 'other_sub'],
//   '9th_cbse': ['science', 'maths', 'social', 'english', 'other_sub'],
//   '10th_cbse': ['science', 'maths', 'social', 'english', 'other_sub'],
//   '9th_icse': ['science', 'maths', 'social', 'english'],
//   '10th_icse': ['science', 'maths', 'social', 'english'],
//   '9th_state': ['science', 'maths', 'social', 'english'],
//   '10th_state': ['science', 'maths', 'social', 'english'],
//   '9th': ['science', 'maths', 'social', 'english', 'other_sub'],
//   '10th': ['science', 'maths', 'social', 'english', 'other_sub'],
//   '11th_cbse': ['physics', 'chemistry', 'maths', 'biology', 'english', 'cs'],
//   '12th_cbse': ['physics', 'chemistry', 'maths', 'biology', 'english', 'cs'],
//   '11th_state': ['physics', 'chemistry', 'maths', 'biology', 'accounts', 'economics'],
//   '12th_state': ['physics', 'chemistry', 'maths', 'biology', 'accounts', 'economics'],
//   '11th': ['physics', 'chemistry', 'maths', 'biology', 'english', 'other_sub'],
//   '12th': ['physics', 'chemistry', 'maths', 'biology', 'english', 'other_sub'],
// };

// // --- MASSIVE DYNAMIC SYLLABUS CATALOG ---
// const SYLLABUS_CATALOG = {
//   cbse: {
//     '7th': {
//       maths: [
//         { chapter: "Chapter 1: Integers", topics: ["Properties of Addition", "Multiplication of Integers", "Division of Integers"] },
//         { chapter: "Chapter 2: Fractions and Decimals", topics: ["Multiplication of Fractions", "Division of Fractions"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: Nutrition in Plants", topics: ["Mode of Nutrition", "Photosynthesis"] }
//       ],
//       english: [
//         { chapter: "Grammar: Tenses", topics: ["Simple Present", "Past Continuous", "Perfect Tenses"] }
//       ],
//       social: [
//         { chapter: "Geography: Our Environment", topics: ["Ecosystem", "Human Environment"] },
//         { chapter: "History: Tracing Changes", topics: ["New and Old Terminologies"] }
//       ],
//       other_sub: [
//         { chapter: "General Knowledge - Module 1", topics: ["Current Affairs", "Logical Reasoning"] }
//       ]
//     },
//     '10th': {
//       maths: [
//         { chapter: "Chapter 1: Real Numbers", topics: ["Fundamental Theorem of Arithmetic", "Irrational Numbers"] },
//         { chapter: "Chapter 2: Polynomials", topics: ["Geometrical Meaning of Zeroes", "Relationship between Zeroes and Coefficients"] },
//         { chapter: "Chapter 3: Pair of Linear Equations in Two Variables", topics: ["Graphical Method of Solution", "Algebraic Methods (Substitution, Elimination)"] },
//         { chapter: "Chapter 4: Quadratic Equations", topics: ["Solution by Factorisation", "Nature of Roots"] },
//         { chapter: "Chapter 5: Arithmetic Progressions", topics: ["nth Term of an AP", "Sum of First n Terms"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: Chemical Reactions", topics: ["Chemical Equations", "Types of Reactions"] },
//         { chapter: "Chapter 2: Acids, Bases and Salts", topics: ["Chemical Properties of Acids and Bases", "pH Scale", "Importance of pH", "More about Salts"] }
//       ],
//       english: [
//         { chapter: "Literature: First Flight", topics: ["A Letter to God", "Nelson Mandela"] }
//       ],
//       social: [
//         { chapter: "History: Nationalism in India", topics: ["Non-Cooperation Movement", "Civil Disobedience"] }
//       ],
//       other_sub: [
//         { chapter: "Computer Applications", topics: ["Internet Basics", "HTML Elements"] }
//       ]
//     },
//     '12th': {
//       physics: [
//         { chapter: "Chapter 1: Electric Charges and Fields", topics: ["Electric Charge", "Coulomb's Law", "Electric Field"] }
//       ],
//       chemistry: [
//         { chapter: "Chapter 1: Solutions", topics: ["Types of Solutions", "Raoult's Law"] }
//       ],
//       maths: [
//         { chapter: "Chapter 1: Relations and Functions", topics: ["Types of Relations", "Types of Functions"] }
//       ],
//       biology: [
//         { chapter: "Chapter 1: Reproduction in Organisms", topics: ["Asexual Reproduction", "Sexual Reproduction"] }
//       ],
//       english: [
//         { chapter: "Literature: Flamingo", topics: ["The Last Lesson", "Lost Spring"] }
//       ],
//       cs: [
//         { chapter: "Chapter 1: Python Revision Tour", topics: ["Data Types", "Loops", "Functions"] }
//       ],
//       other_sub: [
//         { chapter: "Physical Education", topics: ["Sports Planning", "Yoga and Lifestyle"] }
//       ]
//     }
//   },
//   icse: {
//     '7th': {
//       maths: [
//         { chapter: "Chapter 1: Integers and Rational Numbers", topics: ["Properties of Integers", "Number Line"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: Plant and Animal Tissues", topics: ["Meristematic Tissue", "Permanent Tissue"] }
//       ],
//       english: [
//         { chapter: "Grammar: Active and Passive Voice", topics: ["Rules of Conversion", "Practice Sentences"] }
//       ],
//       social: [
//         { chapter: "History: The Medieval World", topics: ["Sources of History", "Major Dynasties"] }
//       ],
//       other_sub: [
//         { chapter: "Moral Science", topics: ["Ethics", "Values"] }
//       ]
//     },
//     '10th': {
//       maths: [
//         { chapter: "Chapter 1: GST", topics: ["Computation of Tax", "Input Tax Credit"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: Periodic Properties", topics: ["Periodic Table", "Atomic Radii"] }
//       ],
//       english: [
//         { chapter: "Literature: Merchant of Venice", topics: ["Act 1", "Character Analysis"] }
//       ],
//       social: [
//         { chapter: "History: The Indian National Movement", topics: ["First War of Independence", "Partition of Bengal"] }
//       ],
//       other_sub: [
//         { chapter: "Commercial Applications", topics: ["Markets", "Public Relations"] }
//       ]
//     }
//   },
//   state: {
//     '7th': {
//       maths: [
//         { chapter: "Chapter 1: Geometrical Constructions", topics: ["Angle Bisector", "Perpendicular Bisector"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: The Living World", topics: ["Adaptation in Plants", "Adaptation in Animals"] }
//       ],
//       english: [
//         { chapter: "Unit 1: Prose & Poetry", topics: ["Reading Comprehension", "Vocabulary Building"] }
//       ],
//       social: [
//         { chapter: "Civics: Our Constitution", topics: ["Preamble", "Fundamental Rights"] }
//       ],
//       other_sub: [
//         { chapter: "Regional Language Basics", topics: ["Grammar", "Literature Extract"] }
//       ]
//     },
//     '10th': {
//       maths: [
//         { chapter: "Chapter 1: Linear Equations in Two Variables", topics: ["Determinant Method", "Cramer's Rule"] }
//       ],
//       science: [
//         { chapter: "Chapter 1: Gravitation", topics: ["Kepler's Laws", "Earth's Gravitational Force"] }
//       ],
//       english: [
//         { chapter: "Coursebook Section 1", topics: ["A Teenager's Prayer", "An Encounter of a Special Kind"] }
//       ],
//       social: [
//         { chapter: "History: Historiography", topics: ["Tradition of Indian Historiography"] }
//       ],
//       other_sub: [
//         { chapter: "Environmental Studies", topics: ["Biodiversity", "Pollution Control"] }
//       ]
//     },
//     '12th': {
//       physics: [
//         { chapter: "Chapter 1: Rotational Dynamics", topics: ["Circular Motion", "Moment of Inertia"] }
//       ],
//       chemistry: [
//         { chapter: "Chapter 1: Solid State", topics: ["Crystalline Solids", "Crystal Lattice"] }
//       ],
//       maths: [
//         { chapter: "Chapter 1: Mathematical Logic", topics: ["Statement", "Logical Connectives"] }
//       ],
//       biology: [
//         { chapter: "Chapter 1: Reproduction in Lower and Higher Plants", topics: ["Microsporogenesis", "Pollination"] }
//       ],
//       accounts: [
//         { chapter: "Chapter 1: Partnership Final Accounts", topics: ["Trading Account", "Balance Sheet"] }
//       ],
//       economics: [
//         { chapter: "Chapter 1: Introduction to Micro & Macro Economics", topics: ["Features of Microeconomics", "Features of Macroeconomics"] }
//       ],
//       english: [
//         { chapter: "Section 1: Prose", topics: ["An Astrologer's Day", "On Saying Please"] }
//       ],
//       other_sub: [
//         { chapter: "Information Technology", topics: ["Advanced Web Designing", "SEO"] }
//       ]
//     }
//   }
// };

// // --- HELPER: Safe Syllabus Lookup ---
// const getSyllabusForSubject = (board, grade, subject) => {
//   let cleanBoard = String(board || 'cbse').toLowerCase();
//   let cleanGrade = String(grade || '7th').toLowerCase();
//   if (cleanGrade.includes('_')) cleanGrade = cleanGrade.split('_')[0];

//   if (SYLLABUS_CATALOG[cleanBoard]?.[cleanGrade]?.[subject]) return SYLLABUS_CATALOG[cleanBoard][cleanGrade][subject];
//   if (SYLLABUS_CATALOG.cbse?.[cleanGrade]?.[subject]) return SYLLABUS_CATALOG.cbse[cleanGrade][subject];

//   return [
//     { chapter: `${SUBJECT_META[subject]?.label || String(subject).toUpperCase()} - Core Concepts`, topics: ["Fundamental Principles", "Problem Solving", "Applied Practice"] }
//   ];
// };

// export default function ScheduleTest() {
//   const navigate = useNavigate();

//   const [step, setStep] = useState(1);
//   const [isFading, setIsFading] = useState(false);
//   const [loadingProfile, setLoadingProfile] = useState(true);
//   const [hasExistingSchedule, setHasExistingSchedule] = useState(false);

//   const [studentBoard, setStudentBoard] = useState('cbse');
//   const [studentGrade, setStudentGrade] = useState('7th');

//   const [activeSubject, setActiveSubject] = useState("");
//   const [availableSubjectsList, setAvailableSubjectsList] = useState(['science', 'maths', 'english', 'social']);
//   const [onboardingFocusSubjects, setOnboardingFocusSubjects] = useState([]);

//   const [isChapterDropdownOpen, setIsChapterDropdownOpen] = useState(false);

//   // --- FORM STATE ---
//   const [formData, setFormData] = useState({
//     frequency: 3,
//     days: ['Mon', 'Wed', 'Fri'],
//     time: 'Evening',
//     subjects: [],
//     dayAssignments: {},
//     subjectConfigs: {}
//   });

//   const [lockedDays, setLockedDays] = useState([]);

//   useEffect(() => {
//     console.log("🔒 CURRENT LOCKED DAYS:", lockedDays);
//   }, [lockedDays]);
//   // const [lockedDays, setLockedDays] = useState(['Tue']);
//   // 2. State for the little dropdowns in Step 7
//   const [inlineEdit, setInlineEdit] = useState({ subId: null, field: null, oldDay: null });

//   const currentConfig = formData.subjectConfigs[activeSubject] || {};
//   const currentSyllabus = getSyllabusForSubject(studentBoard, studentGrade, activeSubject);

//   const syncDayAssignments = (days, subjects, prevAssignments = {}) => {
//     const newAssignments = {};
//     const validSubjects = subjects.length > 0 ? subjects : ['maths'];
//     days.forEach((day, idx) => {
//       if (prevAssignments[day] && validSubjects.includes(prevAssignments[day])) {
//         newAssignments[day] = prevAssignments[day];
//       } else {
//         newAssignments[day] = validSubjects[idx % validSubjects.length];
//       }
//     });
//     return newAssignments;
//   };

//   // --- 1. FETCH PROFILE & EXISTING SCHEDULE ---
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) return navigate('/login');

//         let focusSubjects = ["maths", "english"];
//         let gradeKey = "7th";
//         let board = "cbse";
//         let grade = "7th";

//         const profileRes = await fetch(`${API_BASE_URL}/api/students/profile`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });

//         if (profileRes.ok) {
//           const profileData = await profileRes.json();
//           if (profileData?.focusSubjects?.length) focusSubjects = profileData.focusSubjects;

//           if (profileData?.currentClass) {
//             grade = String(profileData.currentClass).toLowerCase();
//             board = (profileData.educationBoard && profileData.educationBoard !== 'Not Specified')
//               ? String(profileData.educationBoard).toLowerCase()
//               : 'cbse';

//             setStudentGrade(grade);
//             setStudentBoard(board);

//             gradeKey = profileData.educationBoard && profileData.educationBoard !== 'Not Specified'
//               ? `${profileData.currentClass}_${profileData.educationBoard}`
//               : String(profileData.currentClass);
//           }
//         }

//         const safeGradeKey = String(gradeKey).toLowerCase();
//         const allSubjectsForGrade = SUBJECT_MAP_COMBINED[safeGradeKey] ||
//           SUBJECT_MAP_COMBINED[safeGradeKey.split('_')[0]] ||
//           ['science', 'maths', 'english', 'social', 'other_sub'];

//         setAvailableSubjectsList(allSubjectsForGrade);
//         setOnboardingFocusSubjects(focusSubjects);

//         const scheduleRes = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });

//         if (scheduleRes.ok) {
//           const dbSchedule = await scheduleRes.json();

//           if (dbSchedule && dbSchedule.days) {
//             const mergedConfigs = {};
//             (dbSchedule.subjects || []).forEach(sub => {
//               const dbCfg = dbSchedule.subjectConfigs?.[sub] || {};
//               const defaultSyllabus = getSyllabusForSubject(board, grade, sub);

//               const dbChaptersArray = Array.isArray(dbCfg.chapters) && dbCfg.chapters.length > 0
//                 ? dbCfg.chapters
//                 : (dbCfg.chapter ? [dbCfg.chapter] : [defaultSyllabus[0]?.chapter || ""]);

//               mergedConfigs[sub] = {
//                 testType: dbCfg.testType || 'AI Generated Paper',
//                 difficulty: dbCfg.difficulty || 'Moderate',
//                 format: dbCfg.format || '40 Marks',
//                 chapters: dbChaptersArray,
//                 chapter: dbChaptersArray[0],
//                 focusType: dbCfg.focusType || 'Select Topics',
//                 topics: Array.isArray(dbCfg.topics) ? dbCfg.topics : defaultSyllabus[0]?.topics || []
//               };
//             });

//             // 👇 THE FIX: Grab the dynamically calculated locks from the backend! 👇
//             setLockedDays(dbSchedule.lockedDays || []);

//             setFormData({
//               frequency: dbSchedule.frequency || 3,
//               days: dbSchedule.days || [],
//               time: dbSchedule.time || 'Evening',
//               subjects: dbSchedule.subjects || [],
//               dayAssignments: dbSchedule.dayAssignments || {},
//               subjectConfigs: mergedConfigs
//             });
//             setActiveSubject((dbSchedule.subjects && dbSchedule.subjects[0]) || allSubjectsForGrade[0]);
//             setHasExistingSchedule(true);
//             setStep(7);
//             setLoadingProfile(false);
//             return;
//           }
//         }

//         const initialConfigs = {};
//         allSubjectsForGrade.forEach(sub => {
//           const defaultSyllabus = getSyllabusForSubject(board, grade, sub);
//           initialConfigs[sub] = {
//             testType: 'AI Generated Paper',
//             difficulty: 'Moderate',
//             format: '40 Marks',
//             chapters: [defaultSyllabus[0]?.chapter || ""],
//             chapter: defaultSyllabus[0]?.chapter || "",
//             focusType: 'Select Topics',
//             topics: defaultSyllabus[0]?.topics || []
//           };
//         });

//         const initialDays = ['Mon', 'Wed', 'Fri'];
//         setFormData(prev => ({
//           ...prev,
//           frequency: initialDays.length,
//           days: initialDays,
//           subjects: focusSubjects,
//           subjectConfigs: initialConfigs,
//           dayAssignments: syncDayAssignments(initialDays, focusSubjects, {})
//         }));
//         setActiveSubject(focusSubjects[0] || allSubjectsForGrade[0]);

//         // Also ensure locks are cleared if they are making a brand new schedule
//         setLockedDays([]);

//       } catch (error) {
//         console.error("Error loading profile or schedule:", error);
//       } finally {
//         setLoadingProfile(false);
//       }
//     };

//     loadData();
//   }, [navigate]);

//   const handleFrequencyChange = (num) => {
//     if (num === 7) return alert("🌱 Please take at least one day off to rest and recharge! You can schedule a maximum of 6 tests a week.");
//     setFormData(prev => {
//       let newDays = [...(prev.days || [])];
//       if (newDays.length > num) newDays = newDays.slice(0, num);
//       return { ...prev, frequency: num, days: newDays, dayAssignments: syncDayAssignments(newDays, prev.subjects, prev.dayAssignments) };
//     });
//   };

//   // 1. Tracks what is being edited (including the oldDay for swapping)
//   // const [inlineEdit, setInlineEdit] = useState({ subId: null, field: null, oldDay: null });
//   const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
//   // 2. Handles simple config updates (Format, Type, Difficulty)
//   const handleInlineUpdate = (subjectId, field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       subjectConfigs: {
//         ...prev.subjectConfigs,
//         [subjectId]: {
//           ...prev.subjectConfigs[subjectId],
//           [field]: value
//         }
//       }
//     }));
//     setInlineEdit({ subId: null, field: null, oldDay: null });
//   };





//   // 3. The Swap Logic that prevents moving to a locked day
//   const handleDaySwap = (subjectId, oldDay, newDay) => {
//     if (oldDay === newDay) {
//       setInlineEdit({ subId: null, field: null, oldDay: null });
//       return;
//     }

//     // 🚨 BACKEND-POWERED SECURITY CHECK 🚨
//     if (lockedDays.includes(oldDay)) {
//       alert("Cannot move this subject. The test for this day is already completed!");
//       setInlineEdit({ subId: null, field: null, oldDay: null });
//       return;
//     }
//     if (lockedDays.includes(newDay)) {
//       alert("Cannot swap to this day. Another subject has already locked this slot!");
//       setInlineEdit({ subId: null, field: null, oldDay: null });
//       return;
//     }

//     setFormData(prev => {
//       const newAssignments = { ...(prev.dayAssignments || {}) };
//       const updatedDaysArray = [...(prev.days || [])];

//       const displacedSubject = newAssignments[newDay];
//       newAssignments[newDay] = subjectId;

//       if (displacedSubject && displacedSubject !== subjectId) {
//         newAssignments[oldDay] = displacedSubject;
//       } else {
//         delete newAssignments[oldDay];
//       }

//       if (!newAssignments[oldDay]) {
//         const oldIndex = updatedDaysArray.indexOf(oldDay);
//         if (oldIndex !== -1) updatedDaysArray.splice(oldIndex, 1);
//       }

//       if (!updatedDaysArray.includes(newDay)) {
//         updatedDaysArray.push(newDay);
//       }

//       return {
//         ...prev,
//         dayAssignments: newAssignments,
//         days: updatedDaysArray
//       };
//     });

//     setInlineEdit({ subId: null, field: null, oldDay: null });
//   };
//   const toggleDaySelection = (day) => {
//     setFormData(prev => {
//       const currentDays = prev.days || [];
//       let newDays;
//       if (currentDays.includes(day)) {
//         newDays = currentDays.filter(d => d !== day);
//       } else {
//         if (currentDays.length >= prev.frequency) {
//           alert(`You chose ${prev.frequency} times a week (1 paper per day). You can only pick ${prev.frequency} days! To change days, unselect one first.`);
//           return prev;
//         }
//         newDays = [...currentDays, day];
//       }
//       return { ...prev, days: newDays, dayAssignments: syncDayAssignments(newDays, prev.subjects, prev.dayAssignments) };
//     });
//   };

//   const toggleSubjectSelection = (subId) => {
//     setFormData(prev => {
//       const currentSubjects = prev.subjects || [];
//       let newSubjects;
//       let newConfigs = { ...prev.subjectConfigs };

//       if (currentSubjects.includes(subId)) {
//         if (currentSubjects.length === 1) {
//           alert("🌱 Please keep at least 1 subject selected for your test schedule!");
//           return prev;
//         }
//         newSubjects = currentSubjects.filter(s => s !== subId);
//       } else {
//         newSubjects = [...currentSubjects, subId];
//         if (!newConfigs[subId]) {
//           const defaultSyllabus = getSyllabusForSubject(studentBoard, studentGrade, subId);
//           newConfigs[subId] = {
//             testType: 'AI Generated Paper',
//             difficulty: 'Moderate',
//             format: '40 Marks',
//             chapter: defaultSyllabus[0]?.chapter || "",
//             chapters: [defaultSyllabus[0]?.chapter || ""],
//             focusType: 'Select Topics',
//             topics: defaultSyllabus[0]?.topics || []
//           };
//         }
//       }
//       return { ...prev, subjects: newSubjects, subjectConfigs: newConfigs, dayAssignments: syncDayAssignments(prev.days, newSubjects, prev.dayAssignments) };
//     });

//     if (activeSubject === subId && formData.subjects.length > 1) {
//       setActiveSubject(formData.subjects.filter(s => s !== subId)[0]);
//     }
//   };

//   const assignSubjectToDay = (day, subId) => {
//     setFormData(prev => ({ ...prev, dayAssignments: { ...prev.dayAssignments, [day]: subId } }));
//   };

//   const updateSubjectConfig = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       subjectConfigs: { ...prev.subjectConfigs, [activeSubject]: { ...prev.subjectConfigs[activeSubject], [field]: value } }
//     }));
//   };

//   const toggleChapterSelection = (chapterName) => {
//     let updatedChapters = [...(currentConfig.chapters || [])];
//     const safeSyllabus = currentSyllabus || [];

//     if (chapterName === 'ALL') {
//       if (updatedChapters.length === safeSyllabus.length) {
//         updatedChapters = [];
//       } else {
//         updatedChapters = safeSyllabus.map(c => c.chapter);
//       }
//     } else {
//       if (updatedChapters.includes(chapterName)) {
//         updatedChapters = updatedChapters.filter(c => c !== chapterName);
//       } else {
//         updatedChapters.push(chapterName);
//       }
//     }

//     updateSubjectConfig('chapters', updatedChapters);

//     const newAvailableTopics = safeSyllabus
//       .filter(c => updatedChapters.includes(c.chapter))
//       .flatMap(c => c.topics || []);

//     const validSelectedTopics = (currentConfig.topics || []).filter(t => newAvailableTopics.includes(t));
//     updateSubjectConfig('topics', validSelectedTopics);
//   };

//   const availableTopics = (currentSyllabus || [])
//     .filter(c => (currentConfig.chapters || []).includes(c.chapter))
//     .flatMap(c => c.topics || []);

//   const handleNext = () => {
//     if (step === 1 && (formData.days || []).length !== formData.frequency) {
//       return alert(`🌱 You selected ${formData.frequency} times a week, but chose ${(formData.days || []).length} day(s). Please select exactly ${formData.frequency} days.`);
//     }
//     if (step === 2 && (formData.subjects || []).length === 0) {
//       return alert("🌱 Please select at least one subject to proceed!");
//     }
//     if (step < 7) {
//       setIsFading(true);
//       setTimeout(() => { setStep(step + 1); setIsFading(false); }, 300);
//     }
//   };

//   const handleBack = () => {
//     if (step > 1) {
//       setIsFading(true);
//       setTimeout(() => { setStep(step - 1); setIsFading(false); }, 300);
//     } else {
//       navigate('/dashboard');
//     }
//   };

//   const handlePrint = () => window.print();

//   const handleDownload = () => {
//     let scheduleSummary = `HeyColugo - Your Test Schedule\n==================================================\nFrequency  : ${formData.frequency} times a week\nDays       : ${(formData.days || []).join(', ')}\nTime       : ${formData.time}\n==================================================\nSUBJECT-WISE CONFIGURATIONS:\n`;
//     (formData.subjects || []).forEach(sub => {
//       const cfg = formData.subjectConfigs[sub] || {};
//       const assignedDays = Object.entries(formData.dayAssignments || {}).filter(([_, assignedSub]) => assignedSub === sub).map(([day]) => day);
//       scheduleSummary += `\n[ ${SUBJECT_META[sub]?.label || String(sub).toUpperCase()} ]\n  * Assigned Days : ${assignedDays.join(', ') || 'None'}\n  * Test Type     : ${cfg?.testType}\n  * Difficulty    : ${cfg?.difficulty}\n  * Format        : ${cfg?.format}\n  * Chapters      : ${(cfg?.chapters || []).join(', ')}\n  * Focus         : ${cfg?.focusType === 'Select Topics' ? (cfg?.topics || []).join(', ') : 'All Topics in Chapter'}\n--------------------------------------------------`;
//     });
//     scheduleSummary += `\nKeep believing in yourself. We're with you!`;
//     const blob = new Blob([scheduleSummary], { type: 'text/plain' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url; link.download = 'HeyColugo_Test_Schedule.txt';
//     document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url);
//   };

//   const renderProgressBar = () => (
//     <div className="w-full max-w-5xl mx-auto hidden md:block">
//       <div className="flex items-center justify-between relative">
//         <div className="absolute left-0 top-5 w-full h-[2px] bg-neutral-200 z-0"></div>
//         <div className="absolute left-0 top-5 h-[2px] bg-[#5B7B5B] transition-all duration-700 z-0" style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}></div>
//         {STEPS.map((s) => {
//           const isActive = s.id === step;
//           const isCompleted = s.id < step;
//           return (
//             <div key={s.id} className="flex flex-col items-center gap-2 relative z-10 bg-[#FDFBF7] px-2">
//               <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300 ${isActive ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white shadow-md scale-110' : isCompleted ? 'bg-[#F0F5F0] border-[#5B7B5B] text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-400'}`}>
//                 {isCompleted ? <Check className="w-5 h-5" /> : s.id}
//               </div>
//               <p className={`text-[11px] max-w-[70px] text-center font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-400'}`}>{s.title}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );

//   const renderMobileProgressBar = () => (
//     <div className="md:hidden w-full mt-2">
//       <div className="flex justify-between items-center text-[11px] font-bold text-neutral-500 mb-1.5 px-1">
//         <span>Step {step} of 7</span>
//         <span className="text-[#5B7B5B]">{STEPS[step - 1]?.title}</span>
//       </div>
//       <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
//         <div className="bg-[#5B7B5B] h-1.5 rounded-full transition-all duration-500" style={{ width: `${(step / 7) * 100}%` }}></div>
//       </div>
//     </div>
//   );

//   const renderSubjectSelector = () => (
//     <div className="flex items-center justify-start sm:justify-center gap-2 mb-4 sm:mb-6 bg-white p-1.5 rounded-2xl border border-neutral-200 shadow-sm w-full sm:w-fit mx-auto overflow-x-auto sm:flex-wrap scrollbar-hide">
//       {(formData.subjects || []).map(subId => {
//         const meta = SUBJECT_META[subId] || { label: subId, icon: Target };
//         const Icon = meta.icon;
//         const isSelected = activeSubject === subId;
//         return (
//           <button key={subId} type="button" onClick={() => setActiveSubject(subId)} className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 shrink-0 ${isSelected ? 'bg-[#5B7B5B] text-white shadow-md' : 'text-neutral-600 hover:bg-neutral-100'}`}>
//             <Icon className="w-4 h-4" />{meta.label}
//           </button>
//         );
//       })}
//     </div>
//   );

//   const printStyles = `@media print { body * { visibility: hidden; } #printable-summary, #printable-summary * { visibility: visible; } #printable-summary { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 20px; } html, body, #root, .h-screen, .overflow-hidden, .overflow-y-auto { height: auto !important; overflow: visible !important; background-color: white !important; } .no-print { display: none !important; } }`;

//   if (loadingProfile) {
//     return (
//       <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center gap-4 p-4">
//         <div className="w-8 h-8 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
//         <p className="text-neutral-500 font-medium text-center">Checking your active schedule...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans scrollbar-hide flex flex-col relative">
//       <style>{printStyles}</style>
//       <img src="/assets/Caracters/HangingPlant.webp" alt="Decoration" className="absolute top-0 right-10 w-24 pointer-events-none hidden lg:block" />

//       {/* --- HEADER --- */}
//       <div className="p-4 sm:p-6 md:px-10 md:pt-10 pb-4 max-w-7xl mx-auto w-full shrink-0">
//         <div className="flex items-start justify-between md:mb-8">
//           <div className="flex items-center gap-3 sm:gap-4 w-full">
//             <button onClick={() => navigate('/dashboard')} className="p-2 sm:p-2.5 border border-neutral-200 rounded-full hover:bg-neutral-100 transition-colors bg-white shadow-sm shrink-0">
//               <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />
//             </button>
//             <div className="flex-1">
//               <h1 className="text-lg sm:text-2xl md:text-3xl font-serif text-neutral-900 flex items-center gap-2">
//                 {hasExistingSchedule && step === 7 ? "Your Active Schedule" : "Schedule Your Test"} <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C9A7B]" />
//               </h1>
//               <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 sm:mt-1">Let's plan your test in a way that suits you best.</p>
//             </div>
//           </div>
//         </div>
//         {renderProgressBar()}
//         {renderMobileProgressBar()}
//       </div>

//       <div className={`flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pb-28 sm:pb-24 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>

//         {/* ================= STEP 1: How often & when? ================= */}
//         {step === 1 && (
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
//             <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8">
//               <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3">
//                 <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">1</div>
//                 How often and when?
//               </h2>

//               <div>
//                 <p className="text-sm font-semibold text-neutral-800 mb-2 sm:mb-3">How many times a week? (Max 6 days)</p>
//                 {/* <div className="flex flex-wrap gap-2 sm:gap-3">
//                   {[1, 2, 3, 4, 5, 6, 7].map(num => (
//                     <button key={num} onClick={() => handleFrequencyChange(num)} className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl font-medium text-sm sm:text-base transition-all ${formData.frequency === num ? 'bg-[#5B7B5B] text-white shadow-md' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#7C9A7B]'}`}>{num}</button>
//                   ))}
//                 </div> */}
//                 <div className="flex gap-2">
//                   {[1, 2, 3, 4, 5, 6].map(num => {
//                     // 🚨 Prevent selecting a frequency lower than the number of completed tests
//                     const isInvalidFrequency = num < lockedDays.length;

//                     return (
//                       <button
//                         key={num}
//                         type="button"
//                         disabled={isInvalidFrequency}
//                         onClick={() => setFormData(prev => ({ ...prev, frequency: num }))}
//                         className={`w-10 h-10 rounded-xl font-bold transition-colors ${formData.frequency === num
//                           ? 'bg-[#5B7B5B] text-white'
//                           : isInvalidFrequency
//                             ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed opacity-60'
//                             : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]'
//                           }`}
//                         title={isInvalidFrequency ? `You have already completed ${lockedDays.length} tests this week` : ''}
//                       >
//                         {num}
//                       </button>
//                     );
//                   })}
//                 </div>
//                 <p className="text-[10px] sm:text-[11px] text-neutral-500 mt-2 italic">Rule: 1 paper per day. Select {formData.frequency} days below.</p>
//               </div>

//               <div>
//                 <p className="text-sm font-semibold text-neutral-800 mb-2 sm:mb-3">
//                   On which days? <span className="text-[10px] sm:text-xs font-normal text-[#5B7B5B]">({(formData.days || []).length} / {formData.frequency} selected)</span>
//                 </p>
//                 <div className="flex flex-wrap gap-2">
//                   {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
//                     const isSelected = formData.days.includes(day);
//                     // 🚨 Check if this specific day is already locked from a completed test
//                     const isDayLocked = lockedDays.includes(day);

//                     return (
//                       <button
//                         key={day}
//                         type="button"
//                         disabled={isDayLocked} // Locks the button entirely
//                         onClick={() => handleDayToggle(day)} // (Your existing toggle function)
//                         className={`px-4 py-2 rounded-xl font-bold transition-all relative flex items-center gap-1 ${isSelected
//                             ? isDayLocked
//                               ? 'bg-[#5B7B5B]/80 text-white cursor-not-allowed' // Locked active state
//                               : 'bg-[#5B7B5B] text-white' // Normal active state
//                             : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]'
//                           }`}
//                         title={isDayLocked ? "Test already completed on this day" : ""}
//                       >
//                         {day}
//                         {isDayLocked && <Lock className="w-3 h-3 ml-1 opacity-70" />}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div>
//                 <p className="text-sm font-semibold text-neutral-800 mb-2 sm:mb-3">Preferred time</p>
//                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
//                   {[{ id: 'Morning', time: '6 AM - 12 PM', icon: Sunrise }, { id: 'Afternoon', time: '12 PM - 5 PM', icon: Sun }, { id: 'Evening', time: '5 PM - 9 PM', icon: Sunset }, { id: 'Night', time: '9 PM - 12 AM', icon: Moon }].map(t => (
//                     <button key={t.id} onClick={() => setFormData({ ...formData, time: t.id })} className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl border-2 transition-all relative ${formData.time === t.id ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
//                       {formData.time === t.id && <div className="absolute -top-2 -right-2 sm:-top-2.5 sm:-right-2.5 w-5 h-5 sm:w-6 sm:h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div>}
//                       <t.icon className={`w-6 h-6 sm:w-8 sm:h-8 mb-1.5 sm:mb-2 ${formData.time === t.id ? 'text-[#5B7B5B]' : 'text-neutral-400'}`} />
//                       <span className="font-semibold text-neutral-800 text-xs sm:text-sm">{t.id}</span>
//                       <span className="text-[9px] sm:text-[10px] text-neutral-500 mt-0.5 sm:mt-1">{t.time}</span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center relative">
//               <img src="/assets/Caracters/Schedulebanner.webp" alt="Mascot with Calendar" className="w-72 h-auto drop-shadow-xl z-10 animate-float" />
//               <div className="bg-[#F6F8F6] p-6 rounded-3xl mt-6 text-center border border-[#5B7B5B]/20 shadow-sm w-full max-w-sm">
//                 <p className="font-serif text-[#4A644A] font-medium leading-relaxed">"A well-planned test today builds a stronger tomorrow."</p>
//                 <Sprout className="w-5 h-5 text-[#7C9A7B] mx-auto mt-3" />
//               </div>
//             </div>
//           </div>
//         )}

     

// {step === 2 && (
//           <div className="max-w-3xl mx-auto flex flex-col gap-6 sm:gap-8">
//             <div>
//               <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3">
//                 <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">2</div>
//                 Select Test Subjects
//               </h2>

//               <div className="flex items-start justify-between bg-[#F0F5F0] p-3 sm:p-4 rounded-2xl border border-[#7C9A7B]/30 mt-3 sm:mt-4">
//                 <p className="text-[11px] sm:text-sm text-[#4A644A] font-medium flex items-start gap-2.5 leading-relaxed">
//                   <Star className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 text-[#5B7B5B] mt-0.5 fill-[#5B7B5B]" />
//                   <span>We have pre-selected your onboarding focus subjects! We gently encourage selecting at least two subjects for a balanced routine, but it's completely up to you.</span>
//                 </p>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
//               {(availableSubjectsList || []).map(subId => {
//                 const meta = SUBJECT_META[subId] || { label: subId, icon: Shapes };
//                 const isSelected = (formData.subjects || []).includes(subId);
//                 const isOnboardingFocus = (onboardingFocusSubjects || []).includes(subId);
                
//                 // 🚨 Prevent removing a subject if a test for it is already locked
//                 const isSubjectLocked = lockedDays.some(day => formData.dayAssignments[day] === subId);

//                 return (
//                   <button 
//                     key={subId} 
//                     type="button" 
//                     onClick={() => {
//                       if (isSubjectLocked) {
//                         alert("You cannot remove this subject. You have already completed a test for it this week!");
//                         return;
//                       }
//                       toggleSubjectSelection(subId);
//                     }} 
//                     className={`flex items-center justify-between p-3 sm:p-4 rounded-2xl border-2 transition-all relative text-left ${
//                       isSelected 
//                         ? isSubjectLocked 
//                           ? 'border-neutral-300 bg-neutral-50 shadow-sm cursor-not-allowed opacity-80' // Locked state
//                           : 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' // Normal selected state
//                         : 'border-neutral-200 bg-white hover:border-[#7C9A7B]/60 opacity-80 hover:opacity-100' // Unselected state
//                     }`}
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className={`p-2 sm:p-2.5 rounded-xl ${isSelected ? (isSubjectLocked ? 'bg-neutral-200 text-neutral-500' : 'bg-white shadow-sm text-[#5B7B5B]') : 'bg-neutral-100 text-neutral-500'}`}>
//                         <meta.icon className="w-5 h-5 sm:w-6 sm:h-6" />
//                       </div>
//                       <div>
//                         <span className="font-bold text-neutral-800 text-xs sm:text-sm block leading-tight">
//                           {meta.label}
//                         </span>
//                         {isSubjectLocked ? (
//                           <span className="text-[9px] sm:text-[10px] text-neutral-500 font-bold tracking-wide uppercase flex items-center gap-1 mt-0.5">
//                             <Lock className="w-2.5 h-2.5" /> In Progress
//                           </span>
//                         ) : isOnboardingFocus ? (
//                           <span className="text-[9px] sm:text-[10px] text-[#5B7B5B] font-bold tracking-wide uppercase flex items-center gap-1 mt-0.5">⭐ Focus</span>
//                         ) : (
//                           <span className="text-[9px] sm:text-[10px] text-neutral-400 font-medium tracking-wide uppercase block mt-0.5">Grade Option</span>
//                         )}
//                       </div>
//                     </div>
//                     <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
//                       isSelected 
//                         ? isSubjectLocked
//                           ? 'bg-neutral-400 border-neutral-400 text-white' // Locked checkmark
//                           : 'bg-[#5B7B5B] border-[#5B7B5B] text-white' // Normal checkmark
//                         : 'border-neutral-300 bg-transparent'
//                     }`}>
//                       {isSelected && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="pt-4 sm:pt-6 border-t border-neutral-200">
//               <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-1">Assign Test Days to Subjects</h3>
//               <p className="text-[11px] sm:text-xs text-neutral-500 mb-4">Rule: 1 paper per day. Assign your {(formData.days || []).length} test day(s) to any of your checked subjects below!</p>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 {(formData.days || []).map(day => {
//                   // 🚨 Check if this specific day is already completed
//                   const isDayLocked = lockedDays.includes(day);

//                   return (
//                     <div key={day} className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-3.5 rounded-2xl border shadow-sm gap-3 sm:gap-0 ${isDayLocked ? 'bg-neutral-50 border-neutral-200 opacity-80' : 'bg-white border-neutral-200'}`}>
//                       <div className="flex items-center gap-2.5 font-bold text-neutral-800 text-sm">
//                         <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center font-bold text-[10px] sm:text-xs ${isDayLocked ? 'bg-neutral-200 text-neutral-500' : 'bg-[#F0F5F0] text-[#5B7B5B]'}`}>{day}</span>
//                         <span className={isDayLocked ? 'text-neutral-500' : ''}>Test Day:</span>
//                         {isDayLocked && <Lock className="w-3.5 h-3.5 text-neutral-400 ml-1" />}
//                       </div>
//                       <div className="flex flex-wrap gap-1.5 justify-start sm:justify-end pl-9 sm:pl-0">
//                         {(formData.subjects || []).map(subId => {
//                           const isAssigned = formData.dayAssignments[day] === subId;

//                           return (
//                             <button 
//                               key={subId} 
//                               type="button" 
//                               disabled={isDayLocked} // 👈 Completely disables the button if the day is locked
//                               onClick={() => assignSubjectToDay(day, subId)} 
//                               className={`px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
//                                 isAssigned 
//                                   ? isDayLocked 
//                                     ? 'bg-neutral-300 text-neutral-600 cursor-not-allowed' // Locked & Selected
//                                     : 'bg-[#5B7B5B] text-white shadow-sm' // Normal & Selected
//                                   : isDayLocked
//                                     ? 'bg-transparent text-neutral-300 cursor-not-allowed line-through decoration-1' // Locked & Unselected
//                                     : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200' // Normal & Unselected
//                               }`}
//                             >
//                               {SUBJECT_META[subId]?.label || subId}
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* ================= STEP 3: Test Type ================= */}
//         {step === 3 && (
//           <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4">
//             <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3"><div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">3</div>Choose Test Type</h2>
//             <p className="text-xs sm:text-sm text-neutral-500 sm:text-center -mt-1 sm:-mt-2 mb-2">Configure test type independently for each subject:</p>
//             {renderSubjectSelector()}
//             <div className="flex flex-col gap-3 sm:gap-4 mt-2">
//               {[{ id: 'Previous Papers', desc: 'Solve real exam papers from previous years.', icon: FileText }, { id: 'Sample Papers', desc: 'Practice with high-quality sample papers.', icon: Copy }, { id: 'AI Generated Paper', desc: 'Get a new test paper generated by AI.', icon: Cpu }, { id: 'Improvement Test', desc: 'Focus on your weak areas and improve.', icon: TrendingUp }].map(type => (
//                 <button key={type.id} onClick={() => updateSubjectConfig('testType', type.id)} className={`flex items-center justify-between p-4 sm:p-5 rounded-2xl border-2 transition-all text-left ${currentConfig.testType === type.id ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
//                   <div className="flex items-center gap-3 sm:gap-4">
//                     <div className={`p-2.5 sm:p-3 rounded-xl ${currentConfig.testType === type.id ? 'bg-white shadow-sm text-[#5B7B5B]' : 'bg-neutral-50 text-neutral-400'}`}><type.icon className="w-5 h-5 sm:w-6 sm:h-6" /></div>
//                     <div><h4 className="font-semibold text-neutral-800 text-sm sm:text-base">{type.id}</h4><p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1">{type.desc}</p></div>
//                   </div>
//                   {currentConfig.testType === type.id && <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center shrink-0"><Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div>}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ================= STEP 4: Difficulty ================= */}
//         {step === 4 && (
//           <div className="max-w-3xl mx-auto flex flex-col gap-3 sm:gap-4">
//             <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3"><div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">4</div>Choose Difficulty Level</h2>
//             {renderSubjectSelector()}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-2">
//               {[{ id: 'Easy', desc: 'Build your basics', icon: Sparkles, color: 'text-green-500' }, { id: 'Moderate', desc: 'Strengthen your understanding', icon: Pickaxe, color: 'text-amber-500' }, { id: 'High', desc: 'Challenge yourself with advanced questions', icon: Mountain, color: 'text-red-500' }].map(diff => (
//                 <button key={diff.id} onClick={() => updateSubjectConfig('difficulty', diff.id)} className={`flex sm:flex-col items-center sm:text-center p-4 sm:p-8 rounded-3xl border-2 transition-all relative gap-4 sm:gap-0 ${currentConfig.difficulty === diff.id ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-md sm:-translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
//                   {currentConfig.difficulty === diff.id && <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div>}
//                   <diff.icon className={`w-8 h-8 sm:w-12 sm:h-12 sm:mb-4 shrink-0 ${diff.color}`} />
//                   <div className="text-left sm:text-center">
//                     <h4 className="font-semibold text-neutral-900 text-base sm:text-lg mb-0.5 sm:mb-2">{diff.id}</h4>
//                     <p className="text-[11px] sm:text-xs text-neutral-500 sm:px-2 leading-relaxed">{diff.desc}</p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ================= STEP 5: Format ================= */}
//         {step === 5 && (
//           <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4">
//             <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3"><div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">5</div>Choose Test Format</h2>
//             {renderSubjectSelector()}
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-2">
//               {['20 Marks', '40 Marks', '50 Marks', '80 Marks', 'MCQ Based Test\n(Multiple Choice Questions)'].map(format => (
//                 <button key={format} onClick={() => updateSubjectConfig('format', format)} className={`flex items-center justify-center p-4 sm:p-6 rounded-2xl border-2 transition-all relative whitespace-pre-wrap text-center ${format.includes('MCQ') ? 'col-span-2 md:col-span-2' : ''} ${currentConfig.format === format ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
//                   {currentConfig.format === format && <div className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div>}
//                   <span className="font-semibold text-neutral-700 text-sm md:text-base leading-relaxed">{format}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ================= STEP 6: Focus ================= */}
//         {step === 6 && (
//           <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4">
//             <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3">
//               <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold">6</div>
//               Focus on What Matters
//             </h2>
//             {renderSubjectSelector()}

//             <div className="bg-white p-4 sm:p-6 rounded-3xl border border-neutral-100 shadow-sm space-y-5 sm:space-y-6 mt-2">

//               {/* MULTI-SELECT CHAPTER DROPDOWN */}
//               <div>
//                 <label className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2 block">
//                   Select Chapter(s) ({SUBJECT_META[activeSubject]?.label || activeSubject})
//                 </label>
//                 <div className="relative">
//                   {/* Dropdown Button */}
//                   <div
//                     onClick={() => setIsChapterDropdownOpen(!isChapterDropdownOpen)}
//                     className="w-full bg-[#FDFBF7] border border-neutral-200 rounded-xl px-3 py-3 sm:px-4 sm:py-3.5 text-xs sm:text-sm font-medium text-neutral-800 cursor-pointer flex justify-between items-center hover:border-[#5B7B5B] transition-colors"
//                   >
//                     <span className="truncate pr-4">
//                       {!(currentConfig.chapters && currentConfig.chapters.length)
//                         ? "Select Chapters..."
//                         : currentConfig.chapters.length === (currentSyllabus || []).length
//                           ? "All Chapters Selected"
//                           : `${currentConfig.chapters.length} Chapter(s) Selected`}
//                     </span>
//                     <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 transition-transform ${isChapterDropdownOpen ? 'rotate-180' : ''}`} />
//                   </div>

//                   {/* Dropdown Menu */}
//                   {isChapterDropdownOpen && (
//                     <div className="absolute z-20 w-full mt-2 bg-white border border-neutral-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
//                       <label className="flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-100 sticky top-0 bg-white z-10">
//                         <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[4px] border-2 flex items-center justify-center transition-colors ${currentConfig.chapters?.length === (currentSyllabus || []).length ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white'}`}>
//                           {currentConfig.chapters?.length === (currentSyllabus || []).length && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
//                         </div>
//                         <span className="text-xs sm:text-sm font-bold text-neutral-900">All Chapters</span>
//                         <input
//                           type="checkbox"
//                           className="hidden"
//                           checked={currentConfig.chapters?.length === (currentSyllabus || []).length}
//                           onChange={() => toggleChapterSelection('ALL')}
//                         />
//                       </label>

//                       {(currentSyllabus || []).map(c => (
//                         <label key={c.chapter} className="flex items-start sm:items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-50 last:border-0">
//                           <div className={`w-4 h-4 sm:w-5 sm:h-5 mt-0.5 sm:mt-0 shrink-0 rounded-[4px] border-2 flex items-center justify-center transition-colors ${(currentConfig.chapters || []).includes(c.chapter) ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white'}`}>
//                             {(currentConfig.chapters || []).includes(c.chapter) && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
//                           </div>
//                           <span className="text-xs sm:text-sm text-neutral-700 leading-tight">{c.chapter}</span>
//                           <input
//                             type="checkbox"
//                             className="hidden"
//                             checked={(currentConfig.chapters || []).includes(c.chapter)}
//                             onChange={() => toggleChapterSelection(c.chapter)}
//                           />
//                         </label>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* FOCUS TYPE (Full vs Specific Topics) */}
//               {(currentConfig.chapters?.length > 0) && (
//                 <>
//                   <div>
//                     <label className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2 block">What would you like to focus on?</label>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
//                       {[{ id: 'Full Chapter', desc: 'All topics from selected' }, { id: 'Select Topics', desc: 'Choose specific topics' }].map(ft => (
//                         <button
//                           key={ft.id}
//                           onClick={() => updateSubjectConfig('focusType', ft.id)}
//                           className={`flex flex-col p-3 sm:p-4 rounded-xl border-2 transition-all text-left ${currentConfig.focusType === ft.id ? 'border-[#5B7B5B] bg-[#F9FBF9]' : 'border-neutral-100 bg-transparent hover:border-neutral-200'}`}
//                         >
//                           <div className="flex items-center gap-2 sm:gap-3 mb-1">
//                             <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${currentConfig.focusType === ft.id ? 'border-[#5B7B5B]' : 'border-neutral-300'}`}>
//                               {currentConfig.focusType === ft.id && <div className="w-2 h-2 bg-[#5B7B5B] rounded-full"></div>}
//                             </div>
//                             <span className="font-semibold text-neutral-800 text-xs sm:text-sm">{ft.id}</span>
//                           </div>
//                           <span className="text-[10px] text-neutral-500 pl-6 sm:pl-7">{ft.desc}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* DYNAMIC TOPICS LIST */}
//                   <div className={`transition-all duration-300 overflow-hidden ${currentConfig.focusType === 'Select Topics' ? 'max-h-96 opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'}`}>
//                     <label className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2 block">Select Specific Topics</label>
//                     <div className="space-y-2 sm:space-y-3">
//                       {(availableTopics || []).map(topic => (
//                         <label key={topic} className="flex items-start sm:items-center gap-3 cursor-pointer group py-1">
//                           <div className={`w-4 h-4 sm:w-5 sm:h-5 mt-0.5 sm:mt-0 shrink-0 rounded-[4px] border-2 flex items-center justify-center transition-colors ${(currentConfig.topics || []).includes(topic) ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white group-hover:border-[#7C9A7B]'}`}>
//                             {(currentConfig.topics || []).includes(topic) && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
//                           </div>
//                           <span className={`text-xs sm:text-sm leading-tight ${(currentConfig.topics || []).includes(topic) ? 'text-neutral-900 font-medium' : 'text-neutral-600'}`}>{topic}</span>
//                           <input
//                             type="checkbox"
//                             className="hidden"
//                             onChange={() => {
//                               const updatedTopics = (currentConfig.topics || []).includes(topic)
//                                 ? currentConfig.topics.filter(t => t !== topic)
//                                 : [...(currentConfig.topics || []), topic];
//                               updateSubjectConfig('topics', updatedTopics);
//                             }}
//                           />
//                         </label>
//                       ))}
//                       {(availableTopics || []).length === 0 && (
//                         <p className="text-xs sm:text-sm text-neutral-500 italic">No topics available for the selected chapters.</p>
//                       )}
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         )}

//         {/* ================= STEP 7: Review & Schedule ================= */}
//         {step === 7 && (
//           <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-6" id="printable-summary">
//             <div>
//               <h2 className="text-lg sm:text-xl font-serif text-neutral-900 flex items-center gap-2 sm:gap-3">
//                 <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">7</div>
//                 {hasExistingSchedule ? "Your Active Schedule" : "Review & Schedule"}
//               </h2>
//               <p className="text-xs sm:text-sm text-neutral-500 mt-1 sm:mt-2">
//                 {hasExistingSchedule ? "Here is your current test routine. Click any edit button to make changes." : "Review your per-subject configurations and confirm your schedule."}
//               </p>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
//               <div className="lg:col-span-7 space-y-5 sm:space-y-6">
//                 <div className="bg-white p-4 sm:p-6 rounded-3xl border border-neutral-100 shadow-sm space-y-4">
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-100 pb-3 gap-3 sm:gap-0">
//                     <h3 className="text-xs sm:text-sm font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-2">
//                       <Calendar className="w-4 h-4 text-[#5B7B5B]" /> Weekly Schedule Overview
//                     </h3>
//                     <button onClick={() => setStep(1)} className="w-fit px-3 py-1.5 bg-neutral-100 hover:bg-[#5B7B5B] hover:text-white rounded-lg text-xs font-semibold text-neutral-600 transition-colors flex items-center gap-1.5 no-print">
//                       <Pencil className="w-3 h-3" /> Edit Schedule
//                     </button>
//                     {/* 👇 DISABLE MAIN EDIT BUTTON IF ANY DAYS ARE LOCKED 👇
//                     {/* {lockedDays.length > 0 ? (
//                       <span className="w-fit px-3 py-1.5 bg-neutral-100 text-neutral-400 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-not-allowed no-print" title="Schedule locked while tests are in progress">
//                         <Lock className="w-3 h-3" /> Locked for Week
//                       </span>
//                     ) : (
//                       <button onClick={() => setStep(1)} className="w-fit px-3 py-1.5 bg-neutral-100 hover:bg-[#5B7B5B] hover:text-white rounded-lg text-xs font-semibold text-neutral-600 transition-colors flex items-center gap-1.5 no-print">
//                         <Pencil className="w-3 h-3" /> Edit Schedule
//                       </button>
//                     )} */}
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-left sm:text-center">
//                     <div className="bg-[#FAF8F3] p-3 rounded-2xl flex sm:flex-col justify-between sm:justify-center items-center sm:items-center">
//                       <span className="text-[10px] text-neutral-400 font-bold uppercase block sm:mb-1">Frequency</span>
//                       <span className="text-xs sm:text-sm font-bold text-neutral-800">{formData.frequency}x / week</span>
//                     </div>
//                     <div className="bg-[#FAF8F3] p-3 rounded-2xl flex sm:flex-col justify-between sm:justify-center items-center sm:items-center">
//                       <span className="text-[10px] text-neutral-400 font-bold uppercase block sm:mb-1">Test Days</span>
//                       <span className="text-xs sm:text-sm font-bold text-[#5B7B5B] text-right sm:text-center truncate max-w-[150px] sm:max-w-none">{(formData.days || []).join(', ')}</span>
//                     </div>
//                     <div className="bg-[#FAF8F3] p-3 rounded-2xl flex sm:flex-col justify-between sm:justify-center items-center sm:items-center">
//                       <span className="text-[10px] text-neutral-400 font-bold uppercase block sm:mb-1">Time Slot</span>
//                       <span className="text-xs sm:text-sm font-bold text-neutral-800">{formData.time}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <h3 className="text-xs sm:text-sm font-bold text-neutral-800 uppercase tracking-wider pl-1">
//                     Subject-Wise Test Plans ({(formData.subjects || []).length})
//                   </h3>
               
//                   {(formData.subjects || []).map(subId => {
//                     const cfg = formData.subjectConfigs[subId] || {};
//                     const meta = SUBJECT_META[subId] || { label: subId, icon: Target };
//                     const assignedDays = Object.entries(formData.dayAssignments || {}).filter(([_, assignedSub]) => assignedSub === subId).map(([day]) => day);

//                     // 👇 SMART LOCK LOGIC 👇
//                     // True if the user has taken AT LEAST ONE test for this subject this week
//                     const isConfigLocked = assignedDays.some(d => lockedDays.includes(d));

//                     return (
//                       <div key={subId} className={`bg-white p-4 sm:p-5 rounded-3xl border shadow-sm space-y-3.5 relative overflow-hidden transition-colors ${isConfigLocked ? 'border-neutral-200 bg-neutral-50/50' : 'border-neutral-100 hover:border-[#5B7B5B]/30'}`}>
//                         <div className={`absolute top-0 left-0 w-1 sm:w-1.5 h-full ${isConfigLocked ? 'bg-neutral-300' : 'bg-[#5B7B5B]'}`}></div>

//                         {/* HEADER & FORMAT */}
//                         <div className="flex flex-wrap items-center justify-between border-b border-neutral-100 pb-3 gap-2">
//                           <div className="flex items-center gap-2 sm:gap-2.5 font-bold text-neutral-900 text-sm sm:text-base">
//                             <div className={`p-1.5 rounded-lg ${isConfigLocked ? 'bg-neutral-100 text-neutral-400' : 'bg-[#F0F5F0] text-[#5B7B5B]'}`}>
//                               <meta.icon className="w-4 h-4 sm:w-5 sm:h-5" />
//                             </div>
//                             <span className={isConfigLocked ? 'text-neutral-500' : ''}>{meta.label}</span>
//                             {isConfigLocked && <span className="text-[9px] bg-neutral-200 text-neutral-600 px-2 py-0.5 rounded-full ml-1">In Progress</span>}
//                           </div>

//                           {isConfigLocked ? (
//                             <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-neutral-100 text-neutral-400 flex items-center gap-1.5 cursor-not-allowed" title="Config locked after first test">
//                               {cfg.format ? cfg.format.split('\n')[0] : "⚠️ Format Missing"} <Lock className="w-2.5 h-2.5" />
//                             </span>
//                           ) : inlineEdit.subId === subId && inlineEdit.field === 'format' ? (
//                             <select
//                               autoFocus
//                               value={cfg.format || ''}
//                               onChange={(e) => handleInlineUpdate(subId, 'format', e.target.value)}
//                               onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
//                               className="text-[10px] sm:text-[11px] font-bold px-2 py-1 rounded-full border border-[#5B7B5B] outline-none text-[#5B7B5B] bg-white cursor-pointer"
//                             >
//                               <option value="20 Marks">20 Marks</option>
//                               <option value="40 Marks">40 Marks</option>
//                               <option value="50 Marks">50 Marks</option>
//                               <option value="80 Marks">80 Marks</option>
//                               <option value="MCQ Based Test\n(Multiple Choice Questions)">MCQ Based Test</option>
//                             </select>
//                           ) : (
//                             <button
//                               onClick={() => setInlineEdit({ subId, field: 'format' })}
//                               className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer group ${cfg.format ? 'bg-[#F0F5F0] text-[#5B7B5B]' : 'bg-red-50 text-red-500'}`}
//                             >
//                               {cfg.format ? cfg.format.split('\n')[0] : "⚠️ Format Missing"} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                             </button>
//                           )}
//                         </div>

//                         {/* ASSIGNED DAYS (INDIVIDUAL LOCK CHECK) */}
//                         <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs mt-3">
//                           <span className="text-neutral-400 font-semibold uppercase text-[10px]">Assigned Days:</span>
//                           <div className="flex flex-wrap gap-1">

//                             {assignedDays.length > 0 ? assignedDays.map(d => {
//                               // 🚨 Check the backend array
//                               const isDayLocked = lockedDays.includes(d);

//                               if (isDayLocked) {
//                                 return (
//                                   <span key={d} className="px-2 py-0.5 bg-neutral-100 text-neutral-400 font-bold rounded text-[10px] sm:text-[11px] flex items-center gap-1 cursor-not-allowed" title="Test completed this week">
//                                     {d} <Lock className="w-2.5 h-2.5" />
//                                   </span>
//                                 );
//                               }

//                               if (inlineEdit.subId === subId && inlineEdit.field === 'day' && inlineEdit.oldDay === d) {
//                                 return (
//                                   <select
//                                     key={d}
//                                     autoFocus
//                                     value={d}
//                                     onChange={(e) => handleDaySwap(subId, d, e.target.value)}
//                                     onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
//                                     className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#5B7B5B] text-[#5B7B5B] outline-none cursor-pointer"
//                                   >
//                                     {ALL_DAYS.map(availableDay => {
//                                       // Physically prevents another subject from moving to a locked day!
//                                       const cannotSwapTo = lockedDays.includes(availableDay);
//                                       return (
//                                         <option key={availableDay} value={availableDay} disabled={cannotSwapTo}>
//                                           {availableDay} {cannotSwapTo ? '(Locked)' : ''}
//                                         </option>
//                                       );
//                                     })}
//                                   </select>
//                                 );
//                               }

//                               return (
//                                 <span
//                                   key={d}
//                                   onClick={() => setInlineEdit({ subId, field: 'day', oldDay: d })}
//                                   className="px-2 py-0.5 bg-[#5B7B5B]/10 text-[#5B7B5B] font-bold rounded text-[10px] sm:text-[11px] cursor-pointer hover:bg-[#5B7B5B]/20 flex items-center gap-1 group transition-colors"
//                                 >
//                                   {d} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                                 </span>
//                               );
//                             }) : (
//                               <span className="text-neutral-500 italic text-[10px] sm:text-[11px]">No specific day</span>
//                             )}

//                           </div>
//                         </div>
//                         {/* TEST TYPE & DIFFICULTY */}
//                         <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 text-xs">

//                           <div className="flex justify-between xs:block bg-neutral-50 xs:bg-transparent p-2 xs:p-0 rounded-lg xs:rounded-none group">
//                             <span className="text-neutral-400 block text-[10px] uppercase font-semibold">Test Type</span>
//                             {isConfigLocked ? (
//                               <span className="font-semibold flex items-center justify-between xs:justify-start gap-2 text-neutral-400 cursor-not-allowed">
//                                 {cfg.testType || "⚠️ Missing"} <Lock className="w-2.5 h-2.5" />
//                               </span>
//                             ) : inlineEdit.subId === subId && inlineEdit.field === 'testType' ? (
//                               <select
//                                 autoFocus
//                                 value={cfg.testType || ''}
//                                 onChange={(e) => handleInlineUpdate(subId, 'testType', e.target.value)}
//                                 onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
//                                 className="mt-1 text-xs font-semibold p-1 border border-[#5B7B5B] rounded bg-white w-auto outline-none cursor-pointer"
//                               >
//                                 <option value="Previous Papers">Previous Papers</option>
//                                 <option value="Sample Papers">Sample Papers</option>
//                                 <option value="AI Generated Paper">AI Generated Paper</option>
//                                 <option value="Improvement Test">Improvement Test</option>
//                               </select>
//                             ) : (
//                               <span
//                                 onClick={() => setInlineEdit({ subId, field: 'testType' })}
//                                 className={`font-semibold flex items-center justify-between xs:justify-start gap-2 cursor-pointer hover:text-[#5B7B5B] transition-colors ${cfg.testType ? 'text-neutral-800' : 'text-red-500'}`}
//                               >
//                                 {cfg.testType || "⚠️ Missing"} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 text-[#5B7B5B] transition-opacity" />
//                               </span>
//                             )}
//                           </div>

//                           <div className="flex justify-between xs:block bg-neutral-50 xs:bg-transparent p-2 xs:p-0 rounded-lg xs:rounded-none group">
//                             <span className="text-neutral-400 block text-[10px] uppercase font-semibold">Difficulty</span>
//                             {isConfigLocked ? (
//                               <span className="font-semibold flex items-center justify-between xs:justify-start gap-2 text-neutral-400 cursor-not-allowed">
//                                 {cfg.difficulty || "⚠️ Missing"} <Lock className="w-2.5 h-2.5" />
//                               </span>
//                             ) : inlineEdit.subId === subId && inlineEdit.field === 'difficulty' ? (
//                               <select
//                                 autoFocus
//                                 value={cfg.difficulty || ''}
//                                 onChange={(e) => handleInlineUpdate(subId, 'difficulty', e.target.value)}
//                                 onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
//                                 className="mt-1 text-xs font-semibold p-1 border border-[#5B7B5B] rounded bg-white w-auto outline-none cursor-pointer"
//                               >
//                                 <option value="Easy">Easy</option>
//                                 <option value="Moderate">Moderate</option>
//                                 <option value="High">High</option>
//                               </select>
//                             ) : (
//                               <span
//                                 onClick={() => setInlineEdit({ subId, field: 'difficulty' })}
//                                 className={`font-semibold flex items-center justify-between xs:justify-start gap-2 cursor-pointer hover:text-[#5B7B5B] transition-colors ${cfg.difficulty ? 'text-neutral-800' : 'text-red-500'}`}
//                               >
//                                 {cfg.difficulty || "⚠️ Missing"} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 text-[#5B7B5B] transition-opacity" />
//                               </span>
//                             )}
//                           </div>

//                         </div>

//                         {/* CHAPTER & FOCUS */}
//                         <div className={`p-3 rounded-2xl text-xs relative group mt-3 ${isConfigLocked ? 'bg-neutral-100/50' : 'bg-[#FAF8F3]'}`}>
//                           <div className="flex justify-between items-start">
//                             <div>
//                               <span className="text-neutral-400 block text-[10px] uppercase font-semibold mb-0.5">
//                                 Focus {cfg.chapters?.length > 1 ? 'Chapters' : 'Chapter'}
//                               </span>
//                               <span className={`font-bold block mb-1 ${isConfigLocked ? 'text-neutral-500' : cfg.chapters?.length > 0 || cfg.chapter ? 'text-neutral-800' : 'text-red-500'}`}>
//                                 {cfg.chapters?.length > 0 ? cfg.chapters.join(', ') : (cfg.chapter || "⚠️ Chapter Missing")}
//                               </span>
//                             </div>
//                             {!isConfigLocked && (
//                               <button
//                                 onClick={() => { setActiveSubject(subId); setStep(6); }}
//                                 className="p-1.5 bg-white rounded shadow-sm text-neutral-400 hover:text-[#5B7B5B] transition-colors opacity-0 group-hover:opacity-100"
//                                 title="Edit Chapters"
//                               >
//                                 <Pencil className="w-3 h-3" />
//                               </button>
//                             )}
//                             {isConfigLocked && <Lock className="w-3 h-3 text-neutral-400 mt-1" />}
//                           </div>

//                           {cfg.focusType === 'Select Topics' ? (
//                             <span className={`text-[10px] sm:text-[11px] leading-snug block mt-1 ${isConfigLocked ? 'text-neutral-400' : 'text-neutral-500'}`}>
//                               <strong className={isConfigLocked ? 'text-neutral-500' : 'text-neutral-700'}>Topics:</strong>{' '}
//                               {cfg.topics?.length > 0 ? cfg.topics.join(', ') : <span className="text-red-500">⚠️ None Selected</span>}
//                             </span>
//                           ) : (
//                             <span className={`font-medium text-[10px] sm:text-[11px] mt-1 block ${isConfigLocked ? 'text-neutral-400' : 'text-[#5B7B5B]'}`}>
//                               Full Chapter Assessment
//                             </span>
//                           )}
//                         </div>

//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="lg:col-span-5 flex flex-col items-center justify-center gap-6 sm:gap-8 lg:sticky lg:top-6 mt-4 lg:mt-0">
//                 <div className="bg-[#F9FBF9] w-full rounded-3xl p-6 sm:p-8 border border-[#5B7B5B]/20 flex flex-col items-center text-center relative overflow-hidden">
//                   <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-bl-[80px] sm:rounded-bl-[100px] opacity-40 mix-blend-overlay"></div>
//                   <img src="/assets/Caracters/ScheduleFinish.webp" alt="Success Mascot" className="w-32 h-32 sm:w-40 sm:h-40 object-contain drop-shadow-lg mb-4 sm:mb-6 animate-float" />
//                   <h3 className="text-xl sm:text-2xl font-serif text-[#4A644A] mb-2">
//                     {hasExistingSchedule ? "Schedule Active!" : "You're all set!"}
//                   </h3>
//                   <p className="text-xs sm:text-sm text-neutral-600 font-medium leading-relaxed">Your customized test routine is ready. Stay consistent and keep growing!</p>
//                   <Sprout className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C9A7B] mt-3 sm:mt-4" />
//                 </div>

//                 <div className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 no-print">
//                   <button onClick={handleBack} className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl border border-neutral-200 text-neutral-600 font-semibold hover:bg-neutral-50 transition-colors text-sm sm:text-base text-center">
//                     Back
//                   </button>
//                   <button
//                     onClick={async () => {
//                       try {
//                         const token = localStorage.getItem('token');
//                         await fetch(`${API_BASE_URL}/api/tests/schedule`, {
//                           method: 'POST',
//                           headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//                           body: JSON.stringify(formData)
//                         });
//                       } catch (err) { console.error("Backend schedule sync error:", err); }

//                       alert(hasExistingSchedule ? '✅ Schedule updated successfully!' : '🎉 Your customized test routine has been officially scheduled!');
//                       navigate('/dashboard');
//                     }}
//                     className="w-full sm:flex-1 bg-[#4A644A] text-white py-3.5 sm:py-4 rounded-xl font-semibold hover:bg-[#3A503A] transition-colors shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
//                   >
//                     <Calendar className="w-4 h-4 sm:w-5 sm:h-5" /> {hasExistingSchedule ? "Update Schedule" : "Schedule Test"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* FIXED HERE: bottom-[76px] on mobile to clear the dock! */}
//       {step < 7 && (
//         <div className="fixed bottom-[76px] md:bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-neutral-100 p-3 sm:p-4 z-40">
//           <div className="max-w-5xl mx-auto flex items-center justify-between">
//             <button onClick={handleBack} className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-colors text-sm ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-neutral-500 hover:bg-neutral-100'}`}>
//               <ArrowLeft className="w-4 h-4" /> Back
//             </button>
//             <div className="hidden md:flex items-center gap-2">
//               {STEPS.map(s => <div key={s.id} className={`w-2 h-2 rounded-full transition-all duration-300 ${s.id === step ? 'w-6 bg-[#5B7B5B]' : 'bg-neutral-200'}`}></div>)}
//             </div>
//             <button onClick={handleNext} className="flex items-center gap-1.5 sm:gap-2 bg-[#5B7B5B] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-medium hover:bg-[#4A644A] transition-all shadow-md group text-sm">
//               Continue <ChevronDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
//             </button>
//           </div>
//         </div>
//       )}

//       {step === 7 && (
//         <div className="w-full bg-[#FAF8F3] border-t border-[#7C9A7B]/20 py-4 px-4 sm:px-6 mt-10 shrink-0 mb-[70px] sm:mb-0">
//           <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//             <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto justify-center md:justify-start">
//               <div className="p-1.5 sm:p-2 bg-white rounded-lg border border-[#7C9A7B]/30"><img src="/assets/Caracters/ColugoBadge.webp" alt="Motivational Plant" className="w-12 h-12 sm:w-16 sm:h-16 object-contain mx-auto group-hover:scale-110 transition-transform opacity-70" /></div>
//               <div><p className="font-semibold text-xs sm:text-sm text-neutral-800">HeyColugo Bookmark</p><p className="text-[10px] sm:text-xs text-neutral-500">Your trust. Our promise.</p></div>
//             </div>
//             <p className="text-[10px] sm:text-xs font-medium text-center text-[#5B7B5B] leading-relaxed w-full md:w-auto">Every test you take is a step toward your goal.<br className="hidden sm:block" /> Keep believing in yourself. We're with you!</p>
//             <div className="flex items-center gap-2 sm:gap-3 no-print w-full md:w-auto justify-center">
//               <button onClick={handleDownload} className="flex-1 md:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-neutral-200 rounded-lg text-[11px] sm:text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"><Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Download</button>
//               <button onClick={handlePrint} className="flex-1 md:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-neutral-200 rounded-lg text-[11px] sm:text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"><Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Print</button>
//             </div>
//           </div>
//         </div>
//       )}
      
//     </div>
//   );
// }




// new design stsrt

import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, X, Check, Sun, Sunrise, Sunset, Moon,
  Atom, FlaskConical, Sprout, Pi, BookOpenText, Landmark, Shapes,
  FileText, Copy, Cpu, TrendingUp, Sparkles, Mountain, Pickaxe,
  Download, Printer, ChevronDown, Calendar, Target,
  Lock, Globe, Microscope, MoreHorizontal, Pencil, Star,
  Calculator, Briefcase
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION

// --- API CONFIGURATION ---
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STEPS = [
  { id: 1, title: 'How often & when?' },
  { id: 2, title: 'Subjects' },
  { id: 3, title: 'Test Type' },
  { id: 4, title: 'Difficulty' },
  { id: 5, title: 'Format' },
  { id: 6, title: 'Focus' },
  { id: 7, title: 'Review' }
];

// --- SUBJECT METADATA HELPER ---
const SUBJECT_META = {
  science: { label: "Science", icon: Microscope },
  maths: { label: "Mathematics", icon: Pi },
  english: { label: "English", icon: BookOpenText },
  social: { label: "Social Science", icon: Globe },
  physics: { label: "Physics", icon: Atom },
  chemistry: { label: "Chemistry", icon: FlaskConical },
  biology: { label: "Biology", icon: Sprout },
  history: { label: "History", icon: Landmark },
  accounts: { label: "Accountancy", icon: Calculator },
  economics: { label: "Economics", icon: TrendingUp },
  cs: { label: "Computer Science", icon: Cpu },
  business: { label: "Business Mgmt", icon: Briefcase },
  other_sub: { label: "Other", icon: MoreHorizontal }
};

// --- FULL CURRICULUM CATALOG ---
const SUBJECT_MAP_COMBINED = {
  '6th': ['science', 'maths', 'english', 'social', 'other_sub'],
  '7th': ['science', 'maths', 'english', 'social', 'other_sub'],
  '8th': ['science', 'maths', 'english', 'social', 'other_sub'],
  '9th_cbse': ['science', 'maths', 'social', 'english', 'other_sub'],
  '10th_cbse': ['science', 'maths', 'social', 'english', 'other_sub'],
  '9th_icse': ['science', 'maths', 'social', 'english'],
  '10th_icse': ['science', 'maths', 'social', 'english'],
  '9th_state': ['science', 'maths', 'social', 'english'],
  '10th_state': ['science', 'maths', 'social', 'english'],
  '9th': ['science', 'maths', 'social', 'english', 'other_sub'],
  '10th': ['science', 'maths', 'social', 'english', 'other_sub'],
  '11th_cbse': ['physics', 'chemistry', 'maths', 'biology', 'english', 'cs'],
  '12th_cbse': ['physics', 'chemistry', 'maths', 'biology', 'english', 'cs'],
  '11th_state': ['physics', 'chemistry', 'maths', 'biology', 'accounts', 'economics'],
  '12th_state': ['physics', 'chemistry', 'maths', 'biology', 'accounts', 'economics'],
  '11th': ['physics', 'chemistry', 'maths', 'biology', 'english', 'other_sub'],
  '12th': ['physics', 'chemistry', 'maths', 'biology', 'english', 'other_sub'],
};

// --- MASSIVE DYNAMIC SYLLABUS CATALOG ---
const SYLLABUS_CATALOG = {
  cbse: {
    '7th': {
      maths: [
        { chapter: "Chapter 1: Integers", topics: ["Properties of Addition", "Multiplication of Integers", "Division of Integers"] },
        { chapter: "Chapter 2: Fractions and Decimals", topics: ["Multiplication of Fractions", "Division of Fractions"] }
      ],
      science: [
        { chapter: "Chapter 1: Nutrition in Plants", topics: ["Mode of Nutrition", "Photosynthesis"] }
      ],
      english: [
        { chapter: "Grammar: Tenses", topics: ["Simple Present", "Past Continuous", "Perfect Tenses"] }
      ],
      social: [
        { chapter: "Geography: Our Environment", topics: ["Ecosystem", "Human Environment"] },
        { chapter: "History: Tracing Changes", topics: ["New and Old Terminologies"] }
      ],
      other_sub: [
        { chapter: "General Knowledge - Module 1", topics: ["Current Affairs", "Logical Reasoning"] }
      ]
    },
    '10th': {
      maths: [
        { chapter: "Chapter 1: Real Numbers", topics: ["Fundamental Theorem of Arithmetic", "Irrational Numbers"] },
        { chapter: "Chapter 2: Polynomials", topics: ["Geometrical Meaning of Zeroes", "Relationship between Zeroes and Coefficients"] },
        { chapter: "Chapter 3: Pair of Linear Equations in Two Variables", topics: ["Graphical Method of Solution", "Algebraic Methods (Substitution, Elimination)"] },
        { chapter: "Chapter 4: Quadratic Equations", topics: ["Solution by Factorisation", "Nature of Roots"] },
        { chapter: "Chapter 5: Arithmetic Progressions", topics: ["nth Term of an AP", "Sum of First n Terms"] }
      ],
      science: [
        { chapter: "Chapter 1: Chemical Reactions", topics: ["Chemical Equations", "Types of Reactions"] },
        { chapter: "Chapter 2: Acids, Bases and Salts", topics: ["Chemical Properties of Acids and Bases", "pH Scale", "Importance of pH", "More about Salts"] }
      ],
      english: [
        { chapter: "Literature: First Flight", topics: ["A Letter to God", "Nelson Mandela"] }
      ],
      social: [
        { chapter: "History: Nationalism in India", topics: ["Non-Cooperation Movement", "Civil Disobedience"] }
      ],
      other_sub: [
        { chapter: "Computer Applications", topics: ["Internet Basics", "HTML Elements"] }
      ]
    },
    '12th': {
      physics: [
        { chapter: "Chapter 1: Electric Charges and Fields", topics: ["Electric Charge", "Coulomb's Law", "Electric Field"] }
      ],
      chemistry: [
        { chapter: "Chapter 1: Solutions", topics: ["Types of Solutions", "Raoult's Law"] }
      ],
      maths: [
        { chapter: "Chapter 1: Relations and Functions", topics: ["Types of Relations", "Types of Functions"] }
      ],
      biology: [
        { chapter: "Chapter 1: Reproduction in Organisms", topics: ["Asexual Reproduction", "Sexual Reproduction"] }
      ],
      english: [
        { chapter: "Literature: Flamingo", topics: ["The Last Lesson", "Lost Spring"] }
      ],
      cs: [
        { chapter: "Chapter 1: Python Revision Tour", topics: ["Data Types", "Loops", "Functions"] }
      ],
      other_sub: [
        { chapter: "Physical Education", topics: ["Sports Planning", "Yoga and Lifestyle"] }
      ]
    }
  },
  icse: {
    '7th': {
      maths: [
        { chapter: "Chapter 1: Integers and Rational Numbers", topics: ["Properties of Integers", "Number Line"] }
      ],
      science: [
        { chapter: "Chapter 1: Plant and Animal Tissues", topics: ["Meristematic Tissue", "Permanent Tissue"] }
      ],
      english: [
        { chapter: "Grammar: Active and Passive Voice", topics: ["Rules of Conversion", "Practice Sentences"] }
      ],
      social: [
        { chapter: "History: The Medieval World", topics: ["Sources of History", "Major Dynasties"] }
      ],
      other_sub: [
        { chapter: "Moral Science", topics: ["Ethics", "Values"] }
      ]
    },
    '10th': {
      maths: [
        { chapter: "Chapter 1: GST", topics: ["Computation of Tax", "Input Tax Credit"] }
      ],
      science: [
        { chapter: "Chapter 1: Periodic Properties", topics: ["Periodic Table", "Atomic Radii"] }
      ],
      english: [
        { chapter: "Literature: Merchant of Venice", topics: ["Act 1", "Character Analysis"] }
      ],
      social: [
        { chapter: "History: The Indian National Movement", topics: ["First War of Independence", "Partition of Bengal"] }
      ],
      other_sub: [
        { chapter: "Commercial Applications", topics: ["Markets", "Public Relations"] }
      ]
    }
  },
  state: {
    '7th': {
      maths: [
        { chapter: "Chapter 1: Geometrical Constructions", topics: ["Angle Bisector", "Perpendicular Bisector"] }
      ],
      science: [
        { chapter: "Chapter 1: The Living World", topics: ["Adaptation in Plants", "Adaptation in Animals"] }
      ],
      english: [
        { chapter: "Unit 1: Prose & Poetry", topics: ["Reading Comprehension", "Vocabulary Building"] }
      ],
      social: [
        { chapter: "Civics: Our Constitution", topics: ["Preamble", "Fundamental Rights"] }
      ],
      other_sub: [
        { chapter: "Regional Language Basics", topics: ["Grammar", "Literature Extract"] }
      ]
    },
    '10th': {
      maths: [
        { chapter: "Chapter 1: Linear Equations in Two Variables", topics: ["Determinant Method", "Cramer's Rule"] }
      ],
      science: [
        { chapter: "Chapter 1: Gravitation", topics: ["Kepler's Laws", "Earth's Gravitational Force"] }
      ],
      english: [
        { chapter: "Coursebook Section 1", topics: ["A Teenager's Prayer", "An Encounter of a Special Kind"] }
      ],
      social: [
        { chapter: "History: Historiography", topics: ["Tradition of Indian Historiography"] }
      ],
      other_sub: [
        { chapter: "Environmental Studies", topics: ["Biodiversity", "Pollution Control"] }
      ]
    },
    '12th': {
      physics: [
        { chapter: "Chapter 1: Rotational Dynamics", topics: ["Circular Motion", "Moment of Inertia"] }
      ],
      chemistry: [
        { chapter: "Chapter 1: Solid State", topics: ["Crystalline Solids", "Crystal Lattice"] }
      ],
      maths: [
        { chapter: "Chapter 1: Mathematical Logic", topics: ["Statement", "Logical Connectives"] }
      ],
      biology: [
        { chapter: "Chapter 1: Reproduction in Lower and Higher Plants", topics: ["Microsporogenesis", "Pollination"] }
      ],
      accounts: [
        { chapter: "Chapter 1: Partnership Final Accounts", topics: ["Trading Account", "Balance Sheet"] }
      ],
      economics: [
        { chapter: "Chapter 1: Introduction to Micro & Macro Economics", topics: ["Features of Microeconomics", "Features of Macroeconomics"] }
      ],
      english: [
        { chapter: "Section 1: Prose", topics: ["An Astrologer's Day", "On Saying Please"] }
      ],
      other_sub: [
        { chapter: "Information Technology", topics: ["Advanced Web Designing", "SEO"] }
      ]
    }
  }
};

// --- HELPER: Safe Syllabus Lookup ---
const getSyllabusForSubject = (board, grade, subject) => {
  let cleanBoard = String(board || 'cbse').toLowerCase();
  let cleanGrade = String(grade || '7th').toLowerCase();
  if (cleanGrade.includes('_')) cleanGrade = cleanGrade.split('_')[0];

  if (SYLLABUS_CATALOG[cleanBoard]?.[cleanGrade]?.[subject]) return SYLLABUS_CATALOG[cleanBoard][cleanGrade][subject];
  if (SYLLABUS_CATALOG.cbse?.[cleanGrade]?.[subject]) return SYLLABUS_CATALOG.cbse[cleanGrade][subject];

  return [
    { chapter: `${SUBJECT_META[subject]?.label || String(subject).toUpperCase()} - Core Concepts`, topics: ["Fundamental Principles", "Problem Solving", "Applied Practice"] }
  ];
};

export default function ScheduleTest() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [isFading, setIsFading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [hasExistingSchedule, setHasExistingSchedule] = useState(false);

  const [studentBoard, setStudentBoard] = useState('cbse');
  const [studentGrade, setStudentGrade] = useState('7th');

  const [activeSubject, setActiveSubject] = useState("");
  const [availableSubjectsList, setAvailableSubjectsList] = useState(['science', 'maths', 'english', 'social']);
  const [onboardingFocusSubjects, setOnboardingFocusSubjects] = useState([]);

  const [isChapterDropdownOpen, setIsChapterDropdownOpen] = useState(false);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    frequency: 3,
    days: ['Mon', 'Wed', 'Fri'],
    time: 'Evening',
    subjects: [],
    dayAssignments: {},
    subjectConfigs: {}
  });

  const [lockedDays, setLockedDays] = useState([]);

  // 2. State for the little dropdowns in Step 7
  const [inlineEdit, setInlineEdit] = useState({ subId: null, field: null, oldDay: null });

  const currentConfig = formData.subjectConfigs[activeSubject] || {};
  const currentSyllabus = getSyllabusForSubject(studentBoard, studentGrade, activeSubject);

  const syncDayAssignments = (days, subjects, prevAssignments = {}) => {
    const newAssignments = {};
    const validSubjects = subjects.length > 0 ? subjects : ['maths'];
    days.forEach((day, idx) => {
      if (prevAssignments[day] && validSubjects.includes(prevAssignments[day])) {
        newAssignments[day] = prevAssignments[day];
      } else {
        newAssignments[day] = validSubjects[idx % validSubjects.length];
      }
    });
    return newAssignments;
  };

  // --- 1. FETCH PROFILE & EXISTING SCHEDULE ---
  useEffect(() => {
    const loadData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return navigate('/login');

        let focusSubjects = ["maths", "english"];
        let gradeKey = "7th";
        let board = "cbse";
        let grade = "7th";

        const profileRes = await fetch(`${API_BASE_URL}/api/students/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          if (profileData?.focusSubjects?.length) focusSubjects = profileData.focusSubjects;

          if (profileData?.currentClass) {
            grade = String(profileData.currentClass).toLowerCase();
            board = (profileData.educationBoard && profileData.educationBoard !== 'Not Specified')
              ? String(profileData.educationBoard).toLowerCase()
              : 'cbse';

            setStudentGrade(grade);
            setStudentBoard(board);

            gradeKey = profileData.educationBoard && profileData.educationBoard !== 'Not Specified'
              ? `${profileData.currentClass}_${profileData.educationBoard}`
              : String(profileData.currentClass);
          }
        }

        const safeGradeKey = String(gradeKey).toLowerCase();
        const allSubjectsForGrade = SUBJECT_MAP_COMBINED[safeGradeKey] ||
          SUBJECT_MAP_COMBINED[safeGradeKey.split('_')[0]] ||
          ['science', 'maths', 'english', 'social', 'other_sub'];

        setAvailableSubjectsList(allSubjectsForGrade);
        setOnboardingFocusSubjects(focusSubjects);

        const scheduleRes = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (scheduleRes.ok) {
          const dbSchedule = await scheduleRes.json();

          if (dbSchedule && dbSchedule.days) {
            const mergedConfigs = {};
            (dbSchedule.subjects || []).forEach(sub => {
              const dbCfg = dbSchedule.subjectConfigs?.[sub] || {};
              const defaultSyllabus = getSyllabusForSubject(board, grade, sub);

              const dbChaptersArray = Array.isArray(dbCfg.chapters) && dbCfg.chapters.length > 0
                ? dbCfg.chapters
                : (dbCfg.chapter ? [dbCfg.chapter] : [defaultSyllabus[0]?.chapter || ""]);

              mergedConfigs[sub] = {
                testType: dbCfg.testType || 'AI Generated Paper',
                difficulty: dbCfg.difficulty || 'Moderate',
                format: dbCfg.format || '40 Marks',
                chapters: dbChaptersArray,
                chapter: dbChaptersArray[0],
                focusType: dbCfg.focusType || 'Select Topics',
                topics: Array.isArray(dbCfg.topics) ? dbCfg.topics : defaultSyllabus[0]?.topics || []
              };
            });

            setLockedDays(dbSchedule.lockedDays || []);

            setFormData({
              frequency: dbSchedule.frequency || 3,
              days: dbSchedule.days || [],
              time: dbSchedule.time || 'Evening',
              subjects: dbSchedule.subjects || [],
              dayAssignments: dbSchedule.dayAssignments || {},
              subjectConfigs: mergedConfigs
            });
            setActiveSubject((dbSchedule.subjects && dbSchedule.subjects[0]) || allSubjectsForGrade[0]);
            setHasExistingSchedule(true);
            setStep(7);
            setLoadingProfile(false);
            return;
          }
        }

        const initialConfigs = {};
        allSubjectsForGrade.forEach(sub => {
          const defaultSyllabus = getSyllabusForSubject(board, grade, sub);
          initialConfigs[sub] = {
            testType: 'AI Generated Paper',
            difficulty: 'Moderate',
            format: '40 Marks',
            chapters: [defaultSyllabus[0]?.chapter || ""],
            chapter: defaultSyllabus[0]?.chapter || "",
            focusType: 'Select Topics',
            topics: defaultSyllabus[0]?.topics || []
          };
        });

        const initialDays = ['Mon', 'Wed', 'Fri'];
        setFormData(prev => ({
          ...prev,
          frequency: initialDays.length,
          days: initialDays,
          subjects: focusSubjects,
          subjectConfigs: initialConfigs,
          dayAssignments: syncDayAssignments(initialDays, focusSubjects, {})
        }));
        setActiveSubject(focusSubjects[0] || allSubjectsForGrade[0]);
        setLockedDays([]);

      } catch (error) {
        console.error("Error loading profile or schedule:", error);
      } finally {
        setLoadingProfile(false);
      }
    };

    loadData();
  }, [navigate]);

  const handleFrequencyChange = (num) => {
    if (num === 7) {
      return Swal.fire({
        title: 'Rest Day Needed 🌱',
        text: 'Please take at least one day off to rest and recharge! You can schedule a maximum of 6 tests a week.',
        icon: 'warning',
        confirmButtonColor: '#5B7B5B'
      });
    }
    setFormData(prev => {
      let newDays = [...(prev.days || [])];
      if (newDays.length > num) newDays = newDays.slice(0, num);
      return { ...prev, frequency: num, days: newDays, dayAssignments: syncDayAssignments(newDays, prev.subjects, prev.dayAssignments) };
    });
  };

  const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleInlineUpdate = (subjectId, field, value) => {
    setFormData(prev => ({
      ...prev,
      subjectConfigs: {
        ...prev.subjectConfigs,
        [subjectId]: {
          ...prev.subjectConfigs[subjectId],
          [field]: value
        }
      }
    }));
    setInlineEdit({ subId: null, field: null, oldDay: null });
  };

  const handleDaySwap = (subjectId, oldDay, newDay) => {
    if (oldDay === newDay) {
      setInlineEdit({ subId: null, field: null, oldDay: null });
      return;
    }

    if (lockedDays.includes(oldDay)) {
      Swal.fire({ title: 'Locked', text: "Cannot move this subject. The test for this day is already completed!", icon: 'error', confirmButtonColor: '#5B7B5B' });
      setInlineEdit({ subId: null, field: null, oldDay: null });
      return;
    }
    if (lockedDays.includes(newDay)) {
      Swal.fire({ title: 'Locked Slot', text: "Cannot swap to this day. Another subject has already locked this slot!", icon: 'error', confirmButtonColor: '#5B7B5B' });
      setInlineEdit({ subId: null, field: null, oldDay: null });
      return;
    }

    setFormData(prev => {
      const newAssignments = { ...(prev.dayAssignments || {}) };
      const updatedDaysArray = [...(prev.days || [])];

      const displacedSubject = newAssignments[newDay];
      newAssignments[newDay] = subjectId;

      if (displacedSubject && displacedSubject !== subjectId) {
        newAssignments[oldDay] = displacedSubject;
      } else {
        delete newAssignments[oldDay];
      }

      if (!newAssignments[oldDay]) {
        const oldIndex = updatedDaysArray.indexOf(oldDay);
        if (oldIndex !== -1) updatedDaysArray.splice(oldIndex, 1);
      }

      if (!updatedDaysArray.includes(newDay)) {
        updatedDaysArray.push(newDay);
      }

      return {
        ...prev,
        dayAssignments: newAssignments,
        days: updatedDaysArray
      };
    });

    setInlineEdit({ subId: null, field: null, oldDay: null });
  };

  const toggleDaySelection = (day) => {
    setFormData(prev => {
      const currentDays = prev.days || [];
      let newDays;
      if (currentDays.includes(day)) {
        newDays = currentDays.filter(d => d !== day);
      } else {
        if (currentDays.length >= prev.frequency) {
          Swal.fire({
            title: 'Limit Reached',
            text: `You chose ${prev.frequency} times a week (1 paper per day). You can only pick ${prev.frequency} days! Unselect one first.`,
            icon: 'warning',
            confirmButtonColor: '#5B7B5B'
          });
          return prev;
        }
        newDays = [...currentDays, day];
      }
      return { ...prev, days: newDays, dayAssignments: syncDayAssignments(newDays, prev.subjects, prev.dayAssignments) };
    });
  };

  const toggleSubjectSelection = (subId) => {
    setFormData(prev => {
      const currentSubjects = prev.subjects || [];
      let newSubjects;
      let newConfigs = { ...prev.subjectConfigs };

      if (currentSubjects.includes(subId)) {
        if (currentSubjects.length === 1) {
          Swal.fire({
            title: 'Action Required',
            text: "🌱 Please keep at least 1 subject selected for your test schedule!",
            icon: 'info',
            confirmButtonColor: '#5B7B5B'
          });
          return prev;
        }
        newSubjects = currentSubjects.filter(s => s !== subId);
      } else {
        newSubjects = [...currentSubjects, subId];
        if (!newConfigs[subId]) {
          const defaultSyllabus = getSyllabusForSubject(studentBoard, studentGrade, subId);
          newConfigs[subId] = {
            testType: 'AI Generated Paper',
            difficulty: 'Moderate',
            format: '40 Marks',
            chapter: defaultSyllabus[0]?.chapter || "",
            chapters: [defaultSyllabus[0]?.chapter || ""],
            focusType: 'Select Topics',
            topics: defaultSyllabus[0]?.topics || []
          };
        }
      }
      return { ...prev, subjects: newSubjects, subjectConfigs: newConfigs, dayAssignments: syncDayAssignments(prev.days, newSubjects, prev.dayAssignments) };
    });

    if (activeSubject === subId && formData.subjects.length > 1) {
      setActiveSubject(formData.subjects.filter(s => s !== subId)[0]);
    }
  };

  const assignSubjectToDay = (day, subId) => {
    setFormData(prev => ({ ...prev, dayAssignments: { ...prev.dayAssignments, [day]: subId } }));
  };

  const updateSubjectConfig = (field, value) => {
    setFormData(prev => ({
      ...prev,
      subjectConfigs: { ...prev.subjectConfigs, [activeSubject]: { ...prev.subjectConfigs[activeSubject], [field]: value } }
    }));
  };

  const toggleChapterSelection = (chapterName) => {
    let updatedChapters = [...(currentConfig.chapters || [])];
    const safeSyllabus = currentSyllabus || [];

    if (chapterName === 'ALL') {
      if (updatedChapters.length === safeSyllabus.length) {
        updatedChapters = [];
      } else {
        updatedChapters = safeSyllabus.map(c => c.chapter);
      }
    } else {
      if (updatedChapters.includes(chapterName)) {
        updatedChapters = updatedChapters.filter(c => c !== chapterName);
      } else {
        updatedChapters.push(chapterName);
      }
    }

    updateSubjectConfig('chapters', updatedChapters);

    const newAvailableTopics = safeSyllabus
      .filter(c => updatedChapters.includes(c.chapter))
      .flatMap(c => c.topics || []);

    const validSelectedTopics = (currentConfig.topics || []).filter(t => newAvailableTopics.includes(t));
    updateSubjectConfig('topics', validSelectedTopics);
  };

  const availableTopics = (currentSyllabus || [])
    .filter(c => (currentConfig.chapters || []).includes(c.chapter))
    .flatMap(c => c.topics || []);

  const handleNext = () => {
    if (step === 1 && (formData.days || []).length !== formData.frequency) {
      return Swal.fire({
        title: 'Select Days',
        text: `You selected ${formData.frequency} times a week, but chose ${(formData.days || []).length} day(s). Please select exactly ${formData.frequency} days.`,
        icon: 'warning',
        confirmButtonColor: '#5B7B5B'
      });
    }
    if (step === 2 && (formData.subjects || []).length === 0) {
      return Swal.fire({
        title: 'Select Subject',
        text: "🌱 Please select at least one subject to proceed!",
        icon: 'warning',
        confirmButtonColor: '#5B7B5B'
      });
    }
    if (step < 7) {
      setIsFading(true);
      setTimeout(() => { setStep(step + 1); setIsFading(false); }, 300);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setIsFading(true);
      setTimeout(() => { setStep(step - 1); setIsFading(false); }, 300);
    } else {
      navigate('/dashboard');
    }
  };

  const handlePrint = () => window.print();

  const handleDownload = () => {
    let scheduleSummary = `HeyColugo - Your Test Schedule\n==================================================\nFrequency  : ${formData.frequency} times a week\nDays       : ${(formData.days || []).join(', ')}\nTime       : ${formData.time}\n==================================================\nSUBJECT-WISE CONFIGURATIONS:\n`;
    (formData.subjects || []).forEach(sub => {
      const cfg = formData.subjectConfigs[sub] || {};
      const assignedDays = Object.entries(formData.dayAssignments || {}).filter(([_, assignedSub]) => assignedSub === sub).map(([day]) => day);
      scheduleSummary += `\n[ ${SUBJECT_META[sub]?.label || String(sub).toUpperCase()} ]\n  * Assigned Days : ${assignedDays.join(', ') || 'None'}\n  * Test Type     : ${cfg?.testType}\n  * Difficulty    : ${cfg?.difficulty}\n  * Format        : ${cfg?.format}\n  * Chapters      : ${(cfg?.chapters || []).join(', ')}\n  * Focus         : ${cfg?.focusType === 'Select Topics' ? (cfg?.topics || []).join(', ') : 'All Topics in Chapter'}\n--------------------------------------------------`;
    });
    scheduleSummary += `\nKeep believing in yourself. We're with you!`;
    const blob = new Blob([scheduleSummary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'HeyColugo_Test_Schedule.txt';
    document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url);
  };

  const renderProgressBar = () => (
    <div className="w-full max-w-5xl mx-auto hidden md:block">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-5 w-full h-[2px] bg-neutral-200 z-0"></div>
        <div className="absolute left-0 top-5 h-[2px] bg-[#5B7B5B] transition-all duration-700 z-0" style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}></div>
        {STEPS.map((s) => {
          const isActive = s.id === step;
          const isCompleted = s.id < step;
          return (
            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10 bg-[#FDFBF7] px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300 ${isActive ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white shadow-md scale-110' : isCompleted ? 'bg-[#F0F5F0] border-[#5B7B5B] text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-400'}`}>
                {isCompleted ? <Check className="w-5 h-5" /> : s.id}
              </div>
              <p className={`text-[10px] sm:text-[11px] max-w-[70px] text-center font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-400'}`}>{s.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderMobileProgressBar = () => (
    <div className="md:hidden w-full mt-2 px-2">
      <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500 mb-1.5 px-1">
        <span>Step {step} of 7</span>
        <span className="text-[#5B7B5B]">{STEPS[step - 1]?.title}</span>
      </div>
      <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
        <div className="bg-[#5B7B5B] h-1.5 rounded-full transition-all duration-500" style={{ width: `${(step / 7) * 100}%` }}></div>
      </div>
    </div>
  );

  const renderSubjectSelector = () => (
    <div className="flex items-center justify-start sm:justify-center gap-2 mb-4 sm:mb-5 bg-white p-1.5 rounded-[16px] border border-neutral-200 shadow-sm w-full sm:w-fit mx-auto overflow-x-auto sm:flex-wrap hide-scroll">
      {(formData.subjects || []).map(subId => {
        const meta = SUBJECT_META[subId] || { label: subId, icon: Target };
        const Icon = meta.icon;
        const isSelected = activeSubject === subId;
        return (
          <button key={subId} type="button" onClick={() => setActiveSubject(subId)} className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${isSelected ? 'bg-[#5B7B5B] text-white shadow-md' : 'text-neutral-600 hover:bg-neutral-100'}`}>
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />{meta.label}
          </button>
        );
      })}
    </div>
  );

  const printStyles = `
    @media print { 
      body * { visibility: hidden; } 
      #printable-summary, #printable-summary * { visibility: visible; } 
      #printable-summary { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 20px; } 
      html, body, #root, .h-screen, .overflow-hidden, .overflow-y-auto { height: auto !important; overflow: visible !important; background-color: white !important; } 
      .no-print { display: none !important; } 
      .print-header { display: flex !important; align-items: center; justify-content: space-between; border-bottom: 2px solid #e5e5e5; padding-bottom: 16px; margin-bottom: 24px; }
    }
    
    .glass-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 0 4px 10px -2px rgba(0, 0, 0, 0.03);
      transition: all 0.3s ease;
    }
    .hide-scroll::-webkit-scrollbar { display: none; }
    .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
  `;

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center gap-4 p-4">
        <div className="w-8 h-8 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[11px] sm:text-xs text-neutral-500 font-medium text-center">Checking your active schedule...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans hide-scroll flex flex-col relative">
      <style>{printStyles}</style>
      <img src="/assets/Caracters/HangingPlant.webp" alt="Decoration" className="absolute top-0 right-10 w-20 sm:w-24 pointer-events-none hidden lg:block opacity-80" />

      {/* --- HEADER --- */}
      <div className="p-3 sm:p-5 md:px-10 md:pt-8 pb-3 max-w-7xl mx-auto w-full shrink-0">
        <div className="flex items-start justify-between md:mb-6">
          <div className="flex items-center gap-2.5 sm:gap-4 w-full">
            <button onClick={() => navigate('/dashboard')} className="p-2 sm:p-2.5 border border-neutral-200 rounded-full hover:bg-neutral-100 transition-colors bg-white shadow-sm shrink-0">
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-base sm:text-xl md:text-2xl font-serif text-neutral-900 flex items-center gap-2 font-bold tracking-tight">
                {hasExistingSchedule && step === 7 ? "Your Active Schedule" : "Schedule Your Test"} <Sprout className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C9A7B]" />
              </h1>
              <p className="text-[9px] sm:text-xs md:text-sm text-neutral-500 mt-0.5 sm:mt-1 font-medium">Let's plan your test in a way that suits you best.</p>
            </div>
          </div>
        </div>
        {renderProgressBar()}
        {renderMobileProgressBar()}
      </div>

      <div className={`flex-1 max-w-5xl mx-auto w-full px-3 sm:px-6 pb-28 sm:pb-28 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>

        {/* ================= STEP 1: How often & when? ================= */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 glass-card p-4 sm:p-6 lg:p-8 rounded-[24px]">
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">1</div>
                How often and when?
              </h2>

              <div>
                <p className="text-[11px] sm:text-xs font-semibold text-neutral-800 mb-2">How many times a week? (Max 6)</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {[1, 2, 3, 4, 5, 6].map(num => {
                    const isInvalidFrequency = num < lockedDays.length;
                    return (
                      <button
                        key={num}
                        type="button"
                        disabled={isInvalidFrequency}
                        onClick={() => setFormData(prev => ({ ...prev, frequency: num }))}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] font-bold text-[10px] sm:text-xs transition-colors shadow-sm ${formData.frequency === num
                            ? 'bg-[#5B7B5B] text-white'
                            : isInvalidFrequency
                              ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed opacity-60'
                              : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]'
                          }`}
                        title={isInvalidFrequency ? `You have already completed ${lockedDays.length} tests this week` : ''}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 mt-1.5 italic">Rule: 1 paper per day. Select {formData.frequency} days below.</p>
              </div>

              <div>
                <p className="text-[11px] sm:text-xs font-semibold text-neutral-800 mb-2">
                  On which days? <span className="text-[9px] sm:text-[10px] font-normal text-[#5B7B5B]">({(formData.days || []).length} / {formData.frequency} selected)</span>
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                    const isSelected = formData.days.includes(day);
                    const isDayLocked = lockedDays.includes(day);

                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isDayLocked}
                        onClick={() => toggleDaySelection(day)}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-[12px] text-[10px] sm:text-xs font-bold transition-all relative flex items-center gap-1 shadow-sm ${isSelected
                            ? isDayLocked
                              ? 'bg-[#5B7B5B]/80 text-white cursor-not-allowed'
                              : 'bg-[#5B7B5B] text-white'
                            : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]'
                          }`}
                        title={isDayLocked ? "Test already completed on this day" : ""}
                      >
                        {day}
                        {isDayLocked && <Lock className="w-2.5 h-2.5 ml-0.5 opacity-70" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] sm:text-xs font-semibold text-neutral-800 mb-2">Preferred time</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {[{ id: 'Morning', time: '6 AM - 12 PM', icon: Sunrise }, { id: 'Afternoon', time: '12 PM - 5 PM', icon: Sun }, { id: 'Evening', time: '5 PM - 9 PM', icon: Sunset }, { id: 'Night', time: '9 PM - 12 AM', icon: Moon }].map(t => (
                    <button key={t.id} onClick={() => setFormData({ ...formData, time: t.id })} className={`flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-[16px] border-2 transition-all relative ${formData.time === t.id ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
                      {formData.time === t.id && <div className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-2.5 h-2.5" /></div>}
                      <t.icon className={`w-5 h-5 sm:w-6 sm:h-6 mb-1 sm:mb-1.5 ${formData.time === t.id ? 'text-[#5B7B5B]' : 'text-neutral-400'}`} />
                      <span className="font-semibold text-neutral-800 text-[10px] sm:text-xs">{t.id}</span>
                      <span className="text-[8px] sm:text-[9px] text-neutral-500 mt-0.5">{t.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center relative">
              <img src="/assets/Caracters/Schedulebanner.webp" alt="Mascot with Calendar" className="w-64 xl:w-72 h-auto drop-shadow-xl z-10 animate-float" />
              <div className="bg-[#F6F8F6] p-5 rounded-[24px] mt-4 text-center border border-[#5B7B5B]/20 shadow-sm w-full max-w-xs">
                <p className="font-serif text-[#4A644A] text-sm font-medium leading-relaxed">"A well-planned test today builds a stronger tomorrow."</p>
                <Sprout className="w-4 h-4 text-[#7C9A7B] mx-auto mt-2" />
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: Subjects ================= */}
        {step === 2 && (
          <div className="max-w-3xl mx-auto flex flex-col gap-4 sm:gap-6 glass-card p-4 sm:p-6 lg:p-8 rounded-[24px]">
            <div>
              <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">2</div>
                Select Test Subjects
              </h2>

              <div className="flex items-start bg-[#F0F5F0] p-3 sm:p-4 rounded-[16px] border border-[#7C9A7B]/30 mt-3 shadow-sm">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#5B7B5B] mt-0.5 fill-[#5B7B5B] mr-2" />
                <p className="text-[10px] sm:text-[11px] text-[#4A644A] font-medium leading-relaxed">
                  We have pre-selected your focus subjects. We encourage selecting at least two subjects for a balanced routine!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
              {(availableSubjectsList || []).map(subId => {
                const meta = SUBJECT_META[subId] || { label: subId, icon: Shapes };
                const isSelected = (formData.subjects || []).includes(subId);
                const isOnboardingFocus = (onboardingFocusSubjects || []).includes(subId);
                const isSubjectLocked = lockedDays.some(day => formData.dayAssignments[day] === subId);

                return (
                  <button 
                    key={subId} 
                    type="button" 
                    onClick={() => {
                      if (isSubjectLocked) {
                        Swal.fire({title: 'Locked', text: 'You cannot remove this subject. You have already completed a test for it this week!', icon: 'error', confirmButtonColor: '#5B7B5B'});
                        return;
                      }
                      toggleSubjectSelection(subId);
                    }} 
                    className={`flex items-center justify-between p-2.5 sm:p-3 rounded-[16px] border-2 transition-all relative text-left ${
                      isSelected 
                        ? isSubjectLocked 
                          ? 'border-neutral-300 bg-neutral-50 shadow-sm cursor-not-allowed opacity-80' 
                          : 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' 
                        : 'border-neutral-200 bg-white hover:border-[#7C9A7B]/60 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`p-1.5 sm:p-2 rounded-[10px] ${isSelected ? (isSubjectLocked ? 'bg-neutral-200 text-neutral-500' : 'bg-white shadow-sm text-[#5B7B5B]') : 'bg-neutral-100 text-neutral-500'}`}>
                        <meta.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-neutral-800 text-[10px] sm:text-xs block leading-tight">
                          {meta.label}
                        </span>
                        {isSubjectLocked ? (
                          <span className="text-[8px] sm:text-[9px] text-neutral-500 font-bold tracking-wide uppercase flex items-center gap-1 mt-0.5">
                            <Lock className="w-2 h-2" /> In Progress
                          </span>
                        ) : isOnboardingFocus ? (
                          <span className="text-[8px] sm:text-[9px] text-[#5B7B5B] font-bold tracking-wide uppercase flex items-center gap-1 mt-0.5">⭐ Focus</span>
                        ) : (
                          <span className="text-[8px] sm:text-[9px] text-neutral-400 font-medium tracking-wide uppercase block mt-0.5">Grade Option</span>
                        )}
                      </div>
                    </div>
                    <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      isSelected 
                        ? isSubjectLocked
                          ? 'bg-neutral-400 border-neutral-400 text-white' 
                          : 'bg-[#5B7B5B] border-[#5B7B5B] text-white' 
                        : 'border-neutral-300 bg-transparent'
                    }`}>
                      {isSelected && <Check className="w-2.5 h-2.5 sm:w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-neutral-200">
              <h3 className="text-sm sm:text-base font-serif text-neutral-900 mb-1">Assign Test Days</h3>
              <p className="text-[9px] sm:text-[10px] text-neutral-500 mb-3">Assign your {(formData.days || []).length} test day(s) to your checked subjects.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {(formData.days || []).map(day => {
                  const isDayLocked = lockedDays.includes(day);

                  return (
                    <div key={day} className={`flex flex-col sm:flex-row sm:items-center justify-between p-2.5 sm:p-3 rounded-[16px] border shadow-sm gap-2 sm:gap-0 ${isDayLocked ? 'bg-neutral-50 border-neutral-200 opacity-80' : 'bg-white border-neutral-200'}`}>
                      <div className="flex items-center gap-2 font-bold text-neutral-800 text-xs sm:text-sm">
                        <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-[10px] flex items-center justify-center font-bold text-[9px] sm:text-[10px] ${isDayLocked ? 'bg-neutral-200 text-neutral-500' : 'bg-[#F0F5F0] text-[#5B7B5B]'}`}>{day}</span>
                        <span className={`text-[10px] sm:text-xs ${isDayLocked ? 'text-neutral-500' : ''}`}>Test Day</span>
                        {isDayLocked && <Lock className="w-3 h-3 text-neutral-400 ml-0.5" />}
                      </div>
                      <div className="flex flex-wrap gap-1 justify-start sm:justify-end pl-8 sm:pl-0">
                        {(formData.subjects || []).map(subId => {
                          const isAssigned = formData.dayAssignments[day] === subId;
                          return (
                            <button 
                              key={subId} 
                              type="button" 
                              disabled={isDayLocked} 
                              onClick={() => assignSubjectToDay(day, subId)} 
                              className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-bold transition-all ${
                                isAssigned 
                                  ? isDayLocked 
                                    ? 'bg-neutral-300 text-neutral-600 cursor-not-allowed' 
                                    : 'bg-[#5B7B5B] text-white shadow-sm' 
                                  : isDayLocked
                                    ? 'bg-transparent text-neutral-300 cursor-not-allowed line-through decoration-1' 
                                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200' 
                              }`}
                            >
                              {SUBJECT_META[subId]?.label || subId}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: Test Type ================= */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4 glass-card p-4 sm:p-6 rounded-[24px]">
            <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">3</div>
              Choose Test Type
            </h2>
            <p className="text-[10px] sm:text-xs text-neutral-500 sm:text-center -mt-1 sm:-mt-2 mb-1">Configure independently for each subject:</p>
            {renderSubjectSelector()}
            
            <div className="flex flex-col gap-2.5 sm:gap-3 mt-1">
              {[{ id: 'Previous Papers', desc: 'Solve real past exam papers.', icon: FileText }, { id: 'Sample Papers', desc: 'Practice high-quality samples.', icon: Copy }, { id: 'AI Generated Paper', desc: 'Get a fresh AI generated test.', icon: Cpu }, { id: 'Improvement Test', desc: 'Focus on your weak areas.', icon: TrendingUp }].map(type => (
                <button key={type.id} onClick={() => updateSubjectConfig('testType', type.id)} className={`flex items-center justify-between p-3 sm:p-4 rounded-[16px] border-2 transition-all text-left shadow-sm ${currentConfig.testType === type.id ? 'border-[#5B7B5B] bg-[#F9FBF9]' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 sm:p-2.5 rounded-[12px] ${currentConfig.testType === type.id ? 'bg-white shadow-sm text-[#5B7B5B]' : 'bg-neutral-50 text-neutral-400'}`}><type.icon className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                    <div><h4 className="font-semibold text-neutral-800 text-xs sm:text-sm">{type.id}</h4><p className="text-[9px] sm:text-[10px] text-neutral-500 mt-0.5">{type.desc}</p></div>
                  </div>
                  {currentConfig.testType === type.id && <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center shrink-0"><Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" /></div>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 4: Difficulty ================= */}
        {step === 4 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4 glass-card p-4 sm:p-6 rounded-[24px]">
            <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">4</div>
              Choose Difficulty
            </h2>
            {renderSubjectSelector()}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1">
              {[{ id: 'Easy', desc: 'Build your basics', icon: Sparkles, color: 'text-green-500' }, { id: 'Moderate', desc: 'Strengthen understanding', icon: Pickaxe, color: 'text-amber-500' }, { id: 'High', desc: 'Challenge yourself', icon: Mountain, color: 'text-red-500' }].map(diff => (
                <button key={diff.id} onClick={() => updateSubjectConfig('difficulty', diff.id)} className={`flex sm:flex-col items-center sm:text-center p-3 sm:p-5 rounded-[20px] border-2 transition-all relative gap-3 sm:gap-0 shadow-sm ${currentConfig.difficulty === diff.id ? 'border-[#5B7B5B] bg-[#F9FBF9] sm:-translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
                  {currentConfig.difficulty === diff.id && <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-4 h-4 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-2.5 h-2.5" /></div>}
                  <diff.icon className={`w-6 h-6 sm:w-10 sm:h-10 sm:mb-3 shrink-0 ${diff.color}`} />
                  <div className="text-left sm:text-center">
                    <h4 className="font-semibold text-neutral-900 text-xs sm:text-sm mb-0.5">{diff.id}</h4>
                    <p className="text-[9px] sm:text-[10px] text-neutral-500 sm:px-1 leading-relaxed">{diff.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 5: Format ================= */}
        {step === 5 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4 glass-card p-4 sm:p-6 rounded-[24px]">
            <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">5</div>
              Choose Test Format
            </h2>
            {renderSubjectSelector()}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 mt-1">
              {['20 Marks', '40 Marks', '50 Marks', '80 Marks', 'MCQ Based Test\n(Multiple Choice Questions)'].map(format => (
                <button key={format} onClick={() => updateSubjectConfig('format', format)} className={`flex items-center justify-center p-3 sm:p-5 rounded-[16px] border-2 transition-all relative whitespace-pre-wrap text-center shadow-sm ${format.includes('MCQ') ? 'col-span-2 md:col-span-2' : ''} ${currentConfig.format === format ? 'border-[#5B7B5B] bg-[#F9FBF9]' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}>
                  {currentConfig.format === format && <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-2.5 h-2.5" /></div>}
                  <span className="font-semibold text-neutral-700 text-xs sm:text-sm leading-relaxed">{format}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 6: Focus ================= */}
        {step === 6 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-4 glass-card p-4 sm:p-6 rounded-[24px]">
            <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold">6</div>
              Focus on What Matters
            </h2>
            {renderSubjectSelector()}

            <div className="bg-white p-3 sm:p-5 rounded-[20px] border border-neutral-100 shadow-sm space-y-4 sm:space-y-5 mt-1">

              {/* MULTI-SELECT CHAPTER DROPDOWN */}
              <div>
                <label className="text-[9px] sm:text-[10px] font-semibold text-neutral-500 uppercase tracking-wide mb-1.5 block">
                  Select Chapter(s) ({SUBJECT_META[activeSubject]?.label || activeSubject})
                </label>
                <div className="relative">
                  <div
                    onClick={() => setIsChapterDropdownOpen(!isChapterDropdownOpen)}
                    className="w-full bg-[#FDFBF7] border border-neutral-200 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 text-[10px] sm:text-xs font-medium text-neutral-800 cursor-pointer flex justify-between items-center hover:border-[#5B7B5B] transition-colors shadow-sm"
                  >
                    <span className="truncate pr-4">
                      {!(currentConfig.chapters && currentConfig.chapters.length)
                        ? "Select Chapters..."
                        : currentConfig.chapters.length === (currentSyllabus || []).length
                          ? "All Chapters Selected"
                          : `${currentConfig.chapters.length} Chapter(s) Selected`}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400 transition-transform ${isChapterDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>

                  {isChapterDropdownOpen && (
                    <div className="absolute z-20 w-full mt-1.5 bg-white border border-neutral-200 rounded-[16px] shadow-xl max-h-56 overflow-y-auto hide-scroll">
                      <label className="flex items-center gap-2.5 px-3 py-2.5 sm:px-4 sm:py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-100 sticky top-0 bg-white z-10">
                        <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[4px] border flex items-center justify-center transition-colors ${currentConfig.chapters?.length === (currentSyllabus || []).length ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white'}`}>
                          {currentConfig.chapters?.length === (currentSyllabus || []).length && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <span className="text-[10px] sm:text-xs font-bold text-neutral-900">All Chapters</span>
                        <input type="checkbox" className="hidden" checked={currentConfig.chapters?.length === (currentSyllabus || []).length} onChange={() => toggleChapterSelection('ALL')} />
                      </label>

                      {(currentSyllabus || []).map(c => (
                        <label key={c.chapter} className="flex items-start sm:items-center gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 hover:bg-neutral-50 cursor-pointer border-b border-neutral-50 last:border-0">
                          <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors ${(currentConfig.chapters || []).includes(c.chapter) ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white'}`}>
                            {(currentConfig.chapters || []).includes(c.chapter) && <Check className="w-2.5 h-2.5" />}
                          </div>
                          <span className="text-[10px] sm:text-xs text-neutral-700 leading-tight">{c.chapter}</span>
                          <input type="checkbox" className="hidden" checked={(currentConfig.chapters || []).includes(c.chapter)} onChange={() => toggleChapterSelection(c.chapter)} />
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* FOCUS TYPE (Full vs Specific Topics) */}
              {(currentConfig.chapters?.length > 0) && (
                <>
                  <div>
                    <label className="text-[9px] sm:text-[10px] font-semibold text-neutral-500 uppercase tracking-wide mb-1.5 block">What would you like to focus on?</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[{ id: 'Full Chapter', desc: 'All topics from selected' }, { id: 'Select Topics', desc: 'Choose specific topics' }].map(ft => (
                        <button
                          key={ft.id}
                          onClick={() => updateSubjectConfig('focusType', ft.id)}
                          className={`flex flex-col p-2.5 sm:p-3 rounded-[16px] border-2 transition-all text-left shadow-sm ${currentConfig.focusType === ft.id ? 'border-[#5B7B5B] bg-[#F9FBF9]' : 'border-neutral-100 bg-transparent hover:border-neutral-200'}`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${currentConfig.focusType === ft.id ? 'border-[#5B7B5B]' : 'border-neutral-300'}`}>
                              {currentConfig.focusType === ft.id && <div className="w-1.5 h-1.5 bg-[#5B7B5B] rounded-full"></div>}
                            </div>
                            <span className="font-bold text-neutral-800 text-[10px] sm:text-xs">{ft.id}</span>
                          </div>
                          <span className="text-[9px] text-neutral-500 pl-5.5">{ft.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* DYNAMIC TOPICS LIST */}
                  <div className={`transition-all duration-300 overflow-hidden ${currentConfig.focusType === 'Select Topics' ? 'max-h-[300px] opacity-100 overflow-y-auto hide-scroll border-t border-neutral-100 pt-3' : 'max-h-0 opacity-0'}`}>
                    <label className="text-[9px] sm:text-[10px] font-semibold text-neutral-500 uppercase tracking-wide mb-2 block">Select Specific Topics</label>
                    <div className="space-y-1.5 sm:space-y-2">
                      {(availableTopics || []).map(topic => (
                        <label key={topic} className="flex items-start sm:items-center gap-2.5 cursor-pointer group py-1">
                          <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors ${(currentConfig.topics || []).includes(topic) ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white group-hover:border-[#7C9A7B]'}`}>
                            {(currentConfig.topics || []).includes(topic) && <Check className="w-2.5 h-2.5" />}
                          </div>
                          <span className={`text-[10px] sm:text-xs leading-tight ${(currentConfig.topics || []).includes(topic) ? 'text-neutral-900 font-bold' : 'text-neutral-600'}`}>{topic}</span>
                          <input
                            type="checkbox"
                            className="hidden"
                            onChange={() => {
                              const updatedTopics = (currentConfig.topics || []).includes(topic)
                                ? currentConfig.topics.filter(t => t !== topic)
                                : [...(currentConfig.topics || []), topic];
                              updateSubjectConfig('topics', updatedTopics);
                            }}
                          />
                        </label>
                      ))}
                      {(availableTopics || []).length === 0 && (
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 italic">No topics available for the selected chapters.</p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ================= STEP 7: Review & Schedule ================= */}
        {step === 7 && (
          <div className="max-w-4xl mx-auto flex flex-col gap-4 sm:gap-6 relative">
            
            {/* The Print Wrapper */}
            <div id="printable-summary" className="flex flex-col gap-4 sm:gap-6 bg-transparent print:bg-white print:p-8">
              
              {/* PRINT ONLY HEADER */}
              <div className="hidden print:flex items-center gap-4 mb-4 border-b-2 border-neutral-200 pb-4">
                <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo" className="w-12 h-12 object-contain" />
                <div>
                  <h1 className="text-2xl font-serif font-bold text-[#5B7B5B] leading-tight">HeyColugo Test Schedule</h1>
                  <p className="text-xs text-neutral-500 font-bold uppercase tracking-wider mt-1">Study The Natural Way</p>
                </div>
              </div>

              {/* Normal Header (hidden on print) */}
              <div className="no-print">
                <h2 className="text-base sm:text-lg font-serif text-neutral-900 flex items-center gap-2 sm:gap-3 tracking-tight">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0">7</div>
                  {hasExistingSchedule ? "Your Active Schedule" : "Review & Schedule"}
                </h2>
                <p className="text-[10px] sm:text-xs text-neutral-500 mt-1">
                  {hasExistingSchedule ? "Here is your current test routine. Edit below if needed." : "Review your configurations and confirm your schedule."}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                
                {/* Left Side: Summary Cards */}
                <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                 <div className="glass-card p-3 sm:p-5 rounded-[20px] sm:rounded-[24px] shadow-sm space-y-3">
                    {/* --- HEADER --- */}
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                      <h3 className="text-[10px] sm:text-[11px] font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#5B7B5B]" /> Weekly Overview
                      </h3>
                      <button onClick={() => setStep(1)} className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-neutral-100 hover:bg-[#5B7B5B] hover:text-white rounded-lg text-[9px] sm:text-[10px] font-bold text-neutral-600 transition-colors flex items-center gap-1 no-print">
                        <Pencil className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> 
                        <span className="hidden sm:inline">Edit Schedule</span>
                        <span className="sm:hidden">Edit</span>
                      </button>
                    </div>

                    {/* --- 3-COLUMN COMPACT SINGLE ROW --- */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                      
                      {/* Frequency */}
                      <div className="bg-[#FAF8F3] border border-neutral-100/50 p-2 sm:p-3 rounded-[12px] sm:rounded-[16px] flex flex-col justify-center items-center shadow-sm hover:shadow-md transition-shadow">
                        <span className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest mb-0.5 sm:mb-1">Freq</span>
                        <span className="text-[10px] sm:text-xs font-bold text-neutral-800 leading-tight truncate px-0.5 w-full">
                          {formData.frequency}x <span className=" sm:inline">/ wk</span>
                        </span>
                      </div>
                      
                      {/* Test Days */}
                      <div className="bg-[#FAF8F3] border border-neutral-100/50 p-2 sm:p-3 rounded-[12px] sm:rounded-[16px] flex flex-col justify-center items-center shadow-sm hover:shadow-md transition-shadow">
                        <span className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest mb-0.5 sm:mb-1">Test Days</span>
                        <span className="text-[10px] sm:text-xs font-bold text-[#5B7B5B] leading-tight truncate w-full px-1">
                          {(formData.days || []).join(', ')}
                        </span>
                      </div>
                      
                      {/* Time Slot */}
                      <div className="bg-[#FAF8F3] border border-neutral-100/50 p-2 sm:p-3 rounded-[12px] sm:rounded-[16px] flex flex-col justify-center items-center shadow-sm hover:shadow-md transition-shadow">
                        <span className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest mb-0.5 sm:mb-1">Time Slot</span>
                        <span className="text-[10px] sm:text-xs font-bold text-neutral-800 leading-tight truncate w-full px-1">
                          {formData.time}
                        </span>
                      </div>

                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-[10px] sm:text-[11px] font-bold text-neutral-800 uppercase tracking-wider pl-1">
                      Subject-Wise Plans ({(formData.subjects || []).length})
                    </h3>
                  
                    {(formData.subjects || []).map(subId => {
                      const cfg = formData.subjectConfigs[subId] || {};
                      const meta = SUBJECT_META[subId] || { label: subId, icon: Target };
                      const assignedDays = Object.entries(formData.dayAssignments || {}).filter(([_, assignedSub]) => assignedSub === subId).map(([day]) => day);
                      const isConfigLocked = assignedDays.some(d => lockedDays.includes(d));

                      return (
                        <div key={subId} className={`bg-white p-3 sm:p-4 rounded-[20px] border shadow-sm space-y-3 relative overflow-hidden transition-colors ${isConfigLocked ? 'border-neutral-200 bg-neutral-50/50' : 'border-neutral-100 hover:border-[#5B7B5B]/30 glass-card'}`}>
                          <div className={`absolute top-0 left-0 w-1 sm:w-1.5 h-full ${isConfigLocked ? 'bg-neutral-300' : 'bg-[#5B7B5B]'}`}></div>

                          <div className="flex flex-wrap items-center justify-between border-b border-neutral-100 pb-2.5 gap-2">
                            <div className="flex items-center gap-2 sm:gap-2.5 font-bold text-neutral-900 text-xs sm:text-sm">
                              <div className={`p-1.5 rounded-lg ${isConfigLocked ? 'bg-neutral-100 text-neutral-400' : 'bg-[#F0F5F0] text-[#5B7B5B]'}`}>
                                <meta.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </div>
                              <span className={isConfigLocked ? 'text-neutral-500' : ''}>{meta.label}</span>
                              {isConfigLocked && <span className="text-[8px] bg-neutral-200 text-neutral-600 px-1.5 py-0.5 rounded-full ml-1">In Progress</span>}
                            </div>

                            {isConfigLocked ? (
                              <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-neutral-100 text-neutral-400 flex items-center gap-1 cursor-not-allowed">
                                {cfg.format ? cfg.format.split('\n')[0] : "⚠️ Format Missing"} <Lock className="w-2.5 h-2.5" />
                              </span>
                            ) : inlineEdit.subId === subId && inlineEdit.field === 'format' ? (
                              <select
                                autoFocus
                                value={cfg.format || ''}
                                onChange={(e) => handleInlineUpdate(subId, 'format', e.target.value)}
                                onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
                                className="text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full border border-[#5B7B5B] outline-none text-[#5B7B5B] bg-white cursor-pointer"
                              >
                                <option value="20 Marks">20 Marks</option>
                                <option value="40 Marks">40 Marks</option>
                                <option value="50 Marks">50 Marks</option>
                                <option value="80 Marks">80 Marks</option>
                                <option value="MCQ Based Test\n(Multiple Choice Questions)">MCQ Based Test</option>
                              </select>
                            ) : (
                              <button
                                onClick={() => setInlineEdit({ subId, field: 'format' })}
                                className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold flex items-center gap-1 hover:opacity-80 transition-opacity cursor-pointer group ${cfg.format ? 'bg-[#F0F5F0] text-[#5B7B5B]' : 'bg-red-50 text-red-500'}`}
                              >
                                {cfg.format ? cfg.format.split('\n')[0] : "⚠️ Format Missing"} <Pencil className="w-2 h-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            )}
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs mt-2">
                            <span className="text-neutral-400 font-semibold uppercase text-[9px]">Assigned Days:</span>
                            <div className="flex flex-wrap gap-1">
                              {assignedDays.length > 0 ? assignedDays.map(d => {
                                const isDayLocked = lockedDays.includes(d);

                                if (isDayLocked) {
                                  return (
                                    <span key={d} className="px-1.5 py-0.5 bg-neutral-100 text-neutral-400 font-bold rounded text-[9px] sm:text-[10px] flex items-center gap-1 cursor-not-allowed">
                                      {d} <Lock className="w-2.5 h-2.5" />
                                    </span>
                                  );
                                }

                                if (inlineEdit.subId === subId && inlineEdit.field === 'day' && inlineEdit.oldDay === d) {
                                  return (
                                    <select
                                      key={d}
                                      autoFocus
                                      value={d}
                                      onChange={(e) => handleDaySwap(subId, d, e.target.value)}
                                      onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
                                      className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-[#5B7B5B] text-[#5B7B5B] outline-none cursor-pointer"
                                    >
                                      {ALL_DAYS.map(availableDay => {
                                        const cannotSwapTo = lockedDays.includes(availableDay);
                                        return (
                                          <option key={availableDay} value={availableDay} disabled={cannotSwapTo}>
                                            {availableDay} {cannotSwapTo ? '(Locked)' : ''}
                                          </option>
                                        );
                                      })}
                                    </select>
                                  );
                                }

                                return (
                                  <span
                                    key={d}
                                    onClick={() => setInlineEdit({ subId, field: 'day', oldDay: d })}
                                    className="px-1.5 py-0.5 bg-[#5B7B5B]/10 text-[#5B7B5B] font-bold rounded text-[9px] sm:text-[10px] cursor-pointer hover:bg-[#5B7B5B]/20 flex items-center gap-1 group transition-colors"
                                  >
                                    {d} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </span>
                                );
                              }) : (
                                <span className="text-neutral-500 italic text-[9px] sm:text-[10px]">No specific day</span>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between sm:block bg-neutral-50 sm:bg-transparent p-1.5 sm:p-0 rounded-lg sm:rounded-none group">
                              <span className="text-neutral-400 block text-[9px] uppercase font-semibold">Test Type</span>
                              {isConfigLocked ? (
                                <span className="font-bold flex items-center justify-between sm:justify-start gap-1.5 text-neutral-400 text-[10px] sm:text-[11px] cursor-not-allowed">
                                  {cfg.testType || "⚠️ Missing"} <Lock className="w-2 h-2" />
                                </span>
                              ) : inlineEdit.subId === subId && inlineEdit.field === 'testType' ? (
                                <select
                                  autoFocus
                                  value={cfg.testType || ''}
                                  onChange={(e) => handleInlineUpdate(subId, 'testType', e.target.value)}
                                  onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
                                  className="mt-0.5 text-[9px] sm:text-[10px] font-bold p-1 border border-[#5B7B5B] rounded bg-white w-auto outline-none cursor-pointer text-[#5B7B5B]"
                                >
                                  <option value="Previous Papers">Previous Papers</option>
                                  <option value="Sample Papers">Sample Papers</option>
                                  <option value="AI Generated Paper">AI Generated Paper</option>
                                  <option value="Improvement Test">Improvement Test</option>
                                </select>
                              ) : (
                                <span
                                  onClick={() => setInlineEdit({ subId, field: 'testType' })}
                                  className={`font-bold flex items-center justify-between sm:justify-start gap-1.5 cursor-pointer hover:text-[#5B7B5B] transition-colors text-[10px] sm:text-[11px] ${cfg.testType ? 'text-neutral-800' : 'text-red-500'}`}
                                >
                                  {cfg.testType || "⚠️ Missing"} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 text-[#5B7B5B] transition-opacity" />
                                </span>
                              )}
                            </div>

                            <div className="flex justify-between sm:block bg-neutral-50 sm:bg-transparent p-1.5 sm:p-0 rounded-lg sm:rounded-none group">
                              <span className="text-neutral-400 block text-[9px] uppercase font-semibold">Difficulty</span>
                              {isConfigLocked ? (
                                <span className="font-bold flex items-center justify-between sm:justify-start gap-1.5 text-neutral-400 text-[10px] sm:text-[11px] cursor-not-allowed">
                                  {cfg.difficulty || "⚠️ Missing"} <Lock className="w-2 h-2" />
                                </span>
                              ) : inlineEdit.subId === subId && inlineEdit.field === 'difficulty' ? (
                                <select
                                  autoFocus
                                  value={cfg.difficulty || ''}
                                  onChange={(e) => handleInlineUpdate(subId, 'difficulty', e.target.value)}
                                  onBlur={() => setInlineEdit({ subId: null, field: null, oldDay: null })}
                                  className="mt-0.5 text-[9px] sm:text-[10px] font-bold p-1 border border-[#5B7B5B] rounded bg-white w-auto outline-none cursor-pointer text-[#5B7B5B]"
                                >
                                  <option value="Easy">Easy</option>
                                  <option value="Moderate">Moderate</option>
                                  <option value="High">High</option>
                                </select>
                              ) : (
                                <span
                                  onClick={() => setInlineEdit({ subId, field: 'difficulty' })}
                                  className={`font-bold flex items-center justify-between sm:justify-start gap-1.5 cursor-pointer hover:text-[#5B7B5B] transition-colors text-[10px] sm:text-[11px] ${cfg.difficulty ? 'text-neutral-800' : 'text-red-500'}`}
                                >
                                  {cfg.difficulty || "⚠️ Missing"} <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 text-[#5B7B5B] transition-opacity" />
                                </span>
                              )}
                            </div>
                          </div>

                          <div className={`p-2.5 rounded-[16px] text-xs relative group mt-2 ${isConfigLocked ? 'bg-neutral-100/50' : 'bg-[#FAF8F3]'}`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-neutral-400 block text-[9px] uppercase font-bold mb-0.5">
                                  Focus {cfg.chapters?.length > 1 ? 'Chapters' : 'Chapter'}
                                </span>
                                <span className={`font-bold block text-[10px] sm:text-[11px] mb-1 ${isConfigLocked ? 'text-neutral-500' : cfg.chapters?.length > 0 || cfg.chapter ? 'text-neutral-800' : 'text-red-500'}`}>
                                  {cfg.chapters?.length > 0 ? cfg.chapters.join(', ') : (cfg.chapter || "⚠️ Chapter Missing")}
                                </span>
                              </div>
                              {!isConfigLocked && (
                                <button
                                  onClick={() => { setActiveSubject(subId); setStep(6); }}
                                  className="p-1 bg-white rounded shadow-sm text-neutral-400 hover:text-[#5B7B5B] transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  <Pencil className="w-2.5 h-2.5" />
                                </button>
                              )}
                              {isConfigLocked && <Lock className="w-3 h-3 text-neutral-400 mt-1" />}
                            </div>

                            {cfg.focusType === 'Select Topics' ? (
                              <span className={`text-[9px] sm:text-[10px] leading-snug block mt-0.5 ${isConfigLocked ? 'text-neutral-400' : 'text-neutral-500'}`}>
                                <strong className={isConfigLocked ? 'text-neutral-500' : 'text-neutral-700'}>Topics:</strong>{' '}
                                {cfg.topics?.length > 0 ? cfg.topics.join(', ') : <span className="text-red-500">⚠️ None Selected</span>}
                              </span>
                            ) : (
                              <span className={`font-bold text-[9px] sm:text-[10px] mt-0.5 block ${isConfigLocked ? 'text-neutral-400' : 'text-[#5B7B5B]'}`}>
                                Full Chapter Assessment
                              </span>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side: Graphic & Final Submit */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4 sm:gap-6 lg:sticky lg:top-6 mt-2 lg:mt-0 no-print">
                  <div className="bg-[#F9FBF9] w-full rounded-[32px] p-5 sm:p-8 border border-[#5B7B5B]/20 flex flex-col items-center text-center relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 right-0 w-20 h-20 sm:w-28 sm:h-28 bg-white rounded-bl-[80px] sm:rounded-bl-[100px] opacity-40 mix-blend-overlay"></div>
                    <img src="/assets/Caracters/ScheduleFinish.webp" alt="Success Mascot" className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-lg mb-3 sm:mb-5 animate-float" />
                    <h3 className="text-lg sm:text-2xl font-serif text-[#4A644A] mb-1.5 font-bold">
                      {hasExistingSchedule ? "Schedule Active!" : "You're all set!"}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-neutral-600 font-medium leading-relaxed">Your customized test routine is ready. Stay consistent and keep growing!</p>
                  </div>

                  <div className="w-full flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
                    <button onClick={handleBack} className="w-full sm:w-auto px-5 py-2.5 sm:py-3.5 rounded-[14px] border border-neutral-200 text-neutral-600 font-bold hover:bg-neutral-50 transition-colors text-[11px] sm:text-xs text-center">
                      Back
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          const token = localStorage.getItem('token');
                          await fetch(`${API_BASE_URL}/api/tests/schedule`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                            body: JSON.stringify(formData)
                          });
                        } catch (err) { console.error("Backend schedule sync error:", err); }

                        Swal.fire({
                          title: hasExistingSchedule ? 'Schedule Updated! ✅' : 'Officially Scheduled! 🎉',
                          text: 'Your customized test routine is locked in.',
                          icon: 'success',
                          confirmButtonColor: '#5B7B5B'
                        }).then(() => navigate('/dashboard'));
                      }}
                      className="w-full sm:flex-1 bg-[#4A644A] text-white py-2.5 sm:py-3.5 rounded-[14px] font-bold hover:bg-[#3A503A] transition-colors shadow-md flex items-center justify-center gap-2 text-[11px] sm:text-xs"
                    >
                      <Calendar className="w-4 h-4" /> {hasExistingSchedule ? "Update Schedule" : "Schedule Test"}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- FIXED BOTTOM NAVIGATION ON MOBILE (Continues/Back) --- */}
      {step < 7 && (
        <div className="fixed bottom-[80px] md:bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-neutral-100 p-2 sm:p-4 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <button onClick={handleBack} className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-[12px] font-bold transition-colors text-[10px] sm:text-xs ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-neutral-500 hover:bg-neutral-100'}`}>
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back
            </button>
            <div className="hidden md:flex items-center gap-2">
              {STEPS.map(s => <div key={s.id} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${s.id === step ? 'w-5 bg-[#5B7B5B]' : 'bg-neutral-200'}`}></div>)}
            </div>
            <button onClick={handleNext} className="flex items-center gap-1 sm:gap-1.5 bg-[#5B7B5B] text-white px-5 sm:px-8 py-2 sm:py-2.5 rounded-[12px] font-bold hover:bg-[#4A644A] transition-all shadow-md group text-[10px] sm:text-xs">
              Continue <ChevronDown className="w-3.5 h-3.5 -rotate-90 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* Step 7 Footer */}
      {step === 7 && (
        <div className="w-full bg-[#FAF8F3] border-t border-[#7C9A7B]/20 py-3 sm:py-4 px-4 sm:px-6 mt-6 shrink-0 mb-[70px] sm:mb-0 no-print">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 sm:gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="p-1 sm:p-1.5 bg-white rounded-lg border border-[#7C9A7B]/30"><img src="/assets/Caracters/ColugoBadge.webp" alt="HeyColugo Bookmark" className="w-10 h-10 sm:w-14 sm:h-14 object-contain mx-auto group-hover:scale-110 transition-transform opacity-80" /></div>
              <div><p className="font-bold text-[10px] sm:text-xs text-neutral-800">HeyColugo Bookmark</p><p className="text-[8px] sm:text-[10px] text-neutral-500 font-medium">Your trust. Our promise.</p></div>
            </div>
            <p className="text-[9px] sm:text-[10px] font-bold text-center text-[#5B7B5B] leading-relaxed w-full md:w-auto">Every test you take is a step forward.<br className="hidden sm:block" /> Keep believing. We're with you!</p>
            <div className="flex items-center gap-2 no-print w-full md:w-auto justify-center">
              <button onClick={handleDownload} className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-white border border-neutral-200 rounded-[10px] text-[9px] sm:text-[10px] font-bold text-neutral-600 hover:bg-neutral-50 transition-colors shadow-sm"><Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Download</button>
              <button onClick={handlePrint} className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-white border border-neutral-200 rounded-[10px] text-[9px] sm:text-[10px] font-bold text-neutral-600 hover:bg-neutral-50 transition-colors shadow-sm"><Printer className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Print</button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}