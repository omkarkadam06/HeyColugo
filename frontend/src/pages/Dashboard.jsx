

// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import calmMusic from '/assets/calm-music.mp3';
// // Make sure the path exactly matches where you put the file!
// import {
//   LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart,
//   Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown,
//   Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight, Shield, Link, Book,
//   TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf, Brain, Star, Telescope, Compass, Rocket, Award, ArrowRight,
//   Microscope, Pi, BookOpenText, Landmark, FlaskConical, Atom, Shapes, Globe
// } from 'lucide-react';

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// // Helper to map subjects to their UI labels and icons
// const SUBJECT_META = {
//   science: { label: "Science", icon: Microscope },
//   maths: { label: "Mathematics", icon: Pi },
//   english: { label: "English", icon: BookOpenText },
//   social: { label: "Social Science", icon: Globe },
//   physics: { label: "Physics", icon: Atom },
//   chemistry: { label: "Chemistry", icon: FlaskConical },
//   biology: { label: "Biology", icon: Sprout },
//   history: { label: "History", icon: Landmark },
//   other_sub: { label: "Other", icon: Shapes }
// };

// export default function Dashboard() {
//   const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   // Add this with your other state declarations
//   const [stats, setStats] = useState({
//     testsTaken: 0,
//     daysConsistent: 0,
//     topicsImproving: 0,
//     mindfulBreaks: 0
//   });

//   const navigate = useNavigate();
//   const location = useLocation();

//   // --- DYNAMIC TREE DATA ---
//   const [activeSeedId] = useState(() => localStorage.getItem('userTreeType') || 'mango');
//   const [customTreeName] = useState(() => localStorage.getItem('userTreeName') || 'My Wisdom Tree');

//   // 1. Put this OUTSIDE / ABOVE your Dashboard component
//   const PLANT_STATES = {
//     thriving: { label: "Thriving", img: "/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100 drop-shadow-md" },
//     growing_steady: { label: "Growing Steady", img: "/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100 drop-shadow-sm" },
//     needs_care: { label: "Needs Care", img: "/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-90 drop-shadow-sm" },
//     revision_needed: { label: "Revision Needed", img: "/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-80 grayscale-[20%]" }
//   };

//   // --- DASHBOARD BADGE DICTIONARY (With rich gradients!) ---
//   const getDashboardBadgeUI = (badgeName) => {
//     const dict = {
//       "Growing Mind": { icon: Sprout, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
//       "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
//       "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
//       "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
//       "Strong Roots": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-teal-50" },
//       "Purposeful Learner": { icon: Target, color: "text-teal-700", bg: "from-teal-100 to-cyan-50" },
//       "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-indigo-100 to-blue-50" },
//       "Connection Maker": { icon: Link, color: "text-pink-600", bg: "from-pink-100 to-rose-50" },
//       "Lifelong Learner": { icon: Book, color: "text-cyan-700", bg: "from-cyan-100 to-sky-50" },
//       "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" }
//     };
//     return dict[badgeName] || dict["Consistency Champion"];
//   };

//   const POSITIVE_NOTES = [
//     "You've got this—one step at a time.",
//     "Your dedication to learning is inspiring.",
//     "Mistakes are just proof that you are trying.",
//     "Be proud of how far you've come.",
//     "Take a deep breath; you're doing better than you think.",
//     "Believe in your potential—you are capable of anything.",
//     "Progress is progress, no matter how small.",
//     "Your hard work today is building a better tomorrow.",
//     "Stay focused, stay consistent, and stay positive.",
//     "You are stronger than any challenge in front of you."
//   ];

//   const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
//     if (!hasTakenTest) return 'growing_steady';
//     if (daysSinceLast > 14) return 'revision_needed';
//     if (daysSinceLast > 7) return 'needs_care';
//     if (avgScore < 35) return 'revision_needed';
//     if (avgScore < 50) return 'needs_care';
//     if (avgScore >= 80) return 'thriving';
//     return 'growing_steady';
//   };

//   const treeTypes = {
//     mango: { species: "Mango Tree", emoji: "🥭", personality: "Steady & Reliable", message: "Great things take time.", themeColor: "text-amber-500", borderColor: "border-amber-500/20", imagePath: "/assets/TreeType/MangoTree.webp" },
//     cherry: { species: "Cherry Blossom Tree", emoji: "🌸", personality: "Creative & Curious", message: "Growth can be beautiful too.", themeColor: "text-pink-500", borderColor: "border-pink-500/20", imagePath: "/assets/TreeType/CherryBlossom.webp" },
//     apple: { species: "Apple Tree", emoji: "🍎", personality: "Explorer & Achiever", message: "Every effort bears fruit.", themeColor: "text-red-500", borderColor: "border-red-500/20", imagePath: "/assets/TreeType/AppleTree.webp" },
//     orange: { species: "Orange Tree", emoji: "🍊", personality: "Energetic & Optimistic", message: "Keep growing, keep shining.", themeColor: "text-orange-500", borderColor: "border-orange-500/20", imagePath: "/assets/TreeType/OrangeTree.webp" },
//     gulmohar: { species: "Gulmohar Tree", emoji: "🌺", personality: "Bold & Confident", message: "Stand out by growing.", themeColor: "text-red-600", borderColor: "border-red-600/20", imagePath: "/assets/TreeType/GulmoharTree.webp" }
//   };

//   const getTreeStyles = (species = "") => {
//     const name = species.toLowerCase();
//     if (name.includes('apple')) return { emoji: "🍎", text: "text-red-500", border: "border-red-500/20" };
//     if (name.includes('mango')) return { emoji: "🥭", text: "text-amber-500", border: "border-amber-500/20" };
//     if (name.includes('cherry')) return { emoji: "🌸", text: "text-pink-500", border: "border-pink-500/20" };
//     if (name.includes('orange')) return { emoji: "🍊", text: "text-orange-500", border: "border-orange-500/20" };
//     return { emoji: "🌱", text: "text-[#7C9A7B]", border: "border-mist-green/30" };
//   };

//   const currentTree = treeTypes[activeSeedId] || treeTypes.mango;

//   // --- REQUIREMENT 1: MOOD & WELLBEING TRACKING ---
//   const todayStr = new Date().toISOString().split('T')[0];
//   const [moodHistory, setMoodHistory] = useState({});
//   const [activeMood, setActiveMood] = useState(null);
//   const [needsWellbeingBreak, setNeedsWellbeingBreak] = useState(false);
//   const [isCheckedIn, setIsCheckedIn] = useState(false);

//   const [topicStats, setTopicStats] = useState([]);
//   const [rhythmData, setRhythmData] = useState(null);
//   const [isLoadingGarden, setIsLoadingGarden] = useState(true);
//   const [companionTree, setCompanionTree] = useState(null);

//   const [selectedReport, setSelectedReport] = useState(null);
//   const [earnedBadges, setEarnedBadges] = useState([]);

//   // --- WELLBEING TIMER STATES ---
//   const [activeBreak, setActiveBreak] = useState(null);
//   const [timeLeft, setTimeLeft] = useState(120);
//   const audioRef = useRef(null);

//   const [hasScrolledToWellbeing, setHasScrolledToWellbeing] = useState(false);
//   const wellbeingRef = useRef(null);

//   useEffect(() => {
//     const lastScrolledDate = sessionStorage.getItem('scrolledDate');
//     if (lastScrolledDate !== todayStr) {
//       sessionStorage.removeItem('hasScrolledToWellbeing');
//       sessionStorage.setItem('scrolledDate', todayStr);
//     }
//     const alreadyScrolled = sessionStorage.getItem('hasScrolledToWellbeing');

//     if (needsWellbeingBreak && wellbeingRef.current && !alreadyScrolled) {
//       setTimeout(() => {
//         wellbeingRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
//         sessionStorage.setItem('hasScrolledToWellbeing', 'true');
//       }, 500);
//     }
//   }, [needsWellbeingBreak]);

//   // --- TIMER LOGIC ---
//   useEffect(() => {
//     let interval = null;
//     if (activeBreak && timeLeft > 0) {
//       interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
//     } else if (activeBreak && timeLeft === 0) {
//       handleBreakComplete();
//     }
//     return () => clearInterval(interval);
//   }, [activeBreak, timeLeft]);

//   const startBreak = (type) => {
//     setActiveBreak(type);
//     setTimeLeft(120);
//     if (type === 'Mindful Break' && audioRef.current) {
//       audioRef.current.play().catch(err => console.log("Audio autoplay blocked by browser:", err));
//     }
//   };

//   const handleBreakComplete = async () => {
//     const typeToLog = activeBreak;
//     cancelBreak();
//     await logWellbeingActivity(typeToLog);
//     alert(`Great job completing your ${typeToLog}!`);
//   };

//   const cancelBreak = () => {
//     setActiveBreak(null);
//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.currentTime = 0;
//     }
//   };

//   const formatTime = (seconds) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, '0');
//     const s = (seconds % 60).toString().padStart(2, '0');
//     return `${m}:${s}`;
//   };

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setTopicStats(data.garden);
//           setRhythmData(data.rhythm);
//           setStats(data.weeklyStats);
//           setCompanionTree(data.companionTree);
//           setEarnedBadges(data.earnedBadges || []);
//         }
//       } catch (error) {
//         console.error("Failed to load dashboard data:", error);
//       } finally {
//         setIsLoadingGarden(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   useEffect(() => {
//     const fetchMoodHistory = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) return;
//         const res = await fetch(`${API_BASE_URL}/api/students/mood`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (res.ok) {
//           const data = await res.json();
//           setMoodHistory(data);
//           if (data[todayStr]) {
//             setActiveMood(data[todayStr]);
//             setIsCheckedIn(true);
//           }
//           checkWellbeingStatus(data);
//         }
//       } catch (error) {
//         console.error("Failed to load mood history", error);
//       }
//     };
//     fetchMoodHistory();
//   }, []);

//   const checkWellbeingStatus = (history) => {
//     const yesterday = new Date();
//     yesterday.setDate(yesterday.getDate() - 1);
//     const yesterdayStr = yesterday.toISOString().split('T')[0];

//     const negativeMoods = ['Tired', 'Stressed'];
//     const todayMood = history[todayStr];
//     const yesterdayMood = history[yesterdayStr];

//     if (negativeMoods.includes(todayMood) && negativeMoods.includes(yesterdayMood)) {
//       setNeedsWellbeingBreak(true);
//     } else {
//       setNeedsWellbeingBreak(false);
//     }
//   };

//   const handleMoodSelect = (mood) => {
//     if (isCheckedIn) return;
//     setActiveMood(mood);
//   };

//   const logWellbeingActivity = async (type) => {
//     try {
//       let feedbackMessage = "Break logged! You're doing great.";

//       if (type === 'Breather') {
//         feedbackMessage = "Take a deep breath... you're doing amazing!";
//       } else if (type === 'Mindful Break') {
//         feedbackMessage = "Mindfulness is a superpower. You've got this!";
//       } else if (type === 'Positive Note') {
//         const randomIndex = Math.floor(Math.random() * POSITIVE_NOTES.length);
//         feedbackMessage = POSITIVE_NOTES[randomIndex];
//       }

//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/api/students/wellbeing-log`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//         body: JSON.stringify({ activityType: type })
//       });

//       const data = await response.json();

//       if (response.status === 429) {
//         alert(data.message);
//         return;
//       }

//       if (response.ok) {
//         alert(`${feedbackMessage}\n\n(Daily breaks remaining: ${data.breaksRemaining})`);
//         setStats(prevStats => ({ ...prevStats, mindfulBreaks: prevStats.mindfulBreaks + 1 }));

//         setCompanionTree(prevTree => {
//           if (!prevTree) return prevTree;
//           const newXP = prevTree.totalXP + 2;
//           if (newXP >= prevTree.nextLevelXP && prevTree.nextLevelXP !== "Max") {
//             fetchDashboardData();
//             return prevTree;
//           }
//           return { ...prevTree, totalXP: newXP };
//         });
//       } else {
//         alert(data.message || "Failed to log activity. Please try again.");
//       }
//     } catch (error) {
//       console.error("Failed to log activity", error);
//     }
//   };

//   const handleCheckIn = async () => {
//     if (!activeMood || isCheckedIn) return;
//     const newHistory = { ...moodHistory, [todayStr]: activeMood };
//     setMoodHistory(newHistory);
//     setIsCheckedIn(true);
//     checkWellbeingStatus(newHistory);

//     try {
//       const token = localStorage.getItem('token');
//       await fetch(`${API_BASE_URL}/api/students/mood`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//         body: JSON.stringify({ date: todayStr, mood: activeMood })
//       });
//     } catch (error) {
//       console.error("Failed to save mood to DB", error);
//     }
//   };

//   const [upcomingTests, setUpcomingTests] = useState([]);
//   const [loadingTests, setLoadingTests] = useState(true);
//   const [completedSubjects, setCompletedSubjects] = useState([]);

//   useEffect(() => {
//     let isMounted = true;
//     let intervalId;

//     const fetchSchedule = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) return;
//         const res = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (res.ok && isMounted) {
//           const data = await res.json();
//           if (data.completedSubjects) {
//             setCompletedSubjects(data.completedSubjects);
//           }
//           calculateUpcomingTests(data);
//         }
//       } catch (error) {
//         console.error("Error fetching schedule:", error);
//       } finally {
//         if (isMounted) setLoadingTests(false);
//       }
//     };

//     fetchSchedule();
//     intervalId = setInterval(fetchSchedule, 4000);

//     return () => {
//       isMounted = false;
//       clearInterval(intervalId);
//     };
//   }, []);

//   const calculateUpcomingTests = (schedule) => {
//     if (!schedule) {
//       setLoadingTests(false);
//       return;
//     }
//     let assignments = schedule.dayAssignments || {};
//     if (Object.keys(assignments).length === 0 && schedule.days?.length > 0 && schedule.subjects?.length > 0) {
//       schedule.days.forEach(day => {
//         assignments[day] = schedule.subjects[0];
//       });
//     }
//     if (Object.keys(assignments).length === 0) {
//       setLoadingTests(false);
//       return;
//     }

//     const dayMap = { 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6 };
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const currentDayIdx = today.getDay();

//     const tests = Object.entries(assignments).map(([dayStr, subId]) => {
//       const targetDayIdx = dayMap[dayStr];
//       let daysUntil = targetDayIdx - currentDayIdx;
//       if (daysUntil < 0) daysUntil += 7;

//       let dateLabel = '';
//       if (daysUntil === 0) dateLabel = 'Today';
//       else if (daysUntil === 1) dateLabel = 'Tomorrow';
//       else dateLabel = `Next ${dayStr}`;

//       const config = schedule.subjectConfigs?.[subId] || {};
//       const meta = SUBJECT_META[subId] || { label: subId, icon: Target };

//       return {
//         id: dayStr,
//         subjectId: subId,
//         meta,
//         config,
//         daysUntil,
//         dateLabel,
//         isToday: daysUntil === 0,
//         completedAttemptData: schedule.completedAttemptsMap?.[subId.toLowerCase()] || null
//       };
//     });

//     tests.sort((a, b) => a.daysUntil - b.daysUntil);
//     setUpcomingTests(tests);
//     setLoadingTests(false);
//   };

//   return (
//     <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">

//       {/* 🌟 PREMIUM CSS ANIMATIONS 🌟 */}
//       <style dangerouslySetInnerHTML={{
//         __html: `
//         @keyframes slideUpFade {
//           from { opacity: 0; transform: translateY(24px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-slide-up-fade {
//           animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//           opacity: 0; 
//         }
//         .hide-scroll::-webkit-scrollbar { display: none; }
//         .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }

//         .glass-card {
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.5);
//           box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//         }
//         .glass-card:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
//           border: 1px solid rgba(124, 154, 123, 0.3);
//         }
//       `}} />

//       {isMobileOpen && (
//         <div
//           className="fixed inset-0 bg-neutral-900/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
//           onClick={() => setIsMobileOpen(false)}
//         />
//       )}

//       {/* --- MAIN CONTENT AREA --- */}
//       <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">

//         {/* Dashboard Scrollable Content */}
//         <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-28 lg:px-10 hide-scroll pt-6 md:pt-8 relative">

//           <div className="max-w-7xl mx-auto space-y-6 md:space-y-8 relative z-10">

//             {/* --- TOP ROW: Mood & Upcoming Tests --- */}
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">

//               {/* Mood Tracker */}
//               <div
//                 className="animate-slide-up-fade lg:col-span-5 xl:col-span-4 glass-card rounded-[32px] p-6 md:p-8 flex flex-col justify-between"
//                 style={{ animationDelay: '0.1s' }}
//               >
//                 <div>
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 mb-1.5 tracking-tight">How are you feeling today?</h3>
//                   <p className="text-xs sm:text-sm text-neutral-500 mb-6 md:mb-8 font-medium">
//                     {isCheckedIn ? "Thanks for checking in! Your mood is logged." : "Your mood helps us personalize your learning experience."}
//                   </p>

//                   <div className="flex justify-between items-center mb-6 md:mb-8 overflow-x-auto hide-scroll gap-2 pb-2">
//                     {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
//                       const icons = [Smile, Smile, Meh, Frown, Frown];
//                       const Icon = icons[i];
//                       const bgGradients = [
//                         'bg-gradient-to-br from-emerald-100 to-green-50',
//                         'bg-gradient-to-br from-lime-100 to-lime-50',
//                         'bg-gradient-to-br from-amber-100 to-yellow-50',
//                         'bg-gradient-to-br from-orange-100 to-orange-50',
//                         'bg-gradient-to-br from-red-100 to-rose-50'
//                       ];
//                       const textColors = ['text-emerald-600', 'text-lime-600', 'text-amber-500', 'text-orange-500', 'text-red-500'];

//                       const isSelected = activeMood === mood;
//                       const opacityClass = isCheckedIn && !isSelected ? 'opacity-30 grayscale-[50%]' : 'opacity-100';

//                       return (
//                         <div
//                           key={mood}
//                           onClick={() => handleMoodSelect(mood)}
//                           className={`flex flex-col items-center gap-2.5 flex-shrink-0 min-w-[56px] ${!isCheckedIn ? 'cursor-pointer group' : 'cursor-default'} ${opacityClass} transition-all duration-400`}
//                         >
//                           <div className={`w-12 h-12 md:w-14 md:h-14 rounded-[20px] ${bgGradients[i]} flex items-center justify-center transition-all duration-400 border border-white/50 ${isSelected ? 'scale-110 shadow-lg ring-4 ring-offset-2 ring-mist-green' : (!isCheckedIn && 'group-hover:scale-110 group-hover:shadow-md')}`}>
//                             <Icon className={`w-6 h-6 md:w-7 md:h-7 ${textColors[i]}`} />
//                           </div>
//                           <span className={`text-[10px] md:text-xs tracking-wide ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-500 font-medium'}`}>{mood}</span>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//                 <button
//                   onClick={handleCheckIn}
//                   disabled={!activeMood || isCheckedIn}
//                   className={`w-full py-3.5 sm:py-4 rounded-[20px] text-sm sm:text-base font-bold transition-all duration-300 ${isCheckedIn
//                     ? 'bg-neutral-100/80 text-neutral-400 cursor-not-allowed shadow-inner'
//                     : activeMood
//                       ? 'bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] text-white shadow-[0_8px_20px_rgba(91,123,91,0.25)] hover:shadow-[0_12px_25px_rgba(91,123,91,0.35)] hover:-translate-y-1'
//                       : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
//                     }`}
//                 >
//                   {isCheckedIn ? "Checked In ✅" : "Check-in Now"}
//                 </button>
//               </div>

//               {/* Upcoming Tests */}
//               <div
//                 className="animate-slide-up-fade lg:col-span-7 xl:col-span-8 glass-card rounded-[32px] p-6 md:p-8 flex flex-col"
//                 style={{ animationDelay: '0.2s' }}
//               >
//                 <div className="flex items-center justify-between mb-5 sm:mb-6">
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 tracking-tight">Upcoming Tests</h3>
//                   {upcomingTests.length > 0 && (
//                     <button onClick={() => navigate('/tests')} className="text-xs sm:text-sm font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors flex items-center gap-1 bg-[#5B7B5B]/5 px-3 py-1.5 rounded-full">
//                       Edit Schedule <ArrowUpRight className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 <div className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto pr-1 sm:pr-2 hide-scroll">
//                   {loadingTests ? (
//                     <div className="flex flex-col items-center justify-center h-full text-neutral-400 gap-3 py-8">
//                       <div className="w-8 h-8 border-4 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
//                       <p className="text-xs sm:text-sm font-medium tracking-wide">Loading your schedule...</p>
//                     </div>
//                   ) : upcomingTests.length > 0 ? (
//                     upcomingTests.map((test, idx) => {
//                       const SubjectIcon = test.meta.icon;
//                       const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
//                       const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
//                       const iconBg = bgColors[idx % bgColors.length];
//                       const iconColor = iconColors[idx % iconColors.length];
//                       const isCompleted = test.isToday && completedSubjects?.includes(test.subjectId);

//                       return (
//                         <div key={test.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-[24px] border border-neutral-200/60 hover:border-[#7C9A7B]/40 hover:shadow-md transition-all duration-300 gap-4 bg-white">
//                           <div className="flex items-center gap-4">
//                             <div className={`w-12 h-12 sm:w-14 sm:h-14 ${iconBg} rounded-[20px] flex items-center justify-center ${iconColor} shrink-0 shadow-inner`}>
//                               <SubjectIcon className="w-6 h-6 sm:w-7 sm:h-7" />
//                             </div>
//                             <div>
//                               <h4 className="font-bold text-neutral-900 text-sm md:text-base leading-tight mb-1">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format}</span></h4>
//                               <p className="text-[11px] sm:text-xs text-neutral-500 font-medium max-w-[200px] sm:max-w-[250px] truncate">{test.config.chapter}</p>
//                             </div>
//                           </div>

//                           <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
//                             <div className="flex flex-col gap-1.5">
//                               <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-neutral-500">
//                                 <BarChart2 className="w-3.5 h-3.5" /> {test.config.difficulty}
//                               </span>
//                               <span className={`flex items-center gap-1.5 text-[10px] sm:text-xs font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
//                                 <Calendar className="w-3.5 h-3.5" /> {test.dateLabel}
//                               </span>
//                             </div>

//                             {test.isToday ? (
//                               /* --- 1. IF IT IS TODAY'S TEST, CHECK ITS STATUS --- */
//                               test.completedAttemptData?.status === 'paused' ? (
//                                 <button
//                                   className="bg-amber-500 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold hover:bg-amber-600 hover:shadow-[0_4px_15px_rgba(245,158,11,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
//                                   onClick={() => navigate('/testspaper', {
//                                     state: {
//                                       isResume: true,
//                                       testAttemptId: test.completedAttemptData._id
//                                     }
//                                   })}
//                                 >
//                                   Resume Test ⏯️
//                                 </button>
//                               ) : isCompleted ? (
//                                 (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
//                                   test.completedAttemptData?.status === 'evaluated' ? (
//                                     <button
//                                       onClick={() => setSelectedReport(test.completedAttemptData)}
//                                       className="bg-emerald-50 text-emerald-700 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-emerald-200/50 hover:bg-emerald-100 transition-colors shadow-sm whitespace-nowrap"
//                                     >
//                                       View Report
//                                     </button>
//                                   ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
//                                     <div className="flex flex-col items-center sm:items-end gap-1">
//                                       <button
//                                         onClick={() => alert(`Evaluation Failed ⚠️\n\nReason: ${test.completedAttemptData?.failureReason || 'Your uploaded document could not be read or was invalid.'}\n\nPlease try taking this test again with a clearer photo.`)}
//                                         className="bg-red-50 text-red-600 px-4 py-1.5 sm:py-2 rounded-[14px] text-[11px] sm:text-xs font-bold border border-red-200 hover:bg-red-100 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shadow-sm"
//                                         title="Click to view full reason"
//                                       >
//                                         Failed ❌
//                                       </button>
//                                       <span
//                                         className="text-[9px] sm:text-[10px] text-red-500 font-medium max-w-[100px] sm:max-w-[120px] truncate"
//                                         title={test.completedAttemptData?.failureReason || "Unreadable PDF"}
//                                       >
//                                         {test.completedAttemptData?.failureReason || "Unreadable File"}
//                                       </span>
//                                     </div>
//                                   ) : (
//                                     <button disabled className="bg-amber-50 text-amber-600 px-4 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-amber-100 flex items-center gap-2 cursor-wait whitespace-nowrap">
//                                       <span className="relative flex h-2 w-2">
//                                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
//                                         <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
//                                       </span>
//                                       Grading...
//                                     </button>
//                                   )
//                                 ) : (
//                                   <button disabled className="bg-neutral-50 text-neutral-500 px-4 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-neutral-200 cursor-not-allowed whitespace-nowrap">
//                                     Done ✅
//                                   </button>
//                                 )
//                               ) : (
//                                 <button
//                                   className="bg-neutral-900 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold hover:bg-[#5B7B5B] hover:shadow-[0_4px_15px_rgba(91,123,91,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
//                                   onClick={() => navigate('/testspaper', {
//                                     state: {
//                                       subject: test.subject || test.subjectId || 'maths',
//                                       testType: test.config.testType,
//                                       format: test.config.format,
//                                       difficulty: test.config.difficulty,
//                                       chapters: test.config.chapters || test.config.chapter,
//                                       focusType: test.config.focusType,
//                                       topics: test.config.topics,
//                                       board: test.board || "cbse",
//                                       grade: test.grade || "10th"
//                                     }
//                                   })}
//                                 >
//                                   Start Test
//                                 </button>
//                               )
//                             ) : (
//                               /* --- 2. IF IT IS NOT TODAY'S TEST, ALWAYS RENDER WAITING --- */
//                               <button disabled className="bg-neutral-100 text-neutral-400 px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold cursor-not-allowed whitespace-nowrap">
//                                 Waiting
//                               </button>
//                             )}

//                             {/* {test.completedAttemptData?.status === 'paused' ? (
//                               <button
//                                 className="bg-amber-500 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold hover:bg-amber-600 hover:shadow-[0_4px_15px_rgba(245,158,11,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
//                                 onClick={() => navigate('/testspaper', {
//                                   state: {
//                                     isResume: true,
//                                     testAttemptId: test.completedAttemptData._id
//                                   }
//                                 })}
//                               >
//                                 Resume Test ⏯️
//                               </button>
//                             ) : isCompleted ? (
//                               (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
//                                 test.completedAttemptData?.status === 'evaluated' ? (
//                                   <button
//                                     onClick={() => setSelectedReport(test.completedAttemptData)}
//                                     className="bg-emerald-50 text-emerald-700 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-emerald-200/50 hover:bg-emerald-100 transition-colors shadow-sm whitespace-nowrap"
//                                   >
//                                     View Report
//                                   </button>
//                                 ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
//                                   // 👇 UPDATED: Clickable failure button with reason preview 👇
//                                   <div className="flex flex-col items-center sm:items-end gap-1">
//                                     <button
//                                       onClick={() => alert(`Evaluation Failed ⚠️\n\nReason: ${test.completedAttemptData?.failureReason || 'Your uploaded document could not be read or was invalid.'}\n\nPlease try taking this test again with a clearer photo.`)}
//                                       className="bg-red-50 text-red-600 px-4 py-1.5 sm:py-2 rounded-[14px] text-[11px] sm:text-xs font-bold border border-red-200 hover:bg-red-100 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shadow-sm"
//                                       title="Click to view full reason"
//                                     >
//                                       Failed ❌
//                                     </button>
//                                     <span
//                                       className="text-[9px] sm:text-[10px] text-red-500 font-medium max-w-[100px] sm:max-w-[120px] truncate"
//                                       title={test.completedAttemptData?.failureReason || "Unreadable PDF"}
//                                     >
//                                       {test.completedAttemptData?.failureReason || "Unreadable File"}
//                                     </span>
//                                   </div>
//                                 ) : (
//                                   <button disabled className="bg-amber-50 text-amber-600 px-4 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-amber-100 flex items-center gap-2 cursor-wait whitespace-nowrap">
//                                     <span className="relative flex h-2 w-2">
//                                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
//                                       <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
//                                     </span>
//                                     Grading...
//                                   </button>
//                                 )
//                               ) : (
//                                 <button disabled className="bg-neutral-50 text-neutral-500 px-4 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold border border-neutral-200 cursor-not-allowed whitespace-nowrap">
//                                   Done ✅
//                                 </button>
//                               )
//                             ) : test.isToday ? (
//                               <button
//                                 className="bg-neutral-900 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold hover:bg-[#5B7B5B] hover:shadow-[0_4px_15px_rgba(91,123,91,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
//                                 onClick={() => navigate('/testspaper', {
//                                   state: {
//                                     subject: test.subject || test.subjectId || 'maths',
//                                     testType: test.config.testType,
//                                     format: test.config.format,
//                                     difficulty: test.config.difficulty,
//                                     chapters: test.config.chapters || test.config.chapter,
//                                     focusType: test.config.focusType,
//                                     topics: test.config.topics,
//                                     board: test.board || "cbse",
//                                     grade: test.grade || "10th"
//                                   }
//                                 })}
//                               >
//                                 Start Test
//                               </button>
//                             ) : (
//                               <button disabled className="bg-neutral-100 text-neutral-400 px-5 sm:px-6 py-2 sm:py-2.5 rounded-[14px] text-[11px] sm:text-xs font-bold cursor-not-allowed whitespace-nowrap">
//                                 Waiting
//                               </button>
//                             )} */}
//                           </div>
//                         </div>
//                       );
//                     })
//                   ) : (
//                     <div className="flex flex-col items-center justify-center h-full text-center bg-neutral-50/50 rounded-[24px] border border-dashed border-neutral-200 p-8">
//                       <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
//                         <CalendarCheck className="w-8 h-8 text-[#7C9A7B]" />
//                       </div>
//                       <h4 className="font-serif text-neutral-900 text-lg font-bold mb-1">No upcoming tests</h4>
//                       <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-5">Set up a routine to start growing your wisdom tree.</p>
//                       <button onClick={() => navigate('/scheduletest')} className="bg-neutral-900 text-white px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold hover:bg-[#5B7B5B] hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
//                         Schedule a Test
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//      {/* --- MIDDLE ROW: Growth Tree & Rhythm --- */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 pt-4" id="resultpage">

//               {companionTree && (
//                 <div
//                   className="animate-slide-up-fade glass-card rounded-[32px] p-6 md:p-8 relative overflow-hidden flex flex-col"
//                   style={{ animationDelay: '0.6s' }}
//                 >
//                   <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 sm:mb-8 gap-3 sm:gap-4 relative z-10">
//                     <div>
//                       <div className="flex items-center gap-3 sm:gap-4 mb-2">
//                         <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
//                           {companionTree.customName}
//                         </h3>
//                         <span className={`bg-white ${getTreeStyles(companionTree.species).text} text-[10px] sm:text-xs font-bold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1.5 uppercase tracking-wide`}>
//                           {companionTree.species} {getTreeStyles(companionTree.species).emoji}
//                         </span>
//                       </div>
//                       <p className="text-xs sm:text-sm font-medium text-neutral-500 italic">
//                         "{companionTree.subtitle}"
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex-1 flex flex-col-reverse lg:flex-row relative z-10 gap-8 sm:gap-10 items-center">

//                     <div className="w-full lg:w-5/12 space-y-4 sm:space-y-5">

//                       <div className="bg-neutral-50/80 backdrop-blur-sm p-4 sm:p-5 rounded-[24px] border border-neutral-200/50 shadow-sm hover:shadow-md transition-shadow">
//                         <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Personality</p>
//                         <p className="text-sm sm:text-base font-bold text-neutral-800">Growing Strong</p>
//                       </div>

//                       <div className="bg-neutral-50/80 backdrop-blur-sm p-4 sm:p-5 rounded-[24px] border border-neutral-200/50 shadow-sm hover:shadow-md transition-shadow">
//                         <div className="flex justify-between items-end mb-2">
//                           <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest">Evolution Status</p>
//                           {companionTree.nextLevelXP !== "Max" && (
//                             <p className="text-[10px] sm:text-xs font-black text-[#5B7B5B] bg-[#5B7B5B]/10 px-2.5 py-1 rounded-lg border border-[#5B7B5B]/20">
//                               {companionTree.totalXP} / {companionTree.nextLevelXP} XP
//                             </p>
//                           )}
//                         </div>

//                         <p className="text-base sm:text-lg font-bold text-neutral-900 mb-3">
//                           Level {companionTree.currentLevel} <span className="text-neutral-300 font-normal mx-1">|</span> {getTreeStyles(companionTree.species).emoji}
//                         </p>

//                         {companionTree.nextLevelXP !== "Max" && (
//                           <div className="w-full bg-neutral-200/60 rounded-full h-2.5 sm:h-3 mt-2 sm:mt-3 overflow-hidden shadow-inner">
//                             <div
//                               className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000 relative"
//                               style={{ width: `${Math.min((companionTree.totalXP / companionTree.nextLevelXP) * 100, 100)}%` }}
//                             >
//                               <div className="absolute top-0 right-0 bottom-0 w-6 bg-white/30 blur-sm"></div>
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     </div>

//                     <div className="flex-1 flex items-end justify-center relative min-h-[200px] sm:min-h-[240px] w-full">
//                       <img
//                         src={companionTree.stageImage}
//                         alt={companionTree.species}
//                         className="h-48 sm:h-56 md:h-64 object-contain animate-float drop-shadow-2xl z-10 hover:scale-110 transition-transform duration-700"
//                       />
//                       <div className="absolute bottom-2 sm:bottom-4 w-40 sm:w-56 h-8 sm:h-10 bg-black/10 rounded-[100%] blur-[20px]"></div>
//                     </div>
//                   </div>

//                   <button onClick={() => navigate('/resultpage')} className="mt-6 sm:mt-8 w-full bg-neutral-900 text-white py-3.5 sm:py-4 rounded-[20px] text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl hover:bg-[#5B7B5B] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group">
//                     View Growth Timeline <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
//                   </button>
//                 </div>
//               )}

//               {/* Rhythm Card */}
//               <div
//                 className="animate-slide-up-fade glass-card rounded-[32px] p-6 md:p-8 flex flex-col justify-between"
//                 style={{ animationDelay: '0.7s' }}
//               >
//                 <div>
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 mb-1.5 tracking-tight">Your Learning Rhythm</h3>
//                   <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-6 sm:mb-8">Understand your learning pattern.</p>

//                   <div className="w-full h-28 sm:h-36 mb-6 sm:mb-8 relative">
//                     <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
//                       <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7C9A7B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
//                       <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient-rhythm)" opacity="0.15" />
//                       <defs><linearGradient id="gradient-rhythm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7C9A7B" /><stop offset="100%" stopColor="#7C9A7B" stopOpacity="0" /></linearGradient></defs>
//                       <circle cx="100" cy="50" r="5" fill="#fff" stroke="#7C9A7B" strokeWidth="3" className="hover:r-7 transition-all duration-300" />
//                       <circle cx="200" cy="60" r="5" fill="#fff" stroke="#7C9A7B" strokeWidth="3" className="hover:r-7 transition-all duration-300" />
//                       <circle cx="300" cy="20" r="5" fill="#fff" stroke="#7C9A7B" strokeWidth="3" className="hover:r-7 transition-all duration-300" />
//                       <circle cx="400" cy="70" r="5" fill="#fff" stroke="#7C9A7B" strokeWidth="3" className="hover:r-7 transition-all duration-300" />
//                     </svg>
//                   </div>

//                   <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8">
//                     <div className="bg-white rounded-[24px] p-4 text-center flex flex-col items-center justify-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
//                       <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mb-2 sm:mb-3" />
//                       <p className="text-[8px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest mb-1">Focus Time</p>
//                       <p className="font-serif text-neutral-900 font-bold text-xs sm:text-sm capitalize">{rhythmData?.focusTime || 'Evenings'}</p>
//                     </div>
//                     <div className="bg-white rounded-[24px] p-4 text-center flex flex-col items-center justify-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
//                       <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-500 mb-2 sm:mb-3" />
//                       <p className="text-[8px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest mb-1">Preferred</p>
//                       <p className="font-serif text-neutral-900 font-bold text-xs sm:text-sm capitalize">{rhythmData?.testPreference || 'Balanced'}</p>
//                     </div>
//                     <div className="bg-white rounded-[24px] p-4 text-center flex flex-col items-center justify-center border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
//                       <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C9A7B] mb-2 sm:mb-3" />
//                       <p className="text-[8px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest mb-1">Streak</p>
//                       <p className="font-serif text-neutral-900 font-bold text-xs sm:text-sm">
//                         {rhythmData?.streak || 0} {rhythmData?.streak === 1 ? 'Day' : 'Days'}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 sm:p-5 rounded-[20px] flex items-center justify-between border border-emerald-100/50 shadow-inner">
//                     <p className="text-[11px] sm:text-sm font-medium text-emerald-800 leading-relaxed pr-3 sm:pr-4">
//                       You show the best performance taking <span className="font-black text-emerald-900">{rhythmData?.testPreference || 'balanced'}</span> tests during the <span className="font-black text-emerald-900 lowercase">{rhythmData?.focusTime || 'evening'}</span>.
//                     </p>
//                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
//                       <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* --- INSIGHTS FOR YOU --- */}
//             <div id="insights" className="animate-slide-up-fade" style={{ animationDelay: '0.3s' }}>
//               <h3 className="text-lg sm:text-xl font-serif text-neutral-900 mb-4 sm:mb-6 flex items-center gap-2 tracking-tight">
//                 Insights for You <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
//               </h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">

//                 <div className="glass-card p-5 md:p-6 rounded-[28px] hover:-translate-y-1.5 transition-all duration-400 flex sm:block items-center sm:items-start gap-4 sm:gap-0">
//                   <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-[20px] bg-gradient-to-br from-emerald-100 to-green-50 text-emerald-600 flex items-center justify-center sm:mb-5 shadow-inner"><TrendingUp className="w-6 h-6 md:w-7 md:h-7" /></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
//                     <span className="capitalize font-bold text-neutral-900">
//                       {topicStats.filter(t => t.hasTakenTest).length > 0
//                         ? topicStats.filter(t => t.hasTakenTest).reduce((prev, current) => (prev.avgScore > current.avgScore) ? prev : current).subject
//                         : "Your overall"}
//                     </span> accuracy is looking strong and steady.
//                   </p>
//                 </div>

//                 <div className="glass-card p-5 md:p-6 rounded-[28px] hover:-translate-y-1.5 transition-all duration-400 flex sm:block items-center sm:items-start gap-4 sm:gap-0">
//                   <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-[20px] bg-gradient-to-br from-amber-100 to-yellow-50 text-amber-500 flex items-center justify-center sm:mb-5 shadow-inner"><CalendarCheck className="w-6 h-6 md:w-7 md:h-7" /></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
//                     {stats.daysConsistent > 0
//                       ? <>You were consistent <span className="font-bold text-neutral-900">{stats.daysConsistent} day{stats.daysConsistent !== 1 ? 's' : ''}</span> this week. Keep it up!</>
//                       : "Take a quick test today to start building your consistency streak!"}
//                   </p>
//                 </div>

//                 <div className="glass-card p-5 md:p-6 rounded-[28px] hover:-translate-y-1.5 transition-all duration-400 flex sm:block items-center sm:items-start gap-4 sm:gap-0">
//                   <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-[20px] bg-gradient-to-br from-purple-100 to-fuchsia-50 text-purple-600 flex items-center justify-center sm:mb-5 shadow-inner"><Target className="w-6 h-6 md:w-7 md:h-7" /></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">
//                     {rhythmData?.testPreference === 'MCQs'
//                       ? "Short, quick format tests seem to really improve your confidence."
//                       : rhythmData?.testPreference === 'Long Form'
//                         ? "Deep-dive subjective tests are showcasing your deep knowledge."
//                         : "A balanced mix of test formats is keeping your mind sharp."}
//                   </p>
//                 </div>

//                 <div className="glass-card p-5 md:p-6 rounded-[28px] hover:-translate-y-1.5 transition-all duration-400 relative overflow-hidden flex sm:block items-center sm:items-start gap-4 sm:gap-0">
//                   <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-[20px] bg-gradient-to-br from-orange-100 to-rose-50 text-orange-500 flex items-center justify-center sm:mb-5 relative z-10 shadow-inner"><Cloud className="w-6 h-6 md:w-7 md:h-7" /></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed relative z-10">
//                     {stats.mindfulBreaks > 0
//                       ? <>You logged <span className="font-bold text-neutral-900">{stats.mindfulBreaks} mindful break{stats.mindfulBreaks !== 1 ? 's' : ''}</span> recently. Great balance!</>
//                       : "Long study sessions can be tiring. Don't forget to take mindful breaks."}
//                   </p>
//                   <div className="absolute -top-4 -right-4 opacity-5 pointer-events-none"><Cloud className="w-32 h-32" /></div>
//                 </div>

//               </div>
//             </div>


//             {/* --- Topic Garden & Journey This Week --- */}
//             <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 pt-4">

//               {/* Topic Garden */}
//               <div
//                 className="animate-slide-up-fade xl:col-span-7 glass-card rounded-[32px] p-6 md:p-8 flex flex-col justify-between min-h-[300px] sm:min-h-[380px]"
//                 style={{ animationDelay: '0.8s' }}
//               >
//                 <div>
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 mb-1.5 tracking-tight">Topic Garden</h3>
//                   <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-6 sm:mb-8">A quick look at how your focus subjects are growing.</p>
//                 </div>

//                 {isLoadingGarden ? (
//                   <div className="flex-1 flex items-center justify-center mb-6 sm:mb-8">
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
//                   </div>
//                 ) : topicStats.length === 0 ? (
//                   <div className="flex-1 flex flex-col items-center justify-center text-center mb-6 sm:mb-8 bg-neutral-50/50 rounded-[24px] border border-dashed border-neutral-200 p-8">
//                     <div className="w-16 h-16 bg-white rounded-[20px] shadow-sm flex items-center justify-center mb-4">
//                       <Leaf className="w-8 h-8 text-[#5B7B5B] opacity-50" />
//                     </div>
//                     <p className="text-sm sm:text-base font-bold text-neutral-900 mb-1">Your garden is empty.</p>
//                     <p className="text-xs sm:text-sm text-neutral-500 font-medium">Add subjects or schedule tests to plant seeds!</p>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
//                     {topicStats.map((stat, idx) => {
//                       const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
//                       const visual = PLANT_STATES[statusKey];

//                       return (
//                         <div key={idx} className="flex flex-col items-center text-center group cursor-pointer bg-white border border-neutral-100 p-4 sm:p-5 rounded-[24px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 transition-all duration-300">
//                           {/* Pedestal for the plant */}
//                           <div className="h-20 sm:h-24 w-full flex items-end justify-center mb-4 sm:mb-5 relative">
//                             <div className="absolute bottom-0 w-16 sm:w-20 h-3 sm:h-4 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[3px]"></div>
//                             <img
//                               src={visual.img}
//                               alt={visual.label}
//                               className={`${visual.imgClasses} object-contain group-hover:scale-110 transition-transform duration-500 origin-bottom relative z-10`}
//                             />
//                           </div>
//                           <p className="font-bold text-neutral-900 text-xs sm:text-sm capitalize leading-tight mb-2">{stat.subject}</p>
//                           <span className={`px-2.5 py-1 rounded-lg bg-neutral-50 border border-neutral-100 text-[9px] sm:text-[10px] font-black uppercase tracking-widest ${visual.color}`}>
//                             {visual.label}
//                           </span>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}

//                 <div className="flex items-center justify-between border-t border-neutral-100 pt-4 sm:pt-6 mt-auto">
//                   <p className="text-[10px] sm:text-xs text-neutral-500 font-medium tracking-wide">Nurture each topic with consistent practice.</p>
//                   <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C9A7B] opacity-30 shrink-0" />
//                 </div>
//               </div>

//               {/* Journey This Week */}
//               <div
//                 className="animate-slide-up-fade xl:col-span-5 glass-card rounded-[32px] p-6 md:p-8 flex flex-col justify-between"
//                 id="journey"
//                 style={{ animationDelay: '0.9s' }}
//               >
//                 <div>
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 mb-1.5 tracking-tight">Your Journey This Week</h3>
//                   <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-6 sm:mb-8">Small steps. Real progress.</p>
//                 </div>

//                 <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
//                   <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[24px] p-5 flex flex-col items-center text-center group cursor-default hover:shadow-md transition-shadow">
//                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-[16px] shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"><BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" /></div>
//                     <p className="text-2xl sm:text-3xl font-serif text-neutral-900 font-bold mb-1">{stats.testsTaken}</p>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest">Tests Taken</p>
//                   </div>

//                   <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[24px] p-5 flex flex-col items-center text-center group cursor-default hover:shadow-md transition-shadow">
//                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-[16px] shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"><CalendarCheck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" /></div>
//                     <p className="text-2xl sm:text-3xl font-serif text-neutral-900 font-bold mb-1">{stats.daysConsistent}</p>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest">Days Consistent</p>
//                   </div>

//                   <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[24px] p-5 flex flex-col items-center text-center group cursor-default hover:shadow-md transition-shadow">
//                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-[16px] shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"><Target className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" /></div>
//                     <p className="text-2xl sm:text-3xl font-serif text-neutral-900 font-bold mb-1">{stats.topicsImproving}</p>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest">Topics Improving</p>
//                   </div>

//                   <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[24px] p-5 flex flex-col items-center text-center group cursor-default hover:shadow-md transition-shadow">
//                     <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-[16px] shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"><Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" /></div>
//                     <p className="text-2xl sm:text-3xl font-serif text-neutral-900 font-bold mb-1">{stats.mindfulBreaks}</p>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest">Mindful Breaks</p>
//                   </div>
//                 </div>

//                 <div className="bg-neutral-900 text-white p-4 sm:p-5 rounded-[20px] flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow">
//                   <p className="text-[11px] sm:text-xs font-bold tracking-wide">Building a strong habit. Keep going!</p>
//                   <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
//                 </div>
//               </div>
//             </div>


//             {/* --- ACHIEVEMENTS & EXPLORE --- */}
//             <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 pt-4">

//               {/* ACHIEVEMENTS */}
//               <div
//                 className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[32px] p-6 md:p-8 flex flex-col"
//                 id="achievements"
//                 style={{ animationDelay: '0.4s' }}
//               >
//                 <div className="flex items-center justify-between mb-6 sm:mb-8">
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 tracking-tight">Achievements</h3>
//                   <button className="text-[10px] sm:text-xs font-bold text-[#7C9A7B] hover:text-neutral-900 transition-colors uppercase tracking-wider bg-neutral-100/50 px-3 py-1.5 rounded-full">View All</button>
//                 </div>

//                 <div className="flex items-center justify-around gap-2 flex-1 pb-2">
//                   {earnedBadges.length > 0 ? (
//                     [...earnedBadges]
//                       .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
//                       .slice(0, 3)
//                       .map((badge, idx) => {
//                         const ui = getDashboardBadgeUI(badge.badgeName);
//                         const Icon = ui.icon;

//                         const nameParts = badge.badgeName.split(' ');
//                         const firstName = nameParts[0];
//                         const secondName = nameParts.slice(1).join(' ');

//                         return (
//                           <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
//                             <div className="relative">
//                               <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-[24px] bg-gradient-to-br ${ui.bg} border-4 border-white shadow-md flex items-center justify-center mb-3 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:scale-105 transition-all duration-400`}>
//                                 <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${ui.color} ${badge.badgeName === 'Reflection Star' ? 'fill-amber-500' : ''}`} />
//                               </div>

//                               {badge.count > 1 && (
//                                 <div className="absolute -top-2 -right-2 bg-neutral-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md border-2 border-white z-10">
//                                   x{badge.count}
//                                 </div>
//                               )}
//                             </div>

//                             <p className="font-bold text-neutral-700 text-[10px] sm:text-xs leading-tight uppercase tracking-wide">
//                               {firstName}<br />{secondName}
//                             </p>
//                           </div>
//                         );
//                       })
//                   ) : (
//                     <div className="flex flex-col items-center text-neutral-400 py-4 w-full">
//                       <Trophy className="w-10 h-10 mb-3 opacity-20" />
//                       <p className="text-xs sm:text-sm font-medium italic">Take your first test to unlock achievements!</p>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* EXPLORE & EXCEL */}
//               <div
//                 className="animate-slide-up-fade xl:col-span-8 glass-card rounded-[32px] p-6 md:p-8 flex flex-col"
//                 style={{ animationDelay: '0.5s' }}
//               >
//                 <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-6">
//                   <h3 className="text-lg sm:text-xl font-serif text-neutral-900 tracking-tight">Explore & Excel</h3>
//                   <p className="text-[10px] sm:text-sm text-neutral-500 font-medium">Shine brighter. Go deeper. Become your best.</p>
//                 </div>

//                 <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8 overflow-x-auto hide-scroll pb-4 -mx-2 px-2 sm:mx-0 sm:px-0">

//                   <div className="min-w-[140px] sm:min-w-0 bg-white border border-purple-100 rounded-[24px] p-4 sm:p-5 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] transition-all duration-400 shadow-sm relative overflow-hidden">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-300 to-fuchsia-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                     <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-500 mb-3 sm:mb-4 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-400"><Lightbulb className="w-6 h-6" /></div>
//                     <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5 sm:mb-2 leading-tight">Curiosity<br />Labs</h4>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-relaxed mb-4 flex-1">Explore intriguing questions and real world connections.</p>
//                     <button className="w-full bg-purple-50 text-purple-600 border border-purple-100 py-2 rounded-[14px] text-[10px] font-bold group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">Explore</button>
//                   </div>

//                   <div className="min-w-[140px] sm:min-w-0 bg-white border border-amber-100 rounded-[24px] p-4 sm:p-5 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)] transition-all duration-400 shadow-sm relative overflow-hidden">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                     <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-3 sm:mb-4 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-400"><Trophy className="w-6 h-6" /></div>
//                     <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5 sm:mb-2 leading-tight">Mastery<br />Challenges</h4>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-relaxed mb-4 flex-1">Challenge yourself with advanced problems.</p>
//                     <button className="w-full bg-amber-50 text-amber-600 border border-amber-100 py-2 rounded-[14px] text-[10px] font-bold group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">Start</button>
//                   </div>

//                   <div className="min-w-[140px] sm:min-w-0 bg-white border border-emerald-100 rounded-[24px] p-4 sm:p-5 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] transition-all duration-400 shadow-sm relative overflow-hidden">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-300 to-teal-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                     <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-3 sm:mb-4 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-400"><Telescope className="w-6 h-6" /></div>
//                     <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5 sm:mb-2 leading-tight">Explore<br />Beyond</h4>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-relaxed mb-4 flex-1">Go beyond the syllabus and discover amazing topics.</p>
//                     <button className="w-full bg-emerald-50 text-emerald-600 border border-emerald-100 py-2 rounded-[14px] text-[10px] font-bold group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">Discover</button>
//                   </div>

//                   <div className="min-w-[140px] sm:min-w-0 bg-white border border-blue-100 rounded-[24px] p-4 sm:p-5 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all duration-400 shadow-sm relative overflow-hidden">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-300 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                     <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 mb-3 sm:mb-4 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-400"><Compass className="w-6 h-6" /></div>
//                     <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5 sm:mb-2 leading-tight">Deep Dive<br />Mode</h4>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-relaxed mb-4 flex-1">Understand concepts deeply and master them with clarity.</p>
//                     <button className="w-full bg-blue-50 text-blue-600 border border-blue-100 py-2 rounded-[14px] text-[10px] font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">Dive Deep</button>
//                   </div>

//                   <div className="min-w-[140px] sm:min-w-0 relative bg-white border border-rose-100 rounded-[24px] p-4 sm:p-5 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(244,63,94,0.15)] transition-all duration-400 shadow-sm overflow-hidden md:col-span-1 col-span-2">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-300 to-pink-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                     <span className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-rose-500 text-white text-[8px] sm:text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-full shadow-md z-10">New</span>
//                     <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-3 sm:mb-4 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-400"><Rocket className="w-6 h-6" /></div>
//                     <h4 className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5 sm:mb-2 leading-tight">Innovation<br />Projects</h4>
//                     <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-relaxed mb-4 flex-1">Work on exciting projects and build your portfolio.</p>
//                     <button className="w-full bg-rose-50 text-rose-600 border border-rose-100 py-2 rounded-[14px] text-[10px] font-bold group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">Create</button>
//                   </div>
//                 </div>

//                 <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/50 rounded-[24px] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 relative overflow-hidden group">
//                   <div className="flex items-center gap-4 sm:gap-5 relative z-10 w-full sm:w-auto">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-500"><Award className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500" /></div>
//                     <div className="flex-1">
//                       <h4 className="font-bold text-neutral-900 text-sm sm:text-base tracking-tight">You're in the Excellence Path!</h4>
//                       <p className="text-[10px] sm:text-xs text-neutral-600 font-medium mt-0.5 leading-relaxed">Level up your skills, earn badges and unlock new possibilities.</p>
//                     </div>
//                   </div>
//                   <button className="w-full sm:w-auto bg-neutral-900 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-[16px] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 relative z-10 shrink-0">
//                     View My Journey <ArrowRight className="w-4 h-4" />
//                   </button>
//                   <Sparkles className="absolute -right-2 -bottom-2 sm:-right-4 sm:-bottom-4 w-16 h-16 sm:w-24 sm:h-24 text-amber-400 opacity-10 pointer-events-none rotate-12" />
//                 </div>
//               </div>
//             </div>




//             {/* --- SMART WELLBEING CORNER --- */}
//             <div
//               ref={wellbeingRef}
//               className={`animate-slide-up-fade rounded-[32px] p-6 md:p-8 md:px-10 border transition-all duration-700 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-sm ${needsWellbeingBreak ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 shadow-[0_0_40px_rgba(245,158,11,0.15)] ring-2 ring-amber-300/50' : 'glass-card'}`}
//               id="wellbeing"
//               style={{ animationDelay: '1s' }}
//             >

//               <audio ref={audioRef} src={calmMusic} loop preload="auto"></audio>

//               <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 shrink-0 relative flex items-center justify-center">
//                 <div className={`absolute inset-0 rounded-full blur-3xl ${needsWellbeingBreak ? 'bg-amber-400/20' : 'bg-[#7C9A7B]/20'}`}></div>
//                 <img src="/assets/Caracters/GirlMeditation.webp" alt="Wellbeing" className="w-full h-full object-contain relative z-10 animate-float drop-shadow-2xl" />
//                 <Leaf className="w-8 h-8 sm:w-10 sm:h-10 text-[#7C9A7B] opacity-10 absolute left-0 bottom-4" />
//                 <Leaf className="w-6 h-6 sm:w-8 sm:h-8 text-[#7C9A7B] opacity-10 absolute right-0 top-4 scale-x-[-1]" />
//               </div>

//               <div className="flex-1 w-full text-center md:text-left relative z-10 min-h-[140px] flex flex-col justify-center">

//                 {/* --- DEFAULT VIEW --- */}
//                 {!activeBreak ? (
//                   <>
//                     <h3 className={`text-lg sm:text-xl font-serif mb-2 flex items-center justify-center md:justify-start gap-3 tracking-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>
//                       Wellbeing Corner <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${needsWellbeingBreak ? 'text-red-500 animate-pulse drop-shadow-md' : 'text-neutral-300'}`} />
//                     </h3>
//                     <p className={`text-xs sm:text-sm md:text-base mb-6 sm:mb-8 font-medium max-w-lg mx-auto md:mx-0 leading-relaxed ${needsWellbeingBreak ? 'text-amber-800' : 'text-neutral-500'}`}>
//                       {needsWellbeingBreak ? "We noticed you've been feeling stressed or tired lately. Please take a mindful break before your next test." : "Your well-being matters as much as your studies."}
//                     </p>

//                     <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//                       <button
//                         onClick={() => startBreak('Breather')}
//                         className={`flex-1 flex items-center justify-center md:justify-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-[20px] transition-all duration-300 group shadow-sm hover:shadow-lg hover:-translate-y-1 ${needsWellbeingBreak ? 'bg-white border border-amber-200 hover:border-amber-400' : 'bg-white border border-neutral-200 hover:border-mist-green'}`}
//                       >
//                         <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] flex items-center justify-center shadow-inner ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-blue-50 text-blue-500'}`}>
//                           <Wind className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
//                         </div>
//                         <div className="text-left"><p className={`text-xs sm:text-sm font-bold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Breather</p><p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mt-0.5">2 min break</p></div>
//                       </button>

//                       <button
//                         onClick={() => startBreak('Mindful Break')}
//                         className={`flex-1 flex items-center justify-center md:justify-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-[20px] transition-all duration-300 group shadow-sm hover:shadow-lg hover:-translate-y-1 ${needsWellbeingBreak ? 'bg-white border border-amber-200 hover:border-amber-400' : 'bg-white border border-neutral-200 hover:border-mist-green'}`}
//                       >
//                         <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] flex items-center justify-center shadow-inner ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
//                           <Leaf className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
//                         </div>
//                         <div className="text-left"><p className={`text-xs sm:text-sm font-bold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Mindful Break</p><p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mt-0.5">Music + Relax</p></div>
//                       </button>

//                       <button
//                         onClick={() => logWellbeingActivity('Positive Note')}
//                         className={`flex-1 flex items-center justify-center md:justify-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-[20px] transition-all duration-300 group shadow-sm hover:shadow-lg hover:-translate-y-1 ${needsWellbeingBreak ? 'bg-white border border-amber-200 hover:border-amber-400' : 'bg-white border border-neutral-200 hover:border-mist-green'}`}
//                       >
//                         <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] bg-rose-50 flex items-center justify-center text-rose-500 shadow-inner">
//                           <Heart className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
//                         </div>
//                         <div className="text-left"><p className={`text-xs sm:text-sm font-bold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Positive Note</p><p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mt-0.5">Motivation</p></div>
//                       </button>
//                     </div>
//                   </>
//                 ) : (

//                   /* --- ACTIVE TIMER VIEW --- */
//                   <div className="flex flex-col items-center md:items-start animate-in fade-in zoom-in-95 duration-500 w-full">
//                     <h3 className={`text-xl sm:text-2xl font-serif mb-4 sm:mb-6 flex items-center justify-center md:justify-start w-full gap-3 ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
//                       {activeBreak === 'Mindful Break' ? <Leaf className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse" /> : <Wind className="w-6 h-6 sm:w-8 sm:h-8 animate-bounce" />}
//                       {activeBreak} in progress...
//                     </h3>

//                     <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full justify-center md:justify-start">
//                       <div className={`bg-white border-2 rounded-[24px] px-8 sm:px-10 py-4 sm:py-5 shadow-lg ${needsWellbeingBreak ? 'border-amber-200' : 'border-[#5B7B5B]/20'}`}>
//                         <span className={`text-4xl sm:text-5xl md:text-6xl font-mono font-black tracking-widest ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
//                           {formatTime(timeLeft)}
//                         </span>
//                       </div>
//                       <button
//                         onClick={cancelBreak}
//                         className="text-xs sm:text-sm font-bold text-neutral-400 hover:text-red-500 transition-colors uppercase tracking-widest px-4 py-2"
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                     <p className="text-xs sm:text-sm font-medium text-neutral-500 mt-4 sm:mt-6 italic w-full text-center md:text-left">
//                       {activeBreak === 'Mindful Break' ? "Close your eyes, listen to the music, and relax." : "Inhale deeply, exhale slowly."}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Footer Branding */}
//             <div className="pt-8 sm:pt-10 pb-6 sm:pb-8 flex items-center justify-center gap-2 sm:gap-3 text-neutral-400">
//               <Sprout className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C9A7B] opacity-60" />
//               <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">HeyColugo is with you, in every step of your journey.</p>
//               <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C9A7B] opacity-60" />
//             </div>

//           </div>
//         </div>

//         {/* 🌟 THE AI REPORT MODAL 🌟 */}
//         <AiReportModal
//           report={selectedReport}
//           onClose={() => setSelectedReport(null)}
//         />

//       </main>
//     </div>
//   );
// }

// // 🌟 MODAL COMPONENT DEFINITION 🌟
// const AiReportModal = ({ report, onClose }) => {
//   if (!report) return null;

//   return (
//     <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-opacity duration-400">
//       <div className="bg-[#FDFBF7] border border-white/50 rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.15)] space-y-5 sm:space-y-6 animate-in zoom-in-[0.98] fade-in duration-400">

//         <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3 sm:pb-4">
//           <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">AI Evaluation Report 🤖</h3>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 font-bold transition-all duration-300"
//           >
//             ✕
//           </button>
//         </div>

//         <div className="space-y-4 sm:space-y-5">
//           <div className="flex items-center justify-between bg-white p-4 sm:p-5 rounded-[20px] border border-neutral-100 shadow-sm transition-shadow hover:shadow-md">
//             <span className="text-sm sm:text-base font-bold text-neutral-800">Total Score Secured:</span>
//             <span className="px-4 py-1.5 sm:px-5 sm:py-2 bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 font-black rounded-xl text-sm sm:text-base border border-emerald-200/50 shadow-inner">
//               {report.scoreSecured || 0} Marks
//             </span>
//           </div>

//           <div className="bg-white p-4 sm:p-6 rounded-[24px] border border-neutral-100 shadow-sm space-y-2 sm:space-y-3 transition-shadow hover:shadow-md">
//             <h4 className="font-black text-neutral-400 text-[10px] sm:text-xs uppercase tracking-widest">Overall Feedback</h4>
//             <div className="max-h-[35vh] sm:max-h-[45vh] overflow-y-auto pr-3 hide-scroll">
//               <p className="text-neutral-700 text-sm sm:text-base font-medium leading-relaxed">
//                 "{report.overallAiFeedback || "Your test has been successfully evaluated."}"
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-end pt-2 sm:pt-4">
//           <button
//             onClick={onClose}
//             className="w-full sm:w-auto bg-neutral-900 text-white px-8 py-3.5 sm:py-4 rounded-[16px] text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl hover:bg-[#5B7B5B] transform hover:-translate-y-0.5 transition-all duration-300"
//           >
//             Close Report
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// // Internal icon fallbacks
// function Calculator(props) {
//   return (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//       <rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16.01" y1="14" y2="14" /><line x1="16" x2="16.01" y1="18" y2="18" /><line x1="16" x2="16.01" y1="10" y2="10" /><line x1="12" x2="12.01" y1="14" y2="14" /><line x1="12" x2="12.01" y1="18" y2="18" /><line x1="12" x2="12.01" y1="10" y2="10" /><line x1="8" x2="8.01" y1="14" y2="14" /><line x1="8" x2="8.01" y1="18" y2="18" /><line x1="8" x2="8.01" y1="10" y2="10" />
//     </svg>
//   );
// }

// function Sun(props) {
//   return (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//       <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
//     </svg>
//   );
// }




// new code start

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION
import calmMusic from '/assets/calm-music.mp3';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

import {
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart,
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown,Zap,
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight, Shield, Link, Book,
  TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf, Brain, Star, Telescope, Compass, Rocket, Award, ArrowRight,
  Microscope, Pi, BookOpenText, Landmark, FlaskConical, Atom, Shapes, Globe, ChevronLeft, ChevronRight
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SUBJECT_META = {
  science: { label: "Science", icon: Microscope },
  maths: { label: "Mathematics", icon: Pi },
  english: { label: "English", icon: BookOpenText },
  social: { label: "Social Science", icon: Globe },
  physics: { label: "Physics", icon: Atom },
  chemistry: { label: "Chemistry", icon: FlaskConical },
  biology: { label: "Biology", icon: Sprout },
  history: { label: "History", icon: Landmark },
  other_sub: { label: "Other", icon: Shapes }
};

export default function Dashboard() {
  const scrollContainerRef = useRef(null);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
const [pauseMarquee, setPauseMarquee] = useState(false);
  const [stats, setStats] = useState({
    testsTaken: 0,
    daysConsistent: 0,
    topicsImproving: 0,
    mindfulBreaks: 0
  });

  const navigate = useNavigate();
  const location = useLocation();



  const [activeSeedId] = useState(() => localStorage.getItem('userTreeType') || 'mango');
  const [customTreeName] = useState(() => localStorage.getItem('userTreeName') || 'My Wisdom Tree');

  const PLANT_STATES = {
    thriving: { label: "Thriving", img: "/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100 drop-shadow-md" },
    growing_steady: { label: "Growing Steady", img: "/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100 drop-shadow-sm" },
    needs_care: { label: "Needs Care", img: "/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-90 drop-shadow-sm" },
    revision_needed: { label: "Revision Needed", img: "/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-80 grayscale-[20%]" }
  };

  const getDashboardBadgeUI = (badgeName) => {
    const dict = {
      "Growing Mind": { icon: Sprout, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
      "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
      "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
      "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
      "Strong Roots": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-teal-50" },
      "Purposeful Learner": { icon: Target, color: "text-teal-700", bg: "from-teal-100 to-cyan-50" },
      "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-indigo-100 to-blue-50" },
      "Connection Maker": { icon: Link, color: "text-pink-600", bg: "from-pink-100 to-rose-50" },
      "Lifelong Learner": { icon: Book, color: "text-cyan-700", bg: "from-cyan-100 to-sky-50" },
      "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" }
    };
    return dict[badgeName] || dict["Consistency Champion"];
  };

  const POSITIVE_NOTES = [
    "You've got this—one step at a time.",
    "Your dedication to learning is inspiring.",
    "Mistakes are just proof that you are trying.",
    "Be proud of how far you've come.",
    "Take a deep breath; you're doing better than you think.",
    "Believe in your potential—you are capable of anything.",
    "Progress is progress, no matter how small.",
    "Your hard work today is building a better tomorrow.",
    "Stay focused, stay consistent, and stay positive.",
    "You are stronger than any challenge in front of you."
  ];

  const DAILY_NOTES = [
    "Deep roots make strong trees. Let's grow a little more today! 🌳",
    "Small steps lead to beautiful growth. Welcome back! 🌿",
    "No rush, no stress. Just steady, beautiful progress. 🍃",
    "Watering your mind today? We're so glad you're here. 💧",
    "Your potential is ready to bloom. Let's get started! 🌸",
    "Bring the sunshine! Let's nurture your goals today. ☀️",
    "Every effort you make today blossoms tomorrow. 🌱",
    "Breathe in, focus out. Your study sanctuary is ready. 🧘",
    "A magnificent forest starts with a single seed. Keep going! 🌲",
    "Showing up is half the journey. Proud of you for being here! ✨"
  ];

  // 🌟 NEW: Calculate the exact same note for everyone based on today's date
  const getDailyNote = () => {
    const today = new Date();
    // Creates a unique number for today (e.g., 20261010)
    const daySeed = (today.getFullYear() * 10000) + ((today.getMonth() + 1) * 100) + today.getDate();

    // Modulo ensures the index wraps around the array length perfectly!
    const index = daySeed % DAILY_NOTES.length;
    return DAILY_NOTES[index];
  };

  const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
    if (!hasTakenTest) return 'growing_steady';
    if (daysSinceLast > 14) return 'revision_needed';
    if (daysSinceLast > 7) return 'needs_care';
    if (avgScore < 35) return 'revision_needed';
    if (avgScore < 50) return 'needs_care';
    if (avgScore >= 80) return 'thriving';
    return 'growing_steady';
  };

  const treeTypes = {
    mango: { species: "Mango Tree", emoji: "🥭", personality: "Steady & Reliable", message: "Great things take time.", themeColor: "text-amber-500", borderColor: "border-amber-500/20", imagePath: "/assets/TreeType/MangoTree.webp" },
    cherry: { species: "Cherry Blossom Tree", emoji: "🌸", personality: "Creative & Curious", message: "Growth can be beautiful too.", themeColor: "text-pink-500", borderColor: "border-pink-500/20", imagePath: "/assets/TreeType/CherryBlossom.webp" },
    apple: { species: "Apple Tree", emoji: "🍎", personality: "Explorer & Achiever", message: "Every effort bears fruit.", themeColor: "text-red-500", borderColor: "border-red-500/20", imagePath: "/assets/TreeType/AppleTree.webp" },
    orange: { species: "Orange Tree", emoji: "🍊", personality: "Energetic & Optimistic", message: "Keep growing, keep shining.", themeColor: "text-orange-500", borderColor: "border-orange-500/20", imagePath: "/assets/TreeType/OrangeTree.webp" },
    gulmohar: { species: "Gulmohar Tree", emoji: "🌺", personality: "Bold & Confident", message: "Stand out by growing.", themeColor: "text-red-600", borderColor: "border-red-600/20", imagePath: "/assets/TreeType/GulmoharTree.webp" }
  };

  const getTreeStyles = (species = "") => {
    const name = species.toLowerCase();
    if (name.includes('apple')) return { emoji: "🍎", text: "text-red-500", border: "border-red-500/20" };
    if (name.includes('mango')) return { emoji: "🥭", text: "text-amber-500", border: "border-amber-500/20" };
    if (name.includes('cherry')) return { emoji: "🌸", text: "text-pink-500", border: "border-pink-500/20" };
    if (name.includes('orange')) return { emoji: "🍊", text: "text-orange-500", border: "border-orange-500/20" };
    return { emoji: "🌱", text: "text-[#7C9A7B]", border: "border-mist-green/30" };
  };

  const currentTree = treeTypes[activeSeedId] || treeTypes.mango;

  const todayStr = new Date().toISOString().split('T')[0];
  const [moodHistory, setMoodHistory] = useState({});
  const [activeMood, setActiveMood] = useState(null);
  const [needsWellbeingBreak, setNeedsWellbeingBreak] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const [topicStats, setTopicStats] = useState([]);
  const [rhythmData, setRhythmData] = useState(null);
  const [isLoadingGarden, setIsLoadingGarden] = useState(true);
  const [companionTree, setCompanionTree] = useState(null);

  const [selectedReport, setSelectedReport] = useState(null);
  const [earnedBadges, setEarnedBadges] = useState([]);

  const [activeBreak, setActiveBreak] = useState(null);
  const [timeLeft, setTimeLeft] = useState(120);
  const audioRef = useRef(null);
  const wellbeingRef = useRef(null);



  const [parentBadges, setParentBadges] = useState([]);
  const [teacherBadges, setTeacherBadges] = useState([]);



  const AVAILABLE_LINK_BADGES = [
    { id: 'kept_going', title: 'Kept Going\nBadge', flatTitle: 'Kept Going Badge', desc: 'For never giving up this week.', icon: Award, bg: 'bg-orange-50', border: 'border-orange-100/80', text: 'text-orange-500', badgeBg: 'bg-orange-100 text-orange-600' },
    { id: 'consistency', title: 'Consistency\nStar', flatTitle: 'Consistency Star', desc: 'For studying consistently.', icon: Star, bg: 'bg-blue-50', border: 'border-blue-100/80', text: 'text-blue-500 fill-blue-100', badgeBg: 'bg-blue-100 text-blue-600' },
    { id: 'practice', title: 'Practice\nChampion', flatTitle: 'Practice Champion', desc: 'Great effort in solving questions!', icon: Trophy, bg: 'bg-purple-50', border: 'border-purple-100/80', text: 'text-purple-500', badgeBg: 'bg-purple-100 text-purple-600' },
    { id: 'curiosity', title: 'Curiosity\nBadge', flatTitle: 'Curiosity Badge', desc: 'For asking smart questions.', icon: Leaf, bg: 'bg-emerald-50', border: 'border-emerald-100/80', text: 'text-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-600' },
    { id: 'focus', title: 'Super Focus\nHero', flatTitle: 'Super Focus Hero', desc: 'For distraction-free study sessions.', icon: Zap, bg: 'bg-amber-50', border: 'border-amber-100/80', text: 'text-amber-500 fill-amber-100', badgeBg: 'bg-amber-100 text-amber-600' },
    { id: 'positivity', title: 'Positive\nMindset', flatTitle: 'Positive Mindset', desc: 'For staying calm and cheerful!', icon: Smile, bg: 'bg-rose-50', border: 'border-rose-100/80', text: 'text-rose-500', badgeBg: 'bg-rose-100 text-rose-600' }
  ];


  // 🌟 Badge Tab & Modal States
  const [activeBadgeTab, setActiveBadgeTab] = useState('platform'); // 'platform' | 'parents' | 'teachers'
  const [showAllBadgesModal, setShowAllBadgesModal] = useState(false);

  // 🌟 Meaningful Descriptions & 3D Medal Rim Styles for Every Badge
  const getBadgeMeaning = (badgeName) => {
    const meanings = {
      "Growing Mind": { meaning: "Steadily improving scores & mastering new concepts.", rim: "from-emerald-400 via-teal-200 to-emerald-600", shadow: "shadow-[0_5px_0_#047857,0_10px_18px_rgba(16,185,129,0.28)]", ribbon: "#059669" },
      "Curious Explorer": { meaning: "Diving deep into diverse subjects with curiosity.", rim: "from-sky-400 via-blue-200 to-blue-600", shadow: "shadow-[0_5px_0_#1D4ED8,0_10px_18px_rgba(59,130,246,0.28)]", ribbon: "#2563EB" },
      "Deep Thinker": { meaning: "Excelling in analytical & conceptual questions.", rim: "from-purple-400 via-fuchsia-200 to-purple-700", shadow: "shadow-[0_5px_0_#6D28D9,0_10px_18px_rgba(147,51,234,0.28)]", ribbon: "#7C3AED" },
      "Consistency Champion": { meaning: "Showing up daily to build unstoppable study habits.", rim: "from-amber-400 via-yellow-200 to-orange-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.3)]", ribbon: "#D97706" },
      "Strong Roots": { meaning: "Building rock-solid fundamentals across core topics.", rim: "from-emerald-500 via-green-200 to-teal-700", shadow: "shadow-[0_5px_0_#065F46,0_10px_18px_rgba(5,150,105,0.28)]", ribbon: "#047857" },
      "Purposeful Learner": { meaning: "Setting clear learning targets and hitting them.", rim: "from-teal-400 via-cyan-200 to-teal-600", shadow: "shadow-[0_5px_0_#0F766E,0_10px_18px_rgba(20,184,166,0.28)]", ribbon: "#0D9488" },
      "Resilient Learner": { meaning: "Bouncing back stronger after challenging tests.", rim: "from-indigo-400 via-blue-200 to-indigo-700", shadow: "shadow-[0_5px_0_#3730A3,0_10px_18px_rgba(99,102,241,0.28)]", ribbon: "#4F46E5" },
      "Connection Maker": { meaning: "Linking ideas across chapters like a pro.", rim: "from-pink-400 via-rose-200 to-rose-600", shadow: "shadow-[0_5px_0_#BE185D,0_10px_18px_rgba(244,63,94,0.28)]", ribbon: "#E11D48" },
      "Lifelong Learner": { meaning: "Dedicated to continuous reading and self-growth.", rim: "from-cyan-400 via-sky-200 to-cyan-700", shadow: "shadow-[0_5px_0_#0E7490,0_10px_18px_rgba(6,182,212,0.28)]", ribbon: "#0891B2" },
      "Reflection Star": { meaning: "Taking mindful breaks & reflecting on progress.", rim: "from-yellow-300 via-amber-100 to-amber-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(234,179,8,0.35)]", ribbon: "#CA8A04" },
      "Kept Going": { meaning: "For never giving up this week and staying determined.", rim: "from-orange-400 via-amber-200 to-rose-500", shadow: "shadow-[0_5px_0_#C2410C,0_10px_18px_rgba(249,115,22,0.3)]", ribbon: "#EA580C" },
      "Consistency Star": { meaning: "For studying consistently with focus and dedication.", rim: "from-blue-400 via-sky-200 to-indigo-600", shadow: "shadow-[0_5px_0_#1E40AF,0_10px_18px_rgba(59,130,246,0.3)]", ribbon: "#2563EB" },
      "Practice Champion": { meaning: "Great effort and persistence in solving tough questions!", rim: "from-purple-400 via-fuchsia-200 to-indigo-600", shadow: "shadow-[0_5px_0_#5B21B6,0_10px_18px_rgba(168,85,247,0.3)]", ribbon: "#9333EA" },
      "Curiosity Badge": { meaning: "For asking smart, insightful questions in class.", rim: "from-emerald-400 via-teal-200 to-green-600", shadow: "shadow-[0_5px_0_#15803D,0_10px_18px_rgba(16,185,129,0.3)]", ribbon: "#16A34A" }
    };
    return meanings[badgeName] || {
      meaning: "Earned through dedication, effort, and consistent learning.",
      rim: "from-amber-400 via-yellow-200 to-amber-600",
      shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.28)]",
      ribbon: "#D97706"
    };
  };

  // const [parentBadges] = useState([
  //   { badgeName: "Kept Going", sender: "Mom", date: "May 26", icon: Award, color: "text-orange-600", bg: "from-orange-100 to-amber-50", pill: "bg-orange-50 text-orange-600 border-orange-200/60" },
  //   { badgeName: "Consistency Star", sender: "Dad", date: "May 27", icon: Star, color: "text-blue-600", bg: "from-blue-100 to-sky-50", pill: "bg-blue-50 text-blue-600 border-blue-200/60" }
  // ]);

  // const [teacherBadges] = useState([
  //   { badgeName: "Practice Champion", sender: "Mr. Arjun", date: "May 28", icon: Trophy, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50", pill: "bg-purple-50 text-purple-600 border-purple-200/60" },
  //   { badgeName: "Curiosity Badge", sender: "Ms. Sen", date: "May 29", icon: Leaf, color: "text-emerald-600", bg: "from-emerald-100 to-teal-50", pill: "bg-emerald-50 text-emerald-600 border-emerald-200/60" }
  // ]);







  useEffect(() => {
    const lastScrolledDate = sessionStorage.getItem('scrolledDate');
    if (lastScrolledDate !== todayStr) {
      sessionStorage.removeItem('hasScrolledToWellbeing');
      sessionStorage.setItem('scrolledDate', todayStr);
    }
    const alreadyScrolled = sessionStorage.getItem('hasScrolledToWellbeing');

    if (needsWellbeingBreak && wellbeingRef.current && !alreadyScrolled) {
      setTimeout(() => {
        wellbeingRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        sessionStorage.setItem('hasScrolledToWellbeing', 'true');
      }, 500);
    }
  }, [needsWellbeingBreak]);

  useEffect(() => {
    let interval = null;
    if (activeBreak && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (activeBreak && timeLeft === 0) {
      handleBreakComplete();
    }
    return () => clearInterval(interval);
  }, [activeBreak, timeLeft]);

  const startBreak = (type) => {
    setActiveBreak(type);
    setTimeLeft(120);
    if (type === 'Mindful Break' && audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio autoplay blocked by browser:", err));
    }
  };

  const handleBreakComplete = async () => {
    const typeToLog = activeBreak;
    cancelBreak();
    await logWellbeingActivity(typeToLog);
    // 🌟 SweetAlert
    Swal.fire({
      title: 'Great Job!',
      text: `You've successfully completed your ${typeToLog}!`,
      icon: 'success',
      confirmButtonColor: '#5B7B5B',
      confirmButtonText: 'Awesome!'
    });
  };

  const cancelBreak = () => {
    setActiveBreak(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // useEffect(() => {
  //   const fetchDashboardData = async () => {
  //     try {
  //       const token = localStorage.getItem('token');
  //       const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
  //         headers: { 'Authorization': `Bearer ${token}` }
  //       });

  //       if (response.ok) {
  //         const data = await response.json();
  //         setTopicStats(data.garden);
  //         setRhythmData(data.rhythm);
  //         setStats(data.weeklyStats);
  //         setCompanionTree(data.companionTree);
  //         setEarnedBadges(data.earnedBadges || []);
  //       }
  //     } catch (error) {
  //       console.error("Failed to load dashboard data:", error);
  //     } finally {
  //       setIsLoadingGarden(false);
  //     }
  //   };
  //   fetchDashboardData();
  // }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();
          setTopicStats(data.garden);
          setRhythmData(data.rhythm);
          setStats(data.weeklyStats);
          setCompanionTree(data.companionTree);

          // 🌟 NEW: Split and format badges for the 3 tabs!
          const allBadges = data.earnedBadges || [];

          // 1. Platform Badges (Growth)
          setEarnedBadges(allBadges.filter(b => b.senderType === 'platform' || !b.senderType));

          // 2. Helper to format Loved One / Teacher badges
          const formatBadge = (b) => {
            const visual = AVAILABLE_LINK_BADGES.find(v => v.id === b.badgeId) || AVAILABLE_LINK_BADGES[0];
            return {
              ...b,
              sender: b.senderName || 'HeyColugo',
              initial: (b.senderName || 'H').charAt(0).toUpperCase(),
              date: new Date(b.lastEarned).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              icon: visual.icon, color: visual.text, bg: visual.bg, pill: `${visual.badgeBg} ${visual.border}`
            };
          };

          // 3. Parent & Teacher Badges
          setParentBadges(allBadges.filter(b => b.senderType === 'parent').map(formatBadge));
          setTeacherBadges(allBadges.filter(b => b.senderType === 'teacher').map(formatBadge));
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoadingGarden(false);
      }
    };

    fetchDashboardData();
  }, []);

  useEffect(() => {
    const fetchMoodHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`${API_BASE_URL}/api/students/mood`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setMoodHistory(data);
          if (data[todayStr]) {
            setActiveMood(data[todayStr]);
            setIsCheckedIn(true);
          }
          checkWellbeingStatus(data);
        }
      } catch (error) {
        console.error("Failed to load mood history", error);
      }
    };
    fetchMoodHistory();
  }, []);

  const checkWellbeingStatus = (history) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const negativeMoods = ['Tired', 'Stressed'];
    const todayMood = history[todayStr];
    const yesterdayMood = history[yesterdayStr];

    if (negativeMoods.includes(todayMood) && negativeMoods.includes(yesterdayMood)) {
      setNeedsWellbeingBreak(true);
    } else {
      setNeedsWellbeingBreak(false);
    }
  };

  const handleMoodSelect = (mood) => {
    if (isCheckedIn) return;
    setActiveMood(mood);
  };

  const logWellbeingActivity = async (type) => {
    try {
      let feedbackMessage = "Break logged! You're doing great.";

      if (type === 'Breather') {
        feedbackMessage = "Take a deep breath... you're doing amazing!";
      } else if (type === 'Mindful Break') {
        feedbackMessage = "Mindfulness is a superpower. You've got this!";
      } else if (type === 'Positive Note') {
        const randomIndex = Math.floor(Math.random() * POSITIVE_NOTES.length);
        feedbackMessage = POSITIVE_NOTES[randomIndex];
      }

      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/students/wellbeing-log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ activityType: type })
      });

      const data = await response.json();

      if (response.status === 429) {
        // 🌟 SweetAlert
        Swal.fire({
          title: 'Limit Reached',
          text: data.message,
          icon: 'info',
          confirmButtonColor: '#5B7B5B'
        });
        return;
      }

      if (response.ok) {
        // 🌟 SweetAlert
        Swal.fire({
          title: 'Activity Logged! 🌱',
          text: `${feedbackMessage}\n\n(Daily breaks remaining: ${data.breaksRemaining})`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B'
        });
        setStats(prevStats => ({ ...prevStats, mindfulBreaks: prevStats.mindfulBreaks + 1 }));

        setCompanionTree(prevTree => {
          if (!prevTree) return prevTree;
          const newXP = prevTree.totalXP + 2;
          if (newXP >= prevTree.nextLevelXP && prevTree.nextLevelXP !== "Max") {
            fetchDashboardData();
            return prevTree;
          }
          return { ...prevTree, totalXP: newXP };
        });
      } else {
        // 🌟 SweetAlert
        Swal.fire({
          title: 'Oops!',
          text: data.message || "Failed to log activity. Please try again.",
          icon: 'error',
          confirmButtonColor: '#d33'
        });
      }
    } catch (error) {
      console.error("Failed to log activity", error);
    }
  };

  const handleCheckIn = async () => {
    if (!activeMood || isCheckedIn) return;
    const newHistory = { ...moodHistory, [todayStr]: activeMood };
    setMoodHistory(newHistory);
    setIsCheckedIn(true);
    checkWellbeingStatus(newHistory);

    try {
      const token = localStorage.getItem('token');
      await fetch(`${API_BASE_URL}/api/students/mood`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ date: todayStr, mood: activeMood })
      });
    } catch (error) {
      console.error("Failed to save mood to DB", error);
    }
  };

  const [upcomingTests, setUpcomingTests] = useState([]);
  const [loadingTests, setLoadingTests] = useState(true);
  const [completedSubjects, setCompletedSubjects] = useState([]);

  useEffect(() => {
    let isMounted = true;
    let intervalId;

    const fetchSchedule = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok && isMounted) {
          const data = await res.json();
          if (data.completedSubjects) {
            setCompletedSubjects(data.completedSubjects);
          }
          calculateUpcomingTests(data);
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
      } finally {
        if (isMounted) setLoadingTests(false);
      }
    };

    fetchSchedule();
    intervalId = setInterval(fetchSchedule, 4000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  const calculateUpcomingTests = (schedule) => {
    if (!schedule) {
      setLoadingTests(false);
      return;
    }
    let assignments = schedule.dayAssignments || {};
    if (Object.keys(assignments).length === 0 && schedule.days?.length > 0 && schedule.subjects?.length > 0) {
      schedule.days.forEach(day => {
        assignments[day] = schedule.subjects[0];
      });
    }
    if (Object.keys(assignments).length === 0) {
      setLoadingTests(false);
      return;
    }

    const dayMap = { 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6 };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const currentDayIdx = today.getDay();

    const tests = Object.entries(assignments).map(([dayStr, subId]) => {
      const targetDayIdx = dayMap[dayStr];
      let daysUntil = targetDayIdx - currentDayIdx;
      if (daysUntil < 0) daysUntil += 7;

      let dateLabel = '';
      if (daysUntil === 0) dateLabel = 'Today';
      else if (daysUntil === 1) dateLabel = 'Tomorrow';
      else dateLabel = `Next ${dayStr}`;

      const config = schedule.subjectConfigs?.[subId] || {};
      const meta = SUBJECT_META[subId] || { label: subId, icon: Target };

      return {
        id: dayStr,
        subjectId: subId,
        meta,
        config,
        daysUntil,
        dateLabel,
        isToday: daysUntil === 0,
        completedAttemptData: schedule.completedAttemptsMap?.[subId.toLowerCase()] || null
      };
    });

    tests.sort((a, b) => a.daysUntil - b.daysUntil);
    setUpcomingTests(tests);
    setLoadingTests(false);
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">

      {/* 🌟 PREMIUM CSS ANIMATIONS & RESPONSIVE TWEAKS 🌟 */}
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
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        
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
      `}} />

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-neutral-900/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">

    {/* 🌟 SINGLE-LINE SCROLLING NOTE BANNER 🌟 */}
<div 
  onClick={() => setPauseMarquee(!pauseMarquee)}
  className="animate-slide-up-fade  backdrop-blur-md  py-1.5 px-2.5 sm:py-2 sm:px-3 mb-3 sm:mb-4 flex items-center gap-2 shadow-sm relative overflow-hidden cursor-pointer group"
>
  {/* Custom CSS for Marquee & Fade Edges */}
  <style dangerouslySetInnerHTML={{
    __html: `
    @keyframes marqueeScroll {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-120%); }
    }
    .animate-marquee {
      display: inline-block;
      animation: marqueeScroll 15s linear infinite;
    }
    .fade-edges {
      -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
      mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
    }
  `}} />

  {/* Fixed Left Icon */}
  <div className="w-6 h-6 rounded-full bg-emerald-100/60 flex items-center justify-center shrink-0 relative z-20 border border-emerald-200/50">
    <Sparkles className="w-3 h-3 text-emerald-600" />
  </div>

  {/* Static Label (Optional, visible only on slightly bigger screens to save mobile space) */}
  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-emerald-600/80 shrink-0 z-20 hidden sm:block">
    Note:
  </span>

  {/* Scrolling Text Container */}
  <div className="flex-1 overflow-hidden relative flex items-center fade-edges">
    <div 
      className="animate-marquee whitespace-nowrap text-[10px] sm:text-[11px] font-bold text-neutral-800 leading-none group-hover:[animation-play-state:paused]"
      style={{ animationPlayState: pauseMarquee ? 'paused' : '' }}
    >
      "{getDailyNote()}"
    </div>
  </div>
</div>


        {/* Dashboard Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 pb-24 lg:px-8 hide-scroll pt-4 md:pt-6 relative">

          <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

            {/* --- ROW 1: MOOD & UPCOMING TESTS --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Mood Tracker */}
              <div
                className="animate-slide-up-fade lg:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 flex flex-col justify-between"
                style={{ animationDelay: '0.1s' }}
              >
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-1 tracking-tight">How are you feeling?</h3>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mb-4 font-medium leading-tight">
                    {isCheckedIn ? "Thanks for checking in! Your mood is logged." : "Your mood helps personalize your learning experience."}
                  </p>

                  <div className="flex justify-between items-center mb-4 overflow-x-auto hide-scroll gap-1.5 pb-1">
                    {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
                      const icons = [Smile, Smile, Meh, Frown, Frown];
                      const Icon = icons[i];
                      const bgGradients = [
                        'bg-gradient-to-br from-emerald-100 to-green-50',
                        'bg-gradient-to-br from-lime-100 to-lime-50',
                        'bg-gradient-to-br from-amber-100 to-yellow-50',
                        'bg-gradient-to-br from-orange-100 to-orange-50',
                        'bg-gradient-to-br from-red-100 to-rose-50'
                      ];
                      const textColors = ['text-emerald-600', 'text-lime-600', 'text-amber-500', 'text-orange-500', 'text-red-500'];

                      const isSelected = activeMood === mood;
                      const opacityClass = isCheckedIn && !isSelected ? 'opacity-30 grayscale-[50%]' : 'opacity-100';

                      return (
                        <div
                          key={mood}
                          onClick={() => handleMoodSelect(mood)}
                          className={`flex flex-col items-center gap-1.5 flex-shrink-0 min-w-[44px] sm:min-w-[48px] ${!isCheckedIn ? 'cursor-pointer group' : 'cursor-default'} ${opacityClass} transition-all duration-300`}
                        >
                          <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] ${bgGradients[i]} flex items-center justify-center transition-all duration-300 border border-white/50 ${isSelected ? 'scale-110 shadow-sm ring-2 ring-offset-1 ring-mist-green' : (!isCheckedIn && 'group-hover:scale-110 group-hover:shadow-sm')}`}>
                            <Icon className={`w-5 h-5 ${textColors[i]}`} />
                          </div>
                          <span className={`text-[9px] sm:text-[10px] tracking-wide ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-500 font-medium'}`}>{mood}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={handleCheckIn}
                  disabled={!activeMood || isCheckedIn}
                  className={`w-full py-2.5 sm:py-3 rounded-[14px] text-xs font-bold transition-all duration-300 ${isCheckedIn
                    ? 'bg-neutral-100/80 text-neutral-400 cursor-not-allowed shadow-inner'
                    : activeMood
                      ? 'bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    }`}
                >
                  {isCheckedIn ? "Checked In ✅" : "Check-in Now"}
                </button>
              </div>

              {/* Upcoming Tests */}
              <div
                className="animate-slide-up-fade lg:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 flex flex-col relative group"
                style={{ animationDelay: '0.2s' }}
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Upcoming Tests</h3>
                  {upcomingTests.length > 0 && (
                    <button onClick={() => navigate('/tests')} className="text-[9px] sm:text-[10px] font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors flex items-center gap-1 bg-[#5B7B5B]/5 px-2.5 py-1 rounded-full">
                      Edit Schedule <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Wrapper for Arrows and Scroll Container */}
                <div className="relative w-full flex items-center">

                  {/* Left Desktop Scroll Arrow */}
                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  {/* Scroll Container */}
                  <div
                    ref={scrollContainerRef}
                    className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full"
                  >
                    {loadingTests ? (
                      <div className="w-full flex flex-col items-center justify-center min-h-[120px] text-neutral-400 gap-2 py-6">
                        <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
                        <p className="text-[10px] sm:text-xs font-medium tracking-wide">Loading your schedule...</p>
                      </div>
                    ) : upcomingTests.length > 0 ? (
                      upcomingTests.map((test, idx) => {
                        const SubjectIcon = test.meta.icon;
                        const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
                        const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
                        const iconBg = bgColors[idx % bgColors.length];
                        const iconColor = iconColors[idx % iconColors.length];
                        const isCompleted = test.isToday && completedSubjects?.includes(test.subjectId);

                        return (
                          // 👇 UPDATED: Removed sm:flex-row so it stays vertical. Changed sm:w-[380px] to sm:w-[280px] for better vertical proportions.
                          <div key={test.id} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 hover:border-[#7C9A7B]/30 hover:shadow-sm transition-all duration-300 gap-3 bg-white">

                            {/* Top Section: Icon & Title */}
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 ${iconBg} rounded-[12px] flex items-center justify-center ${iconColor} shrink-0 shadow-inner`}>
                                <SubjectIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format}</span></h4>
                                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter}</p>
                              </div>
                            </div>

                            {/* 👇 UPDATED: Removed desktop overrides so the border-top and flex-row stats remain on all screen sizes */}
                            <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 border-t border-neutral-100">
                              <div className="flex flex-col gap-1">
                                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
                                  <BarChart2 className="w-3 h-3" /> {test.config.difficulty}
                                </span>
                                <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
                                  <Calendar className="w-3 h-3" /> {test.dateLabel}
                                </span>
                              </div>

                              {test.isToday ? (
                                test.completedAttemptData?.status === 'paused' ? (
                                  <button
                                    className="w-auto bg-amber-500 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-amber-600 shadow-sm transition-all whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: { isResume: true, testAttemptId: test.completedAttemptData._id }
                                    })}
                                  >
                                    Resume ⏯️
                                  </button>
                                ) : isCompleted ? (
                                  (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
                                    test.completedAttemptData?.status === 'evaluated' ? (
                                      <button
                                        // onClick={() => setSelectedReport(test.completedAttemptData)}
                                        onClick={() => navigate('/resultpage', { state: { attemptId: test.completedAttemptData._id } })}
                                        className="w-auto bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-emerald-200/50 hover:bg-emerald-100 transition-colors whitespace-nowrap"
                                      >
                                        View Report
                                      </button>
                                    ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
                                      <div className="flex flex-col items-end gap-0.5 w-auto">
                                        <button
                                          onClick={() => Swal.fire({
                                            title: 'Evaluation Failed ⚠️',
                                            text: `Reason: ${test.completedAttemptData?.failureReason || 'Your uploaded document could not be read.'}\n\nPlease try taking this test again.`,
                                            icon: 'error',
                                            confirmButtonColor: '#d33'
                                          })}
                                          className="w-auto bg-red-50 text-red-600 px-3 py-1.5 rounded-[10px] text-[9px] font-bold border border-red-200 hover:bg-red-100 whitespace-nowrap flex justify-center items-center gap-1"
                                        >
                                          Failed ❌
                                        </button>
                                      </div>
                                    ) : (
                                      <button disabled className="w-auto bg-amber-50 text-amber-600 px-4 py-1.5 rounded-[10px] text-[9px] font-bold border border-amber-100 flex justify-center items-center gap-1 whitespace-nowrap">
                                        <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span></span> Grading...
                                      </button>
                                    )
                                  ) : (
                                    <button disabled className="w-auto bg-neutral-50 text-neutral-500 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-neutral-200 cursor-not-allowed whitespace-nowrap">
                                      Done ✅
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className="w-auto bg-neutral-900 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-[#5B7B5B] transition-all shadow-sm whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: {
                                        subject: test.subject || test.subjectId || 'maths',
                                        testType: test.config.testType,
                                        format: test.config.format,
                                        difficulty: test.config.difficulty,
                                        chapters: test.config.chapters || test.config.chapter,
                                        focusType: test.config.focusType,
                                        topics: test.config.topics,
                                        board: test.board || "cbse",
                                        grade: test.grade || "10th"
                                      }
                                    })}
                                  >
                                    Start Test
                                  </button>
                                )
                              ) : (
                                <button disabled className="w-auto bg-neutral-100 text-neutral-400 px-4 py-1.5 rounded-[10px] text-[10px] font-bold cursor-not-allowed whitespace-nowrap">
                                  Waiting
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full flex flex-col items-center justify-center min-h-[140px] text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mb-3">
                          <CalendarCheck className="w-5 h-5 text-[#7C9A7B]" />
                        </div>
                        <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mb-3">Set up a routine to start growing.</p>
                        <button onClick={() => navigate('/scheduletest')} className="bg-neutral-900 text-white px-4 py-2 rounded-[10px] text-[9px] sm:text-[10px] font-bold hover:bg-[#5B7B5B] transition-colors">
                          Schedule a Test
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right Desktop Scroll Arrow */}
                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* --- ROW 2: GROWTH TREE & JOURNEY THIS WEEK (🌟 Prominent Top Placement) --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 mt-2" id="resultpage">

              {/* 🌟 Growth Tree: Highly compact on mobile, prominent placement */}
              {companionTree && (
                <div
                  className="animate-slide-up-fade xl:col-span-7 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-hidden flex flex-col"
                  style={{ animationDelay: '0.3s' }}
                >
                  <div className="flex flex-row items-center justify-between mb-3 sm:mb-4 relative z-10">
                    <div>
                      <div className="flex items-center gap-2 sm:gap-3 mb-1">
                        <h3 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
                          {companionTree.customName}
                        </h3>
                        <span className={`bg-white ${getTreeStyles(companionTree.species).text} text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1 uppercase tracking-wide`}>
                          {companionTree.species} {getTreeStyles(companionTree.species).emoji}
                        </span>
                      </div>
                      <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic">
                        "{companionTree.subtitle}"
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-row items-center justify-between relative z-10 gap-3 sm:gap-6">
                    {/* Left: Compact Stats & Button */}
                    <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
                      <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
                        <div className="flex justify-between items-end mb-1">
                          <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
                          {companionTree.nextLevelXP !== "Max" && (
                            <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">
                              {companionTree.totalXP}/{companionTree.nextLevelXP} XP
                            </p>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">
                          Level {companionTree.currentLevel}  {getTreeStyles(companionTree.species).emoji}
                        </p>
                        {companionTree.nextLevelXP !== "Max" && (
                          <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
                              style={{ width: `${Math.min((companionTree.totalXP / companionTree.nextLevelXP) * 100, 100)}%` }}
                            ></div>
                          </div>
                        )}
                      </div>

                      <button onClick={() => navigate('/resultpage')} className="w-full bg-neutral-900 text-white py-2 sm:py-2.5 rounded-[10px] text-[9px] sm:text-[10px] font-bold shadow-sm hover:bg-[#5B7B5B] transition-colors flex items-center justify-center gap-1 group">
                        Timeline <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                    <div className="w-1/2 flex items-end justify-center relative h-24 sm:h-32 md:h-40 group cursor-pointer [perspective:1000px]">

                      {/* 1. Floating Wrapper (Isolates the float from the flip) */}
                      <div className="relative w-full h-full animate-float z-10">

                        {/* 2. The Flipping Card */}
                        <div className="w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                          {/* Front Side: Current Stage Image */}
                          <div className="absolute inset-0 [backface-visibility:hidden] flex items-end justify-center">
                            <img
                              src={companionTree.stageImage}
                              alt={companionTree.species}
                              className="h-full object-contain drop-shadow-xl"
                            />
                          </div>

                          {/* Back Side: Tree Logo/Avatar Image */}
                          {/* <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center">
                            <img
                              src={companionTree.logo || currentTree.imagePath}
                              alt="Tree Logo"
                              className="h-[85%] sm:h-[90%] object-contain drop-shadow-xl"
                            />
                          </div> */}
                          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center">
                            <img
                              // 👇 Updated to match your MongoDB schema's "logo" field
                              src={companionTree.logo || currentTree?.logo || "/assets/Logos/HeyColugoLogo.webp"}
                              alt="Tree Logo"
                              className="h-[85%] sm:h-[90%] object-contain drop-shadow-xl"
                            />
                          </div>

                        </div>
                      </div>

                      {/* 3. Floor Shadow (Stays static on the ground) */}
                      <div className="absolute bottom-1 w-20 sm:w-28 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-75 group-hover:opacity-50"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Journey This Week */}
              <div
                className="animate-slide-up-fade xl:col-span-5 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between"
                id="journey"
                style={{ animationDelay: '0.4s' }}
              >
                <div className="mb-3">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Journey This Week</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Small steps. Real progress.</p>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1">
                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.testsTaken}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Tests</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.daysConsistent}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Consistent</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.topicsImproving}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Improving</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.mindfulBreaks}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Breaks</p>
                  </div>
                </div>

                <div className=" text-green p-3 rounded-[12px] flex items-center justify-center gap-2 mt-3 border-2 border-[#5B7B5B] shadow-[0_0_15px_rgba(91,123,91,0.3)] transition-all duration-300 hover:border-[#7C9A7B] hover:shadow-[0_0_20px_rgba(124,154,123,0.5)]">
                  <p className="text-[9px] sm:text-[10px] font-bold tracking-wide text-[#5B7B5B]">
                    Building a strong habit. Keep going!
                  </p>
                  <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* --- ROW 3: TOPIC GARDEN & RHYTHM --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 pt-2">

              {/* Topic Garden */}
              <div
                className="animate-slide-up-fade xl:col-span-7 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="mb-3">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Topic Garden</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">How your focus subjects are growing.</p>
                </div>

                {isLoadingGarden ? (
                  <div className="flex-1 flex items-center justify-center py-6">
                    <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : topicStats.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[12px] border border-dashed border-neutral-200 p-6">
                    <Leaf className="w-5 h-5 text-[#5B7B5B] opacity-50 mb-2" />
                    <p className="text-[9px] sm:text-[10px] font-bold text-neutral-900 mb-0.5">Your garden is empty.</p>
                  </div>
                ) : (
                  <div className="flex overflow-x-auto hide-scroll sm:grid sm:grid-cols-4 gap-2 pb-2">
                    {topicStats.map((stat, idx) => {
                      const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
                      const visual = PLANT_STATES[statusKey];

                      // return (
                      //   <div key={idx} className="min-w-[90px] sm:min-w-0 flex flex-col items-center text-center bg-white border border-neutral-100 p-2.5 rounded-[12px] hover:-translate-y-1 transition-transform shrink-0">
                      //     <div className="h-12 w-full flex items-end justify-center mb-2 relative">
                      //       <div className="absolute bottom-0 w-8 h-1.5 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>
                      //       <img src={visual.img} alt={visual.label} className={`${visual.imgClasses} object-contain relative z-10`} />
                      //     </div>
                      //     <p className="font-bold text-neutral-900 text-[9px] sm:text-[10px] capitalize leading-tight mb-1 truncate w-full">{stat.subject}</p>
                      //     <span className={`px-1.5 py-0.5 rounded border border-neutral-100 text-[7px] font-black uppercase tracking-widest ${visual.color}`}>
                      //       {visual.label}
                      //     </span>
                      //   </div>
                      // );

                      return (
                        <div
                          key={idx}
                          className="min-w-[90px] sm:min-w-0 flex flex-col items-center text-center bg-white border border-neutral-100 p-2.5 rounded-[12px] hover:-translate-y-1 transition-transform shrink-0"
                        >
                          <div className="h-24 sm:h-28 w-full flex items-end justify-center mb-2 relative">
                            <div className="absolute bottom-0 w-10 h-1.5 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>

                            <img
                              src={visual.img}
                              alt={visual.label}
                              className={`${visual.imgClasses} h-20 sm:h-24 w-auto object-contain relative z-10`}
                            />
                          </div>

                          <p className="font-bold text-neutral-900 text-[9px] sm:text-[10px] capitalize leading-tight mb-1 truncate w-full">
                            {stat.subject}
                          </p>

                          <span
                            className={`px-1.5 py-0.5 rounded border border-neutral-100 text-[7px] font-black uppercase tracking-widest ${visual.color}`}
                          >
                            {visual.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Rhythm Card */}
              <div
                className="animate-slide-up-fade xl:col-span-5 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between"
                style={{ animationDelay: '0.6s' }}
              >
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Your Rhythm</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mb-3">Understand your learning pattern.</p>

                  <div className="w-full h-16 sm:h-20 mb-3 relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7C9A7B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient-rhythm)" opacity="0.15" />
                      <defs><linearGradient id="gradient-rhythm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7C9A7B" /><stop offset="100%" stopColor="#7C9A7B" stopOpacity="0" /></linearGradient></defs>
                      <circle cx="100" cy="50" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="200" cy="60" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="300" cy="20" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="400" cy="70" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-white rounded-[12px] p-2 text-center border border-neutral-100 shadow-sm">
                      <Sun className="w-3.5 h-3.5 text-amber-500 mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Focus</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px] capitalize">{rhythmData?.focusTime || 'Evenings'}</p>
                    </div>
                    <div className="bg-white rounded-[12px] p-2 text-center border border-neutral-100 shadow-sm">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500 mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Type</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px] capitalize">{rhythmData?.testPreference || 'Balanced'}</p>
                    </div>
                    <div className="bg-white rounded-[12px] p-2 text-center border border-neutral-100 shadow-sm">
                      <Leaf className="w-3.5 h-3.5 text-[#7C9A7B] mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Streak</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px]">
                        {rhythmData?.streak || 0} Day
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- ROW 4: INSIGHTS & ACHIEVEMENTS (Compact Mobile Rows) --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 pt-2">

              {/* 🌟 Insights: Horizontal scroll on mobile to save space */}
              <div className="animate-slide-up-fade xl:col-span-8" id="insights"
                style={{ animationDelay: '0.7s' }}>
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-3 flex items-center gap-2 tracking-tight">
                  Insights for You <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                </h3>
                <div className="flex sm:grid sm:grid-cols-2 gap-3 overflow-x-auto hide-scroll pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">

                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-emerald-100 to-green-50 text-emerald-600 flex items-center justify-center shadow-inner"><TrendingUp className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      <span className="capitalize font-bold text-neutral-900">
                        {topicStats.filter(t => t.hasTakenTest).length > 0 ? topicStats.filter(t => t.hasTakenTest).reduce((prev, current) => (prev.avgScore > current.avgScore) ? prev : current).subject : "Your overall"}
                      </span> accuracy is strong.
                    </p>
                  </div>

                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-amber-100 to-yellow-50 text-amber-500 flex items-center justify-center shadow-inner"><CalendarCheck className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {stats.daysConsistent > 0 ? <>Consistent <span className="font-bold text-neutral-900">{stats.daysConsistent} days</span> this week. Keep it up!</> : "Take a test today to start a streak!"}
                    </p>
                  </div>

                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-purple-100 to-fuchsia-50 text-purple-600 flex items-center justify-center shadow-inner"><Target className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {rhythmData?.testPreference === 'MCQs' ? "Short tests improve your confidence." : rhythmData?.testPreference === 'Long Form' ? "Deep-dive tests show your knowledge." : "A balanced mix keeps your mind sharp."}
                    </p>
                  </div>

                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-orange-100 to-rose-50 text-orange-500 flex items-center justify-center shadow-inner"><Cloud className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {stats.mindfulBreaks > 0 ? <>Logged <span className="font-bold text-neutral-900">{stats.mindfulBreaks} breaks</span>. Great balance!</> : "Don't forget to take mindful breaks."}
                    </p>
                  </div>

                </div>
              </div>

              {/* Achievements: Compact layout */}
              {/* 🌟 ACHIEVEMENTS: 3D Direct Badges + Aurora Background + Hover Zoom 🌟 */}

              <div
                className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible"
                id="achievements"
                style={{ animationDelay: '0.8s' }}
              >
                {/* 🌟 Keyframes for 3D Floating, Sheen, and Background Aurora */}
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

                {/* 🌟 ANIMATED BACKGROUND LAYER */}
                <div className="absolute inset-0 rounded-[20px] sm:rounded-[24px] overflow-hidden pointer-events-none z-0">
                  <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-40 transition-colors duration-700 animate-aurora-1 ${activeBadgeTab === 'platform' ? 'bg-emerald-300' : activeBadgeTab === 'parents' ? 'bg-orange-300' : 'bg-purple-300'
                    }`} />
                  <div className={`absolute -bottom-12 -right-8 w-40 h-40 rounded-full blur-2xl opacity-35 transition-colors duration-700 animate-aurora-2 ${activeBadgeTab === 'platform' ? 'bg-amber-200' : activeBadgeTab === 'parents' ? 'bg-rose-200' : 'bg-indigo-200'
                    }`} />
                  <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(#5B7B5B 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
                </div>

                {/* --- HEADER & TABS --- */}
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

                  {/* Partitioned Tabs */}
                  <div className="grid grid-cols-3 gap-1 bg-white/70 backdrop-blur-md p-1 rounded-[12px] mb-3 border border-white/80 shadow-inner">
                    <button
                      onClick={() => setActiveBadgeTab('platform')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'platform'
                          ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Sparkles className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Growth Moments ({earnedBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('parents')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'parents'
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Heart className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Parent Recognition ({parentBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('teachers')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'teachers'
                          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                          : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <BookOpen className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Teacher Recognition ({teacherBadges.length})</span>
                    </button>
                  </div>
                </div>

                {/* --- DIRECT 3D BADGE DISPLAY STAGE --- */}
                <div className="flex items-center justify-around gap-1.5 flex-1 min-h-[115px] relative z-20 [perspective:800px] pt-1">

                  {/* 1. PLATFORM BADGES */}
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

                  {/* 2. PARENTS BADGES */}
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
                            <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
                              {badge.sender}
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

                  {/* 3. TEACHERS BADGES */}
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
                            <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
                              {badge.sender}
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


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* --- ROW 6: SMART WELLBEING CORNER --- */}
              <div
                ref={wellbeingRef}
                className={`animate-slide-up-fade rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 md:px-8 border transition-all duration-700 relative overflow-hidden flex flex-col md:flex-row items-center gap-4 sm:gap-6 shadow-sm mt-4 ${needsWellbeingBreak ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 ring-2 ring-amber-300/50' : 'glass-card'}`}
                style={{ animationDelay: '1s' }} id='wellbeing'
              >
                <audio ref={audioRef} src={calmMusic} loop preload="auto"></audio>

                <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 relative flex items-center justify-center">
                  <div className={`absolute inset-0 rounded-full blur-2xl ${needsWellbeingBreak ? 'bg-amber-400/20' : 'bg-[#7C9A7B]/20'}`}></div>
                  <img src="/assets/Caracters/GirlMeditation.webp" alt="Wellbeing" className="w-full h-full object-contain relative z-10 animate-float drop-shadow-lg" />
                </div>

                <div className="flex-1 w-full text-center md:text-left relative z-10 min-h-[120px] flex flex-col justify-center">
                  {!activeBreak ? (
                    <>
                      <h3 className={`text-base sm:text-lg font-serif mb-1 sm:mb-2 flex items-center justify-center md:justify-start gap-2 tracking-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>
                        Wellbeing Corner <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${needsWellbeingBreak ? 'text-red-500 animate-pulse drop-shadow-md' : 'text-neutral-300'}`} />
                      </h3>
                      <p className={`text-[9px] sm:text-[10px] md:text-xs mb-3 font-medium max-w-md mx-auto md:mx-0 leading-relaxed ${needsWellbeingBreak ? 'text-amber-800' : 'text-neutral-500'}`}>
                        {needsWellbeingBreak ? "We noticed you've been stressed. Take a quick mindful break." : "Your well-being matters just as much as your studies."}
                      </p>

                      <div className="flex flex-row gap-2 sm:gap-3 w-full justify-center md:justify-start">
                        <button
                          onClick={() => startBreak('Breather')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-blue-50 text-blue-500'}`}>
                            <Wind className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Breather</p>
                        </button>

                        <button
                          onClick={() => startBreak('Mindful Break')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
                            <Leaf className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Mindful</p>
                        </button>

                        <button
                          onClick={() => logWellbeingActivity('Positive Note')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className="w-6 h-6 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
                            <Heart className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Positivity</p>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center md:items-start animate-in fade-in duration-500 w-full">
                      <h3 className={`text-sm sm:text-base font-serif mb-2 flex items-center justify-center md:justify-start w-full gap-2 ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
                        {activeBreak === 'Mindful Break' ? <Leaf className="w-4 h-4 animate-pulse" /> : <Wind className="w-4 h-4 animate-bounce" />}
                        {activeBreak} in progress...
                      </h3>

                      <div className="flex items-center gap-3 w-full justify-center md:justify-start">
                        <div className={`bg-white border rounded-[12px] px-4 py-1.5 shadow-sm ${needsWellbeingBreak ? 'border-amber-200' : 'border-[#5B7B5B]/20'}`}>
                          <span className={`text-xl sm:text-2xl font-mono font-black tracking-widest ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
                            {formatTime(timeLeft)}
                          </span>
                        </div>
                        <button onClick={cancelBreak} className="text-[9px] sm:text-[10px] font-bold text-neutral-400 hover:text-red-500 uppercase tracking-widest">
                          Cancel
                        </button>
                      </div>
                      <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 mt-2 italic w-full text-center md:text-left">
                        {activeBreak === 'Mindful Break' ? "Close your eyes, listen to the music, and relax." : "Inhale deeply, exhale slowly."}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* --- ROW 5: EXPLORE & EXCEL (Moved down & swipable on mobile) --- */}
              <div
                className="animate-slide-up-fade glass-card rounded-[24px] p-4 sm:p-5 flex flex-col mt-2"
                style={{ animationDelay: '0.9s' }}
              >
                <span className="absolute top-2 right-2 bg-[#5B7B5B] text-white text-[7px] font-black uppercase px-1.5 py-0.5 rounded-full z-10"> Coming Soon.</span>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Explore & Excel</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Shine brighter. Go deeper.</p>
                </div>

                {/* Horizontal Scroll on Mobile */}
                <div className="flex sm:grid sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 mb-3 overflow-x-auto hide-scroll pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-purple-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-purple-50 rounded-xl flex items-center justify-center text-purple-500 mb-2"><Lightbulb className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Curiosity<br />Labs</h4>
                    <button className="mt-auto w-full bg-purple-50 text-purple-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-purple-500 hover:text-white transition-colors">Explore</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-amber-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 mb-2"><Trophy className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Mastery<br />Challenges</h4>
                    <button className="mt-auto w-full bg-amber-50 text-amber-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-amber-500 hover:text-white transition-colors">Start</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-emerald-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-2"><Telescope className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Explore<br />Beyond</h4>
                    <button className="mt-auto w-full bg-emerald-50 text-emerald-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-emerald-500 hover:text-white transition-colors">Discover</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-blue-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-2"><Compass className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Deep Dive<br />Mode</h4>
                    <button className="mt-auto w-full bg-blue-50 text-blue-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-blue-600 hover:text-white transition-colors">Dive Deep</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-rose-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 relative overflow-hidden md:col-span-1 col-span-2 hover:-translate-y-1 transition-transform">
                    <span className="absolute top-2 right-2 bg-rose-500 text-white text-[7px] font-black uppercase px-1.5 py-0.5 rounded-full z-10">New</span>
                    <div className="w-8 h-8 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 mb-2"><Rocket className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Innovation<br />Projects</h4>
                    <button className="mt-auto w-full bg-rose-50 text-rose-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-rose-500 hover:text-white transition-colors">Create</button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/50 rounded-[16px] p-3 flex flex-row items-center justify-between gap-3 relative overflow-hidden mt-auto">
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm"><Award className="w-4 h-4 text-amber-500" /></div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-[11px] sm:text-xs tracking-tight">Excellence Path!</h4>
                      <p className="text-[8px] sm:text-[9px] text-neutral-600 font-medium">Level up and earn badges.</p>
                    </div>
                  </div>
                  <button className="bg-neutral-900 text-white text-[9px] sm:text-[10px] font-bold px-3 py-2 rounded-[10px] hover:bg-[#5B7B5B] transition-colors whitespace-nowrap z-10">
                    View Journey
                  </button>
                  <Sparkles className="absolute -right-2 -bottom-2 w-12 h-12 text-amber-400 opacity-10 pointer-events-none rotate-12" />
                </div>
              </div>

            </div>







            {/* Footer Branding */}
            <div className="pt-4 pb-4 flex items-center justify-center gap-2 text-neutral-400">
              <Sprout className="w-3 h-3 text-[#7C9A7B] opacity-60" />
              <p className="text-[8px] font-bold uppercase tracking-widest">SMALL STEPS, BIG LEAPS.</p>
              <Heart className="w-3 h-3 text-[#7C9A7B] opacity-60" />
            </div>

          </div>
        </div>

        <br></br> <br></br>  <br></br>

        {/* 🌟 THE AI REPORT MODAL 🌟 */}
        <AiReportModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
        {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL 🌟 */}
        {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL (Direct 3D Medals + Meaning) 🌟 */}
        {showAllBadgesModal && (
          <div
            className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-2.5 sm:p-4 animate-in fade-in duration-200"
            onClick={() => setShowAllBadgesModal(false)}
          >
            <div
              className="bg-[#FDFBF7] border border-white/70 rounded-[22px] sm:rounded-[28px] max-w-xl w-full p-3.5 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] relative overflow-hidden animate-in zoom-in-[0.98] duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Glow Accents */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Header */}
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

              {/* Scrollable Partitioned Badges */}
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
                </div>

                {/* SECTION 3: TEACHER RECOGNITION */}
                <div className="bg-purple-50/40 rounded-[18px] p-3 border border-purple-100">
                  <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-purple-600 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Teacher Recognition ({teacherBadges.length})
                  </h4>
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
                </div>

              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// 🌟 MODAL COMPONENT DEFINITION 🌟
const AiReportModal = ({ report, onClose }) => {
  if (!report) return null;

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-opacity duration-400">
      <div className="bg-[#FDFBF7] border border-white/50 rounded-[24px] max-w-lg w-full p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] space-y-4 sm:space-y-5 animate-in zoom-in-[0.98] fade-in duration-400">

        <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3">
          <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 tracking-tight">AI Evaluation Report 🤖</h3>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 font-bold transition-all duration-300">✕</button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between bg-white p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm">
            <span className="text-xs sm:text-sm font-bold text-neutral-800">Total Score Secured:</span>
            <span className="px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 font-black rounded-lg text-xs sm:text-sm border border-emerald-200/50 shadow-inner">
              {report.scoreSecured || 0} Marks
            </span>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm space-y-2">
            <h4 className="font-black text-neutral-400 text-[9px] sm:text-[10px] uppercase tracking-widest">Overall Feedback</h4>
            <div className="max-h-[35vh] sm:max-h-[40vh] overflow-y-auto pr-2 hide-scroll">
              <p className="text-neutral-700 text-xs sm:text-sm font-medium leading-relaxed">
                "{report.overallAiFeedback || "Your test has been successfully evaluated."}"
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button onClick={onClose} className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-2.5 rounded-[12px] text-[10px] sm:text-xs font-bold hover:bg-[#5B7B5B] transition-colors">
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};



// Internal icon fallbacks
function Calculator(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16.01" y1="14" y2="14" /><line x1="16" x2="16.01" y1="18" y2="18" /><line x1="16" x2="16.01" y1="10" y2="10" /><line x1="12" x2="12.01" y1="14" y2="14" /><line x1="12" x2="12.01" y1="18" y2="18" /><line x1="12" x2="12.01" y1="10" y2="10" /><line x1="8" x2="8.01" y1="14" y2="14" /><line x1="8" x2="8.01" y1="18" y2="18" /><line x1="8" x2="8.01" y1="10" y2="10" />
    </svg>
  );
}

function Sun(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}