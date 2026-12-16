// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Swal from 'sweetalert2';
// import {
//   Heart, BookOpen, Zap, Target, Smile, Plus, Calendar, BarChart2, Clock, 
//   Trophy, ChevronLeft, ChevronRight, ArrowRight, Compass, Brain, CalendarCheck, 
//   Leaf, Shield, Link, Book, Star, Microscope, Pi, BookOpenText, Landmark, 
//   FlaskConical, Atom, Shapes, Globe, User, Award, ArrowUpRight, Quote,Sprout,
//   Users, Sparkles // 🌟 Added for Empty State
// } from 'lucide-react';
// import { useOutletContext } from 'react-router-dom';

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// const SUBJECT_META = {
//   science: { label: "Science", icon: Microscope },
//   maths: { label: "Mathematics", icon: Pi },
//   english: { label: "English", icon: BookOpenText },
//   social: { label: "Social Science", icon: Globe },
//   physics: { label: "Physics", icon: Atom },
//   chemistry: { label: "Chemistry", icon: FlaskConical },
//   biology: { label: "Biology", icon: Leaf },
//   history: { label: "History", icon: Landmark },
//   other_sub: { label: "Other", icon: Shapes }
// };
// // 1. Add this constant outside your component (near SUBJECT_META)
// const AVAILABLE_LINK_BADGES = [
//   { id: 'kept_going', title: 'Kept Going\nBadge', flatTitle: 'Kept Going Badge', desc: 'For never giving up this week.', icon: Award, bg: 'bg-orange-50', border: 'border-orange-100/80', text: 'text-orange-500', badgeBg: 'bg-orange-100 text-orange-600' },
//   { id: 'consistency', title: 'Consistency\nStar', flatTitle: 'Consistency Star', desc: 'For studying consistently.', icon: Star, bg: 'bg-blue-50', border: 'border-blue-100/80', text: 'text-blue-500 fill-blue-100', badgeBg: 'bg-blue-100 text-blue-600' },
//   { id: 'practice', title: 'Practice\nChampion', flatTitle: 'Practice Champion', desc: 'Great effort in solving questions!', icon: Trophy, bg: 'bg-purple-50', border: 'border-purple-100/80', text: 'text-purple-500', badgeBg: 'bg-purple-100 text-purple-600' },
//   { id: 'curiosity', title: 'Curiosity\nBadge', flatTitle: 'Curiosity Badge', desc: 'For asking smart questions.', icon: Leaf, bg: 'bg-emerald-50', border: 'border-emerald-100/80', text: 'text-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-600' },
//   { id: 'focus', title: 'Super Focus\nHero', flatTitle: 'Super Focus Hero', desc: 'For distraction-free study sessions.', icon: Zap, bg: 'bg-amber-50', border: 'border-amber-100/80', text: 'text-amber-500 fill-amber-100', badgeBg: 'bg-amber-100 text-amber-600' },
//   { id: 'positivity', title: 'Positive\nMindset', flatTitle: 'Positive Mindset', desc: 'For staying calm and cheerful!', icon: Smile, bg: 'bg-rose-50', border: 'border-rose-100/80', text: 'text-rose-500', badgeBg: 'bg-rose-100 text-rose-600' }
// ];

// const PLANT_STATES = {
//   thriving: { label: "Thriving", img: "/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100 drop-shadow-md" },
//   growing_steady: { label: "Growing Steady", img: "/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100 drop-shadow-sm" },
//   needs_care: { label: "Needs Care", img: "/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-90 drop-shadow-sm" },
//   revision_needed: { label: "Revision Needed", img: "/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-80 grayscale-[20%]" }
// };

// const treeTypes = {
//   mango: { species: "Mango Tree", emoji: "🥭", imagePath: "/assets/TreeType/MangoTree.webp" },
//   cherry: { species: "Cherry Blossom Tree", emoji: "🌸", imagePath: "/assets/TreeType/CherryBlossom.webp" },
//   apple: { species: "Apple Tree", emoji: "🍎", imagePath: "/assets/TreeType/AppleTree.webp" },
//   orange: { species: "Orange Tree", emoji: "🍊", imagePath: "/assets/TreeType/OrangeTree.webp" },
//   gulmohar: { species: "Gulmohar Tree", emoji: "🌺", imagePath: "/assets/TreeType/GulmoharTree.webp" }
// };

// export default function ParentDashboard() {


// // 🌟 GET THE DYNAMIC CHILD DATA FROM THE LAYOUT
// const { activeChildId, activeChildName } = useOutletContext();
// const childName = activeChildName || "Student";

// // 👇 ADD THIS TO FORCE THE DASHBOARD TO OPEN WHEN A CHILD IS SELECTED
// useEffect(() => {
//   if (activeChildId) {
//     setIsChildConnected(true);
//   }
// }, [activeChildId]);

// // 🌟 NEW: Track which buds have been tapped & bloomed (persists in localStorage)
//   const [bloomedBadges, setBloomedBadges] = useState(() => {
//     try {
//       const saved = localStorage.getItem('heycolugo_bloomed_badges');
//       return saved ? JSON.parse(saved) : {};
//     } catch {
//       return {};
//     }
//   });
//   const [justBloomedKey, setJustBloomedKey] = useState(null);

//   // 🌟 NEW: Trigger the bloom animation & reveal the badge
//   const handleBloomBadge = (badgeKey, badgeName, senderLabel) => {
//     setJustBloomedKey(badgeKey);

//     setTimeout(() => {
//       setBloomedBadges((prev) => {
//         const updated = { ...prev, [badgeKey]: true };
//         localStorage.setItem('heycolugo_bloomed_badges', JSON.stringify(updated));
//         return updated;
//       });
//     }, 250);

//     setTimeout(() => {
//       setJustBloomedKey(null);
//     }, 900);

//     // Subtle celebratory toast when the bud opens
//     Swal.fire({
//       toast: true,
//       position: 'top-end',
//       icon: 'success',
//       title: `🌸 Bud Bloomed: ${badgeName}!`,
//       text: senderLabel ? `Unlocked from ${senderLabel}` : 'New achievement unlocked!',
//       showConfirmButton: false,
//       timer: 3000,
//       timerProgressBar: true
//     });
//   };



//   const navigate = useNavigate();
//   const scrollContainerRef = useRef(null);

//   // 🌟 NEW STATE: Controls whether the parent has linked a child yet
//   // const [isChildConnected, setIsChildConnected] = useState(false);

//   // 🌟 READ FROM DB/LOCALSTORAGE: Checks if the user profile has linked children
//   const [isChildConnected, setIsChildConnected] = useState(() => {
//     try {
//       const userStr = localStorage.getItem('user');
//       if (!userStr) return false;
//       const user = JSON.parse(userStr);
//       return user.linkedChildren && user.linkedChildren.length > 0;
//     } catch (e) {
//       return false;
//     }
//   });

//   // Data States

//   const [topicStats, setTopicStats] = useState([]);
//   const [companionTree, setCompanionTree] = useState(null);
//   const [earnedBadges, setEarnedBadges] = useState([]);
//   const [upcomingTests, setUpcomingTests] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   const [familyNotes, setFamilyNotes] = useState([
//     { id: 1, text: "Believe in you always! ☀️", author: "Mom", bg: "bg-yellow-100", rotation: "-rotate-2" },
//     { id: 2, text: "Drink water and take breaks 💧", author: "Dad", bg: "bg-green-100", rotation: "rotate-3" }
//   ]);

// // 🌟 Badge Tab & Modal States
//   const [activeBadgeTab, setActiveBadgeTab] = useState('platform'); // 'platform' | 'parents' | 'teachers'
//   const [showAllBadgesModal, setShowAllBadgesModal] = useState(false);

//   // 🌟 Meaningful Descriptions & 3D Medal Rim Styles for Every Badge
//   const getBadgeMeaning = (badgeName) => {
//     const meanings = {
//       "Growing Mind": { meaning: "Steadily improving scores & mastering new concepts.", rim: "from-emerald-400 via-teal-200 to-emerald-600", shadow: "shadow-[0_5px_0_#047857,0_10px_18px_rgba(16,185,129,0.28)]", ribbon: "#059669" },
//       "Curious Explorer": { meaning: "Diving deep into diverse subjects with curiosity.", rim: "from-sky-400 via-blue-200 to-blue-600", shadow: "shadow-[0_5px_0_#1D4ED8,0_10px_18px_rgba(59,130,246,0.28)]", ribbon: "#2563EB" },
//       "Deep Thinker": { meaning: "Excelling in analytical & conceptual questions.", rim: "from-purple-400 via-fuchsia-200 to-purple-700", shadow: "shadow-[0_5px_0_#6D28D9,0_10px_18px_rgba(147,51,234,0.28)]", ribbon: "#7C3AED" },
//       "Consistency Champion": { meaning: "Showing up daily to build unstoppable study habits.", rim: "from-amber-400 via-yellow-200 to-orange-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.3)]", ribbon: "#D97706" },
//       "Strong Roots": { meaning: "Building rock-solid fundamentals across core topics.", rim: "from-emerald-500 via-green-200 to-teal-700", shadow: "shadow-[0_5px_0_#065F46,0_10px_18px_rgba(5,150,105,0.28)]", ribbon: "#047857" },
//       "Purposeful Learner": { meaning: "Setting clear learning targets and hitting them.", rim: "from-teal-400 via-cyan-200 to-teal-600", shadow: "shadow-[0_5px_0_#0F766E,0_10px_18px_rgba(20,184,166,0.28)]", ribbon: "#0D9488" },
//       "Resilient Learner": { meaning: "Bouncing back stronger after challenging tests.", rim: "from-indigo-400 via-blue-200 to-indigo-700", shadow: "shadow-[0_5px_0_#3730A3,0_10px_18px_rgba(99,102,241,0.28)]", ribbon: "#4F46E5" },
//       "Connection Maker": { meaning: "Linking ideas across chapters like a pro.", rim: "from-pink-400 via-rose-200 to-rose-600", shadow: "shadow-[0_5px_0_#BE185D,0_10px_18px_rgba(244,63,94,0.28)]", ribbon: "#E11D48" },
//       "Lifelong Learner": { meaning: "Dedicated to continuous reading and self-growth.", rim: "from-cyan-400 via-sky-200 to-cyan-700", shadow: "shadow-[0_5px_0_#0E7490,0_10px_18px_rgba(6,182,212,0.28)]", ribbon: "#0891B2" },
//       "Reflection Star": { meaning: "Taking mindful breaks & reflecting on progress.", rim: "from-yellow-300 via-amber-100 to-amber-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(234,179,8,0.35)]", ribbon: "#CA8A04" },
//       "Kept Going": { meaning: "For never giving up this week and staying determined.", rim: "from-orange-400 via-amber-200 to-rose-500", shadow: "shadow-[0_5px_0_#C2410C,0_10px_18px_rgba(249,115,22,0.3)]", ribbon: "#EA580C" },
//       "Consistency Star": { meaning: "For studying consistently with focus and dedication.", rim: "from-blue-400 via-sky-200 to-indigo-600", shadow: "shadow-[0_5px_0_#1E40AF,0_10px_18px_rgba(59,130,246,0.3)]", ribbon: "#2563EB" },
//       "Practice Champion": { meaning: "Great effort and persistence in solving tough questions!", rim: "from-purple-400 via-fuchsia-200 to-indigo-600", shadow: "shadow-[0_5px_0_#5B21B6,0_10px_18px_rgba(168,85,247,0.3)]", ribbon: "#9333EA" },
//       "Curiosity Badge": { meaning: "For asking smart, insightful questions in class.", rim: "from-emerald-400 via-teal-200 to-green-600", shadow: "shadow-[0_5px_0_#15803D,0_10px_18px_rgba(16,185,129,0.3)]", ribbon: "#16A34A" }
//     };
//     return meanings[badgeName] || {
//       meaning: "Earned through dedication, effort, and consistent learning.",
//       rim: "from-amber-400 via-yellow-200 to-amber-600",
//       shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.28)]",
//       ribbon: "#D97706"
//     };
//   };

// // 🌟 DYNAMIC STATES FOR BADGES
// const [parentBadges, setParentBadges] = useState([]);
// const [teacherBadges, setTeacherBadges] = useState([]);
// const [lovedOneBadges, setLovedOneBadges] = useState([]);

// // 🌟 NEW: Dynamic Wellbeing State ('thriving' | 'balanced' | 'tired' | 'stressed')
//   const [wellbeingState, setWellbeingState] = useState('balanced');

//   const WELLBEING_THEMES = {
//     thriving: {
//       mood: "Joyful",
//       stress: "Very Low",
//       score: 92, // Needle angle & arc fill (0 to 100)
//       statusLabel: "Radiant & Energized ✨",
//       tip: `${childName} is feeling super confident and enjoying study sessions!`,
//       aura1: "bg-emerald-300/45",
//       aura2: "bg-amber-300/40",
//       cardBorder: "border-emerald-200/70",
//       arcStart: "#10B981",
//       arcEnd: "#F59E0B",
//       iconBg: "from-emerald-400 to-teal-500",
//       iconRing: "ring-emerald-200/70",
//       stressText: "text-emerald-600",
//       stressBg: "bg-emerald-50/90 border-emerald-200/60",
//       moodText: "text-amber-600",
//       moodBg: "bg-amber-50/90 border-amber-200/60",
//       pulseSpeed: "2.8s",
//       faceType: "joyful"
//     },
//     balanced: {
//       mood: "Good",
//       stress: "Low",
//       score: 76,
//       statusLabel: "Calm & Focused 🌤️",
//       tip: "Healthy emotional balance. Great rhythm between study and rest.",
//       aura1: "bg-amber-300/40",
//       aura2: "bg-emerald-200/40",
//       cardBorder: "border-orange-200/60",
//       arcStart: "#34D399",
//       arcEnd: "#FB923C",
//       iconBg: "from-amber-400 to-orange-500",
//       iconRing: "ring-orange-200/70",
//       stressText: "text-emerald-600",
//       stressBg: "bg-emerald-50/90 border-emerald-200/60",
//       moodText: "text-orange-500",
//       moodBg: "bg-orange-50/90 border-orange-200/60",
//       pulseSpeed: "3.6s",
//       faceType: "good"
//     },
//     tired: {
//       mood: "A Bit Tired",
//       stress: "Moderate",
//       score: 45,
//       statusLabel: "Needs a Recharge 🌙",
//       tip: "Energy is dipping slightly. A short break or early sleep will help!",
//       aura1: "bg-sky-300/40",
//       aura2: "bg-indigo-300/35",
//       cardBorder: "border-sky-200/70",
//       arcStart: "#38BDF8",
//       arcEnd: "#818CF8",
//       iconBg: "from-sky-400 to-indigo-500",
//       iconRing: "ring-sky-200/70",
//       stressText: "text-amber-600",
//       stressBg: "bg-amber-50/90 border-amber-200/60",
//       moodText: "text-indigo-600",
//       moodBg: "bg-indigo-50/90 border-indigo-200/60",
//       pulseSpeed: "5s",
//       faceType: "tired"
//     },
//     stressed: {
//       mood: "Overwhelmed",
//       stress: "High",
//       score: 22,
//       statusLabel: "Needs Gentle Support 💛",
//       tip: "Feeling test pressure. Send an encouraging note on the Family Wall!",
//       aura1: "bg-rose-300/45",
//       aura2: "bg-orange-300/40",
//       cardBorder: "border-rose-200/80",
//       arcStart: "#FB7185",
//       arcEnd: "#EA580C",
//       iconBg: "from-rose-500 to-orange-500",
//       iconRing: "ring-rose-200/80",
//       stressText: "text-rose-600",
//       stressBg: "bg-rose-50/90 border-rose-200/60",
//       moodText: "text-orange-600",
//       moodBg: "bg-orange-50/90 border-orange-200/60",
//       pulseSpeed: "1.8s",
//       faceType: "stressed"
//     }
//   };

//   const activeWellbeing = WELLBEING_THEMES[wellbeingState] || WELLBEING_THEMES.balanced;


//   // 2. Add these states inside your ParentDashboard() function
// const [showGiveBadgeModal, setShowGiveBadgeModal] = useState(false);
// const [selectedBadgeId, setSelectedBadgeId] = useState('kept_going');
// const [badgeSender, setBadgeSender] = useState('');

// const handleGiveBadgeSubmit = async (e) => {
//   e.preventDefault();
//   if (!badgeSender.trim()) {
//     Swal.fire({ title: 'Missing Name', text: 'Please enter who this badge is from (e.g., Mom, Dad).', icon: 'warning', confirmButtonColor: '#5B7B5B', customClass: { popup: 'rounded-[24px]' } });
//     return;
//   }

//   // Find selected badge visuals
//   const selectedBadgeMeta = AVAILABLE_LINK_BADGES.find(b => b.id === selectedBadgeId);

//   // 🌟 FIX: Use the dynamic activeChildId from useOutletContext() instead of localStorage!
//   if (!activeChildId) {
//     Swal.fire('Error', 'No connected child found.', 'error');
//     return;
//   }

//   try {
//     // 🌟 REAL API CALL TO BACKEND
//     const response = await fetch(`${API_BASE_URL}/api/dashboard/give-badge`, {
//       method: 'POST',
//       headers: { 
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${localStorage.getItem('token')}`
//       },
//       body: JSON.stringify({
//         childId: activeChildId, // 🌟 Updated here to use activeChildId
//         badgeId: selectedBadgeMeta.id,
//         badgeName: selectedBadgeMeta.flatTitle,
//         senderName: badgeSender.trim()
//       })
//     });

//     if (response.ok) {
//       // 🌟 FORMAT INSTANTLY FOR UI 
//       const newBadge = {
//         id: Date.now(),
//         badgeId: selectedBadgeMeta.id,
//         badgeName: selectedBadgeMeta.flatTitle,
//         senderType: 'parent',
//         senderName: badgeSender.trim(),
//         sender: badgeSender.trim(),
//         initial: badgeSender.trim().charAt(0).toUpperCase(),
//         isParent: true,
//         date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//         lastEarned: new Date(),
//         icon: selectedBadgeMeta.icon,
//         color: selectedBadgeMeta.text,
//         bg: selectedBadgeMeta.bg,
//         pill: `${selectedBadgeMeta.badgeBg} ${selectedBadgeMeta.border}`
//       };

//       // Add to UI states so it appears instantly
//       setParentBadges([newBadge, ...parentBadges]);
//       setLovedOneBadges([newBadge, ...lovedOneBadges].sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned)));

//       setShowGiveBadgeModal(false);
//       setBadgeSender('');

//       Swal.fire({
//         title: 'Badge Sent! 🏅',
//         text: `${childName} will be thrilled to see your appreciation!`,
//         icon: 'success',
//         timer: 2200,
//         showConfirmButton: false,
//         customClass: { popup: 'rounded-[24px]' }
//       });
//     } else {
//       const errData = await response.json();
//       Swal.fire('Error', errData.message || 'Failed to send badge.', 'error');
//     }
//   } catch (error) {
//     Swal.fire('Error', 'Connection failed.', 'error');
//   }
// };
//   // Utility Functions for Student-Side Sections
//   const getDashboardBadgeUI = (badgeName) => {
//     const dict = {
//       "Growing Mind": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
//       "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
//       "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
//       "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
//       "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" },
//       "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-indigo-100 to-blue-50" },
//       "Strong Roots": { icon: Target, color: "text-emerald-600", bg: "from-emerald-100 to-teal-50" }
//     };
//     return dict[badgeName] || { icon: Trophy, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" };
//   };

//   const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
//     if (!hasTakenTest) return 'growing_steady';
//     if (daysSinceLast > 14 || avgScore < 35) return 'revision_needed';
//     if (daysSinceLast > 7 || avgScore < 50) return 'needs_care';
//     if (avgScore >= 80) return 'thriving';
//     return 'growing_steady';
//   };

// // 🌟 UPDATE USE EFFECT TO FETCH SPECIFIC CHILD
// useEffect(() => {
//   const fetchParentData = async () => {
//     // Don't fetch if we don't have an active child yet
//     if (!activeChildId) return; 

//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');

//       // 🌟 ADD ?childId= TO THE URL
//       const dashRes = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats?childId=${activeChildId}`, {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });

//       if (dashRes.ok) {
//          // ... (your existing badge formatting code stays here) ...
//       }

//       // Do the same for the schedule API if needed
//       const schedRes = await fetch(`${API_BASE_URL}/api/tests/schedule?childId=${activeChildId}`, {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });
//       // ... (your existing schedule code) ...

//     } catch (error) {
//       console.error("Failed to load parent dashboard data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   fetchParentData();
// }, [activeChildId]); // 🌟 THIS IS MAGIC: Every time activeChildId changes, it automatically fetches the new data!

//  // 🌟 FULLY MERGED: Beautiful UI + Real Backend API Call
//  const handleConnectChild = async () => {
//   // Step 1: Email Input Popup with Real API call inside preConfirm
//   const { value: email, isConfirmed } = await Swal.fire({
//     title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Connect Your Child</div>',
//     html: `
//       <div class="text-left px-1">
//         <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter the email address your child uses for HeyColugo to sync their academic journey with your dashboard.</p>
//         <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Child's Email Address</label>
//         <input type="email" id="child-email" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 shadow-inner" placeholder="student@example.com" />
//       </div>
//     `,
//     showCancelButton: true,
//     confirmButtonText: 'Send OTP Code',
//     cancelButtonText: 'Cancel',
//     buttonsStyling: false,
//     showLoaderOnConfirm: true, // Shows a spinner on the button while fetching
//     customClass: {
//       popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
//       confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
//       cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
//     },
//     preConfirm: async () => {
//       const emailInput = document.getElementById('child-email').value.trim();
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//       if (!emailInput || !emailRegex.test(emailInput)) {
//         Swal.showValidationMessage('Please enter a valid email address.');
//         return false;
//       }

//       // 🌟 REAL BACKEND CALL: Send the OTP
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/auth/request-child-link`, {
//           method: 'POST',
//           headers: { 
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${localStorage.getItem('token')}`
//           },
//           body: JSON.stringify({ childEmail: emailInput })
//         });

//         const data = await response.json();
//         if (!response.ok) throw new Error(data.message);

//         return emailInput; // Pass the successful email to the next step
//       } catch (error) {
//         Swal.showValidationMessage(error.message || 'Failed to send OTP. Please try again.');
//         return false;
//       }
//     }
//   });

//   // Step 2: Trigger the OTP Verification Popup if the backend successfully sent the email
//   if (isConfirmed && email) {
//     showOtpPopup(email);
//   }
// };

//   const showOtpPopup = (email) => {
//     let timerInterval;
//     let timeLeft = 120; // 2 minutes in seconds

//     Swal.fire({
//       title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Verify Connection</div>',
//       html: `
//         <div class="text-left px-1">
//           <p class="text-xs text-neutral-500 mb-5 leading-relaxed">We've sent a 6-digit verification code to <b>${email}</b>. Enter it below to complete the connection.</p>
//           <input type="text" id="otp-input" maxlength="6" class="w-full text-center tracking-[0.75em] font-mono text-2xl p-4 rounded-[16px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none shadow-inner mb-4 bg-white" placeholder="••••••" />
//           <div class="flex justify-between items-center text-xs font-medium px-1">
//             <span id="timer-display" class="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">02:00</span>
//             <button id="resend-btn" disabled class="text-neutral-400 cursor-not-allowed transition-colors font-bold uppercase tracking-wider text-[10px]">Resend Code</button>
//           </div>
//         </div>
//       `,
//       showCancelButton: true,
//       confirmButtonText: 'Verify & Link Account',
//       cancelButtonText: 'Cancel',
//       buttonsStyling: false,
//       allowOutsideClick: false,
//       customClass: {
//         popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
//         confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
//         cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
//       },
//       didOpen: () => {
//         const timerDisplay = document.getElementById('timer-display');
//         const resendBtn = document.getElementById('resend-btn');
//         const otpInput = document.getElementById('otp-input');

//         // Restrict input to numbers only
//         otpInput.addEventListener('input', function (e) {
//             this.value = this.value.replace(/[^0-9]/g, '');
//         });

//         // Initialize Countdown Timer
//         timerInterval = setInterval(() => {
//           timeLeft--;
//           const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
//           const s = (timeLeft % 60).toString().padStart(2, '0');
//           if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;

//           if (timeLeft <= 0) {
//             clearInterval(timerInterval);
//             if (timerDisplay) {
//               timerDisplay.innerText = "00:00";
//               timerDisplay.className = "text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50";
//             }
//             if (resendBtn) {
//               resendBtn.disabled = false;
//               resendBtn.className = "text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer";
//               resendBtn.onclick = () => {
//                 Swal.close();
//                 showOtpPopup(email); // Reset timer and simulate resend
//               };
//             }
//           }
//         }, 1000);
//       },
//       willClose: () => {
//         clearInterval(timerInterval);
//       },
//       // preConfirm: () => {
//       //   const otp = document.getElementById('otp-input').value;
//       //   if (otp.length !== 6) {
//       //     Swal.showValidationMessage('Please enter a valid 6-digit code.');
//       //     return false;
//       //   }
//       //   return otp;
//       // }
//       preConfirm: async () => {
//         const otp = document.getElementById('otp-input').value;
//         if (otp.length !== 6) {
//           Swal.showValidationMessage('Please enter a valid 6-digit code.');
//           return false;
//         }

//         // 🌟 REAL BACKEND CALL: Verify and Link
//         try {
//           const response = await fetch(`${API_BASE_URL}/api/auth/verify-child-link`, {
//             method: 'POST',
//             headers: { 
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${localStorage.getItem('token')}`
//             },
//             body: JSON.stringify({ childEmail: email, otp })
//           });

//           const data = await response.json();
//           if (!response.ok) throw new Error(data.message);

//           return data.updatedUser; // Pass the updated DB user forward
//         } catch (error) {
//           Swal.showValidationMessage(error.message || 'Invalid OTP');
//           return false;
//         }
//       }
//     }).then((result) => {
//       if (result.isConfirmed) {

//         // 🌟 UPDATE LOCAL STORAGE WITH REAL DB RECORD
//         localStorage.setItem('user', JSON.stringify(result.value));

//         Swal.fire({
//           title: 'Connected! 🎉',
//           text: `You have successfully linked accounts.`,
//           icon: 'success',
//           confirmButtonColor: '#5B7B5B',
//           customClass: { popup: 'rounded-[24px]' }
//         }).then(() => {
//           setIsChildConnected(true);
//         });
//       }
//     });
//   };

//   const handleAddNote = async () => {
//     const { value: formValues } = await Swal.fire({
//       title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight">Write a Note 💛</div>',
//       html: `
//         <div class="flex flex-col gap-4 text-left mt-2 px-1">
//           <div>
//             <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Your Message</label>
//             <textarea id="swal-note" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 resize-none transition-all shadow-inner" rows="3" placeholder="E.g., Proud of your consistency! Keep going!"></textarea>
//           </div>
//           <div>
//             <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">From</label>
//             <input id="swal-author" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 transition-all shadow-inner" placeholder="E.g., Mom, Dad, Grandpa" maxlength="15" />
//           </div>
//         </div>
//       `,
//       focusConfirm: false,
//       showCancelButton: true,
//       confirmButtonText: 'Stick to Wall 📌',
//       cancelButtonText: 'Cancel',
//       buttonsStyling: false,
//       customClass: {
//         popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
//         confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
//         cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
//       },
//       preConfirm: () => {
//         const note = document.getElementById('swal-note').value.trim();
//         const author = document.getElementById('swal-author').value.trim();
//         if (!note || !author) {
//           Swal.showValidationMessage('Please fill out both the message and your name.');
//           return false;
//         }
//         return { note, author };
//       }
//     });

//     if (formValues) {
//       const bgs = ["bg-yellow-100", "bg-green-100", "bg-blue-100", "bg-pink-100"];
//       const rots = ["rotate-2", "-rotate-2", "rotate-3", "-rotate-3", "rotate-1"];
//       const newNote = {
//         id: Date.now(),
//         text: formValues.note,
//         author: formValues.author,
//         bg: bgs[Math.floor(Math.random() * bgs.length)],
//         rotation: rots[Math.floor(Math.random() * rots.length)]
//       };

//       setFamilyNotes([newNote, ...familyNotes]);

//       Swal.fire({
//         title: 'Note Posted! 🎉',
//         text: `${childName} will see your message on their wall.`,
//         icon: 'success',
//         confirmButtonColor: '#5B7B5B',
//         timer: 2500,
//         showConfirmButton: false,
//         customClass: { popup: 'rounded-[24px]' }
//       });
//     }
//   };

//   return (
//     <div className="flex-1 overflow-y-auto px-3 sm:px-6 pb-24 lg:px-8 hide-scroll pt-4 md:pt-6 relative font-sans">

//       <style dangerouslySetInnerHTML={{
//         __html: `
//         @keyframes slideUpFade {
//           from { opacity: 0; transform: translateY(15px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-slide-up-fade {
//           animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//           opacity: 0; 
//         }
//         .glass-card {
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.6);
//           box-shadow: 0 2px 8px -2px rgba(0, 0, 0, 0.03);
//           transition: all 0.3s ease;
//         }
//         .glass-card:hover {
//           box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.05);
//           border: 1px solid rgba(124, 154, 123, 0.2);
//         }
//         .hide-scroll::-webkit-scrollbar { display: none; }
//         .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
//       `}} />

//       {/* 🌟 CONDITIONAL RENDER: Empty State vs Full Dashboard */}
//       {!isChildConnected ? (
// <div className="animate-slide-up-fade flex flex-col items-center justify-between sm:justify-center w-full px-3 sm:px-6 py-2 sm:py-6 mx-auto max-w-4xl min-h-[calc(100vh-135px)] sm:min-h-[72vh]">

//   {/* --- 1. HERO ICON & COMPACT HEADER --- */}
//   <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-2.5 sm:mb-6 shrink-0">
//     <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-50 to-emerald-100/60 rounded-full flex items-center justify-center mb-2 sm:mb-3.5 shadow-sm border border-emerald-200/70 relative group">
//       <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#5B7B5B] group-hover:scale-110 transition-transform duration-500" />
//       <Sparkles className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-pulse" />
//     </div>

//     <h1 className="font-serif text-lg sm:text-3xl lg:text-4xl text-neutral-900 font-extrabold mb-1 sm:mb-2 tracking-tight">
//       Welcome to Parent Dashboard
//     </h1>
//     <p className="text-[10px] sm:text-xs md:text-sm text-neutral-500 leading-snug font-medium px-2">
//       Stay connected with your child's learning journey, wellbeing insights, and daily growth.
//     </p>
//   </div>

//   {/* --- 2. WHAT YOU'LL UNLOCK (Compact 3-Col Grid on Mobile & Desktop) --- */}
//   <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full mb-3 sm:mb-6 shrink-0">

//     {/* Feature 1 */}
//     <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
//       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-blue-100 shrink-0">
//         <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5" />
//       </div>
//       <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
//         Track Progress
//       </h3>
//       <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
//         Live test scores, topic garden & growth stats.
//       </p>
//     </div>

//     {/* Feature 2 */}
//     <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
//       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-orange-50 text-orange-500 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-orange-100 shrink-0">
//         <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
//       </div>
//       <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
//         Wellbeing Check
//       </h3>
//       <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
//         Monitor mood & stress for healthy learning.
//       </p>
//     </div>

//     {/* Feature 3 */}
//     <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
//       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-purple-50 text-purple-600 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-purple-100 shrink-0">
//         <Award className="w-4 h-4 sm:w-5 sm:h-5" />
//       </div>
//       <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
//         Motivate Daily
//       </h3>
//       <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
//         Send love notes & appreciation badges.
//       </p>
//     </div>

//   </div>

//   {/* --- 3. STEP-BY-STEP DIRECTIONAL GUIDE FOR PARENTS --- */}
//   <div className="w-full bg-gradient-to-r from-[#F0F5F0]/90 via-white to-[#FAF8F3] border border-[#5B7B5B]/25 rounded-[18px] sm:rounded-[22px] p-3 sm:p-4 mb-3 sm:mb-6 shadow-xs shrink-0 relative overflow-hidden">

//     {/* Guide Header */}
//     <div className="flex items-center justify-between mb-2.5 sm:mb-3">
//       <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] flex items-center gap-1.5">
//         <Compass className="w-3.5 h-3.5 text-[#5B7B5B]" /> How to Connect Your Child (3 Easy Steps)
//       </span>
//       <span className="text-[8px] sm:text-[9px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
//         Takes 30 Secs ⚡
//       </span>
//     </div>

//     {/* 3-Step Visual Flow */}
//     <div className="grid grid-cols-3 gap-1.5 sm:gap-3 relative">

//       {/* Step 1 */}
//       <div 
//         onClick={handleConnectChild}
//         className="bg-white/90 border border-neutral-200/70 hover:border-[#5B7B5B] rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 cursor-pointer transition-all group relative"
//       >
//         <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-neutral-900 group-hover:bg-[#5B7B5B] text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs transition-colors">
//           1
//         </div>
//         <div className="min-w-0">
//           <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
//             Enter Email
//           </h4>
//           <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
//             Click below & type your child's student email.
//           </p>
//         </div>
//         <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-neutral-300 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
//       </div>

//       {/* Step 2 */}
//       <div className="bg-white/90 border border-neutral-200/70 rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 relative">
//         <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-500 text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs">
//           2
//         </div>
//         <div className="min-w-0">
//           <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
//             Get 6-Digit OTP
//           </h4>
//           <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
//             Check your child's email inbox for the code.
//           </p>
//         </div>
//         <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-neutral-300 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
//       </div>

//       {/* Step 3 */}
//       <div className="bg-white/90 border border-neutral-200/70 rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5">
//         <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs">
//           3
//         </div>
//         <div className="min-w-0">
//           <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
//             Verify & View
//           </h4>
//           <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
//             Enter OTP to unlock their live dashboard!
//           </p>
//         </div>
//       </div>

//     </div>
//   </div>

//   {/* --- 4. DIRECTIONAL CTA BUTTON & SIDEBAR TIP --- */}
//   <div className="w-full flex flex-col items-center shrink-0">

//     {/* Animated Directional Prompt */}
//     <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-extrabold text-[#5B7B5B] mb-1.5 animate-bounce">
//       <span>👇 Start Step 1 Here</span>
//     </div>

//     <button 
//       onClick={handleConnectChild}
//       className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3 sm:px-10 sm:py-4 rounded-[14px] sm:rounded-[18px] text-xs sm:text-sm font-bold shadow-lg hover:bg-[#5B7B5B] hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-2.5 group"
//     >
//       <Link className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:rotate-45 transition-transform duration-300" />
//       <span>Connect Your Child Now</span>
//       <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
//     </button>

//     {/* Helpful Navigation Hint */}
//     <p className="text-[9px] sm:text-[10px] text-neutral-400 font-medium mt-2 text-center">
//       💡 You can also add or switch children anytime from the <span className="font-bold text-neutral-600">My Child</span> menu in the sidebar.
//     </p>
//   </div>

// </div>

//       ) : (

//         /* 🌟 FULL DASHBOARD (Renders only after successful connection) */
//         <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

//           {/* --- ROW 1: GROWTH TREE & LEARNING SNAPSHOT --- */}
//           <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">

//             {/* GROWTH GARDEN SECTION */}
//             <div className="animate-slide-up-fade xl:col-span-6 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between" style={{ animationDelay: '0.3s' }}>
//               <div className="mb-6">
//                 <h2 className="text-lg sm:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2 mb-1 tracking-tight">
//                   {childName}'s Growth Garden <Leaf className="w-5 h-5 text-[#7C9A7B] fill-[#7C9A7B]/20" />
//                 </h2>
//                 <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Small steps. Real progress. We're proud of you!</p>
//               </div>

//               <div className="flex justify-between items-end px-1 sm:px-4">
//                 {[
//                   { label: 'Consistency', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
//                   { label: 'Confidence', status: 'Improving', img: 'NeedCares', color: 'text-emerald-500' },
//                   { label: 'Concepts', status: 'Growing', img: 'Thriving', color: 'text-emerald-500' },
//                   { label: 'Focus', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
//                   { label: 'Wellbeing', status: 'Improving', img: 'Thriving', color: 'text-emerald-500' },
//                 ].map((plant, idx) => (
//                   <div key={idx} className="flex flex-col items-center text-center">
//                     <img src={`/assets/PlantGrowth/${plant.img}.webp`} alt={plant.label} className="w-10 h-10 sm:w-14 sm:h-14 object-contain mb-3 hover:-translate-y-1 transition-transform" />
//                     <span className="text-[9px] sm:text-[11px] font-bold text-neutral-800 leading-tight">{plant.label}</span>
//                     <span className={`text-[8px] sm:text-[9px] font-black mt-0.5 ${plant.color}`}>{plant.status}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* LEARNING SNAPSHOT SECTION */}
//             <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 shadow-sm flex flex-col justify-between" style={{ animationDelay: '0.2s' }}>
//               <div className="mb-6">
//                 <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 mb-0.5 tracking-tight">Learning Snapshot</h3>
//                 <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">How {childName} is doing overall</p>
//               </div>

//               <div className="flex flex-row sm:flex-row items-center justify-between gap-6 sm:gap-8 flex-1">
//                 {/* Left: Circular Progress Ring */}
//                 <div className="flex flex-col items-center">
//                   <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full border-[6px] sm:border-[8px] border-emerald-500/20 shadow-sm">
//                     <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
//                       <path
//                         className="text-[#5B7B5B]"
//                         strokeDasharray="78, 100"
//                         d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                         fill="none" stroke="currentColor" strokeWidth="3"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                     <div className="text-center relative z-10">
//                       <span className="text-2xl sm:text-3xl font-black text-neutral-800">78%</span>
//                       <p className="text-[7px] sm:text-[8px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Overall Growth</p>
//                     </div>
//                   </div>
//                   <span className="text-[9px] sm:text-[10px] font-bold text-[#5B7B5B] mt-3 flex items-center gap-1">
//                     <ArrowUpRight className="w-3 h-3" /> 6% from last week
//                   </span>
//                 </div>

//                 {/* Right: Metrics */}
//                 <div className="space-y-4 sm:space-y-5 flex-1 w-full">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                       <div className="bg-blue-50 p-1.5 rounded-lg"><BookOpen className="w-4 h-4 text-blue-500" /></div> Tests Taken
//                     </div>
//                     <div className="flex flex-col items-center text-center">
//                       <span className="font-bold text-sm text-neutral-800 leading-none">8</span>
//                       <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                       <div className="bg-purple-50 p-1.5 rounded-lg"><BookOpenText className="w-4 h-4 text-purple-500" /></div> Topics Improved
//                     </div>
//                     <div className="flex flex-col items-center text-center">
//                       <span className="font-bold text-sm text-neutral-800 leading-none">6</span>
//                       <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                       <div className="bg-red-50 p-1.5 rounded-lg"><Target className="w-4 h-4 text-red-400" /></div> Needs Care
//                     </div>
//                     <div className="flex flex-col items-center text-center">
//                       <span className="font-bold text-sm text-neutral-800 leading-none">3</span>
//                       <span className="text-[8px] sm:text-[9px] font-black text-red-400 mt-1 flex items-center">↓ 1</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Weekly Highlight */}
//             <div className="animate-slide-up-fade bg-orange-50/40 xl:col-span-2 rounded-[24px] border border-orange-100 p-6 shadow-sm flex flex-col justify-center relative overflow-hidden" style={{ animationDelay: '0.4s' }}>
//               <div className="flex items-center gap-2 mb-3">
//                 <Star className="w-5 h-5 text-orange-400 fill-orange-200" />
//                 <h3 className="font-bold text-neutral-800 tracking-tight">This Week's Highlight</h3>
//               </div>
//               <p className="text-sm text-neutral-600 font-medium leading-relaxed relative z-10">
//                 {childName} stayed consistent even on busy days. That's great progress!
//               </p>
//               <img src="/assets/Caracters/HappySeed.webp" alt="Mascot" className="absolute bottom-2 right-2 w-20 h-20 opacity-80" />
//             </div>

//           </div>

//           {/* --- ROW 2: GROWTH TREE & WELLBEING --- */}
//           <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
//             {/* Growth Tree (From Student Dashboard) */}
//             <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-hidden flex flex-col" style={{ animationDelay: '0.1s' }}>
//               <div className="flex flex-row items-center justify-between mb-3 sm:mb-4 relative z-10">
//                 <div>
//                   <div className="flex items-center gap-2 sm:gap-3 mb-1">
//                     <h3 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
//                       {companionTree?.customName || "Wisdom Tree"}
//                     </h3>
//                     <span className="bg-white text-[#5B7B5B] text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1 uppercase tracking-wide">
//                       {companionTree?.species || "Mango Tree"} {treeTypes[companionTree?.species?.toLowerCase().split(' ')[0]]?.emoji || "🌱"}
//                     </span>
//                   </div>
//                   <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic">
//                     "{companionTree?.subtitle || "Growing steady every day."}"
//                   </p>
//                 </div>
//               </div>

//               <div className="flex-1 flex flex-row items-center justify-between relative z-10 gap-3 sm:gap-6">
//                 <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
//                   <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
//                     <div className="flex justify-between items-end mb-1">
//                       <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
//                       <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">{companionTree?.totalXP || 0}/{companionTree?.nextLevelXP || 100} XP</p>
//                     </div>
//                     <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">Level {companionTree?.currentLevel || 1}</p>
//                     <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
//                       <div 
//                         className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
//                         style={{ width: `${Math.min(((companionTree?.totalXP || 0) / (companionTree?.nextLevelXP || 100)) * 100, 100)}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="w-1/2 flex items-end justify-center relative h-24 sm:h-32 md:h-40 group cursor-pointer [perspective:1000px]">
//                   <div className="relative w-full h-full animate-float z-10">
//                     <div className="w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
//                       <div className="absolute inset-0 [backface-visibility:hidden] flex items-end justify-center">
//                         <img src={companionTree?.stageImage || "/assets/PlantGrowth/Thriving.webp"} alt="Tree" className="h-[90%] object-contain drop-shadow-xl" />
//                       </div>
//                       <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center">
//                         <img src={companionTree?.logo || "/assets/Logos/HeyColugoLogo.webp"} alt="Logo" className="h-[85%] sm:h-[90%] object-contain drop-shadow-xl" />
//                       </div>
//                     </div>
//                   </div>
//                   <div className="absolute bottom-1 w-20 sm:w-28 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-75 group-hover:opacity-50"></div>
//                 </div>
//               </div>
//             </div>

//             {/* Wellbeing Check-in */}
//          {/* 🌟 WELLBEING CHECK-IN: Atmosphere-Reactive Animated Card 🌟 */}
//             <div 
//               id="wellbeing-checkin"
//               className={`animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden border transition-all duration-700 ${activeWellbeing.cardBorder}`} 
//               style={{ animationDelay: '0.4s' }}
//             >
//               {/* 🌟 Custom Atmosphere & Gauge Keyframes */}
//               <style dangerouslySetInnerHTML={{
//                 __html: `
//                 @keyframes wbOrbDrift1 {
//                   0%, 100% { transform: translate(0px, 0px) scale(1); }
//                   50% { transform: translate(18px, -12px) scale(1.18); }
//                 }
//                 @keyframes wbOrbDrift2 {
//                   0%, 100% { transform: translate(0px, 0px) scale(1); }
//                   50% { transform: translate(-16px, 14px) scale(1.15); }
//                 }
//                 @keyframes wbBreathRing {
//                   0%, 100% { transform: scale(1); opacity: 0.35; }
//                   50% { transform: scale(1.28); opacity: 0.08; }
//                 }
//                 @keyframes wbFloatParticle {
//                   0%, 100% { transform: translateY(0px) scale(1); opacity: 0.4; }
//                   50% { transform: translateY(-10px) scale(1.2); opacity: 0.85; }
//                 }
//                 @keyframes wbEmojiBob {
//                   0%, 100% { transform: translateY(0px) rotate(0deg); }
//                   50% { transform: translateY(-3px) rotate(3deg); }
//                 }
//                 .wb-orb-1 { animation: wbOrbDrift1 6s ease-in-out infinite; }
//                 .wb-orb-2 { animation: wbOrbDrift2 8s ease-in-out infinite; }
//                 .wb-particle { animation: wbFloatParticle 3.5s ease-in-out infinite; }
//                 .wb-emoji-bob { animation: wbEmojiBob 3s ease-in-out infinite; }
//               `}} />

//               {/* 🌟 DYNAMIC ATMOSPHERE BACKGROUND LAYER */}
//               <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
//                 {/* Shifting Weather / Mood Orbs */}
//                 <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl transition-colors duration-700 wb-orb-1 ${activeWellbeing.aura1}`} />
//                 <div className={`absolute -bottom-12 -right-10 w-40 h-40 rounded-full blur-2xl transition-colors duration-700 wb-orb-2 ${activeWellbeing.aura2}`} />

//                 {/* Ambient Floating Mood Particles */}
//                 <span className="wb-particle absolute top-12 left-6 w-2 h-2 rounded-full bg-amber-300/60" style={{ animationDelay: '0.2s' }} />
//                 <span className="wb-particle absolute top-20 right-8 w-2.5 h-2.5 rounded-full bg-emerald-300/60" style={{ animationDelay: '1.1s' }} />
//                 <span className="wb-particle absolute bottom-20 left-10 w-1.5 h-1.5 rounded-full bg-orange-300/60" style={{ animationDelay: '0.7s' }} />
//               </div>

//               {/* --- HEADER & INTERACTIVE MOOD PREVIEW PILLS --- */}
//               <div className="relative z-10 flex items-start justify-between gap-2 mb-2">
//                 <div>
//                   <div className="flex items-center gap-1.5">
//                     <h3 className="text-base sm:text-lg font-serif text-neutral-900 font-bold tracking-tight">
//                       Wellbeing Check-in
//                     </h3>
//                     <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
//                   </div>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">
//                     Emotional balance supports better learning.
//                   </p>
//                 </div>

//                 {/* Quick Atmosphere Switcher (Lets you test all 4 mood animations) */}
//                 <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md p-1 rounded-full border border-neutral-200/60 shadow-2xs shrink-0" title="Preview Mood Atmospheres">
//                   {[
//                     { key: 'thriving', dot: 'bg-emerald-500', label: 'Joyful' },
//                     { key: 'balanced', dot: 'bg-orange-400', label: 'Good' },
//                     { key: 'tired', dot: 'bg-sky-500', label: 'Tired' },
//                     { key: 'stressed', dot: 'bg-rose-500', label: 'High Stress' }
//                   ].map((m) => (
//                     <button
//                       key={m.key}
//                       type="button"
//                       onClick={() => setWellbeingState(m.key)}
//                       title={`Preview: ${m.label}`}
//                       className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all ${
//                         wellbeingState === m.key ? 'scale-125 ring-2 ring-neutral-800/30' : 'opacity-45 hover:opacity-80'
//                       }`}
//                     >
//                       <span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} />
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* --- CENTER ANIMATED 3D HARMONY METER & BREATHING AVATAR --- */}
//               <div className="relative z-10 flex flex-col items-center justify-center my-1 flex-1">

//                 {/* Live Atmosphere Status Pill */}
//                 <div className="mb-1.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-md border border-neutral-200/60 shadow-2xs">
//                   <span className="text-[8px] sm:text-[9px] font-extrabold text-neutral-700 tracking-wide">
//                     {activeWellbeing.statusLabel}
//                   </span>
//                 </div>

//                 {/* Semi-Circle Animated SVG Gauge */}
//                 <div className="relative w-44 h-24 sm:w-48 sm:h-26 flex items-end justify-center">
//                   <svg viewBox="0 0 200 115" className="w-full h-full overflow-visible">
//                     <defs>
//                       <linearGradient id="wbArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
//                         <stop offset="0%" stopColor={activeWellbeing.arcStart} />
//                         <stop offset="100%" stopColor={activeWellbeing.arcEnd} />
//                       </linearGradient>
//                       <filter id="wbGlow" x="-20%" y="-20%" width="140%" height="140%">
//                         <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={activeWellbeing.arcEnd} floodOpacity="0.35" />
//                       </filter>
//                     </defs>

//                     {/* Background Track Arc */}
//                     <path
//                       d="M 20 100 A 80 80 0 0 1 180 100"
//                       fill="none"
//                       stroke="#E5E7EB"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                       className="opacity-70"
//                     />

//                     {/* Soft Tick Marks Around Arc */}
//                     <path
//                       d="M 20 100 A 80 80 0 0 1 180 100"
//                       fill="none"
//                       stroke="#FFFFFF"
//                       strokeWidth="4"
//                       strokeDasharray="2 18"
//                       strokeLinecap="round"
//                     />

//                     {/* Animated Foreground Progress Arc */}
//                     <path
//                       d="M 20 100 A 80 80 0 0 1 180 100"
//                       fill="none"
//                       stroke="url(#wbArcGrad)"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                       filter="url(#wbGlow)"
//                       strokeDasharray="251.2"
//                       strokeDashoffset={251.2 - (251.2 * activeWellbeing.score) / 100}
//                       style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
//                     />

//                     {/* Dynamic Indicator Dot on the Arc */}
//                     {(() => {
//                       const angleDeg = 180 - (activeWellbeing.score / 100) * 180;
//                       const angleRad = (angleDeg * Math.PI) / 180;
//                       const cx = 100 + 80 * Math.cos(angleRad);
//                       const cy = 100 - 80 * Math.sin(angleRad);
//                       return (
//                         <g style={{ transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
//                           <circle cx={cx} cy={cy} r="9" fill="#FFFFFF" className="drop-shadow-md" />
//                           <circle cx={cx} cy={cy} r="5" fill={activeWellbeing.arcEnd} />
//                         </g>
//                       );
//                     })()}
//                   </svg>

//                   {/* Center Breathing 3D Mood Orb */}
//                   <div className="absolute -bottom-3 flex items-center justify-center">
//                     {/* Breathing Zen Ripple Rings */}
//                     <div 
//                       className={`absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr ${activeWellbeing.iconBg}`}
//                       style={{ animation: `wbBreathRing ${activeWellbeing.pulseSpeed} ease-in-out infinite` }}
//                     />

//                     {/* Main 3D Mood Avatar */}
//                     <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${activeWellbeing.iconBg} p-0.5 shadow-lg ring-4 ${activeWellbeing.iconRing} relative z-10 wb-emoji-bob flex items-center justify-center`}>
//                       <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-inner">
//                         {activeWellbeing.faceType === 'joyful' && (
//                           <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500 fill-emerald-100" />
//                         )}
//                         {activeWellbeing.faceType === 'good' && (
//                           <Smile className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500 fill-orange-100/60" />
//                         )}
//                         {activeWellbeing.faceType === 'tired' && (
//                           <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500 fill-indigo-100/60" />
//                         )}
//                         {activeWellbeing.faceType === 'stressed' && (
//                           <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-rose-500 fill-rose-100 animate-pulse" />
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* --- STRESS & MOOD METRIC CARDS --- */}
//                 <div className="grid grid-cols-2 gap-2.5 w-full mt-5">
//                   {/* Stress Level Box */}
//                   <div className={`px-3 py-2 rounded-[14px] border backdrop-blur-md transition-colors duration-500 flex items-center justify-between ${activeWellbeing.stressBg}`}>
//                     <div className="text-left">
//                       <span className="block text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wider">
//                         Stress Level
//                       </span>
//                       <span className={`block text-xs sm:text-sm font-black leading-tight mt-0.5 ${activeWellbeing.stressText}`}>
//                         {activeWellbeing.stress}
//                       </span>
//                     </div>
//                     <div className="flex items-end gap-0.5 h-5">
//                       <span className={`w-1.5 h-2 rounded-full ${activeWellbeing.stressText.replace('text-', 'bg-')}`} />
//                       <span className={`w-1.5 h-3.5 rounded-full ${wellbeingState === 'tired' || wellbeingState === 'stressed' ? activeWellbeing.stressText.replace('text-', 'bg-') : 'bg-neutral-200'}`} />
//                       <span className={`w-1.5 h-5 rounded-full ${wellbeingState === 'stressed' ? activeWellbeing.stressText.replace('text-', 'bg-') : 'bg-neutral-200'}`} />
//                     </div>
//                   </div>

//                   {/* Mood Box */}
//                   <div className={`px-3 py-2 rounded-[14px] border backdrop-blur-md transition-colors duration-500 flex items-center justify-between ${activeWellbeing.moodBg}`}>
//                     <div className="text-left">
//                       <span className="block text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wider">
//                         Current Mood
//                       </span>
//                       <span className={`block text-xs sm:text-sm font-black leading-tight mt-0.5 ${activeWellbeing.moodText}`}>
//                         {activeWellbeing.mood}
//                       </span>
//                     </div>
//                     <Smile className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${activeWellbeing.moodText}`} />
//                   </div>
//                 </div>

//                 {/* Micro Insight Footer */}
//                 <p className="text-[8px] sm:text-[9px] text-neutral-500 font-medium text-center mt-2.5 leading-tight px-2">
//                   {activeWellbeing.tip}
//                 </p>

//               </div>
//             </div>

//            {/* 🌟 ACHIEVEMENTS: 3D Direct Badges + Aurora Background + Hover Zoom 🌟 */}
//                       <div
//                         className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible"
//                         id="achievements"
//                         style={{ animationDelay: '0.8s' }}
//                       >
//                         {/* 🌟 Keyframes for 3D Floating, Sheen, and Background Aurora */}
//                         <style dangerouslySetInnerHTML={{
//                           __html: `
//                           @keyframes auroraFloat {
//                             0%, 100% { transform: translate(0px, 0px) scale(1); }
//                             50% { transform: translate(12px, -10px) scale(1.12); }
//                           }
//                           @keyframes badge3DFloat {
//                             0%, 100% { transform: translateY(0px) rotateX(8deg) rotateY(-6deg); }
//                             50% { transform: translateY(-4px) rotateX(12deg) rotateY(6deg); }
//                           }
//                           @keyframes medalShine {
//                             0% { transform: translateX(-140%) rotate(25deg); }
//                             35%, 100% { transform: translateX(180%) rotate(25deg); }
//                           }
//                           .animate-aurora-1 { animation: auroraFloat 6s ease-in-out infinite; }
//                           .animate-aurora-2 { animation: auroraFloat 8s ease-in-out infinite reverse; }
//                           .animate-badge-3d { animation: badge3DFloat 3.6s ease-in-out infinite; transform-style: preserve-3d; }
//                           .group:hover .animate-badge-3d { animation-play-state: paused; transform: scale(1.32) translateY(-6px) rotateX(0deg) rotateY(0deg); }
//                           .medal-shine-bar { animation: medalShine 4.5s ease-in-out infinite; }
//                         `}} />

//                         {/* 🌟 ANIMATED BACKGROUND LAYER */}
//                         <div className="absolute inset-0 rounded-[20px] sm:rounded-[24px] overflow-hidden pointer-events-none z-0">
//                           <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-40 transition-colors duration-700 animate-aurora-1 ${
//                             activeBadgeTab === 'platform' ? 'bg-emerald-300' : activeBadgeTab === 'parents' ? 'bg-orange-300' : 'bg-purple-300'
//                           }`} />
//                           <div className={`absolute -bottom-12 -right-8 w-40 h-40 rounded-full blur-2xl opacity-35 transition-colors duration-700 animate-aurora-2 ${
//                             activeBadgeTab === 'platform' ? 'bg-amber-200' : activeBadgeTab === 'parents' ? 'bg-rose-200' : 'bg-indigo-200'
//                           }`} />
//                           <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(#5B7B5B 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
//                         </div>

//                         {/* --- HEADER & TABS --- */}
//                         <div className="relative z-10">
//                           <div className="flex items-center justify-between mb-2.5">
//                             <div className="flex items-center gap-1.5">
//                               <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-sm">
//                                 <Trophy className="w-3.5 h-3.5" />
//                               </div>
//                               <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight font-bold">Achievements</h3>
//                               <span className="text-[9px] font-black bg-white/90 text-[#5B7B5B] border border-[#5B7B5B]/20 px-2 py-0.5 rounded-full shadow-sm">
//                                 {earnedBadges.length + parentBadges.length + teacherBadges.length}
//                               </span>
//                             </div>
//                             <button 
//                               onClick={() => setShowAllBadgesModal(true)}
//                               className="text-[8px] sm:text-[9px] font-bold text-[#5B7B5B] hover:text-white bg-white/90 hover:bg-[#5B7B5B] border border-[#5B7B5B]/20 px-2.5 py-1 rounded-full transition-all shadow-sm"
//                             >
//                               View All
//                             </button>
//                           </div>

//                           {/* Partitioned Tabs */}
//                           <div className="grid grid-cols-3 gap-1 bg-white/70 backdrop-blur-md p-1 rounded-[12px] mb-3 border border-white/80 shadow-inner">
//                             <button
//                               onClick={() => setActiveBadgeTab('platform')}
//                               className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
//                                 activeBadgeTab === 'platform'
//                                   ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
//                                   : 'text-neutral-600 hover:text-neutral-900'
//                               }`}
//                             >
//                               <Sparkles className="w-2.5 h-2.5 shrink-0" />
//                               <span className="truncate">Growth Moments ({earnedBadges.length})</span>
//                             </button>

//                             <button
//                               onClick={() => setActiveBadgeTab('parents')}
//                               className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
//                                 activeBadgeTab === 'parents'
//                                   ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
//                                   : 'text-neutral-600 hover:text-neutral-900'
//                               }`}
//                             >
//                               <Heart className="w-2.5 h-2.5 shrink-0" />
//                               <span className="truncate">Parent Recognition ({parentBadges.length})</span>
//                             </button>

//                             <button
//                               onClick={() => setActiveBadgeTab('teachers')}
//                               className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
//                                 activeBadgeTab === 'teachers'
//                                   ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
//                                   : 'text-neutral-600 hover:text-neutral-900'
//                               }`}
//                             >
//                               <BookOpen className="w-2.5 h-2.5 shrink-0" />
//                               <span className="truncate">Teacher Recognition ({teacherBadges.length})</span>
//                             </button>
//                           </div>
//                         </div>

//                         {/* --- DIRECT 3D BADGE DISPLAY STAGE --- */}
//                         <div className="flex items-center justify-around gap-1.5 flex-1 min-h-[115px] relative z-20 [perspective:800px] pt-1">

//                           {/* 1. PLATFORM BADGES */}
//                           {activeBadgeTab === 'platform' && (
//                             earnedBadges.length > 0 ? (
//                               [...earnedBadges]
//                                 .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
//                                 .slice(0, 3)
//                                 .map((badge, idx) => {
//                                   const ui = getDashboardBadgeUI(badge.badgeName);
//                                   const meta = getBadgeMeaning(badge.badgeName);
//                                   const Icon = ui.icon;
//                                   const nameParts = badge.badgeName.split(' ');
//                                   const firstName = nameParts[0];
//                                   const secondName = nameParts.slice(1).join(' ');

//                                   return (
//                                     <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">

//                                       {/* Hover Tooltip */}
//                                       <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
//                                         <p className="text-[8px] font-black text-amber-300 uppercase tracking-wider mb-0.5">{badge.badgeName}</p>
//                                         <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
//                                         <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
//                                       </div>

//                                       {/* 3D Medal */}
//                                       <div className="relative mb-2">
//                                         <div className="animate-badge-3d transition-all duration-300 ease-out relative">
//                                           <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
//                                             <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
//                                             <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
//                                           </svg>

//                                           <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
//                                             <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
//                                             <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${ui.bg} border border-white/90 shadow-inner flex flex-col items-center justify-center relative`}>
//                                               <div className="w-9 h-9 rounded-full border border-dashed border-current opacity-15 absolute" />
//                                               <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${ui.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
//                                             </div>
//                                           </div>

//                                           {badge.count > 1 && (
//                                             <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-neutral-900 to-neutral-700 text-amber-300 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-300/60 shadow-md z-30">
//                                               x{badge.count}
//                                             </div>
//                                           )}
//                                         </div>
//                                       </div>

//                                       <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide group-hover:text-[#5B7B5B] transition-colors">
//                                         {firstName}<br />{secondName}
//                                       </p>
//                                       <span className="mt-0.5 text-[6px] sm:text-[7px] font-extrabold text-[#5B7B5B] bg-white/90 border border-[#5B7B5B]/20 px-1.5 py-0.5 rounded-full shadow-2xs">
//                                         Growth
//                                       </span>
//                                     </div>
//                                   );
//                                 })
//                             ) : (
//                               <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
//                                 <Trophy className="w-6 h-6 mb-1 opacity-25" />
//                                 <p className="text-[9px] font-medium italic">Take tests to unlock growth medals!</p>
//                               </div>
//                             )
//                           )}

//                           {/* 2. PARENTS BADGES */}
//                           {activeBadgeTab === 'parents' && (
//                             parentBadges.length > 0 ? (
//                               parentBadges.slice(0, 3).map((badge, idx) => {
//                                 const Icon = badge.icon;
//                                 const meta = getBadgeMeaning(badge.badgeName);
//                                 const nameParts = badge.badgeName.split(' ');

//                                 return (
//                                   <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
//                                     {/* Hover Tooltip */}
//                                     <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
//                                       <p className="text-[8px] font-black text-orange-300 uppercase tracking-wider mb-0.5">From {badge.sender} • {badge.date}</p>
//                                       <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
//                                       <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
//                                     </div>

//                                     <div className="relative mb-2">
//                                       <div className="animate-badge-3d transition-all duration-300 ease-out relative">
//                                         <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
//                                           <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
//                                           <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
//                                         </svg>
//                                         <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
//                                           <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
//                                           <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
//                                             <div className="w-9 h-9 rounded-full border border-dashed border-orange-400/30 absolute" />
//                                             <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
//                                           </div>
//                                         </div>
//                                       </div>
//                                     </div>

//                                     <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
//                                       {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
//                                     </p>
//                                     <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border shadow-2xs ${badge.pill}`}>
//                                       By {badge.sender}
//                                     </span>
//                                   </div>
//                                 );
//                               })
//                             ) : (
//                               <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
//                                 <Heart className="w-6 h-6 mb-1 opacity-25" />
//                                 <p className="text-[9px] font-medium italic">Parent appreciation medals appear here!</p>
//                               </div>
//                             )
//                           )}

//                           {/* 3. TEACHERS BADGES */}
//                           {activeBadgeTab === 'teachers' && (
//                             teacherBadges.length > 0 ? (
//                               teacherBadges.slice(0, 3).map((badge, idx) => {
//                                 const Icon = badge.icon;
//                                 const meta = getBadgeMeaning(badge.badgeName);
//                                 const nameParts = badge.badgeName.split(' ');

//                                 return (
//                                   <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
//                                     {/* Hover Tooltip */}
//                                     <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
//                                       <p className="text-[8px] font-black text-purple-300 uppercase tracking-wider mb-0.5">By {badge.sender} • {badge.date}</p>
//                                       <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
//                                       <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
//                                     </div>

//                                     <div className="relative mb-2">
//                                       <div className="animate-badge-3d transition-all duration-300 ease-out relative">
//                                         <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
//                                           <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
//                                           <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
//                                         </svg>
//                                         <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
//                                           <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
//                                           <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
//                                             <div className="w-9 h-9 rounded-full border border-dashed border-purple-400/30 absolute" />
//                                             <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
//                                           </div>
//                                         </div>
//                                       </div>
//                                     </div>

//                                     <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
//                                       {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
//                                     </p>
//                                     <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
//                                       {badge.sender}
//                                     </span>
//                                   </div>
//                                 );
//                               })
//                             ) : (
//                               <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
//                                 <BookOpen className="w-6 h-6 mb-1 opacity-25" />
//                                 <p className="text-[9px] font-medium italic">Teacher appreciation medals appear here!</p>
//                               </div>
//                             )
//                           )}

//                         </div>
//                       </div>
//           </div>

//           <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
//             {/* --- ROW 4: UPCOMING SCHEDULE (Read-Only) --- */}
//             <div className="animate-slide-up-fade xl:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 relative group" style={{ animationDelay: '0.7s' }}>
//               <div className="flex items-center justify-between mb-3 sm:mb-4">
//                 <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">{childName}'s Schedule</h3>
//               </div>

//               <div className="relative w-full flex items-center">
//                 {upcomingTests.length > 0 && (
//                   <button onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })} className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
//                     <ChevronLeft className="w-5 h-5" />
//                   </button>
//                 )}

//                 <div ref={scrollContainerRef} className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full">
//                   {isLoading ? (
//                     <div className="w-full flex justify-center py-6">
//                       <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
//                     </div>
//                   ) : upcomingTests.length > 0 ? (
//                     upcomingTests.map((test, idx) => {
//                       const SubjectIcon = test.meta.icon;
//                       const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
//                       const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
//                       return (
//                         <div key={idx} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm bg-white">
//                           <div className="flex items-center gap-3">
//                             <div className={`w-10 h-10 ${bgColors[idx % 4]} rounded-[12px] flex items-center justify-center ${iconColors[idx % 4]} shrink-0 shadow-inner`}>
//                               <SubjectIcon className="w-5 h-5" />
//                             </div>
//                             <div>
//                               <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format || "Test"}</span></h4>
//                               <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter || "Mixed Topics"}</p>
//                             </div>
//                           </div>
//                           <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 mt-3 border-t border-neutral-100">
//                             <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
//                               <BarChart2 className="w-3 h-3" /> {test.config.difficulty || "Adaptive"}
//                             </span>
//                             <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
//                               <Calendar className="w-3 h-3" /> {test.dateLabel}
//                             </span>
//                           </div>
//                         </div>
//                       );
//                     })
//                   ) : (
//                     <div className="w-full flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
//                       <CalendarCheck className="w-5 h-5 text-[#7C9A7B] mb-2" />
//                       <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
//                       <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Shivay has no tests scheduled right now.</p>
//                     </div>
//                   )}
//                 </div>

//                 {upcomingTests.length > 0 && (
//                   <button onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })} className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
//                     <ChevronRight className="w-5 h-5" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             {/* Topic Garden (From Student Dashboard) */}
//             <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style={{ animationDelay: '0.5s' }}>
//               <div className="mb-3">
//                 <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Topic Garden</h3>
//                 <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">How {childName}'s focus subjects are growing.</p>
//               </div>

//               {isLoading ? (
//                 <div className="flex-1 flex items-center justify-center py-6">
//                   <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
//                 </div>
//               ) : topicStats.length === 0 ? (
//                 <div className="flex-1 flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[12px] border border-dashed border-neutral-200 p-6">
//                   <Leaf className="w-5 h-5 text-[#5B7B5B] opacity-50 mb-2" />
//                   <p className="text-[9px] sm:text-[10px] font-bold text-neutral-900 mb-0.5">{childName}'s garden is empty.</p>
//                 </div>
//               ) : (
//                 <div className="flex overflow-x-auto hide-scroll gap-2 pb-2">
//                   {topicStats.map((stat, idx) => {
//                     const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
//                     const visual = PLANT_STATES[statusKey];
//                     return (
//                       <div key={idx} className="min-w-[90px] sm:min-w-[110px] flex flex-col items-center text-center bg-white border border-neutral-100 p-2.5 rounded-[12px] hover:-translate-y-1 transition-transform shrink-0">
//                         <div className="h-20 sm:h-24 w-full flex items-end justify-center mb-2 relative">
//                           <div className="absolute bottom-0 w-10 h-1.5 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>
//                           <img src={visual.img} alt={visual.label} className={`${visual.imgClasses} h-[85%] w-auto object-contain relative z-10`} />
//                         </div>
//                         <p className="font-bold text-neutral-900 text-[9px] sm:text-[10px] capitalize leading-tight mb-1 truncate w-full">{stat.subject}</p>
//                         <span className={`px-1.5 py-0.5 rounded border border-neutral-100 text-[7px] font-black uppercase tracking-widest ${visual.color}`}>
//                           {visual.label}
//                         </span>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* --- ROW 5: ENCOURAGEMENT & BADGES FROM LOVED ONES --- */}
//         {/* --- ROW 5: ENCOURAGEMENT & BADGES FROM LOVED ONES --- */}
//           <div id="encouragement-badges" className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>

//             {/* Compact Header with "+ Give Badge" CTA */}
//             <div className="flex flex-row items-center justify-between mb-4 sm:mb-5 gap-2">
//               <div>
//                 <h3 className="text-sm sm:text-lg font-serif text-neutral-900 font-bold tracking-tight flex items-center gap-1.5 sm:gap-2">
//                   Encouragement & Badges <Heart className="w-4 h-4 text-orange-400 fill-orange-100 shrink-0" />
//                 </h3>
//                 <p className="text-[10px] sm:text-xs text-neutral-500 font-medium mt-0.5">
//                   Little moments of appreciation, big impact.
//                 </p>
//               </div>

//               <button 
//                 onClick={() => setShowGiveBadgeModal(true)}
//                 className="shrink-0 bg-neutral-900 hover:bg-[#5B7B5B] text-white text-[10px] sm:text-xs font-bold px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all shadow-sm hover:shadow-md flex items-center gap-1.5 active:scale-95 group"
//               >
//                 <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
//                 <span>Give Badge</span>
//               </button>
//             </div>

//             {/* Horizontal Scroll Badges List (Mobile Compact) */}
//             <div className="flex overflow-x-auto hide-scroll gap-3 sm:gap-4 pb-2 -mx-1 px-1 snap-x snap-mandatory">
//               {lovedOneBadges.map((item) => {
//                 const badgeMeta = AVAILABLE_LINK_BADGES.find(b => b.id === item.badgeId) || AVAILABLE_LINK_BADGES[0];
//                 const BadgeIcon = badgeMeta.icon;

//                 return (
//                   <div 
//                     key={item.id} 
//                     className="snap-start w-[185px] sm:w-[240px] bg-white border border-neutral-100/90 rounded-[18px] sm:rounded-[20px] p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#7C9A7B]/40 transition-all shrink-0 group"
//                   >
//                     {/* Top Row: Sender & Date */}
//                     <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
//                       <div className="flex items-center gap-1.5 text-[8px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wider truncate">
//                         {item.isParent ? (
//                           <div className="w-4 h-4 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
//                             <User className="w-2.5 h-2.5 text-neutral-500" />
//                           </div>
//                         ) : (
//                           <span className={`w-4 h-4 rounded-full ${badgeMeta.badgeBg} flex items-center justify-center text-[8px] font-black shrink-0`}>
//                             {item.initial}
//                           </span>
//                         )}
//                         <span className="truncate">{item.sender}</span>
//                       </div>
//                     </div>

//                     {/* Middle Row: Icon & Details */}
//                     <div className="flex items-center gap-2.5 sm:gap-3 mb-3">
//                       <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[14px] ${badgeMeta.bg} border ${badgeMeta.border} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
//                         <BadgeIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${badgeMeta.text}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <h4 className="text-[11px] sm:text-sm font-bold text-neutral-900 leading-tight mb-0.5 whitespace-pre-line">
//                           {badgeMeta.title}
//                         </h4>
//                         <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug line-clamp-2">
//                           {badgeMeta.desc}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Bottom Row: Date */}
//                     <div className="text-[8px] sm:text-[9px] font-bold text-neutral-400 text-center w-full pt-1.5 border-t border-neutral-50">
//                       {item.date}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>



//           <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
//             {/* --- ROW 6: FAMILY NOTE WALL --- */}
//             <div className="animate-slide-up-fade bg-[#FAF8F3] xl:col-span-8 rounded-[24px] border border-neutral-200 p-4 sm:p-5 shadow-inner relative flex flex-col" style={{ animationDelay: '0.9s' }}>
//               <div className="mb-3">
//                 <h3 className="font-bold font-serif text-lg text-neutral-800 mb-0.5 flex items-center gap-2">Family Note Wall <Heart className="w-4 h-4 text-rose-400 fill-rose-100" /></h3>
//                 <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Share love, motivation and kind words.</p>
//               </div>

//               <div className="flex overflow-x-auto hide-scroll gap-4 pb-2 items-center flex-1">
//                 {/* Add Note Button */}
//                 <button onClick={handleAddNote} className="shrink-0 w-28 h-28 sm:w-32 sm:h-32 bg-white/60 border-2 border-dashed border-neutral-300 rounded-[16px] flex flex-col items-center justify-center hover:bg-white hover:border-[#5B7B5B] hover:shadow-sm transition-all group">
//                   <Plus className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] mb-1 transition-colors" />
//                   <span className="text-[10px] font-bold text-neutral-500 group-hover:text-[#5B7B5B] transition-colors">Add Note</span>
//                 </button>

//                 {/* Render Notes */}
//                 {familyNotes.map((note) => (
//                   <div key={note.id} className={`shrink-0 w-28 h-28 sm:w-32 sm:h-32 ${note.bg} p-3 shadow-md transform ${note.rotation} relative flex flex-col justify-center transition-transform hover:scale-105 hover:z-10 cursor-pointer`}>
//                     <div className="w-3 h-3 rounded-full bg-red-400/50 absolute top-2 left-1/2 -translate-x-1/2 shadow-inner"></div>
//                     <p className="text-[10px] sm:text-xs font-bold text-neutral-800 text-center mt-3 leading-snug">{note.text}</p>
//                     <span className="absolute bottom-2 right-2 text-[8px] sm:text-[9px] font-black text-neutral-500 uppercase tracking-wide">- {note.author}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Child Reflection */}
//             <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
//               <div className="bg-green-50/50 rounded-[24px] border border-mist-green/40 p-6 shadow-sm flex flex-col justify-center h-full">
//                 <h3 className="font-bold text-neutral-800 mb-1">{childName}'s Reflection</h3>
//                 <p className="text-xs text-neutral-500 mb-4">A peek into how {childName} feels</p>
//                 <div className="relative p-4 bg-white rounded-[16px] shadow-sm">
//                   <Quote className="w-6 h-6 text-[#5B7B5B]/20 absolute top-2 left-2" />
//                   <p className="text-sm font-medium text-neutral-700 text-center italic relative z-10 px-4 mt-2">
//                     "Physics feels easier now. I'm proud I stayed consistent."
//                   </p>
//                   <span className="block text-right text-[10px] text-neutral-400 font-bold mt-2">May 29</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//       )}
//         {/* 🌟 GIVE A BADGE POPUP MODAL 🌟 */}
//           {showGiveBadgeModal && (
//             <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-3 sm:p-4">
//               <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl border border-neutral-100 w-full max-w-md overflow-hidden animate-slide-up-fade">

//                 {/* Modal Header */}
//                 <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-neutral-200/60 flex items-center justify-between bg-white">
//                   <div className="flex items-center gap-2">
//                     <div className="w-8 h-8 rounded-[10px] bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100">
//                       <Award className="w-4 h-4" />
//                     </div>
//                     <div>
//                       <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 leading-none">Give a Badge</h3>
//                       <p className="text-[10px] text-neutral-500 font-medium mt-0.5">Send appreciation to {childName}</p>
//                     </div>
//                   </div>
//                   <button 
//                     onClick={() => setShowGiveBadgeModal(false)} 
//                     className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"
//                   >
//                     ✕
//                   </button>
//                 </div>

//                 {/* Modal Form */}
//                 <form onSubmit={handleGiveBadgeSubmit} className="p-4 sm:p-5 space-y-4">

//                   {/* Step 1: Select Badge Grid */}
//                   <div>
//                     <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2 block">
//                       1. Select a Badge
//                     </label>
//                     <div className="grid grid-cols-2 gap-2 sm:gap-2.5 max-h-[230px] sm:max-h-[260px] overflow-y-auto hide-scroll pr-0.5">
//                       {AVAILABLE_LINK_BADGES.map((b) => {
//                         const Icon = b.icon;
//                         const isSelected = selectedBadgeId === b.id;
//                         return (
//                           <button
//                             type="button"
//                             key={b.id}
//                             onClick={() => setSelectedBadgeId(b.id)}
//                             className={`p-2.5 sm:p-3 rounded-[16px] border text-left flex flex-col justify-between transition-all relative ${
//                               isSelected 
//                                 ? 'border-[#5B7B5B] bg-[#F0F5F0]/90 shadow-sm ring-1 ring-[#5B7B5B]' 
//                                 : 'border-neutral-200/80 bg-white hover:border-neutral-300'
//                             }`}
//                           >
//                             <div className="flex items-start justify-between w-full mb-2">
//                               <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] ${b.bg} border ${b.border} flex items-center justify-center shrink-0`}>
//                                 <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${b.text}`} />
//                               </div>
//                               {isSelected && (
//                                 <span className="w-4 h-4 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[9px] font-bold">
//                                   ✓
//                                 </span>
//                               )}
//                             </div>
//                             <div>
//                               <h4 className="text-xs font-bold text-neutral-900 leading-tight mb-0.5">{b.flatTitle}</h4>
//                               <p className="text-[9px] text-neutral-500 leading-tight line-clamp-2">{b.desc}</p>
//                             </div>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Step 2: From Input */}
//                   <div>
//                     <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">
//                       2. From Whom?
//                     </label>
//                     <input 
//                       type="text" 
//                       value={badgeSender}
//                       onChange={(e) => setBadgeSender(e.target.value)}
//                       placeholder="E.g., Mom, Dad, Grandma, Aaji..." 
//                       maxLength={18}
//                       className="w-full p-3 rounded-[12px] border border-neutral-200 bg-white focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-xs sm:text-sm text-neutral-800 shadow-inner"
//                     />
//                   </div>

//                   {/* Quick Pill Suggestions */}
//                   <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
//                     <span className="text-[9px] text-neutral-400 font-bold mr-1">Quick Tap:</span>
//                     {['Mom', 'Dad', 'Parents', 'Grandpa', 'Grandma'].map((role) => (
//                       <button
//                         type="button"
//                         key={role}
//                         onClick={() => setBadgeSender(role)}
//                         className={`text-[9px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
//                           badgeSender === role 
//                             ? 'bg-[#5B7B5B] text-white border-[#5B7B5B]' 
//                             : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
//                         }`}
//                       >
//                         {role}
//                       </button>
//                     ))}
//                   </div>

//                   {/* Submit & Cancel Actions */}
//                   <div className="flex items-center gap-2.5 pt-2">
//                     <button
//                       type="button"
//                       onClick={() => setShowGiveBadgeModal(false)}
//                       className="w-1/3 py-3 rounded-[12px] border border-neutral-200 bg-white text-neutral-600 text-xs font-bold hover:bg-neutral-50 transition-colors"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       className="w-2/3 py-3 rounded-[12px] bg-neutral-900 hover:bg-[#5B7B5B] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5 active:scale-[0.98]"
//                     >
//                       <Award className="w-4 h-4" /> Send Badge Now
//                     </button>
//                   </div>

//                 </form>
//               </div>
//             </div>
//           )}
//           {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL 🌟 */}
//        {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL (Direct 3D Medals + Meaning) 🌟 */}
//             {showAllBadgesModal && (
//               <div 
//                 className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-2.5 sm:p-4 animate-in fade-in duration-200"
//                 onClick={() => setShowAllBadgesModal(false)}
//               >
//                 <div 
//                   className="bg-[#FDFBF7] border border-white/70 rounded-[22px] sm:rounded-[28px] max-w-xl w-full p-3.5 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] relative overflow-hidden animate-in zoom-in-[0.98] duration-200"
//                   onClick={(e) => e.stopPropagation()}
//                 >
//                   {/* Animated Glow Accents */}
//                   <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />
//                   <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

//                   {/* Modal Header */}
//                   <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3 mb-3 shrink-0 relative z-10">
//                     <div className="flex items-center gap-2.5">
//                       <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md">
//                         <Trophy className="w-4 h-4" />
//                       </div>
//                       <div>
//                         <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 leading-none">
//                           Badge Collection Vault
//                         </h3>
//                         <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mt-1">
//                           Hover over any medal to inspect its details
//                         </p>
//                       </div>
//                     </div>
//                     <button 
//                       onClick={() => setShowAllBadgesModal(false)} 
//                       className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 font-bold text-xs"
//                     >
//                       ✕
//                     </button>
//                   </div>

//                   {/* Scrollable Partitioned Badges */}
//                   <div className="overflow-y-auto hide-scroll space-y-4 pr-0.5 relative z-10">

//                     {/* SECTION 1: GROWTH MOMENTS */}
//                     <div className="bg-white/80 rounded-[18px] p-3 border border-emerald-100 shadow-xs">
//                       <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] mb-3 flex items-center gap-1.5">
//                         <Sparkles className="w-3.5 h-3.5" /> Growth Moments & Test Activity ({earnedBadges.length})
//                       </h4>
//                       {earnedBadges.length > 0 ? (
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                           {earnedBadges.map((b, i) => {
//                             const ui = getDashboardBadgeUI(b.badgeName);
//                             const meta = getBadgeMeaning(b.badgeName);
//                             const Icon = ui.icon;

//                             return (
//                               <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
//                                 <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
//                                   <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative overflow-hidden`}>
//                                     <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${ui.bg} flex items-center justify-center`}>
//                                       <Icon className={`w-5 h-5 ${ui.color}`} />
//                                     </div>
//                                   </div>
//                                   {b.count > 1 && (
//                                     <span className="absolute -top-1 -right-1 bg-neutral-900 text-amber-300 text-[7px] font-black px-1.5 rounded-full border border-white">
//                                       x{b.count}
//                                     </span>
//                                   )}
//                                 </div>
//                                 <div className="min-w-0 flex-1">
//                                   <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
//                                   <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
//                                 </div>
//                               </div>
//                             );
//                           })}
//                         </div>
//                       ) : (
//                         <p className="text-xs text-neutral-400 italic">No activity badges earned yet.</p>
//                       )}
//                     </div>

//                     {/* SECTION 2: PARENT RECOGNITION */}
//                     <div className="bg-orange-50/40 rounded-[18px] p-3 border border-orange-100">
//                       <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-orange-600 mb-3 flex items-center gap-1.5">
//                         <Heart className="w-3.5 h-3.5" /> Parent Recognition ({parentBadges.length})
//                       </h4>
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                         {parentBadges.map((b, i) => {
//                           const Icon = b.icon;
//                           const meta = getBadgeMeaning(b.badgeName);

//                           return (
//                             <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
//                               <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
//                                 <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
//                                   <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
//                                     <Icon className={`w-5 h-5 ${b.color}`} />
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="min-w-0 flex-1">
//                                 <div className="flex items-center justify-between gap-1">
//                                   <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
//                                   <span className="text-[8px] font-bold text-orange-600 shrink-0">By {b.sender}</span>
//                                 </div>
//                                 <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>

//                     {/* SECTION 3: TEACHER RECOGNITION */}
//                     <div className="bg-purple-50/40 rounded-[18px] p-3 border border-purple-100">
//                       <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-purple-600 mb-3 flex items-center gap-1.5">
//                         <BookOpen className="w-3.5 h-3.5" /> Teacher Recognition ({teacherBadges.length})
//                       </h4>
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                         {teacherBadges.map((b, i) => {
//                           const Icon = b.icon;
//                           const meta = getBadgeMeaning(b.badgeName);

//                           return (
//                             <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
//                               <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
//                                 <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
//                                   <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
//                                     <Icon className={`w-5 h-5 ${b.color}`} />
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="min-w-0 flex-1">
//                                 <div className="flex items-center justify-between gap-1">
//                                   <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
//                                   <span className="text-[8px] font-bold text-purple-600 shrink-0">{b.sender}</span>
//                                 </div>
//                                 <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>

//                   </div>
//                 </div>
//               </div>
//             )}
//     </div>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  Heart, BookOpen, Zap, Target, Smile, Plus, Calendar, BarChart2, Clock,
  Trophy, ChevronLeft, ChevronRight, ArrowRight, Compass, Brain, CalendarCheck,
  Leaf, Shield, Link, Book, Star, Microscope, Pi, BookOpenText, Landmark,
  FlaskConical, Atom, Shapes, Globe, User, Award, ArrowUpRight, Quote,
  Users, Sparkles, Sprout, Calculator, TrendingUp, Cpu, Briefcase, MoreHorizontal
} from 'lucide-react';

import MyTree from './MyTree';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getSubjectMeta = (subject) => {
  const clean = String(subject || "").trim().toLowerCase();

  if (SUBJECT_META[clean]) return SUBJECT_META[clean];
  if (clean.includes("math") && SUBJECT_META.maths) return SUBJECT_META.maths;
  if ((clean.includes("social") || clean.includes("sst")) && SUBJECT_META.social) return SUBJECT_META.social;
  if (clean.includes("science") && SUBJECT_META.science) return SUBJECT_META.science;
  if (clean.includes("english") && SUBJECT_META.english) return SUBJECT_META.english;
  if (clean.includes("physics") && SUBJECT_META.physics) return SUBJECT_META.physics;
  if (clean.includes("chem") && SUBJECT_META.chemistry) return SUBJECT_META.chemistry;
  if (clean.includes("bio") && SUBJECT_META.biology) return SUBJECT_META.biology;
  if (clean.includes("hist") && SUBJECT_META.history) return SUBJECT_META.history;

  return { label: subject || "Other", icon: Shapes };
};

const SUBJECT_META = {
  'Science': { label: "Science", icon: Microscope },
  'Mathematics': { label: "Mathematics", icon: Pi },
  'English Language and Literature': { label: "English", icon: BookOpenText },
  'Social Science': { label: "Social Science", icon: Globe },
  'Physics': { label: "Physics", icon: Atom },
  'Chemistry': { label: "Chemistry", icon: FlaskConical },
  'Biology': { label: "Biology", icon: Sprout },
  'History': { label: "History", icon: Landmark },
  'Accountancy': { label: "Accountancy", icon: Calculator },
  'Economics': { label: "Economics", icon: TrendingUp },
  'Computer Science': { label: "Computer Science", icon: Cpu },
  'Business Mgmt': { label: "Business Mgmt", icon: Briefcase },
  'other_sub': { label: "Other", icon: MoreHorizontal }
};



const AVAILABLE_LINK_BADGES = [
  { id: 'kept_going', title: 'Kept Going\nBadge', flatTitle: 'Kept Going Badge', desc: 'For never giving up this week.', icon: Award, bg: 'bg-orange-50', border: 'border-orange-100/80', text: 'text-orange-500', badgeBg: 'bg-orange-100 text-orange-600' },
  { id: 'consistency', title: 'Consistency\nStar', flatTitle: 'Consistency Star', desc: 'For studying consistently.', icon: Star, bg: 'bg-blue-50', border: 'border-blue-100/80', text: 'text-blue-500 fill-blue-100', badgeBg: 'bg-blue-100 text-blue-600' },
  { id: 'practice', title: 'Practice\nChampion', flatTitle: 'Practice Champion', desc: 'Great effort in solving questions!', icon: Trophy, bg: 'bg-purple-50', border: 'border-purple-100/80', text: 'text-purple-500', badgeBg: 'bg-purple-100 text-purple-600' },
  { id: 'curiosity', title: 'Curiosity\nBadge', flatTitle: 'Curiosity Badge', desc: 'For asking smart questions.', icon: Leaf, bg: 'bg-emerald-50', border: 'border-emerald-100/80', text: 'text-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-600' },
  { id: 'focus', title: 'Super Focus\nHero', flatTitle: 'Super Focus Hero', desc: 'For distraction-free study sessions.', icon: Zap, bg: 'bg-amber-50', border: 'border-amber-100/80', text: 'text-amber-500 fill-amber-100', badgeBg: 'bg-amber-100 text-amber-600' },
  { id: 'positivity', title: 'Positive\nMindset', flatTitle: 'Positive Mindset', desc: 'For staying calm and cheerful!', icon: Smile, bg: 'bg-rose-50', border: 'border-rose-100/80', text: 'text-rose-500', badgeBg: 'bg-rose-100 text-rose-600' }
];

const PLANT_STATES = {
  thriving: { label: "Thriving", img: "/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100 drop-shadow-md" },
  growing_steady: { label: "Growing Steady", img: "/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100 drop-shadow-sm" },
  needs_care: { label: "Needs Care", img: "/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-90 drop-shadow-sm" },
  revision_needed: { label: "Revision Needed", img: "/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-80 grayscale-[20%]" }
};

const treeTypes = {
  mango: { species: "Mango Tree", emoji: "🥭", imagePath: "/assets/TreeType/MangoTree.webp" },
  cherry: { species: "Cherry Blossom Tree", emoji: "🌸", imagePath: "/assets/TreeType/CherryBlossom.webp" },
  apple: { species: "Apple Tree", emoji: "🍎", imagePath: "/assets/TreeType/AppleTree.webp" },
  orange: { species: "Orange Tree", emoji: "🍊", imagePath: "/assets/TreeType/OrangeTree.webp" },
  gulmohar: { species: "Gulmohar Tree", emoji: "🌺", imagePath: "/assets/TreeType/GulmoharTree.webp" }
};

const WELLBEING_THEMES = {
  thriving: {
    mood: "Joyful", stress: "Very Low", score: 92, statusLabel: "Radiant & Energized ✨",
    tip: "Feeling super confident and enjoying study sessions!",
    aura1: "bg-emerald-300/45", aura2: "bg-amber-300/40", cardBorder: "border-emerald-200/70",
    arcStart: "#10B981", arcEnd: "#F59E0B", iconBg: "from-emerald-400 to-teal-500",
    iconRing: "ring-emerald-200/70", stressText: "text-emerald-600", stressBg: "bg-emerald-50/90 border-emerald-200/60",
    moodText: "text-amber-600", moodBg: "bg-amber-50/90 border-amber-200/60", pulseSpeed: "2.8s", faceType: "joyful"
  },
  balanced: {
    mood: "Good", stress: "Low", score: 76, statusLabel: "Calm & Focused 🌤️",
    tip: "Healthy emotional balance. Great rhythm between study and rest.",
    aura1: "bg-amber-300/40", aura2: "bg-emerald-200/40", cardBorder: "border-orange-200/60",
    arcStart: "#34D399", arcEnd: "#FB923C", iconBg: "from-amber-400 to-orange-500",
    iconRing: "ring-orange-200/70", stressText: "text-emerald-600", stressBg: "bg-emerald-50/90 border-emerald-200/60",
    moodText: "text-orange-500", moodBg: "bg-orange-50/90 border-orange-200/60", pulseSpeed: "3.6s", faceType: "good"
  },
  tired: {
    mood: "A Bit Tired", stress: "Moderate", score: 45, statusLabel: "Needs a Recharge 🌙",
    tip: "Energy is dipping slightly. A short break or early sleep will help!",
    aura1: "bg-sky-300/40", aura2: "bg-indigo-300/35", cardBorder: "border-sky-200/70",
    arcStart: "#38BDF8", arcEnd: "#818CF8", iconBg: "from-sky-400 to-indigo-500",
    iconRing: "ring-sky-200/70", stressText: "text-amber-600", stressBg: "bg-amber-50/90 border-amber-200/60",
    moodText: "text-indigo-600", moodBg: "bg-indigo-50/90 border-indigo-200/60", pulseSpeed: "5s", faceType: "tired"
  },
  stressed: {
    mood: "Overwhelmed", stress: "High", score: 22, statusLabel: "Needs Gentle Support 💛",
    tip: "Feeling test pressure. Send an encouraging note on the Family Wall!",
    aura1: "bg-rose-300/45", aura2: "bg-orange-300/40", cardBorder: "border-rose-200/80",
    arcStart: "#FB7185", arcEnd: "#EA580C", iconBg: "from-rose-500 to-orange-500",
    iconRing: "ring-rose-200/80", stressText: "text-rose-600", stressBg: "bg-rose-50/90 border-rose-200/60",
    moodText: "text-orange-600", moodBg: "bg-orange-50/90 border-orange-200/60", pulseSpeed: "1.8s", faceType: "stressed"
  }
};

export default function ParentDashboard() {
  const { activeChildId, activeChildName } = useOutletContext();
  const childName = activeChildName || "Student";
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);

  // States
  const [isChildConnected, setIsChildConnected] = useState(() => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return false;
      const user = JSON.parse(userStr);
      return user.linkedChildren && user.linkedChildren.length > 0;
    } catch (e) {
      return false;
    }
  });

  const [topicStats, setTopicStats] = useState([]);
  const [companionTree, setCompanionTree] = useState(null);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [parentBadges, setParentBadges] = useState([]);
  const [teacherBadges, setTeacherBadges] = useState([]);
  const [lovedOneBadges, setLovedOneBadges] = useState([]);
  const [upcomingTests, setUpcomingTests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [playBirdSound, setPlayBirdSound] = useState(false);

  // Dynamic Metrics States
  const [weeklyStats, setWeeklyStats] = useState({ testsTaken: 0, topicsImproving: 0, mindfulBreaks: 0, daysConsistent: 0 });
  const [overallGrowth, setOverallGrowth] = useState(0);
  const [needsCareCount, setNeedsCareCount] = useState(0);
  const [wellbeingState, setWellbeingState] = useState('balanced');

  const [familyNotes, setFamilyNotes] = useState([]);

  const [activeBadgeTab, setActiveBadgeTab] = useState('platform');
  const [showAllBadgesModal, setShowAllBadgesModal] = useState(false);
  const [showGiveBadgeModal, setShowGiveBadgeModal] = useState(false);
  const [selectedBadgeId, setSelectedBadgeId] = useState('kept_going');
  const [badgeSender, setBadgeSender] = useState('');

  const activeWellbeing = WELLBEING_THEMES[wellbeingState] || WELLBEING_THEMES.balanced;

  // Force connection status if context provides an ID
  useEffect(() => {
    if (activeChildId) {
      setIsChildConnected(true);
    }
  }, [activeChildId]);

  // Main Data Fetch
  useEffect(() => {
    const fetchParentData = async () => {
      if (!activeChildId) return;

      setIsLoading(true);
      try {
        const token = localStorage.getItem('token');

        // 1. Dashboard Stats
        const dashRes = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats?childId=${activeChildId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (dashRes.ok) {
          const dashData = await dashRes.json();

          setTopicStats(dashData.garden || []);
          setCompanionTree(dashData.companionTree);
          setWeeklyStats(dashData.weeklyStats || { testsTaken: 0, topicsImproving: 0, mindfulBreaks: 0, daysConsistent: 0 });
          setFamilyNotes(dashData.familyNotes || []);

          // 🌟 DYNAMICALLY CHECK TODAY'S MOOD FROM SEED PROFILE
          const todayKey = new Date().toISOString().split('T')[0]; // Format: "2026-10-14"
          const studentMoodMap = dashData.moodHistory || {};
          const todayMoodStr = studentMoodMap[todayKey] || "Good"; // e.g. "Tired"

          // Map student string to your theme keys ('thriving' | 'balanced' | 'tired' | 'stressed')
          const moodMapping = {
            "Great": "thriving",
            "Good": "balanced",
            "Okay": "Okay",
            "Tired": "tired",
            "Stressed": "stressed"
          };
          setWellbeingState(moodMapping[todayMoodStr] || "balanced");

          // Calc Snapshot
          const topics = dashData.garden || [];
          const avg = topics.length ? topics.reduce((acc, t) => acc + t.avgScore, 0) / topics.length : 0;
          setOverallGrowth(Math.round(avg));
          setNeedsCareCount(topics.filter(t => t.avgScore < 50).length);

          // Format Badges
          const allBadges = dashData.earnedBadges || [];
          setEarnedBadges(allBadges.filter(b => b.senderType === 'platform' || !b.senderType));

          const formatBadge = (b) => {
            const visual = AVAILABLE_LINK_BADGES.find(v => v.id === b.badgeId) || AVAILABLE_LINK_BADGES[0];
            return {
              ...b,
              sender: b.senderName || 'HeyColugo',
              initial: (b.senderName || 'H').charAt(0).toUpperCase(),
              isParent: b.senderType === 'parent',
              date: new Date(b.lastEarned).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              icon: visual.icon, color: visual.text, bg: visual.bg, pill: `${visual.badgeBg} ${visual.border}`
            };
          };

          const pBadges = allBadges.filter(b => b.senderType === 'parent').map(formatBadge);
          const tBadges = allBadges.filter(b => b.senderType === 'teacher').map(formatBadge);

          setParentBadges(pBadges);
          setTeacherBadges(tBadges);
          setLovedOneBadges([...pBadges, ...tBadges].sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned)));
        }

        // 2. Schedule Data
        const schedRes = await fetch(`${API_BASE_URL}/api/tests/schedule?childId=${activeChildId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (schedRes.ok) {
          const schedData = await schedRes.json();

          if (schedData && schedData.dayAssignments) {
            // 🌟 UPDATE THIS MAPPING TO READ SUBJECT CONFIGS 🌟
            const formattedTests = Object.entries(schedData.dayAssignments).map(([day, subject]) => {
              const config = schedData.subjectConfigs?.[subject] || {};

              // Determine format label based on student settings
              let formatLabel = config.format || "Practice Test";
              if (config.testType === 'MCQ' || config.format?.includes('MCQ')) {
                formatLabel = "MCQ Based Test";
              } else if (config.marks) {
                formatLabel = `${config.marks} Marks`;
              }

              // Get chapter/topic summary
              const chaptersText = Array.isArray(config.chapters) ? config.chapters.join(', ') : (config.chapters || "Scheduled Syllabus");

              return {
                subject: subject,
                meta: getSubjectMeta(subject),
                config: {
                  format: formatLabel,
                  chapter: chaptersText,
                  difficulty: config.difficulty || 'Adaptive'
                },
                isToday: false,
                dateLabel: day
              };
            });
            setUpcomingTests(formattedTests);
          } else {
            setUpcomingTests([]);
          }
        }

      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchParentData();
  }, [activeChildId]);

  // Helpers
  const getBadgeMeaning = (badgeName) => {
    const meanings = {
      "Growing Mind": { meaning: "Steadily improving scores & mastering new concepts.", rim: "from-emerald-400 via-teal-200 to-emerald-600", shadow: "shadow-[0_5px_0_#047857,0_10px_18px_rgba(16,185,129,0.28)]", ribbon: "#059669" },
      "Curious Explorer": { meaning: "Diving deep into diverse subjects with curiosity.", rim: "from-sky-400 via-blue-200 to-blue-600", shadow: "shadow-[0_5px_0_#1D4ED8,0_10px_18px_rgba(59,130,246,0.28)]", ribbon: "#2563EB" },
      "Deep Thinker": { meaning: "Excelling in analytical & conceptual questions.", rim: "from-purple-400 via-fuchsia-200 to-purple-700", shadow: "shadow-[0_5px_0_#6D28D9,0_10px_18px_rgba(147,51,234,0.28)]", ribbon: "#7C3AED" },
      "Consistency Champion": { meaning: "Showing up daily to build unstoppable study habits.", rim: "from-amber-400 via-yellow-200 to-orange-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.3)]", ribbon: "#D97706" },
      "Strong Roots": { meaning: "Building rock-solid fundamentals across core topics.", rim: "from-emerald-500 via-green-200 to-teal-700", shadow: "shadow-[0_5px_0_#065F46,0_10px_18px_rgba(5,150,105,0.28)]", ribbon: "#047857" },
      "Resilient Learner": { meaning: "Bouncing back stronger after challenging tests.", rim: "from-indigo-400 via-blue-200 to-indigo-700", shadow: "shadow-[0_5px_0_#3730A3,0_10px_18px_rgba(99,102,241,0.28)]", ribbon: "#4F46E5" },
      "Reflection Star": { meaning: "Taking mindful breaks & reflecting on progress.", rim: "from-yellow-300 via-amber-100 to-amber-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(234,179,8,0.35)]", ribbon: "#CA8A04" }
    };
    return meanings[badgeName] || {
      meaning: "Earned through dedication, effort, and consistent learning.",
      rim: "from-amber-400 via-yellow-200 to-amber-600", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.28)]", ribbon: "#D97706"
    };
  };

  const getDashboardBadgeUI = (badgeName) => {
    const dict = {
      "Growing Mind": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
      "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
      "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
      "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
      "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" },
      "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-indigo-100 to-blue-50" },
      "Strong Roots": { icon: Target, color: "text-emerald-600", bg: "from-emerald-100 to-teal-50" }
    };
    return dict[badgeName] || { icon: Trophy, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" };
  };

  // const getBehavioralGarden = () => {
  //   return [
  //     { 
  //       label: 'Consistency', 
  //       status: weeklyStats?.daysConsistent >= 3 ? 'Thriving' : 'Needs Care', 
  //       img: weeklyStats?.daysConsistent >= 3 ? 'Thriving' : 'NeedCares', 
  //       color: weeklyStats?.daysConsistent >= 3 ? 'text-emerald-500' : 'text-amber-500' 
  //     },
  //     { 
  //       label: 'Confidence', 
  //       status: overallGrowth >= 70 ? 'Growing' : 'Steady', 
  //       img: overallGrowth >= 70 ? 'Thriving' : 'GrowingSteady', 
  //       color: 'text-emerald-500' 
  //     },
  //     { 
  //       label: 'Concepts', 
  //       status: weeklyStats?.topicsImproving > 0 ? 'Improving' : 'Revision Needed', 
  //       img: weeklyStats?.topicsImproving > 0 ? 'Thriving' : 'RevisionNeeded', 
  //       color: weeklyStats?.topicsImproving > 0 ? 'text-emerald-500' : 'text-red-400' 
  //     },
  //     { 
  //       label: 'Focus', 
  //       status: weeklyStats?.testsTaken > 0 ? 'Good' : 'Needs Care', 
  //       img: weeklyStats?.testsTaken > 0 ? 'GrowingSteady' : 'NeedCares', 
  //       color: 'text-emerald-500' 
  //     },
  //     { 
  //       label: 'Wellbeing', 
  //       status: weeklyStats?.mindfulBreaks > 0 ? 'Balanced' : 'Steady', 
  //       img: weeklyStats?.mindfulBreaks > 0 ? 'Thriving' : 'GrowingSteady', 
  //       color: 'text-emerald-500' 
  //     }
  //   ];
  // };

  const getBehavioralGarden = () => {
    // 1-hr vs 3-hr Focus Logic
    const shortAvg = weeklyStats?.shortTestAvg; // e.g., 78 (from <= 60 min tests)
    const longAvg = weeklyStats?.longTestAvg;   // e.g., 42 (from >= 150 min tests)

    let focusItem = {
      label: 'Focus',
      status: weeklyStats?.testsTaken > 0 ? 'Good' : 'Needs Care',
      img: weeklyStats?.testsTaken > 0 ? 'GrowingSteady' : 'NeedCares',
      color: weeklyStats?.testsTaken > 0 ? 'text-emerald-500' : 'text-amber-500',
      note: weeklyStats?.testsTaken > 0 ? 'Maintaining steady focus in tests.' : 'No recent tests taken to measure focus.'
    };

    if (shortAvg != null && longAvg != null) {
      const drop = shortAvg - longAvg;
      if (shortAvg >= 65 && (longAvg < 50 || drop >= 20)) {
        focusItem = {
          label: 'Focus',
          status: 'Needs Care',
          img: 'NeedCares',
          color: 'text-amber-500',
          note: `Scores well in 1-hr tests (${shortAvg}%), but drops in 3-hr tests (${longAvg}%). Needs stamina practice.`
        };
      } else if (longAvg >= 70) {
        focusItem = {
          label: 'Focus',
          status: 'Thriving',
          img: 'Thriving',
          color: 'text-emerald-500',
          note: `Strong focus even in 3-hr tests (${longAvg}%).`
        };
      } else {
        focusItem = {
          label: 'Focus',
          status: 'Steady',
          img: 'GrowingSteady',
          color: 'text-emerald-500',
          note: `Consistent across 1-hr (${shortAvg}%) and 3-hr (${longAvg}%) tests.`
        };
      }
    }

    return [
      {
        label: 'Consistency',
        status: weeklyStats?.daysConsistent >= 3 ? 'Thriving' : 'Needs Care',
        img: weeklyStats?.daysConsistent >= 3 ? 'Thriving' : 'NeedCares',
        color: weeklyStats?.daysConsistent >= 3 ? 'text-emerald-500' : 'text-amber-500',
        note: `${weeklyStats?.daysConsistent || 0} consistent days this week.`
      },
      {
        label: 'Confidence',
        status: overallGrowth >= 70 ? 'Growing' : 'Steady',
        img: overallGrowth >= 70 ? 'Thriving' : 'GrowingSteady',
        color: 'text-emerald-500',
        note: `Overall average is ${overallGrowth}%.`
      },
      {
        label: 'Concepts',
        status: weeklyStats?.topicsImproving > 0 ? 'Improving' : 'Revision Needed',
        img: weeklyStats?.topicsImproving > 0 ? 'Thriving' : 'RevisionNeeded',
        color: weeklyStats?.topicsImproving > 0 ? 'text-emerald-500' : 'text-red-400',
        note: `${weeklyStats?.topicsImproving || 0} topics improving.`
      },
      focusItem,
      {
        label: 'Wellbeing',
        status: weeklyStats?.mindfulBreaks > 0 ? 'Balanced' : 'Steady',
        img: weeklyStats?.mindfulBreaks > 0 ? 'Thriving' : 'GrowingSteady',
        color: 'text-emerald-500',
        note: `${weeklyStats?.mindfulBreaks || 0} mindful breaks taken.`
      }
    ];
  };

  const getWeeklyHighlight = () => {
    if (weeklyStats?.daysConsistent >= 3) return `${childName} stayed consistent even on busy days. That's a great study streak!`;
    if (topicStats?.some(t => t.avgScore >= 85)) return `${childName} scored exceptionally well in recent tests. Great mastery!`;
    if (weeklyStats?.topicsImproving > 0) return `${childName} showed real improvement in their focus subjects this week.`;
    if (weeklyStats?.mindfulBreaks >= 2) return `${childName} is balancing study and wellbeing perfectly with mindful breaks.`;
    return `${childName} is building a steady foundation. Send a badge to encourage them!`;
  };

  const handleGiveBadgeSubmit = async (e) => {
    e.preventDefault();
    if (!badgeSender.trim()) {
      Swal.fire({ title: 'Missing Name', text: 'Please enter who this badge is from (e.g., Mom, Dad).', icon: 'warning', confirmButtonColor: '#5B7B5B', customClass: { popup: 'rounded-[24px]' } });
      return;
    }

    const selectedBadgeMeta = AVAILABLE_LINK_BADGES.find(b => b.id === selectedBadgeId);

    if (!activeChildId) {
      Swal.fire('Error', 'No connected child found.', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard/give-badge`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          childId: activeChildId,
          badgeId: selectedBadgeMeta.id,
          badgeName: selectedBadgeMeta.flatTitle,
          senderName: badgeSender.trim()
        })
      });

      if (response.ok) {
        const newBadge = {
          id: Date.now(),
          badgeId: selectedBadgeMeta.id,
          badgeName: selectedBadgeMeta.flatTitle,
          senderType: 'parent',
          senderName: badgeSender.trim(),
          sender: badgeSender.trim(),
          initial: badgeSender.trim().charAt(0).toUpperCase(),
          isParent: true,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          lastEarned: new Date(),
          icon: selectedBadgeMeta.icon,
          color: selectedBadgeMeta.text,
          bg: selectedBadgeMeta.bg,
          pill: `${selectedBadgeMeta.badgeBg} ${selectedBadgeMeta.border}`
        };

        setParentBadges([newBadge, ...parentBadges]);
        setLovedOneBadges([newBadge, ...lovedOneBadges].sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned)));

        setShowGiveBadgeModal(false);
        setBadgeSender('');

        Swal.fire({
          title: 'Badge Sent! 🏅',
          text: `${childName} will be thrilled to see your appreciation!`,
          icon: 'success',
          timer: 2200,
          showConfirmButton: false,
          customClass: { popup: 'rounded-[24px]' }
        });
      } else {
        const errData = await response.json();
        Swal.fire('Error', errData.message || 'Failed to send badge.', 'error');
      }
    } catch (error) {
      Swal.fire('Error', 'Connection failed.', 'error');
    }
  };

  const handleConnectChild = async () => {
    const { value: email, isConfirmed } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Connect Your Child</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter the email address your child uses for HeyColugo to sync their academic journey with your dashboard.</p>
          <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Child's Email Address</label>
          <input type="email" id="child-email" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 shadow-inner" placeholder="student@example.com" />
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send OTP Code',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      showLoaderOnConfirm: true,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: async () => {
        const emailInput = document.getElementById('child-email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailInput || !emailRegex.test(emailInput)) {
          Swal.showValidationMessage('Please enter a valid email address.');
          return false;
        }

        try {
          const response = await fetch(`${API_BASE_URL}/api/auth/request-child-link`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ childEmail: emailInput })
          });

          const data = await response.json();
          if (!response.ok) throw new Error(data.message);

          return emailInput;
        } catch (error) {
          Swal.showValidationMessage(error.message || 'Failed to send OTP. Please try again.');
          return false;
        }
      }
    });

    if (isConfirmed && email) {
      showOtpPopup(email);
    }
  };

  const showOtpPopup = (email) => {
    let timerInterval;
    let timeLeft = 120;

    Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Verify Connection</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-5 leading-relaxed">We've sent a 6-digit verification code to <b>${email}</b>. Enter it below to complete the connection.</p>
          <input type="text" id="otp-input" maxlength="6" class="w-full text-center tracking-[0.75em] font-mono text-2xl p-4 rounded-[16px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none shadow-inner mb-4 bg-white" placeholder="••••••" />
          <div class="flex justify-between items-center text-xs font-medium px-1">
            <span id="timer-display" class="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">02:00</span>
            <button id="resend-btn" disabled class="text-neutral-400 cursor-not-allowed transition-colors font-bold uppercase tracking-wider text-[10px]">Resend Code</button>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Verify & Link Account',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      didOpen: () => {
        const timerDisplay = document.getElementById('timer-display');
        const resendBtn = document.getElementById('resend-btn');
        const otpInput = document.getElementById('otp-input');

        otpInput.addEventListener('input', function (e) {
          this.value = this.value.replace(/[^0-9]/g, '');
        });

        timerInterval = setInterval(() => {
          timeLeft--;
          const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
          const s = (timeLeft % 60).toString().padStart(2, '0');
          if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;

          if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (timerDisplay) {
              timerDisplay.innerText = "00:00";
              timerDisplay.className = "text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50";
            }
            if (resendBtn) {
              resendBtn.disabled = false;
              resendBtn.className = "text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer";
              resendBtn.onclick = () => {
                Swal.close();
                showOtpPopup(email);
              };
            }
          }
        }, 1000);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
      preConfirm: async () => {
        const otp = document.getElementById('otp-input').value;
        if (otp.length !== 6) {
          Swal.showValidationMessage('Please enter a valid 6-digit code.');
          return false;
        }

        try {
          const response = await fetch(`${API_BASE_URL}/api/auth/verify-child-link`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ childEmail: email, otp })
          });

          const data = await response.json();
          if (!response.ok) throw new Error(data.message);

          return data.updatedUser;
        } catch (error) {
          Swal.showValidationMessage(error.message || 'Invalid OTP');
          return false;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.setItem('user', JSON.stringify(result.value));
        Swal.fire({
          title: 'Connected! 🎉',
          text: `You have successfully linked accounts.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        }).then(() => {
          setIsChildConnected(true);
        });
      }
    });
  };

  const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
    if (!hasTakenTest) return 'growing_steady';
    if (daysSinceLast > 14 || avgScore < 35) return 'revision_needed';
    if (daysSinceLast > 7 || avgScore < 50) return 'needs_care';
    if (avgScore >= 80) return 'thriving';
    return 'growing_steady';
  };



  const handleAddNote = async () => {
    const { value: formValues } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight">Write a Note 💛</div>',
      html: `
        <div class="flex flex-col gap-4 text-left mt-2 px-1">
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Your Message</label>
            <textarea id="swal-note" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 resize-none transition-all shadow-inner" rows="3" placeholder="E.g., Proud of your consistency! Keep going!"></textarea>
          </div>
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">From</label>
            <input id="swal-author" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm text-neutral-700 transition-all shadow-inner" placeholder="E.g., Mom, Dad, Grandpa" maxlength="15" />
          </div>
        </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Stick to Wall 📌',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const note = document.getElementById('swal-note').value.trim();
        const author = document.getElementById('swal-author').value.trim();
        if (!note || !author) {
          Swal.showValidationMessage('Please fill out both the message and your name.');
          return false;
        }
        return { note, author };
      }
    });

    if (formValues) {
      const bgs = ["bg-yellow-100", "bg-green-100", "bg-blue-100", "bg-pink-100"];
      const rots = ["rotate-2", "-rotate-2", "rotate-3", "-rotate-3", "rotate-1"];
      const payload = {
        childId: activeChildId,
        text: formValues.note,
        author: formValues.author,
        bg: bgs[Math.floor(Math.random() * bgs.length)],
        rotation: rots[Math.floor(Math.random() * rots.length)]
      };

      try {
        const res = await fetch(`${API_BASE_URL}/api/dashboard/add-note`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          setFamilyNotes((prev) => [data.note, ...prev]);

          Swal.fire({
            title: 'Note Posted! 🎉',
            text: `${childName} will see your message on their wall.`,
            icon: 'success',
            confirmButtonColor: '#5B7B5B',
            timer: 2500,
            showConfirmButton: false,
            customClass: { popup: 'rounded-[24px]' }
          });
        } else {
          const errData = await res.json();
          Swal.fire('Error', errData.message || 'Could not save note.', 'error');
        }
      } catch (err) {
        Swal.fire('Error', 'Connection failed.', 'error');
      }
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-6 pb-24 lg:px-8 hide-scroll pt-4 md:pt-6 relative font-sans">

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
          animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0; 
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 2px 8px -2px rgba(0, 0, 0, 0.03);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(124, 154, 123, 0.2);
        }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {!isChildConnected ? (
        <div className="animate-slide-up-fade flex flex-col items-center justify-between sm:justify-center w-full px-3 sm:px-6 py-2 sm:py-6 mx-auto max-w-4xl min-h-[calc(100vh-135px)] sm:min-h-[72vh]">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-2.5 sm:mb-6 shrink-0">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-50 to-emerald-100/60 rounded-full flex items-center justify-center mb-2 sm:mb-3.5 shadow-sm border border-emerald-200/70 relative group">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#5B7B5B] group-hover:scale-110 transition-transform duration-500" />
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-pulse" />
            </div>

            <h1 className="font-serif text-lg sm:text-3xl lg:text-4xl text-neutral-900 font-extrabold mb-1 sm:mb-2 tracking-tight">
              Welcome to Parent Dashboard
            </h1>
            <p className="text-[10px] sm:text-xs md:text-sm text-neutral-500 leading-snug font-medium px-2">
              Stay connected with your child's learning journey, wellbeing insights, and daily growth.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full mb-3 sm:mb-6 shrink-0">
            <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-blue-100 shrink-0">
                <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
                Track Progress
              </h3>
              <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
                Live test scores, topic garden & growth stats.
              </p>
            </div>

            <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-orange-50 text-orange-500 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-orange-100 shrink-0">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
                Wellbeing Check
              </h3>
              <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
                Monitor mood & stress for healthy learning.
              </p>
            </div>

            <div className="glass-card bg-white/70 p-2.5 sm:p-4 rounded-[14px] sm:rounded-[20px] border border-neutral-100 shadow-xs flex flex-col items-center sm:items-start text-center sm:text-left hover:-translate-y-0.5 transition-transform">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] bg-purple-50 text-purple-600 flex items-center justify-center mb-1.5 sm:mb-2.5 border border-purple-100 shrink-0">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-bold font-serif text-neutral-900 text-[11px] sm:text-sm leading-tight mb-0.5 sm:mb-1">
                Motivate Daily
              </h3>
              <p className="text-[8px] sm:text-[11px] text-neutral-500 leading-tight line-clamp-2">
                Send love notes & appreciation badges.
              </p>
            </div>
          </div>

          <div className="w-full bg-gradient-to-r from-[#F0F5F0]/90 via-white to-[#FAF8F3] border border-[#5B7B5B]/25 rounded-[18px] sm:rounded-[22px] p-3 sm:p-4 mb-3 sm:mb-6 shadow-xs shrink-0 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2.5 sm:mb-3">
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#5B7B5B]" /> How to Connect Your Child (3 Easy Steps)
              </span>
              <span className="text-[8px] sm:text-[9px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                Takes 30 Secs ⚡
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 relative">
              <div
                onClick={handleConnectChild}
                className="bg-white/90 border border-neutral-200/70 hover:border-[#5B7B5B] rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 cursor-pointer transition-all group relative"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-neutral-900 group-hover:bg-[#5B7B5B] text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs transition-colors">
                  1
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
                    Enter Email
                  </h4>
                  <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
                    Click below & type your child's student email.
                  </p>
                </div>
                <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-neutral-300 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
              </div>

              <div className="bg-white/90 border border-neutral-200/70 rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 relative">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-500 text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs">
                  2
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
                    Get 6-Digit OTP
                  </h4>
                  <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
                    Check your child's email inbox for the code.
                  </p>
                </div>
                <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-neutral-300 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
              </div>

              <div className="bg-white/90 border border-neutral-200/70 rounded-[12px] sm:rounded-[14px] p-2 sm:p-3 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5B7B5B] text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0 shadow-xs">
                  3
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 leading-tight mb-0.5">
                    Verify & View
                  </h4>
                  <p className="text-[8px] sm:text-[10px] text-neutral-500 leading-tight">
                    Enter OTP to unlock their live dashboard!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col items-center shrink-0">
            <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-extrabold text-[#5B7B5B] mb-1.5 animate-bounce">
              <span>👇 Start Step 1 Here</span>
            </div>

            <button
              onClick={handleConnectChild}
              className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3 sm:px-10 sm:py-4 rounded-[14px] sm:rounded-[18px] text-xs sm:text-sm font-bold shadow-lg hover:bg-[#5B7B5B] hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-2.5 group"
            >
              <Link className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:rotate-45 transition-transform duration-300" />
              <span>Connect Your Child Now</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[9px] sm:text-[10px] text-neutral-400 font-medium mt-2 text-center">
              💡 You can also add or switch children anytime from the <span className="font-bold text-neutral-600">My Child</span> menu in the sidebar.
            </p>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

          {/* --- ROW 1: GROWTH GARDEN & LEARNING SNAPSHOT --- */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">

            <div className="animate-slide-up-fade xl:col-span-6 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between" style={{ animationDelay: '0.3s' }}>
              <div className="mb-6">
                <h2 className="text-lg sm:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2 mb-1 tracking-tight">
                  {childName}'s Growth Garden <Leaf className="w-5 h-5 text-[#7C9A7B] fill-[#7C9A7B]/20" />
                </h2>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Small steps. Real progress. We're proud of you!</p>
              </div>

              <div className="flex justify-between items-end px-1 sm:px-4">
                {getBehavioralGarden().map((plant, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center group relative cursor-pointer">
                    {plant.note && (
                      <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity absolute -top-14 left-1/2 -translate-x-1/2 w-40 bg-neutral-900 text-white text-[9px] font-medium p-2 rounded-xl shadow-lg z-50 leading-tight">
                        {plant.note}
                      </div>
                    )}
                    <img src={`/assets/PlantGrowth/${plant.img}.webp`} alt={plant.label} className="w-10 h-10 sm:w-14 sm:h-14 object-contain mb-3 hover:-translate-y-1 transition-transform" />
                    <span className="text-[9px] sm:text-[11px] font-bold text-neutral-800 leading-tight">{plant.label}</span>
                    <span className={`text-[8px] sm:text-[9px] font-black mt-0.5 ${plant.color}`}>{plant.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 shadow-sm flex flex-col justify-between" style={{ animationDelay: '0.2s' }}>
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 mb-0.5 tracking-tight">Learning Snapshot</h3>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">How {childName} is doing overall</p>
              </div>

              <div className="flex flex-row sm:flex-row items-center justify-between gap-6 sm:gap-8 flex-1">
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full border-[6px] sm:border-[8px] border-emerald-500/20 shadow-sm">
                    <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
                      <path
                        className="text-[#5B7B5B]"
                        strokeDasharray={`${overallGrowth}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="3"
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dasharray 1s ease' }}
                      />
                    </svg>
                    <div className="text-center relative z-10">
                      <span className="text-2xl sm:text-3xl font-black text-neutral-800">{overallGrowth}%</span>
                      <p className="text-[7px] sm:text-[8px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Overall Growth</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-5 flex-1 w-full">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-blue-50 p-1.5 rounded-lg"><BookOpen className="w-4 h-4 text-blue-500" /></div> Tests Taken
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">{weeklyStats.testsTaken || 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-purple-50 p-1.5 rounded-lg"><BookOpenText className="w-4 h-4 text-purple-500" /></div> Topics Improved
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">{weeklyStats.topicsImproving || 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-red-50 p-1.5 rounded-lg"><Target className="w-4 h-4 text-red-400" /></div> Needs Care
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">{needsCareCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Highlight */}
            {/* <div className="animate-slide-up-fade bg-orange-50/40 xl:col-span-2 rounded-[24px] border border-orange-100 p-6 shadow-sm flex flex-col justify-center relative overflow-hidden" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-orange-400 fill-orange-200" />
                <h3 className="font-bold text-neutral-800 tracking-tight">This Week's Highlight</h3>
              </div>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed relative z-10">
                {getWeeklyHighlight()}
              </p>
              <img src="/assets/Caracters/HappySeed.webp" alt="Mascot" className="absolute bottom-2 right-2 w-20 h-20 opacity-80" />
            </div> */}
<div
  className="animate-slide-up-fade xl:col-span-2 rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-orange-50/90 via-amber-50/50 to-white border border-orange-200/70 p-3.5 sm:p-5 shadow-sm flex flex-col justify-center gap-2 relative overflow-hidden"
  style={{ animationDelay: '0.4s' }}
>
  {/* Soft ambient glow */}
  <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-orange-200/30 blur-2xl pointer-events-none" />

  {/* Top Content */}
  <div className="relative z-10 ">
    <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-xs shrink-0">
        <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
      </span>
      <h3 className="text-xs sm:text-xs font-bold text-neutral-900 tracking-tight">
        This Week's Highlight
      </h3>
    </div>

    <p className="text-[11px] sm:text-xs text-neutral-600 font-medium leading-snug sm:leading-relaxed">
      {getWeeklyHighlight()}
    </p>
  </div>

  {/* Compact Action Button (sits tightly right below text) */}
  <div className="relative z-10 flex items-center">
    <button
      type="button"
      onClick={() => setShowGiveBadgeModal(true)}
      className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-orange-700 bg-white hover:bg-orange-500 hover:text-white border border-orange-200/90 hover:border-orange-500 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-xs active:scale-95 transition-all cursor-pointer group"
    >
      <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500 fill-orange-200 group-hover:text-white group-hover:fill-white/30 transition-colors shrink-0" />
      <span>Send a Badge to {childName}</span>
      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
    </button>
  </div>

  <img
    src="/assets/Caracters/HappySeed.webp"
    alt="Mascot"
    className="absolute bottom-0 right-2 w-16 h-16 sm:w-20 sm:h-20 object-contain opacity-85 pointer-events-none"
  />
</div>

          </div>

          {/* --- ROW 2: GROWTH TREE & WELLBEING --- */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-visible flex flex-col hover:z-50 transition-all duration-300"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="flex flex-row items-center justify-between mb-3 sm:mb-4 relative z-10">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-1">
                    <h3 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
                      {companionTree?.customName || "Wisdom Tree"}
                    </h3>
                    <span className="bg-white text-[#5B7B5B] text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1 uppercase tracking-wide">
                      {companionTree?.species || "Mango Tree"} {treeTypes[companionTree?.species?.toLowerCase().split(' ')[0]]?.emoji || "🌱"}
                    </span>
                  </div>
                  <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic">
                    "{companionTree?.subtitle || "Growing steady every day."}"
                  </p>
                </div>
              </div>

              <div className="flex-1 flex flex-row items-center justify-between relative z-10 gap-3 sm:gap-6">
                {/* Left: Evolution Stats */}
                <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
                  <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
                      <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">
                        {companionTree?.totalXP || 0}/{companionTree?.nextLevelXP || 100} XP
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">Level {companionTree?.currentLevel || 1}</p>
                    {companionTree?.nextLevelXP !== "Max" && (
                      <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
                          style={{ width: `${Math.min(((companionTree?.totalXP || 0) / (companionTree?.nextLevelXP || 100)) * 100, 100)}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Live SVG MyTree (No Flip, Hover Zoom) */}
                <div className="w-1/2 flex items-end justify-center relative h-28 sm:h-36 md:h-48 group cursor-pointer">
                  <div className="relative w-full h-full animate-float z-10 flex items-end justify-center pointer-events-none">
                    <div className="w-[160%] h-[160%] sm:w-[170%] sm:h-[170%] relative bottom-[-5%] flex items-end justify-center origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.5] group-hover:-translate-y-2">
                      {/* <MyTree
                        xp={companionTree?.totalXP || 0}
                        type={companionTree?.svgTreeType || companionTree?.species?.toLowerCase().split(' ')[0] || "apple"}
                        badgeCount={earnedBadges.length + parentBadges.length + teacherBadges.length} // 👈 Updated this line
                        weather="fresh"
                        playBirdSound={false}
                      /> */}
                      <MyTree
                        xp={companionTree?.totalXP || 0}
                        type={companionTree?.svgTreeType || "apple"}
                        flowers={companionTree?.treeRewards?.flowers || 0}
                        fruits={companionTree?.treeRewards?.fruits || 0}
                        butterflies={companionTree?.treeRewards?.butterflies || 0}
                        birds={companionTree?.treeRewards?.birds || 0}
                        playBirdSound={playBirdSound}
                      />
                    </div>
                  </div>
                  <div className="absolute bottom-1 w-24 sm:w-32 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-125 group-hover:opacity-30"></div>
                </div>
              </div>
            </div>

            <div
              id="wellbeing-checkin"
              className={`animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden border transition-all duration-700 ${activeWellbeing.cardBorder}`}
              style={{ animationDelay: '0.4s' }}
            >
              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes wbOrbDrift1 {
                  0%, 100% { transform: translate(0px, 0px) scale(1); }
                  50% { transform: translate(18px, -12px) scale(1.18); }
                }
                @keyframes wbOrbDrift2 {
                  0%, 100% { transform: translate(0px, 0px) scale(1); }
                  50% { transform: translate(-16px, 14px) scale(1.15); }
                }
                @keyframes wbBreathRing {
                  0%, 100% { transform: scale(1); opacity: 0.35; }
                  50% { transform: scale(1.28); opacity: 0.08; }
                }
                @keyframes wbFloatParticle {
                  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.4; }
                  50% { transform: translateY(-10px) scale(1.2); opacity: 0.85; }
                }
                @keyframes wbEmojiBob {
                  0%, 100% { transform: translateY(0px) rotate(0deg); }
                  50% { transform: translateY(-3px) rotate(3deg); }
                }
                .wb-orb-1 { animation: wbOrbDrift1 6s ease-in-out infinite; }
                .wb-orb-2 { animation: wbOrbDrift2 8s ease-in-out infinite; }
                .wb-particle { animation: wbFloatParticle 3.5s ease-in-out infinite; }
                .wb-emoji-bob { animation: wbEmojiBob 3s ease-in-out infinite; }
              `}} />

              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl transition-colors duration-700 wb-orb-1 ${activeWellbeing.aura1}`} />
                <div className={`absolute -bottom-12 -right-10 w-40 h-40 rounded-full blur-2xl transition-colors duration-700 wb-orb-2 ${activeWellbeing.aura2}`} />
                <span className="wb-particle absolute top-12 left-6 w-2 h-2 rounded-full bg-amber-300/60" style={{ animationDelay: '0.2s' }} />
                <span className="wb-particle absolute top-20 right-8 w-2.5 h-2.5 rounded-full bg-emerald-300/60" style={{ animationDelay: '1.1s' }} />
                <span className="wb-particle absolute bottom-20 left-10 w-1.5 h-1.5 rounded-full bg-orange-300/60" style={{ animationDelay: '0.7s' }} />
              </div>

              <div className="relative z-10 flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base sm:text-lg font-serif text-neutral-900 font-bold tracking-tight">
                      Wellbeing Check-in
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">
                    Emotional balance supports better learning.
                  </p>
                </div>
                {/* 
                <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md p-1 rounded-full border border-neutral-200/60 shadow-2xs shrink-0" title="Preview Mood Atmospheres">
                  {[
                    { key: 'thriving', dot: 'bg-emerald-500', label: 'Joyful' },
                    { key: 'balanced', dot: 'bg-orange-400', label: 'Good' },
                    { key: 'tired', dot: 'bg-sky-500', label: 'Tired' },
                    { key: 'stressed', dot: 'bg-rose-500', label: 'High Stress' }
                  ].map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setWellbeingState(m.key)}
                      title={`Preview: ${m.label}`}
                      className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all ${
                        wellbeingState === m.key ? 'scale-125 ring-2 ring-neutral-800/30' : 'opacity-45 hover:opacity-80'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} />
                    </button>
                  ))}
                </div> */}
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center my-1 flex-1">
                <div className="mb-1.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-md border border-neutral-200/60 shadow-2xs">
                  <span className="text-[8px] sm:text-[9px] font-extrabold text-neutral-700 tracking-wide">
                    {activeWellbeing.statusLabel}
                  </span>
                </div>

                <div className="relative w-44 h-24 sm:w-48 sm:h-26 flex items-end justify-center">
                  <svg viewBox="0 0 200 115" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="wbArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={activeWellbeing.arcStart} />
                        <stop offset="100%" stopColor={activeWellbeing.arcEnd} />
                      </linearGradient>
                      <filter id="wbGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={activeWellbeing.arcEnd} floodOpacity="0.35" />
                      </filter>
                    </defs>

                    <path
                      d="M 20 100 A 80 80 0 0 1 180 100"
                      fill="none" stroke="#E5E7EB" strokeWidth="14"
                      strokeLinecap="round" className="opacity-70"
                    />

                    <path
                      d="M 20 100 A 80 80 0 0 1 180 100"
                      fill="none" stroke="#FFFFFF" strokeWidth="4"
                      strokeDasharray="2 18" strokeLinecap="round"
                    />

                    <path
                      d="M 20 100 A 80 80 0 0 1 180 100"
                      fill="none" stroke="url(#wbArcGrad)" strokeWidth="14"
                      strokeLinecap="round" filter="url(#wbGlow)"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * activeWellbeing.score) / 100}
                      style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                    />

                    {(() => {
                      const angleDeg = 180 - (activeWellbeing.score / 100) * 180;
                      const angleRad = (angleDeg * Math.PI) / 180;
                      const cx = 100 + 80 * Math.cos(angleRad);
                      const cy = 100 - 80 * Math.sin(angleRad);
                      return (
                        <g style={{ transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                          <circle cx={cx} cy={cy} r="9" fill="#FFFFFF" className="drop-shadow-md" />
                          <circle cx={cx} cy={cy} r="5" fill={activeWellbeing.arcEnd} />
                        </g>
                      );
                    })()}
                  </svg>

                  <div className="absolute -bottom-3 flex items-center justify-center">
                    <div
                      className={`absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr ${activeWellbeing.iconBg}`}
                      style={{ animation: `wbBreathRing ${activeWellbeing.pulseSpeed} ease-in-out infinite` }}
                    />

                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${activeWellbeing.iconBg} p-0.5 shadow-lg ring-4 ${activeWellbeing.iconRing} relative z-10 wb-emoji-bob flex items-center justify-center`}>
                      <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-inner">
                        {activeWellbeing.faceType === 'joyful' && <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500 fill-emerald-100" />}
                        {activeWellbeing.faceType === 'good' && <Smile className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500 fill-orange-100/60" />}
                        {activeWellbeing.faceType === 'tired' && <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-500 fill-indigo-100/60" />}
                        {activeWellbeing.faceType === 'stressed' && <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-rose-500 fill-rose-100 animate-pulse" />}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 w-full mt-5">
                  <div className={`px-3 py-2 rounded-[14px] border backdrop-blur-md transition-colors duration-500 flex items-center justify-between ${activeWellbeing.stressBg}`}>
                    <div className="text-left">
                      <span className="block text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wider">Stress Level</span>
                      <span className={`block text-xs sm:text-sm font-black leading-tight mt-0.5 ${activeWellbeing.stressText}`}>{activeWellbeing.stress}</span>
                    </div>
                    <div className="flex items-end gap-0.5 h-5">
                      <span className={`w-1.5 h-2 rounded-full ${activeWellbeing.stressText.replace('text-', 'bg-')}`} />
                      <span className={`w-1.5 h-3.5 rounded-full ${wellbeingState === 'tired' || wellbeingState === 'stressed' ? activeWellbeing.stressText.replace('text-', 'bg-') : 'bg-neutral-200'}`} />
                      <span className={`w-1.5 h-5 rounded-full ${wellbeingState === 'stressed' ? activeWellbeing.stressText.replace('text-', 'bg-') : 'bg-neutral-200'}`} />
                    </div>
                  </div>

                  <div className={`px-3 py-2 rounded-[14px] border backdrop-blur-md transition-colors duration-500 flex items-center justify-between ${activeWellbeing.moodBg}`}>
                    <div className="text-left">
                      <span className="block text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wider">Current Mood</span>
                      <span className={`block text-xs sm:text-sm font-black leading-tight mt-0.5 ${activeWellbeing.moodText}`}>{activeWellbeing.mood}</span>
                    </div>
                    <Smile className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${activeWellbeing.moodText}`} />
                  </div>
                </div>

                <p className="text-[8px] sm:text-[9px] text-neutral-500 font-medium text-center mt-2.5 leading-tight px-2">
                  {activeWellbeing.tip}
                </p>

              </div>
            </div>

            <div
              className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible"
              id="achievements"
              style={{ animationDelay: '0.8s' }}
            >
              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes auroraFloat {
                  0%, 100% { transform: translate(0px, 0px) scale(1); }
                  50% { transform: translate(12px, -10px) scale(1.12); }
                }
                @keyframes badge3DFloat {
                  0%, 100% { transform: translateY(0px) rotateX(8deg) rotateY(-6deg); }
                  50% { transform: translateY(-4px) rotateX(12deg) rotateY(6deg); }
                }
                @keyframes medalShine {
                  0% { transform: translateX(-140%) rotate(25deg); }
                  35%, 100% { transform: translateX(180%) rotate(25deg); }
                }
                .animate-aurora-1 { animation: auroraFloat 6s ease-in-out infinite; }
                .animate-aurora-2 { animation: auroraFloat 8s ease-in-out infinite reverse; }
                .animate-badge-3d { animation: badge3DFloat 3.6s ease-in-out infinite; transform-style: preserve-3d; }
                .group:hover .animate-badge-3d { animation-play-state: paused; transform: scale(1.32) translateY(-6px) rotateX(0deg) rotateY(0deg); }
                .medal-shine-bar { animation: medalShine 4.5s ease-in-out infinite; }
              `}} />

              <div className="absolute inset-0 rounded-[20px] sm:rounded-[24px] overflow-hidden pointer-events-none z-0">
                <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-40 transition-colors duration-700 animate-aurora-1 ${activeBadgeTab === 'platform' ? 'bg-emerald-300' : activeBadgeTab === 'parents' ? 'bg-orange-300' : 'bg-purple-300'
                  }`} />
                <div className={`absolute -bottom-12 -right-8 w-40 h-40 rounded-full blur-2xl opacity-35 transition-colors duration-700 animate-aurora-2 ${activeBadgeTab === 'platform' ? 'bg-amber-200' : activeBadgeTab === 'parents' ? 'bg-rose-200' : 'bg-indigo-200'
                  }`} />
                <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(#5B7B5B 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-sm">
                      <Trophy className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight font-bold">Achievements</h3>
                    <span className="text-[9px] font-black bg-white/90 text-[#5B7B5B] border border-[#5B7B5B]/20 px-2 py-0.5 rounded-full shadow-sm">
                      {earnedBadges.length + parentBadges.length + teacherBadges.length}
                    </span>
                  </div>
                  <button
                    onClick={() => setShowAllBadgesModal(true)}
                    className="text-[8px] sm:text-[9px] font-bold text-[#5B7B5B] hover:text-white bg-white/90 hover:bg-[#5B7B5B] border border-[#5B7B5B]/20 px-2.5 py-1 rounded-full transition-all shadow-sm"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1 bg-white/70 backdrop-blur-md p-1 rounded-[12px] mb-3 border border-white/80 shadow-inner">
                  <button
                    onClick={() => setActiveBadgeTab('platform')}
                    className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'platform'
                        ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                  >
                    <Sparkles className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">Growth ({earnedBadges.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveBadgeTab('parents')}
                    className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'parents'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                  >
                    <Heart className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">Parents ({parentBadges.length})</span>
                  </button>

                  {/* <button
                    onClick={() => setActiveBadgeTab('teachers')}
                    className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'teachers'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                  >
                    <BookOpen className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">Teachers ({teacherBadges.length})</span>
                  </button> */}
                </div>
              </div>

              <div className="flex items-center justify-around gap-1.5 flex-1 min-h-[115px] relative z-20 [perspective:800px] pt-1">

                {activeBadgeTab === 'platform' && (
                  earnedBadges.length > 0 ? (
                    [...earnedBadges]
                      .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
                      .slice(0, 3)
                      .map((badge, idx) => {
                        const ui = getDashboardBadgeUI(badge.badgeName);
                        const meta = getBadgeMeaning(badge.badgeName);
                        const Icon = ui.icon;
                        const nameParts = badge.badgeName.split(' ');
                        const firstName = nameParts[0];
                        const secondName = nameParts.slice(1).join(' ');

                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                            <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                              <p className="text-[8px] font-black text-amber-300 uppercase tracking-wider mb-0.5">{badge.badgeName}</p>
                              <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                              <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                            </div>

                            <div className="relative mb-2">
                              <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                  <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                  <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                </svg>

                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                  <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                  <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${ui.bg} border border-white/90 shadow-inner flex flex-col items-center justify-center relative`}>
                                    <div className="w-9 h-9 rounded-full border border-dashed border-current opacity-15 absolute" />
                                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${ui.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                  </div>
                                </div>

                                {badge.count > 1 && (
                                  <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-neutral-900 to-neutral-700 text-amber-300 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-300/60 shadow-md z-30">
                                    x{badge.count}
                                  </div>
                                )}
                              </div>
                            </div>

                            <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide group-hover:text-[#5B7B5B] transition-colors">
                              {firstName}<br />{secondName}
                            </p>
                            <span className="mt-0.5 text-[6px] sm:text-[7px] font-extrabold text-[#5B7B5B] bg-white/90 border border-[#5B7B5B]/20 px-1.5 py-0.5 rounded-full shadow-2xs">
                              Growth
                            </span>
                          </div>
                        );
                      })
                  ) : (
                    <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                      <Trophy className="w-6 h-6 mb-1 opacity-25" />
                      <p className="text-[9px] font-medium italic">Take tests to unlock growth medals!</p>
                    </div>
                  )
                )}

                {activeBadgeTab === 'parents' && (
                  parentBadges.length > 0 ? (
                    parentBadges.slice(0, 3).map((badge, idx) => {
                      const Icon = badge.icon;
                      const meta = getBadgeMeaning(badge.badgeName);
                      const nameParts = badge.badgeName.split(' ');

                      return (
                        <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                          <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                            <p className="text-[8px] font-black text-orange-300 uppercase tracking-wider mb-0.5">From {badge.sender} • {badge.date}</p>
                            <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                            <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                          </div>

                          <div className="relative mb-2">
                            <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                              <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                              </svg>
                              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
                                  <div className="w-9 h-9 rounded-full border border-dashed border-orange-400/30 absolute" />
                                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                </div>
                              </div>
                            </div>
                          </div>

                          <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                            {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                          </p>
                          <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border shadow-2xs ${badge.pill}`}>
                            By {badge.sender}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                      <Heart className="w-6 h-6 mb-1 opacity-25" />
                      <p className="text-[9px] font-medium italic">Parent appreciation medals appear here!</p>
                    </div>
                  )
                )}

                {activeBadgeTab === 'teachers' && (
                  teacherBadges.length > 0 ? (
                    teacherBadges.slice(0, 3).map((badge, idx) => {
                      const Icon = badge.icon;
                      const meta = getBadgeMeaning(badge.badgeName);
                      const nameParts = badge.badgeName.split(' ');

                      return (
                        <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                          <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                            <p className="text-[8px] font-black text-purple-300 uppercase tracking-wider mb-0.5">By {badge.sender} • {badge.date}</p>
                            <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                            <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                          </div>

                          <div className="relative mb-2">
                            <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                              <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                              </svg>
                              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
                                  <div className="w-9 h-9 rounded-full border border-dashed border-purple-400/30 absolute" />
                                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                </div>
                              </div>
                            </div>
                          </div>

                          <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                            {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                          </p>
                          <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border shadow-2xs ${badge.pill}`}>
                            By {badge.sender}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                      <BookOpen className="w-6 h-6 mb-1 opacity-25" />
                      <p className="text-[9px] font-medium italic">Teacher appreciation medals appear here!</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            {/* --- ROW 4: UPCOMING SCHEDULE --- */}
            <div className="animate-slide-up-fade xl:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 relative group" style={{ animationDelay: '0.7s' }}>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">{childName}'s Schedule</h3>
              </div>

              <div className="relative w-full flex items-center">
                {upcomingTests.length > 0 && (
                  <button onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })} className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                <div ref={scrollContainerRef} className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full">
                  {isLoading ? (
                    <div className="w-full flex justify-center py-6">
                      <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
                    </div>
                  ) : upcomingTests.length > 0 ? (
                    upcomingTests.map((test, idx) => {
                      const SubjectIcon = test.meta?.icon || Shapes;
                      const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
                      const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
                      return (
                        <div key={idx} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm bg-white">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 ${bgColors[idx % 4]} rounded-[12px] flex items-center justify-center ${iconColors[idx % 4]} shrink-0 shadow-inner`}>
                              <SubjectIcon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta?.label || test.subject || "Other"}{' '}<span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format || "Test"}</span></h4>
                              <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter || "Mixed Topics"}</p>
                            </div>
                          </div>
                          <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 mt-3 border-t border-neutral-100">
                            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
                              <BarChart2 className="w-3 h-3" /> {test.config.difficulty || "Adaptive"}
                            </span>
                            <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
                              <Calendar className="w-3 h-3" /> {test.dateLabel}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="w-full flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
                      <CalendarCheck className="w-5 h-5 text-[#7C9A7B] mb-2" />
                      <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
                      <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">{childName} has no tests scheduled right now.</p>
                    </div>
                  )}
                </div>

                {upcomingTests.length > 0 && (
                  <button onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })} className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style={{ animationDelay: '0.5s' }}>
              <div className="mb-3">
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Topic Garden</h3>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">How {childName}'s focus subjects are growing.</p>
              </div>

              {isLoading ? (
                <div className="flex-1 flex items-center justify-center py-6">
                  <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : topicStats.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[12px] border border-dashed border-neutral-200 p-6">
                  <Leaf className="w-5 h-5 text-[#5B7B5B] opacity-50 mb-2" />
                  <p className="text-[9px] sm:text-[10px] font-bold text-neutral-900 mb-0.5">{childName}'s garden is empty.</p>
                </div>
              ) : (
                <div className="flex overflow-x-auto hide-scroll gap-2 pb-2">
                  {topicStats.map((stat, idx) => {
                    const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
                    const visual = PLANT_STATES[statusKey];
                    return (
                      <div key={idx} className="min-w-[90px] sm:min-w-[110px] flex flex-col items-center text-center bg-white border border-neutral-100 p-2.5 rounded-[12px] hover:-translate-y-1 transition-transform shrink-0">
                        <div className="h-20 sm:h-24 w-full flex items-end justify-center mb-2 relative">
                          <div className="absolute bottom-0 w-10 h-1.5 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>
                          <img src={visual.img} alt={visual.label} className={`${visual.imgClasses} h-[85%] w-auto object-contain relative z-10`} />
                        </div>
                        <p className="font-bold text-neutral-900 text-[9px] sm:text-[10px] capitalize leading-tight mb-1 truncate w-full">{stat.subject}</p>
                        <span className={`px-1.5 py-0.5 rounded border border-neutral-100 text-[7px] font-black uppercase tracking-widest ${visual.color}`}>
                          {visual.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* --- ROW 5: ENCOURAGEMENT & BADGES --- */}
          <div id="encouragement-badges" className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
            <div className="flex flex-row items-center justify-between mb-4 sm:mb-5 gap-2">
              <div>
                <h3 className="text-sm sm:text-lg font-serif text-neutral-900 font-bold tracking-tight flex items-center gap-1.5 sm:gap-2">
                  Encouragement & Badges <Heart className="w-4 h-4 text-orange-400 fill-orange-100 shrink-0" />
                </h3>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium mt-0.5">
                  Little moments of appreciation, big impact.
                </p>
              </div>

              <button
                onClick={() => setShowGiveBadgeModal(true)}
                className="shrink-0 bg-neutral-900 hover:bg-[#5B7B5B] text-white text-[10px] sm:text-xs font-bold px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all shadow-sm hover:shadow-md flex items-center gap-1.5 active:scale-95 group"
              >
                <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
                <span>Give Badge</span>
              </button>
            </div>

            <div className="flex overflow-x-auto hide-scroll gap-3 sm:gap-4 pb-2 -mx-1 px-1 snap-x snap-mandatory">
              {lovedOneBadges.map((item) => {
                const badgeMeta = AVAILABLE_LINK_BADGES.find(b => b.id === item.badgeId) || AVAILABLE_LINK_BADGES[0];
                const BadgeIcon = badgeMeta.icon;

                return (
                  <div
                    key={item.id}
                    className="snap-start w-[185px] sm:w-[240px] bg-white border border-neutral-100/90 rounded-[18px] sm:rounded-[20px] p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#7C9A7B]/40 transition-all shrink-0 group"
                  >
                    <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-3">
                      <div className="flex items-center gap-1.5 text-[8px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wider truncate">
                        {item.isParent ? (
                          <div className="w-4 h-4 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                            <User className="w-2.5 h-2.5 text-neutral-500" />
                          </div>
                        ) : (
                          <span className={`w-4 h-4 rounded-full ${badgeMeta.badgeBg} flex items-center justify-center text-[8px] font-black shrink-0`}>
                            {item.initial}
                          </span>
                        )}
                        <span className="truncate">{item.sender}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-3 mb-3">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[14px] ${badgeMeta.bg} border ${badgeMeta.border} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                        <BadgeIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${badgeMeta.text}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[11px] sm:text-sm font-bold text-neutral-900 leading-tight mb-0.5 whitespace-pre-line">
                          {badgeMeta.title}
                        </h4>
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug line-clamp-2">
                          {badgeMeta.desc}
                        </p>
                      </div>
                    </div>

                    <div className="text-[8px] sm:text-[9px] font-bold text-neutral-400 text-center w-full pt-1.5 border-t border-neutral-50">
                      {item.date}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            {/* --- ROW 6: FAMILY NOTE WALL --- */}
            <div className="animate-slide-up-fade bg-[#FAF8F3] xl:col-span-8 rounded-[24px] border border-neutral-200 p-4 sm:p-5 shadow-inner relative flex flex-col" style={{ animationDelay: '0.9s' }}>
              <div className="mb-3">
                <h3 className="font-bold font-serif text-lg text-neutral-800 mb-0.5 flex items-center gap-2">
                  Family Note Wall <Heart className="w-4 h-4 text-rose-400 fill-rose-100" />
                </h3>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Share love, motivation and kind words.</p>
              </div>

              <div className="flex overflow-x-auto hide-scroll gap-4 pb-2 items-center flex-1">
                <button onClick={handleAddNote} className="shrink-0 w-28 h-28 sm:w-32 sm:h-32 bg-white/60 border-2 border-dashed border-neutral-300 rounded-[16px] flex flex-col items-center justify-center hover:bg-white hover:border-[#5B7B5B] hover:shadow-sm transition-all group">
                  <Plus className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] mb-1 transition-colors" />
                  <span className="text-[10px] font-bold text-neutral-500 group-hover:text-[#5B7B5B] transition-colors">Add Note</span>
                </button>

                {familyNotes.length > 0 ? (
                  familyNotes.map((note) => (
                    <div
                      key={note._id || note.id}
                      className={`shrink-0 w-28 h-28 sm:w-32 sm:h-32 ${note.bg || 'bg-yellow-100'} p-3 shadow-md transform ${note.rotation || 'rotate-1'} relative flex flex-col justify-center transition-transform hover:scale-105 hover:z-10 cursor-pointer`}
                    >
                      <div className="w-3 h-3 rounded-full bg-red-400/50 absolute top-2 left-1/2 -translate-x-1/2 shadow-inner"></div>
                      <p className="text-[10px] sm:text-xs font-bold text-neutral-800 text-center mt-3 leading-snug line-clamp-4">
                        {note.text}
                      </p>
                      <span className="absolute bottom-2 right-2 text-[8px] sm:text-[9px] font-black text-neutral-500 uppercase tracking-wide">
                        - {note.author}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-neutral-400 italic px-2">
                    No notes yet. Tap "Add Note" to leave the first message for {childName}!
                  </p>
                )}
              </div>
            </div>

            {/* Child Reflection */}
            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
              <div className="bg-green-50/50 rounded-[24px] border border-mist-green/40 p-6 shadow-sm flex flex-col justify-center h-full">
                <h3 className="font-bold text-neutral-800 mb-1">{childName}'s Reflection</h3>
                <p className="text-xs text-neutral-500 mb-4">A peek into how {childName} feels</p>
                <div className="relative p-4 bg-white rounded-[16px] shadow-sm">
                  <Quote className="w-6 h-6 text-[#5B7B5B]/20 absolute top-2 left-2" />
                  <p className="text-sm font-medium text-neutral-700 text-center italic relative z-10 px-4 mt-2">
                    "Physics feels easier now. I'm proud I stayed consistent."
                  </p>
                  <span className="block text-right text-[10px] text-neutral-400 font-bold mt-2">May 29</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 GIVE A BADGE POPUP MODAL 🌟 */}
      {showGiveBadgeModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl border border-neutral-100 w-full max-w-md overflow-hidden animate-slide-up-fade">
            <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-neutral-200/60 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-[10px] bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 leading-none">Give a Badge</h3>
                  <p className="text-[10px] text-neutral-500 font-medium mt-0.5">Send appreciation to {childName}</p>
                </div>
              </div>
              <button
                onClick={() => setShowGiveBadgeModal(false)}
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGiveBadgeSubmit} className="p-4 sm:p-5 space-y-4">
              <div>
                <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2 block">
                  1. Select a Badge
                </label>
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5 max-h-[230px] sm:max-h-[260px] overflow-y-auto hide-scroll pr-0.5">
                  {AVAILABLE_LINK_BADGES.map((b) => {
                    const Icon = b.icon;
                    const isSelected = selectedBadgeId === b.id;
                    return (
                      <button
                        type="button"
                        key={b.id}
                        onClick={() => setSelectedBadgeId(b.id)}
                        className={`p-2.5 sm:p-3 rounded-[16px] border text-left flex flex-col justify-between transition-all relative ${isSelected
                            ? 'border-[#5B7B5B] bg-[#F0F5F0]/90 shadow-sm ring-1 ring-[#5B7B5B]'
                            : 'border-neutral-200/80 bg-white hover:border-neutral-300'
                          }`}
                      >
                        <div className="flex items-start justify-between w-full mb-2">
                          <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] ${b.bg} border ${b.border} flex items-center justify-center shrink-0`}>
                            <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${b.text}`} />
                          </div>
                          {isSelected && (
                            <span className="w-4 h-4 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-[9px] font-bold">
                              ✓
                            </span>
                          )}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-neutral-900 leading-tight mb-0.5">{b.flatTitle}</h4>
                          <p className="text-[9px] text-neutral-500 leading-tight line-clamp-2">{b.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">
                  2. From Whom?
                </label>
                <input
                  type="text"
                  value={badgeSender}
                  onChange={(e) => setBadgeSender(e.target.value)}
                  placeholder="E.g., Mom, Dad, Grandma, Aaji..."
                  maxLength={18}
                  className="w-full p-3 rounded-[12px] border border-neutral-200 bg-white focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-xs sm:text-sm text-neutral-800 shadow-inner"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                <span className="text-[9px] text-neutral-400 font-bold mr-1">Quick Tap:</span>
                {['Mom', 'Dad', 'Parents', 'Grandpa', 'Grandma'].map((role) => (
                  <button
                    type="button"
                    key={role}
                    onClick={() => setBadgeSender(role)}
                    className={`text-[9px] font-bold px-2.5 py-1 rounded-full border transition-colors ${badgeSender === role
                        ? 'bg-[#5B7B5B] text-white border-[#5B7B5B]'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                      }`}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGiveBadgeModal(false)}
                  className="w-1/3 py-3 rounded-[12px] border border-neutral-200 bg-white text-neutral-600 text-xs font-bold hover:bg-neutral-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 rounded-[12px] bg-neutral-900 hover:bg-[#5B7B5B] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5 active:scale-[0.98]"
                >
                  <Award className="w-4 h-4" /> Send Badge Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL 🌟 */}
      {showAllBadgesModal && (
        <div
          className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-2.5 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setShowAllBadgesModal(false)}
        >
          <div
            className="bg-[#FDFBF7] border border-white/70 rounded-[22px] sm:rounded-[28px] max-w-xl w-full p-3.5 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] relative overflow-hidden animate-in zoom-in-[0.98] duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3 mb-3 shrink-0 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 leading-none">
                    Badge Collection Vault
                  </h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mt-1">
                    Hover over any medal to inspect its details
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAllBadgesModal(false)}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto hide-scroll space-y-4 pr-0.5 relative z-10">
              {/* SECTION 1: GROWTH MOMENTS */}
              <div className="bg-white/80 rounded-[18px] p-3 border border-emerald-100 shadow-xs">
                <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Growth Moments & Test Activity ({earnedBadges.length})
                </h4>
                {earnedBadges.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {earnedBadges.map((b, i) => {
                      const ui = getDashboardBadgeUI(b.badgeName);
                      const meta = getBadgeMeaning(b.badgeName);
                      const Icon = ui.icon;

                      return (
                        <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                          <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                            <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative overflow-hidden`}>
                              <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${ui.bg} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${ui.color}`} />
                              </div>
                            </div>
                            {b.count > 1 && (
                              <span className="absolute -top-1 -right-1 bg-neutral-900 text-amber-300 text-[7px] font-black px-1.5 rounded-full border border-white">
                                x{b.count}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                            <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 italic">No activity badges earned yet.</p>
                )}
              </div>

              {/* SECTION 2: PARENT RECOGNITION */}
              <div className="bg-orange-50/40 rounded-[18px] p-3 border border-orange-100">
                <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-orange-600 mb-3 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" /> Parent Recognition ({parentBadges.length})
                </h4>
                {parentBadges.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {parentBadges.map((b, i) => {
                      const Icon = b.icon;
                      const meta = getBadgeMeaning(b.badgeName);

                      return (
                        <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                          <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                            <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
                              <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${b.color}`} />
                              </div>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                              <span className="text-[8px] font-bold text-orange-600 shrink-0">By {b.sender}</span>
                            </div>
                            <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 italic">No parent badges earned yet.</p>
                )}
              </div>

              {/* SECTION 3: TEACHER RECOGNITION */}
              {/* <div className="bg-purple-50/40 rounded-[18px] p-3 border border-purple-100">
                <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-purple-600 mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Teacher Recognition ({teacherBadges.length})
                </h4>
                {teacherBadges.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {teacherBadges.map((b, i) => {
                      const Icon = b.icon;
                      const meta = getBadgeMeaning(b.badgeName);

                      return (
                        <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                          <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                            <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
                              <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${b.color}`} />
                              </div>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                              <span className="text-[8px] font-bold text-purple-600 shrink-0">{b.sender}</span>
                            </div>
                            <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 italic">No teacher badges earned yet.</p>
                )}
              </div> */}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}