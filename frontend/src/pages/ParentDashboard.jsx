// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Swal from 'sweetalert2';
// import {
//   Heart, BookOpen, Zap, Target, Smile, Plus, Calendar, BarChart2, Clock, 
//   Trophy, ChevronLeft, ChevronRight, ArrowRight, Compass, Brain, CalendarCheck, 
//   Leaf, Shield, Link, Book, Star, Microscope, Pi, BookOpenText, Landmark, 
//   FlaskConical, Atom, Shapes, Globe, User, Award, ArrowUpRight, Quote
// } from 'lucide-react';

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
//   const navigate = useNavigate();
//   const scrollContainerRef = useRef(null);
  
//   // Data States
//   const [childName] = useState("Shivay");
//   const [topicStats, setTopicStats] = useState([]);
//   const [companionTree, setCompanionTree] = useState(null);
//   const [earnedBadges, setEarnedBadges] = useState([]);
//   const [upcomingTests, setUpcomingTests] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
  
//   const [familyNotes, setFamilyNotes] = useState([
//     { id: 1, text: "Believe in you always! ☀️", author: "Mom", bg: "bg-yellow-100", rotation: "-rotate-2" },
//     { id: 2, text: "Drink water and take breaks 💧", author: "Dad", bg: "bg-green-100", rotation: "rotate-3" }
//   ]);

//   // Utility Functions for Student-Side Sections
//   const getDashboardBadgeUI = (badgeName) => {
//     const dict = {
//       "Growing Mind": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
//       "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
//       "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
//       "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
//       "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" }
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

//   // Mock Fetching Data
//   useEffect(() => {
//     const fetchParentData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const dashRes = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (dashRes.ok) {
//           const dashData = await dashRes.json();
//           setTopicStats(dashData.garden || []);
//           setCompanionTree(dashData.companionTree);
//           setEarnedBadges(dashData.earnedBadges || []);
//         }

//         const schedRes = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (schedRes.ok) {
//           const schedData = await schedRes.json();
//           const dayMap = { 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6 };
//           const today = new Date().getDay();
//           const assignments = schedData.dayAssignments || {};
//           const tests = Object.entries(assignments).map(([dayStr, subId]) => {
//             let daysUntil = dayMap[dayStr] - today;
//             if (daysUntil < 0) daysUntil += 7;
//             return {
//               id: dayStr,
//               subjectId: subId,
//               meta: SUBJECT_META[subId] || { label: subId, icon: Target },
//               config: schedData.subjectConfigs?.[subId] || {},
//               daysUntil,
//               dateLabel: daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `Next ${dayStr}`,
//               isToday: daysUntil === 0
//             };
//           }).sort((a, b) => a.daysUntil - b.daysUntil);
//           setUpcomingTests(tests);
//         }
//       } catch (error) {
//         console.error("Failed to load parent dashboard data:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchParentData();
//   }, []);

//   const handleAddNote = async () => {
//     // 🌟 Enhanced SweetAlert Popup with custom HTML layout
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

//       <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

//         {/* --- ROW 1: GROWTH TREE & LEARNING SNAPSHOT --- */}
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
          
//     {/* GROWTH GARDEN SECTION */}
//           <div className=" xl:col-span-6 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between" style={{ animationDelay: '0.3s' }}>
//             <div className="mb-6">
//               <h2 className="text-lg sm:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2 mb-1 tracking-tight">
//                 {childName}'s Growth Garden <Leaf className="w-5 h-5 text-[#7C9A7B] fill-[#7C9A7B]/20" />
//               </h2>
//               <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Small steps. Real progress. We're proud of you!</p>
//             </div>

//             <div className="flex justify-between items-end px-1 sm:px-4">
//               {[
//                 { label: 'Consistency', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
//                 { label: 'Confidence', status: 'Improving', img: 'NeedCares', color: 'text-emerald-500' },
//                 { label: 'Concepts', status: 'Growing', img: 'Thriving', color: 'text-emerald-500' },
//                 { label: 'Focus', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
//                 { label: 'Wellbeing', status: 'Improving', img: 'Thriving', color: 'text-emerald-500' },
//               ].map((plant, idx) => (
//                 <div key={idx} className="flex flex-col items-center text-center">
//                   <img src={`/assets/PlantGrowth/${plant.img}.webp`} alt={plant.label} className="w-10 h-10 sm:w-14 sm:h-14 object-contain mb-3 hover:-translate-y-1 transition-transform" />
//                   <span className="text-[9px] sm:text-[11px] font-bold text-neutral-800 leading-tight">{plant.label}</span>
//                   <span className={`text-[8px] sm:text-[9px] font-black mt-0.5 ${plant.color}`}>{plant.status}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* LEARNING SNAPSHOT SECTION */}
//           <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 shadow-sm flex flex-col justify-between" style={{ animationDelay: '0.2s' }}>
//             <div className="mb-6">
//               <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 mb-0.5 tracking-tight">Learning Snapshot</h3>
//               <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">How {childName} is doing overall</p>
//             </div>

//             <div className="flex flex-row sm:flex-row items-center justify-between gap-6 sm:gap-8 flex-1">
//               {/* Left: Circular Progress Ring */}
//               <div className="flex flex-col items-center">
//                 <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full border-[6px] sm:border-[8px] border-emerald-500/20 shadow-sm">
//                   <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
//                     <path
//                       className="text-[#5B7B5B]"
//                       strokeDasharray="78, 100"
//                       d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                       fill="none" stroke="currentColor" strokeWidth="3"
//                       strokeLinecap="round"
//                     />
//                   </svg>
//                   <div className="text-center relative z-10">
//                     <span className="text-2xl sm:text-3xl font-black text-neutral-800">78%</span>
//                     <p className="text-[7px] sm:text-[8px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Overall Growth</p>
//                   </div>
//                 </div>
//                 <span className="text-[9px] sm:text-[10px] font-bold text-[#5B7B5B] mt-3 flex items-center gap-1">
//                   <ArrowUpRight className="w-3 h-3" /> 6% from last week
//                 </span>
//               </div>

//               {/* Right: Metrics */}
//               <div className="space-y-4 sm:space-y-5 flex-1 w-full">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                     <div className="bg-blue-50 p-1.5 rounded-lg"><BookOpen className="w-4 h-4 text-blue-500" /></div> Tests Taken
//                   </div>
//                   <div className="flex flex-col items-center text-center">
//                     <span className="font-bold text-sm text-neutral-800 leading-none">8</span>
//                     <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                     <div className="bg-purple-50 p-1.5 rounded-lg"><BookOpenText className="w-4 h-4 text-purple-500" /></div> Topics Improved
//                   </div>
//                   <div className="flex flex-col items-center text-center">
//                     <span className="font-bold text-sm text-neutral-800 leading-none">6</span>
//                     <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
//                     <div className="bg-red-50 p-1.5 rounded-lg"><Target className="w-4 h-4 text-red-400" /></div> Needs Care
//                   </div>
//                   <div className="flex flex-col items-center text-center">
//                     <span className="font-bold text-sm text-neutral-800 leading-none">3</span>
//                     <span className="text-[8px] sm:text-[9px] font-black text-red-400 mt-1 flex items-center">↓ 1</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Weekly Highlight */}
//         <div className="bg-orange-50/40 xl:col-span-2 rounded-[24px] border border-orange-100 p-6 shadow-sm flex flex-col justify-center relative overflow-hidden">
//           <div className="flex items-center gap-2 mb-3">
//             <Star className="w-5 h-5 text-orange-400 fill-orange-200" />
//             <h3 className="font-bold text-neutral-800">This Week's Highlight</h3>
//           </div>
//           <p className="text-sm text-neutral-600 font-medium leading-relaxed relative z-10">
//             {childName} stayed consistent even on busy days. That's great progress!
//           </p>
//           <img src="/assets/Caracters/HappySeed.webp" alt="Mascot" className="absolute bottom-2 right-2 w-20 h-20 opacity-80" />
//         </div>

//         </div>

//         {/* --- ROW 2: GROWTH GARDEN & WELLBEING --- */}
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
//               {/* Growth Tree (From Student Dashboard) */}
//           <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-hidden flex flex-col" style={{ animationDelay: '0.1s' }}>
//             <div className="flex flex-row items-center justify-between mb-3 sm:mb-4 relative z-10">
//               <div>
//                 <div className="flex items-center gap-2 sm:gap-3 mb-1">
//                   <h3 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
//                     {companionTree?.customName || "Wisdom Tree"}
//                   </h3>
//                   <span className="bg-white text-[#5B7B5B] text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1 uppercase tracking-wide">
//                     {companionTree?.species || "Mango Tree"} {treeTypes[companionTree?.species?.toLowerCase().split(' ')[0]]?.emoji || "🌱"}
//                   </span>
//                 </div>
//                 <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic">
//                   "{companionTree?.subtitle || "Growing steady every day."}"
//                 </p>
//               </div>
//             </div>

//             <div className="flex-1 flex flex-row items-center justify-between relative z-10 gap-3 sm:gap-6">
//               <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
//                 <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
//                   <div className="flex justify-between items-end mb-1">
//                     <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
//                     <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">{companionTree?.totalXP || 0}/{companionTree?.nextLevelXP || 100} XP</p>
//                   </div>
//                   <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">Level {companionTree?.currentLevel || 1}</p>
//                   <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
//                     <div 
//                       className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
//                       style={{ width: `${Math.min(((companionTree?.totalXP || 0) / (companionTree?.nextLevelXP || 100)) * 100, 100)}%` }}
//                     ></div>
//                   </div>
//                 </div>
//                 {/* <button onClick={() => navigate('/parent/progress')} className="w-full bg-neutral-900 text-white py-2 sm:py-2.5 rounded-[10px] text-[9px] sm:text-[10px] font-bold shadow-sm hover:bg-[#5B7B5B] transition-colors flex items-center justify-center gap-1 group">
//                   View Full Analytics <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
//                 </button> */}
//               </div>
              
//               <div className="w-1/2 flex items-end justify-center relative h-24 sm:h-32 md:h-40 group cursor-pointer [perspective:1000px]">
//                 <div className="relative w-full h-full animate-float z-10">
//                   <div className="w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
//                     <div className="absolute inset-0 [backface-visibility:hidden] flex items-end justify-center">
//                       <img src={companionTree?.stageImage || "/assets/PlantGrowth/Thriving.webp"} alt="Tree" className="h-[90%] object-contain drop-shadow-xl" />
//                     </div>
//                     <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center">
//                       <img src={companionTree?.logo || "/assets/Logos/HeyColugoLogo.webp"} alt="Logo" className="h-[85%] sm:h-[90%] object-contain drop-shadow-xl" />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="absolute bottom-1 w-20 sm:w-28 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-75 group-hover:opacity-50"></div>
//               </div>
//             </div>
//           </div>
      

//           {/* Wellbeing Check-in */}
//           <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style={{ animationDelay: '0.4s' }}>
//             <div className="mb-3">
//               <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Wellbeing Check-in</h3>
//               <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Emotional balance supports better learning.</p>
//             </div>
//             <div className="flex flex-col items-center justify-center mt-2 flex-1">
//               <div className="w-28 h-14 sm:w-32 sm:h-16 border-t-[10px] sm:border-t-[12px] border-l-[10px] sm:border-l-[12px] border-r-[10px] sm:border-r-[12px] border-orange-300 rounded-t-full relative flex justify-center items-end pb-2">
//                  <Smile className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 absolute -bottom-4 sm:-bottom-5 bg-white rounded-full shadow-sm" />
//               </div>
//               <div className="flex justify-between w-full px-4 sm:px-6 mt-6 sm:mt-8">
//                 <div className="text-center bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
//                   <span className="block text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Stress</span>
//                   <span className="block text-xs sm:text-sm font-black text-emerald-600">Low</span>
//                 </div>
//                 <div className="text-center bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
//                   <span className="block text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Mood</span>
//                   <span className="block text-xs sm:text-sm font-black text-orange-500">Good</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* Achievements: Compact layout */}
//                         <div
//                           className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col"
//                           id="achievements"
//                           style={{ animationDelay: '0.8s' }}
//                         >
//                           <div className="flex items-center justify-between mb-3">
//                             <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Achievements</h3>
//                             <button className="text-[8px] sm:text-[9px] font-bold text-[#7C9A7B] bg-neutral-100/50 px-2 py-1 rounded-full">View All</button>
//                           </div>
          
//                           <div className="flex items-center justify-around gap-1 flex-1">
//                             {earnedBadges.length > 0 ? (
//                               [...earnedBadges]
//                                 .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
//                                 .slice(0, 3)
//                                 .map((badge, idx) => {
//                                   const ui = getDashboardBadgeUI(badge.badgeName);
//                                   const Icon = ui.icon;
//                                   const nameParts = badge.badgeName.split(' ');
//                                   const firstName = nameParts[0];
//                                   const secondName = nameParts.slice(1).join(' ');
          
//                                   return (
//                                     <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
//                                       <div className="relative">
//                                         <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] bg-gradient-to-br ${ui.bg} border-2 border-white shadow-sm flex items-center justify-center mb-1.5 group-hover:-translate-y-1 transition-transform`}>
//                                           <Icon className={`w-5 h-5 ${ui.color} ${badge.badgeName === 'Reflection Star' ? 'fill-amber-500' : ''}`} />
//                                         </div>
//                                         {badge.count > 1 && (
//                                           <div className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[8px] font-black px-1.5 py-0 rounded-full border border-white">
//                                             x{badge.count}
//                                           </div>
//                                         )}
//                                       </div>
//                                       <p className="font-bold text-neutral-700 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
//                                         {firstName}<br />{secondName}
//                                       </p>
//                                     </div>
//                                   );
//                                 })
//                             ) : (
//                               <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
//                                 <Trophy className="w-6 h-6 mb-1.5 opacity-20" />
//                                 <p className="text-[9px] font-medium italic">Take tests to earn badges!</p>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//         </div>

   
//             <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">

//         {/* --- ROW 4: UPCOMING SCHEDULE (Read-Only) --- */}
//         <div className="animate-slide-up-fade xl:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 relative group" style={{ animationDelay: '0.7s' }}>
//           <div className="flex items-center justify-between mb-3 sm:mb-4">
//             <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">{childName}'s Schedule</h3>
//           </div>

//           <div className="relative w-full flex items-center">
//             {upcomingTests.length > 0 && (
//               <button onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })} className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
//                 <ChevronLeft className="w-5 h-5" />
//               </button>
//             )}

//             <div ref={scrollContainerRef} className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full">
//               {isLoading ? (
//                 <div className="w-full flex justify-center py-6">
//                   <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
//                 </div>
//               ) : upcomingTests.length > 0 ? (
//                 upcomingTests.map((test, idx) => {
//                   const SubjectIcon = test.meta.icon;
//                   const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
//                   const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
//                   return (
//                     <div key={idx} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm bg-white">
//                       <div className="flex items-center gap-3">
//                         <div className={`w-10 h-10 ${bgColors[idx % 4]} rounded-[12px] flex items-center justify-center ${iconColors[idx % 4]} shrink-0 shadow-inner`}>
//                           <SubjectIcon className="w-5 h-5" />
//                         </div>
//                         <div>
//                           <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format || "Test"}</span></h4>
//                           <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter || "Mixed Topics"}</p>
//                         </div>
//                       </div>
//                       <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 mt-3 border-t border-neutral-100">
//                         <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
//                           <BarChart2 className="w-3 h-3" /> {test.config.difficulty || "Adaptive"}
//                         </span>
//                         <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
//                           <Calendar className="w-3 h-3" /> {test.dateLabel}
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })
//               ) : (
//                 <div className="w-full flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
//                   <CalendarCheck className="w-5 h-5 text-[#7C9A7B] mb-2" />
//                   <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Shivay has no tests scheduled right now.</p>
//                 </div>
//               )}
//             </div>

//             {upcomingTests.length > 0 && (
//               <button onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })} className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             )}
//           </div>
//         </div>

//           {/* Topic Garden (From Student Dashboard) */}
//           <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style={{ animationDelay: '0.5s' }}>
//             <div className="mb-3">
//               <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Topic Garden</h3>
//               <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">How {childName}'s focus subjects are growing.</p>
//             </div>
            
//             {isLoading ? (
//               <div className="flex-1 flex items-center justify-center py-6">
//                 <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
//               </div>
//             ) : topicStats.length === 0 ? (
//               <div className="flex-1 flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[12px] border border-dashed border-neutral-200 p-6">
//                 <Leaf className="w-5 h-5 text-[#5B7B5B] opacity-50 mb-2" />
//                 <p className="text-[9px] sm:text-[10px] font-bold text-neutral-900 mb-0.5">{childName}'s garden is empty.</p>
//               </div>
//             ) : (
//               <div className="flex overflow-x-auto hide-scroll gap-2 pb-2">
//                 {topicStats.map((stat, idx) => {
//                   const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
//                   const visual = PLANT_STATES[statusKey];
//                   return (
//                     <div key={idx} className="min-w-[90px] sm:min-w-[110px] flex flex-col items-center text-center bg-white border border-neutral-100 p-2.5 rounded-[12px] hover:-translate-y-1 transition-transform shrink-0">
//                       <div className="h-20 sm:h-24 w-full flex items-end justify-center mb-2 relative">
//                         <div className="absolute bottom-0 w-10 h-1.5 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>
//                         <img src={visual.img} alt={visual.label} className={`${visual.imgClasses} h-[85%] w-auto object-contain relative z-10`} />
//                       </div>
//                       <p className="font-bold text-neutral-900 text-[9px] sm:text-[10px] capitalize leading-tight mb-1 truncate w-full">{stat.subject}</p>
//                       <span className={`px-1.5 py-0.5 rounded border border-neutral-100 text-[7px] font-black uppercase tracking-widest ${visual.color}`}>
//                         {visual.label}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//         {/* --- ROW 5: ENCOURAGEMENT & BADGES FROM LOVED ONES --- */}
//         <div className="animate-slide-up-fade xl:col-span-12  glass-card rounded-[24px] p-5 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
//             <div>
//               <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight flex items-center gap-2">
//                 Encouragement & Badges from Loved Ones <Heart className="w-4 h-4 text-orange-400 fill-orange-100" />
//               </h3>
//               <p className="text-[10px] sm:text-xs text-neutral-500 font-medium mt-0.5">Little moments of appreciation, big impact.</p>
//             </div>
//             <button className="self-start sm:self-auto text-[10px] sm:text-[11px] font-bold text-[#7C9A7B] bg-neutral-100/50 hover:bg-neutral-100 px-4 py-2 rounded-full transition-colors border border-neutral-200/50">
//               View All
//             </button>
//           </div>

//           <div className="flex overflow-x-auto hide-scroll gap-4 sm:gap-5 pb-2 -mx-2 px-2 sm:mx-0 sm:px-0 snap-x snap-mandatory">
            
//             {/* Loved One Badge 1 */}
//             <div className="snap-start min-w-[220px] sm:min-w-[260px] bg-white border border-neutral-100 rounded-[20px] p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow shrink-0">
//               <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-3">
//                 <User className="w-3.5 h-3.5 text-neutral-400" /> From You (Mom)
//               </div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-12 h-12 rounded-[14px] bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100/50">
//                   <Award className="w-6 h-6 text-orange-500" />
//                 </div>
//                 <div>
//                   <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight mb-1">Kept Going<br/>Badge</h4>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug">For never giving up this week.</p>
//                 </div>
//               </div>
//               <div className="text-[9px] sm:text-[10px] font-bold text-neutral-400 text-center w-full pt-2 border-t border-neutral-50">May 26</div>
//             </div>

//             {/* Loved One Badge 2 */}
//             <div className="snap-start min-w-[220px] sm:min-w-[260px] bg-white border border-neutral-100 rounded-[20px] p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow shrink-0">
//               <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-3">
//                 <User className="w-3.5 h-3.5 text-neutral-400" /> From You (Dad)
//               </div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-12 h-12 rounded-[14px] bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/50">
//                   <Star className="w-6 h-6 text-blue-500 fill-blue-100" />
//                 </div>
//                 <div>
//                   <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight mb-1">Consistency<br/>Star</h4>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug">For studying consistently.</p>
//                 </div>
//               </div>
//               <div className="text-[9px] sm:text-[10px] font-bold text-neutral-400 text-center w-full pt-2 border-t border-neutral-50">May 27</div>
//             </div>

//             {/* Loved One Badge 3 */}
//             <div className="snap-start min-w-[220px] sm:min-w-[260px] bg-white border border-neutral-100 rounded-[20px] p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow shrink-0">
//               <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-3">
//                 <span className="w-4 h-4 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[8px] font-black">A</span> From Mr. Arjun
//               </div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-12 h-12 rounded-[14px] bg-purple-50 flex items-center justify-center shrink-0 border border-purple-100/50">
//                   <Trophy className="w-6 h-6 text-purple-500" />
//                 </div>
//                 <div>
//                   <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight mb-1">Practice<br/>Champion</h4>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug">Great effort in solving questions!</p>
//                 </div>
//               </div>
//               <div className="text-[9px] sm:text-[10px] font-bold text-neutral-400 text-center w-full pt-2 border-t border-neutral-50">May 28</div>
//             </div>

//             {/* Loved One Badge 4 */}
//             <div className="snap-start min-w-[220px] sm:min-w-[260px] bg-white border border-neutral-100 rounded-[20px] p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow shrink-0">
//               <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-3">
//                 <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[8px] font-black">S</span> From Ms. Sen
//               </div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-12 h-12 rounded-[14px] bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100/50">
//                   <Leaf className="w-6 h-6 text-emerald-500" />
//                 </div>
//                 <div>
//                   <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight mb-1">Curiosity<br/>Badge</h4>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium leading-snug">For asking smart questions in class.</p>
//                 </div>
//               </div>
//               <div className="text-[9px] sm:text-[10px] font-bold text-neutral-400 text-center w-full pt-2 border-t border-neutral-50">May 29</div>
//             </div>

//           </div>
//         </div>

//         {/* --- ROW 6: FAMILY NOTE WALL --- */}
//         <div className="animate-slide-up-fade bg-[#FAF8F3] xl:col-span-8 rounded-[24px] border border-neutral-200 p-4 sm:p-5 shadow-inner relative flex flex-col" style={{ animationDelay: '0.9s' }}>
//           <div className="mb-3">
//             <h3 className="font-bold font-serif text-lg text-neutral-800 mb-0.5 flex items-center gap-2">Family Note Wall <Heart className="w-4 h-4 text-rose-400 fill-rose-100" /></h3>
//             <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Share love, motivation and kind words.</p>
//           </div>
          
//           <div className="flex overflow-x-auto hide-scroll gap-4 pb-2 justify-center flex-1">
//             {/* Add Note Button */}
//             <button onClick={handleAddNote} className="shrink-0 w-28 h-28 sm:w-32 sm:h-32 bg-white/60 border-2 border-dashed border-neutral-300 rounded-[16px] flex flex-col items-center justify-center hover:bg-white hover:border-[#5B7B5B] hover:shadow-sm transition-all group">
//               <Plus className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] mb-1 transition-colors" />
//               <span className="text-[10px] font-bold text-neutral-500 group-hover:text-[#5B7B5B] transition-colors">Add Note</span>
//             </button>

//             {/* Render Notes */}
//             {familyNotes.map((note) => (
//               <div key={note.id} className={`shrink-0 w-28 h-28 sm:w-32 sm:h-32 ${note.bg} p-3 shadow-md transform ${note.rotation} relative flex flex-col justify-center transition-transform hover:scale-105 hover:z-10 cursor-pointer`}>
//                 <div className="w-3 h-3 rounded-full bg-red-400/50 absolute top-2 left-1/2 -translate-x-1/2 shadow-inner"></div>
//                 <p className="text-[10px] sm:text-xs font-bold text-neutral-800 text-center mt-3 leading-snug">{note.text}</p>
//                 <span className="absolute bottom-2 right-2 text-[8px] sm:text-[9px] font-black text-neutral-500 uppercase tracking-wide">- {note.author}</span>
//               </div>
//             ))}
//           </div>
//         </div>
// <div className="animate-slide-up-fade xl:col-span-4  glass-card rounded-[24px] p-5 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
//  {/* Child Reflection */}
//         <div className="bg-green-50/50 rounded-[24px]  border border-mist-green/40 p-6 shadow-sm flex flex-col justify-center">
//           <h3 className="font-bold text-neutral-800 mb-1">{childName}'s Reflection</h3>
//           <p className="text-xs text-neutral-500 mb-4">A peek into how {childName} feels</p>
//           <div className="relative p-4 bg-white rounded-[16px] shadow-sm">
//             <Quote className="w-6 h-6 text-[#5B7B5B]/20 absolute top-2 left-2" />
//             <p className="text-sm font-medium text-neutral-700 text-center italic relative z-10 px-4 mt-2">
//               "Physics feels easier now. I'm proud I stayed consistent."
//             </p>
//             <span className="block text-right text-[10px] text-neutral-400 font-bold mt-2">May 29</span>
//           </div>
//         </div>
// </div>

       
// </div>
//       </div>
//     </div>
//   );
// }



















import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  Heart, BookOpen, Zap, Target, Smile, Plus, Calendar, BarChart2, Clock, 
  Trophy, ChevronLeft, ChevronRight, ArrowRight, Compass, Brain, CalendarCheck, 
  Leaf, Shield, Link, Book, Star, Microscope, Pi, BookOpenText, Landmark, 
  FlaskConical, Atom, Shapes, Globe, User, Award, ArrowUpRight, Quote,Sprout,
  Users, Sparkles // 🌟 Added for Empty State
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SUBJECT_META = {
  science: { label: "Science", icon: Microscope },
  maths: { label: "Mathematics", icon: Pi },
  english: { label: "English", icon: BookOpenText },
  social: { label: "Social Science", icon: Globe },
  physics: { label: "Physics", icon: Atom },
  chemistry: { label: "Chemistry", icon: FlaskConical },
  biology: { label: "Biology", icon: Leaf },
  history: { label: "History", icon: Landmark },
  other_sub: { label: "Other", icon: Shapes }
};
// 1. Add this constant outside your component (near SUBJECT_META)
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

export default function ParentDashboard() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  
  // 🌟 NEW STATE: Controls whether the parent has linked a child yet
  const [isChildConnected, setIsChildConnected] = useState(false);

  // Data States
  const [childName] = useState("Shivay");
  const [topicStats, setTopicStats] = useState([]);
  const [companionTree, setCompanionTree] = useState(null);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [upcomingTests, setUpcomingTests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [familyNotes, setFamilyNotes] = useState([
    { id: 1, text: "Believe in you always! ☀️", author: "Mom", bg: "bg-yellow-100", rotation: "-rotate-2" },
    { id: 2, text: "Drink water and take breaks 💧", author: "Dad", bg: "bg-green-100", rotation: "rotate-3" }
  ]);


  // 🌟 NEW: Badge Tab & Modal States
  const [activeBadgeTab, setActiveBadgeTab] = useState('platform'); // 'platform' | 'parents' | 'teachers'
  const [showAllBadgesModal, setShowAllBadgesModal] = useState(false);

  // 🌟 NEW: Parent & Teacher Badges (Ready for backend integration)
  const [parentBadges] = useState([
    { badgeName: "Kept Going", sender: "Mom", date: "May 26", icon: Award, color: "text-orange-500", bg: "from-orange-100 to-amber-50", pill: "bg-orange-50 text-orange-600 border-orange-200/60" },
    { badgeName: "Consistency Star", sender: "Dad", date: "May 27", icon: Star, color: "text-blue-500", bg: "from-blue-100 to-sky-50", pill: "bg-blue-50 text-blue-600 border-blue-200/60" }
  ]);

  const [teacherBadges] = useState([
    { badgeName: "Practice Champion", sender: "Mr. Arjun", date: "May 28", icon: Trophy, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50", pill: "bg-purple-50 text-purple-600 border-purple-200/60" },
    { badgeName: "Curiosity Badge", sender: "Ms. Sen", date: "May 29", icon: Leaf, color: "text-emerald-600", bg: "from-emerald-100 to-teal-50", pill: "bg-emerald-50 text-emerald-600 border-emerald-200/60" }
  ]);

  // 2. Add these states inside your ParentDashboard() function
const [showGiveBadgeModal, setShowGiveBadgeModal] = useState(false);
const [selectedBadgeId, setSelectedBadgeId] = useState('kept_going');
const [badgeSender, setBadgeSender] = useState('');

const [lovedOneBadges, setLovedOneBadges] = useState([
  { id: 1, sender: "From Mom", isParent: true, badgeId: 'kept_going', date: "May 26" },
  { id: 2, sender: "From Dad", isParent: true, badgeId: 'consistency', date: "May 27" },
  { id: 3, sender: "From Mr. Arjun", initial: "A", isParent: false, badgeId: 'practice', date: "May 28" },
  { id: 4, sender: "From Ms. Sen", initial: "S", isParent: false, badgeId: 'curiosity', date: "May 29" }
]);

const handleGiveBadgeSubmit = (e) => {
  e.preventDefault();
  if (!badgeSender.trim()) {
    Swal.fire({ title: 'Missing Name', text: 'Please enter who this badge is from (e.g., Mom, Dad).', icon: 'warning', confirmButtonColor: '#5B7B5B', customClass: { popup: 'rounded-[24px]' } });
    return;
  }

  const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const newBadge = {
    id: Date.now(),
    sender: `From You (${badgeSender.trim()})`,
    isParent: true,
    badgeId: selectedBadgeId,
    date: todayStr
  };

  setLovedOneBadges([newBadge, ...lovedOneBadges]);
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
};
  // Utility Functions for Student-Side Sections
  const getDashboardBadgeUI = (badgeName) => {
    const dict = {
      "Growing Mind": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
      "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
      "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
      "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
      "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" }
    };
    return dict[badgeName] || { icon: Trophy, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" };
  };

  const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
    if (!hasTakenTest) return 'growing_steady';
    if (daysSinceLast > 14 || avgScore < 35) return 'revision_needed';
    if (daysSinceLast > 7 || avgScore < 50) return 'needs_care';
    if (avgScore >= 80) return 'thriving';
    return 'growing_steady';
  };

  // Mock Fetching Data
  useEffect(() => {
    const fetchParentData = async () => {
      try {
        const token = localStorage.getItem('token');
        const dashRes = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (dashRes.ok) {
          const dashData = await dashRes.json();
          setTopicStats(dashData.garden || []);
          setCompanionTree(dashData.companionTree);
          setEarnedBadges(dashData.earnedBadges || []);
        }

        const schedRes = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (schedRes.ok) {
          const schedData = await schedRes.json();
          const dayMap = { 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6 };
          const today = new Date().getDay();
          const assignments = schedData.dayAssignments || {};
          const tests = Object.entries(assignments).map(([dayStr, subId]) => {
            let daysUntil = dayMap[dayStr] - today;
            if (daysUntil < 0) daysUntil += 7;
            return {
              id: dayStr,
              subjectId: subId,
              meta: SUBJECT_META[subId] || { label: subId, icon: Target },
              config: schedData.subjectConfigs?.[subId] || {},
              daysUntil,
              dateLabel: daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `Next ${dayStr}`,
              isToday: daysUntil === 0
            };
          }).sort((a, b) => a.daysUntil - b.daysUntil);
          setUpcomingTests(tests);
        }
      } catch (error) {
        console.error("Failed to load parent dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchParentData();
  }, []);

  // 🌟 NEW FUNCTION: Handles the "Connect Child" Email & OTP Flow
  const handleConnectChild = async () => {
    // Step 1: Email Input Popup
    const { value: email, isConfirmed: emailConfirmed } = await Swal.fire({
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
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const emailInput = document.getElementById('child-email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput || !emailRegex.test(emailInput)) {
          Swal.showValidationMessage('Please enter a valid email address.');
          return false;
        }
        return emailInput;
      }
    });

    if (emailConfirmed && email) {
      // Step 2: Show brief Loading State while "sending email"
      Swal.fire({
        title: 'Sending Code...',
        text: `Routing secure OTP to ${email}`,
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Step 3: Trigger the OTP Popup after a tiny delay
      setTimeout(() => {
        showOtpPopup(email);
      }, 1500);
    }
  };

  const showOtpPopup = (email) => {
    let timerInterval;
    let timeLeft = 120; // 2 minutes in seconds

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

        // Restrict input to numbers only
        otpInput.addEventListener('input', function (e) {
            this.value = this.value.replace(/[^0-9]/g, '');
        });

        // Initialize Countdown Timer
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
                showOtpPopup(email); // Reset timer and simulate resend
              };
            }
          }
        }, 1000);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
      preConfirm: () => {
        const otp = document.getElementById('otp-input').value;
        if (otp.length !== 6) {
          Swal.showValidationMessage('Please enter a valid 6-digit code.');
          return false;
        }
        return otp;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Step 4: Success State! Reveal the Dashboard
        Swal.fire({
          title: 'Connected! 🎉',
          text: `You have successfully linked with ${childName}'s account.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        }).then(() => {
          setIsChildConnected(true);
        });
      }
    });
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
      const newNote = {
        id: Date.now(),
        text: formValues.note,
        author: formValues.author,
        bg: bgs[Math.floor(Math.random() * bgs.length)],
        rotation: rots[Math.floor(Math.random() * rots.length)]
      };
      
      setFamilyNotes([newNote, ...familyNotes]);
      
      Swal.fire({
        title: 'Note Posted! 🎉',
        text: `${childName} will see your message on their wall.`,
        icon: 'success',
        confirmButtonColor: '#5B7B5B',
        timer: 2500,
        showConfirmButton: false,
        customClass: { popup: 'rounded-[24px]' }
      });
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

      {/* 🌟 CONDITIONAL RENDER: Empty State vs Full Dashboard */}
      {!isChildConnected ? (
   <div className="animate-slide-up-fade flex flex-col items-center justify-center w-full px-4 py-2 sm:py-8 mx-auto max-w-4xl h-[calc(100vh-140px)] sm:h-auto sm:min-h-[65vh]">
  
  {/* Hero Icon (Scaled down for mobile) */}
  <div className="w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-full flex items-center justify-center mb-3 sm:mb-6 shadow-sm border border-emerald-100 relative group shrink-0">
    <Users className="w-7 h-7 sm:w-10 sm:h-10 text-[#5B7B5B] group-hover:scale-110 transition-transform duration-500" />
    <Sparkles className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-pulse" />
  </div>
  
  {/* Header Text (Tightened leading and spacing) */}
  <div className="text-center max-w-xl mx-auto mb-5 sm:mb-10 shrink-0">
    <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl text-neutral-900 font-extrabold mb-1.5 sm:mb-3 tracking-tight">
      Welcome to Parent Dashboard
    </h1>
    <p className="text-[11px] sm:text-sm text-neutral-500 leading-snug sm:leading-relaxed font-medium px-2">
      Stay connected with your child's learning journey. Provide encouragement, monitor real-time progress, and celebrate their growth together.
    </p>
  </div>

  {/* Feature Highlights Grid - Ultra-compact list on mobile, cards on desktop */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-6 w-full mb-6 sm:mb-10 shrink-0">
    
    {/* Card 1 */}
    <div className="glass-card bg-white/60 p-2.5 sm:p-5 rounded-[16px] sm:rounded-[24px] hover:-translate-y-1 transition-transform flex flex-row sm:flex-col items-center sm:items-start text-left gap-3 sm:gap-0 border border-neutral-100 shadow-sm">
      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[16px] bg-blue-50 text-blue-600 flex items-center justify-center sm:mb-4 border border-blue-100">
        <BarChart2 className="w-5 h-5 sm:w-6 sm:h-6"/>
      </div>
      <div className="flex-1">
        <h3 className="font-bold font-serif text-neutral-900 text-sm sm:text-base mb-0.5 sm:mb-1 tracking-tight">Track Progress</h3>
        <p className="text-[10px] sm:text-xs text-neutral-500 leading-tight">Monitor test scores, subject mastery, and overall academic growth.</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="glass-card bg-white/60 p-2.5 sm:p-5 rounded-[16px] sm:rounded-[24px] hover:-translate-y-1 transition-transform flex flex-row sm:flex-col items-center sm:items-start text-left gap-3 sm:gap-0 border border-neutral-100 shadow-sm">
      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[16px] bg-orange-50 text-orange-500 flex items-center justify-center sm:mb-4 border border-orange-100">
        <Heart className="w-5 h-5 sm:w-6 sm:h-6"/>
      </div>
      <div className="flex-1">
        <h3 className="font-bold font-serif text-neutral-900 text-sm sm:text-base mb-0.5 sm:mb-1 tracking-tight">Wellbeing Insights</h3>
        <p className="text-[10px] sm:text-xs text-neutral-500 leading-tight">Keep an eye on their stress levels and mood for a healthy balance.</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="glass-card bg-white/60 p-2.5 sm:p-5 rounded-[16px] sm:rounded-[24px] hover:-translate-y-1 transition-transform flex flex-row sm:flex-col items-center sm:items-start text-left gap-3 sm:gap-0 border border-neutral-100 shadow-sm">
      <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[16px] bg-purple-50 text-purple-600 flex items-center justify-center sm:mb-4 border border-purple-100">
        <Award className="w-5 h-5 sm:w-6 sm:h-6"/>
      </div>
      <div className="flex-1">
        <h3 className="font-bold font-serif text-neutral-900 text-sm sm:text-base mb-0.5 sm:mb-1 tracking-tight">Motivate & Inspire</h3>
        <p className="text-[10px] sm:text-xs text-neutral-500 leading-tight">Send custom notes to their wall and celebrate earned badges.</p>
      </div>
    </div>

  </div>

  {/* CTA Button */}
  <button 
    onClick={handleConnectChild}
    className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3.5 sm:px-10 sm:py-4 rounded-[16px] sm:rounded-[20px] text-sm sm:text-base font-bold shadow-xl hover:bg-[#5B7B5B] hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 group shrink-0"
  >
    <Link className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-45 transition-transform duration-300" />
    Connect Your Child Now
  </button>
</div>

      ) : (

        /* 🌟 FULL DASHBOARD (Renders only after successful connection) */
        <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

          {/* --- ROW 1: GROWTH TREE & LEARNING SNAPSHOT --- */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            
            {/* GROWTH GARDEN SECTION */}
            <div className="animate-slide-up-fade xl:col-span-6 glass-card rounded-[24px] p-5 sm:p-6 flex flex-col justify-between" style={{ animationDelay: '0.3s' }}>
              <div className="mb-6">
                <h2 className="text-lg sm:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2 mb-1 tracking-tight">
                  {childName}'s Growth Garden <Leaf className="w-5 h-5 text-[#7C9A7B] fill-[#7C9A7B]/20" />
                </h2>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Small steps. Real progress. We're proud of you!</p>
              </div>

              <div className="flex justify-between items-end px-1 sm:px-4">
                {[
                  { label: 'Consistency', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
                  { label: 'Confidence', status: 'Improving', img: 'NeedCares', color: 'text-emerald-500' },
                  { label: 'Concepts', status: 'Growing', img: 'Thriving', color: 'text-emerald-500' },
                  { label: 'Focus', status: 'Good', img: 'GrowingSteady', color: 'text-emerald-500' },
                  { label: 'Wellbeing', status: 'Improving', img: 'Thriving', color: 'text-emerald-500' },
                ].map((plant, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center">
                    <img src={`/assets/PlantGrowth/${plant.img}.webp`} alt={plant.label} className="w-10 h-10 sm:w-14 sm:h-14 object-contain mb-3 hover:-translate-y-1 transition-transform" />
                    <span className="text-[9px] sm:text-[11px] font-bold text-neutral-800 leading-tight">{plant.label}</span>
                    <span className={`text-[8px] sm:text-[9px] font-black mt-0.5 ${plant.color}`}>{plant.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* LEARNING SNAPSHOT SECTION */}
            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[24px] p-5 sm:p-6 shadow-sm flex flex-col justify-between" style={{ animationDelay: '0.2s' }}>
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 mb-0.5 tracking-tight">Learning Snapshot</h3>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">How {childName} is doing overall</p>
              </div>

              <div className="flex flex-row sm:flex-row items-center justify-between gap-6 sm:gap-8 flex-1">
                {/* Left: Circular Progress Ring */}
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full border-[6px] sm:border-[8px] border-emerald-500/20 shadow-sm">
                    <svg className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
                      <path
                        className="text-[#5B7B5B]"
                        strokeDasharray="78, 100"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none" stroke="currentColor" strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="text-center relative z-10">
                      <span className="text-2xl sm:text-3xl font-black text-neutral-800">78%</span>
                      <p className="text-[7px] sm:text-[8px] uppercase tracking-wider text-neutral-500 font-bold mt-1">Overall Growth</p>
                    </div>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold text-[#5B7B5B] mt-3 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> 6% from last week
                  </span>
                </div>

                {/* Right: Metrics */}
                <div className="space-y-4 sm:space-y-5 flex-1 w-full">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-blue-50 p-1.5 rounded-lg"><BookOpen className="w-4 h-4 text-blue-500" /></div> Tests Taken
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">8</span>
                      <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-purple-50 p-1.5 rounded-lg"><BookOpenText className="w-4 h-4 text-purple-500" /></div> Topics Improved
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">6</span>
                      <span className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B] mt-1 flex items-center">↑ 2</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-neutral-600">
                      <div className="bg-red-50 p-1.5 rounded-lg"><Target className="w-4 h-4 text-red-400" /></div> Needs Care
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <span className="font-bold text-sm text-neutral-800 leading-none">3</span>
                      <span className="text-[8px] sm:text-[9px] font-black text-red-400 mt-1 flex items-center">↓ 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Highlight */}
            <div className="animate-slide-up-fade bg-orange-50/40 xl:col-span-2 rounded-[24px] border border-orange-100 p-6 shadow-sm flex flex-col justify-center relative overflow-hidden" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-orange-400 fill-orange-200" />
                <h3 className="font-bold text-neutral-800 tracking-tight">This Week's Highlight</h3>
              </div>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed relative z-10">
                {childName} stayed consistent even on busy days. That's great progress!
              </p>
              <img src="/assets/Caracters/HappySeed.webp" alt="Mascot" className="absolute bottom-2 right-2 w-20 h-20 opacity-80" />
            </div>

          </div>

          {/* --- ROW 2: GROWTH TREE & WELLBEING --- */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            {/* Growth Tree (From Student Dashboard) */}
            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-hidden flex flex-col" style={{ animationDelay: '0.1s' }}>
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
                <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
                  <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
                      <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">{companionTree?.totalXP || 0}/{companionTree?.nextLevelXP || 100} XP</p>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">Level {companionTree?.currentLevel || 1}</p>
                    <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
                        style={{ width: `${Math.min(((companionTree?.totalXP || 0) / (companionTree?.nextLevelXP || 100)) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                <div className="w-1/2 flex items-end justify-center relative h-24 sm:h-32 md:h-40 group cursor-pointer [perspective:1000px]">
                  <div className="relative w-full h-full animate-float z-10">
                    <div className="w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                      <div className="absolute inset-0 [backface-visibility:hidden] flex items-end justify-center">
                        <img src={companionTree?.stageImage || "/assets/PlantGrowth/Thriving.webp"} alt="Tree" className="h-[90%] object-contain drop-shadow-xl" />
                      </div>
                      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center">
                        <img src={companionTree?.logo || "/assets/Logos/HeyColugoLogo.webp"} alt="Logo" className="h-[85%] sm:h-[90%] object-contain drop-shadow-xl" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-1 w-20 sm:w-28 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-75 group-hover:opacity-50"></div>
                </div>
              </div>
            </div>
        
            {/* Wellbeing Check-in */}
            <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style={{ animationDelay: '0.4s' }}>
              <div className="mb-3">
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Wellbeing Check-in</h3>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Emotional balance supports better learning.</p>
              </div>
              <div className="flex flex-col items-center justify-center mt-2 flex-1">
                <div className="w-28 h-14 sm:w-32 sm:h-16 border-t-[10px] sm:border-t-[12px] border-l-[10px] sm:border-l-[12px] border-r-[10px] sm:border-r-[12px] border-orange-300 rounded-t-full relative flex justify-center items-end pb-2">
                   <Smile className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 absolute -bottom-4 sm:-bottom-5 bg-white rounded-full shadow-sm" />
                </div>
                <div className="flex justify-between w-full px-4 sm:px-6 mt-6 sm:mt-8">
                  <div className="text-center bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
                    <span className="block text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Stress</span>
                    <span className="block text-xs sm:text-sm font-black text-emerald-600">Low</span>
                  </div>
                  <div className="text-center bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
                    <span className="block text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Mood</span>
                    <span className="block text-xs sm:text-sm font-black text-orange-500">Good</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Achievements: Compact layout */}
            {/* <div className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Achievements</h3>
                <button className="text-[8px] sm:text-[9px] font-bold text-[#7C9A7B] bg-neutral-100/50 px-2 py-1 rounded-full">View All</button>
              </div>
              
              <div className="flex items-center justify-around gap-1 flex-1">
                {earnedBadges.length > 0 ? (
                  [...earnedBadges]
                    .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
                    .slice(0, 3)
                    .map((badge, idx) => {
                      const ui = getDashboardBadgeUI(badge.badgeName);
                      const Icon = ui.icon;
                      const nameParts = badge.badgeName.split(' ');
                      const firstName = nameParts[0];
                      const secondName = nameParts.slice(1).join(' ');

                      return (
                        <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
                          <div className="relative">
                            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] bg-gradient-to-br ${ui.bg} border-2 border-white shadow-sm flex items-center justify-center mb-1.5 group-hover:-translate-y-1 transition-transform`}>
                              <Icon className={`w-5 h-5 ${ui.color} ${badge.badgeName === 'Reflection Star' ? 'fill-amber-500' : ''}`} />
                            </div>
                            {badge.count > 1 && (
                              <div className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[8px] font-black px-1.5 py-0 rounded-full border border-white">
                                x{badge.count}
                              </div>
                            )}
                          </div>
                          <p className="font-bold text-neutral-700 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                            {firstName}<br />{secondName}
                          </p>
                        </div>
                      );
                    })
                ) : (
                  <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                    <Trophy className="w-6 h-6 mb-1.5 opacity-20" />
                    <p className="text-[9px] font-medium italic">Take tests to earn badges!</p>
                  </div>
                )}
              </div>
            </div> */}

            {/* 🌟 ACHIEVEMENTS: Multi-Source Partitioned Compact Layout 🌟 */}
              <div
                className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between"
                id="achievements"
                style={{ animationDelay: '0.8s' }}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Achievements</h3>
                      <span className="text-[9px] font-black bg-[#5B7B5B]/10 text-[#5B7B5B] px-2 py-0.5 rounded-full">
                        {earnedBadges.length + parentBadges.length + teacherBadges.length}
                      </span>
                    </div>
                    <button 
                      onClick={() => setShowAllBadgesModal(true)}
                      className="text-[8px] sm:text-[9px] font-bold text-[#7C9A7B] hover:text-[#5B7B5B] bg-neutral-100/80 hover:bg-[#F0F5F0] px-2.5 py-1 rounded-full transition-colors"
                    >
                      View All
                    </button>
                  </div>

                  {/* Partitioned Source Tabs (Platform | Parents | Teachers) */}
                  <div className="grid grid-cols-3 gap-1 bg-neutral-100/80 p-1 rounded-[12px] mb-3.5 border border-neutral-200/40">
                    <button
                      onClick={() => setActiveBadgeTab('platform')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
                        activeBadgeTab === 'platform'
                          ? 'bg-white text-[#5B7B5B] shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-800'
                      }`}
                    >
                      <Sparkles className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Growth Moments ({earnedBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('parents')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
                        activeBadgeTab === 'parents'
                          ? 'bg-white text-orange-600 shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-800'
                      }`}
                    >
                      <Heart className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Parent Recognition ({parentBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('teachers')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${
                        activeBadgeTab === 'teachers'
                          ? 'bg-white text-purple-600 shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-800'
                      }`}
                    >
                      <BookOpen className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Teacher Recognition ({teacherBadges.length})</span>
                    </button>
                  </div>
                </div>

                {/* Badge Display Area */}
                <div className="flex items-center justify-around gap-1 flex-1 min-h-[95px]">
                  
                  {/* 1. PLATFORM / ACTIVITY BADGES (Your existing backend logic) */}
                  {activeBadgeTab === 'platform' && (
                    earnedBadges.length > 0 ? (
                      [...earnedBadges]
                        .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
                        .slice(0, 3)
                        .map((badge, idx) => {
                          const ui = getDashboardBadgeUI(badge.badgeName);
                          const Icon = ui.icon;
                          const nameParts = badge.badgeName.split(' ');
                          const firstName = nameParts[0];
                          const secondName = nameParts.slice(1).join(' ');

                          return (
                            <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
                              <div className="relative">
                                <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-[14px] bg-gradient-to-br ${ui.bg} border-2 border-white shadow-sm flex items-center justify-center mb-1.5 group-hover:-translate-y-1 transition-transform`}>
                                  <Icon className={`w-5 h-5 ${ui.color} ${badge.badgeName === 'Reflection Star' ? 'fill-amber-500' : ''}`} />
                                </div>
                                {badge.count > 1 && (
                                  <div className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[8px] font-black px-1.5 py-0 rounded-full border border-white">
                                    x{badge.count}
                                  </div>
                                )}
                              </div>
                              <p className="font-bold text-neutral-700 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                                {firstName}<br />{secondName}
                              </p>
                              <span className="mt-1 text-[6px] sm:text-[7px] font-extrabold text-[#5B7B5B] bg-[#F0F5F0] px-1.5 py-0.5 rounded-full">
                                Activity
                              </span>
                            </div>
                          );
                        })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Trophy className="w-6 h-6 mb-1 opacity-20" />
                        <p className="text-[9px] font-medium italic">Take tests to earn activity badges!</p>
                      </div>
                    )
                  )}

                  {/* 2. PARENTS BADGES */}
                  {activeBadgeTab === 'parents' && (
                    parentBadges.length > 0 ? (
                      parentBadges.slice(0, 3).map((badge, idx) => {
                        const Icon = badge.icon;
                        const nameParts = badge.badgeName.split(' ');
                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
                            <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-[14px] bg-gradient-to-br ${badge.bg} border-2 border-white shadow-sm flex items-center justify-center mb-1.5 group-hover:-translate-y-1 transition-transform`}>
                              <Icon className={`w-5 h-5 ${badge.color} ${badge.badgeName.includes('Star') ? 'fill-blue-400' : ''}`} />
                            </div>
                            <p className="font-bold text-neutral-700 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                              {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                            </p>
                            <span className={`mt-1 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border ${badge.pill}`}>
                              By {badge.sender}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Heart className="w-6 h-6 mb-1 opacity-20" />
                        <p className="text-[9px] font-medium italic">Parent appreciation badges appear here!</p>
                      </div>
                    )
                  )}

                  {/* 3. TEACHERS BADGES */}
                  {activeBadgeTab === 'teachers' && (
                    teacherBadges.length > 0 ? (
                      teacherBadges.slice(0, 3).map((badge, idx) => {
                        const Icon = badge.icon;
                        const nameParts = badge.badgeName.split(' ');
                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
                            <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-[14px] bg-gradient-to-br ${badge.bg} border-2 border-white shadow-sm flex items-center justify-center mb-1.5 group-hover:-translate-y-1 transition-transform`}>
                              <Icon className={`w-5 h-5 ${badge.color}`} />
                            </div>
                            <p className="font-bold text-neutral-700 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                              {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                            </p>
                            <span className={`mt-1 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] ${badge.pill}`}>
                              {badge.sender}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <BookOpen className="w-6 h-6 mb-1 opacity-20" />
                        <p className="text-[9px] font-medium italic">Teacher appreciation badges appear here!</p>
                      </div>
                    )
                  )}

                </div>
              </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
            {/* --- ROW 4: UPCOMING SCHEDULE (Read-Only) --- */}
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
                      const SubjectIcon = test.meta.icon;
                      const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
                      const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
                      return (
                        <div key={idx} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm bg-white">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 ${bgColors[idx % 4]} rounded-[12px] flex items-center justify-center ${iconColors[idx % 4]} shrink-0 shadow-inner`}>
                              <SubjectIcon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format || "Test"}</span></h4>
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
                      <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Shivay has no tests scheduled right now.</p>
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

            {/* Topic Garden (From Student Dashboard) */}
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

          {/* --- ROW 5: ENCOURAGEMENT & BADGES FROM LOVED ONES --- */}
        {/* --- ROW 5: ENCOURAGEMENT & BADGES FROM LOVED ONES --- */}
          <div id="encouragement-badges" className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.8s' }}>
            
            {/* Compact Header with "+ Give Badge" CTA */}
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

            {/* Horizontal Scroll Badges List (Mobile Compact) */}
            <div className="flex overflow-x-auto hide-scroll gap-3 sm:gap-4 pb-2 -mx-1 px-1 snap-x snap-mandatory">
              {lovedOneBadges.map((item) => {
                const badgeMeta = AVAILABLE_LINK_BADGES.find(b => b.id === item.badgeId) || AVAILABLE_LINK_BADGES[0];
                const BadgeIcon = badgeMeta.icon;

                return (
                  <div 
                    key={item.id} 
                    className="snap-start w-[185px] sm:w-[240px] bg-white border border-neutral-100/90 rounded-[18px] sm:rounded-[20px] p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#7C9A7B]/40 transition-all shrink-0 group"
                  >
                    {/* Top Row: Sender & Date */}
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

                    {/* Middle Row: Icon & Details */}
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

                    {/* Bottom Row: Date */}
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
                <h3 className="font-bold font-serif text-lg text-neutral-800 mb-0.5 flex items-center gap-2">Family Note Wall <Heart className="w-4 h-4 text-rose-400 fill-rose-100" /></h3>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Share love, motivation and kind words.</p>
              </div>
              
              <div className="flex overflow-x-auto hide-scroll gap-4 pb-2 items-center flex-1">
                {/* Add Note Button */}
                <button onClick={handleAddNote} className="shrink-0 w-28 h-28 sm:w-32 sm:h-32 bg-white/60 border-2 border-dashed border-neutral-300 rounded-[16px] flex flex-col items-center justify-center hover:bg-white hover:border-[#5B7B5B] hover:shadow-sm transition-all group">
                  <Plus className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] mb-1 transition-colors" />
                  <span className="text-[10px] font-bold text-neutral-500 group-hover:text-[#5B7B5B] transition-colors">Add Note</span>
                </button>

                {/* Render Notes */}
                {familyNotes.map((note) => (
                  <div key={note.id} className={`shrink-0 w-28 h-28 sm:w-32 sm:h-32 ${note.bg} p-3 shadow-md transform ${note.rotation} relative flex flex-col justify-center transition-transform hover:scale-105 hover:z-10 cursor-pointer`}>
                    <div className="w-3 h-3 rounded-full bg-red-400/50 absolute top-2 left-1/2 -translate-x-1/2 shadow-inner"></div>
                    <p className="text-[10px] sm:text-xs font-bold text-neutral-800 text-center mt-3 leading-snug">{note.text}</p>
                    <span className="absolute bottom-2 right-2 text-[8px] sm:text-[9px] font-black text-neutral-500 uppercase tracking-wide">- {note.author}</span>
                  </div>
                ))}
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
                
                {/* Modal Header */}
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

                {/* Modal Form */}
                <form onSubmit={handleGiveBadgeSubmit} className="p-4 sm:p-5 space-y-4">
                  
                  {/* Step 1: Select Badge Grid */}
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
                            className={`p-2.5 sm:p-3 rounded-[16px] border text-left flex flex-col justify-between transition-all relative ${
                              isSelected 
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

                  {/* Step 2: From Input */}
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

                  {/* Quick Pill Suggestions */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    <span className="text-[9px] text-neutral-400 font-bold mr-1">Quick Tap:</span>
                    {['Mom', 'Dad', 'Parents', 'Grandpa', 'Grandma'].map((role) => (
                      <button
                        type="button"
                        key={role}
                        onClick={() => setBadgeSender(role)}
                        className={`text-[9px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                          badgeSender === role 
                            ? 'bg-[#5B7B5B] text-white border-[#5B7B5B]' 
                            : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>

                  {/* Submit & Cancel Actions */}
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
          <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-50 p-3 sm:p-4">
            <div className="bg-[#FDFBF7] border border-white/50 rounded-[24px] max-w-lg w-full p-4 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col animate-in zoom-in-[0.98] duration-200">
              
              <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900">Your Badge Collection</h3>
                </div>
                <button onClick={() => setShowAllBadgesModal(false)} className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 font-bold">✕</button>
              </div>

              <div className="overflow-y-auto hide-scroll space-y-5 pr-1">
                
                {/* Section 1: Platform & Tests */}
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Test Performance & Activity ({earnedBadges.length})
                  </h4>
                  {earnedBadges.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {earnedBadges.map((b, i) => {
                        const ui = getDashboardBadgeUI(b.badgeName);
                        const Icon = ui.icon;
                        return (
                          <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex flex-col items-center text-center shadow-sm relative">
                            <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${ui.bg} flex items-center justify-center mb-1.5`}>
                              <Icon className={`w-5 h-5 ${ui.color}`} />
                            </div>
                            {b.count > 1 && <span className="absolute top-1.5 right-1.5 bg-neutral-900 text-white text-[8px] font-black px-1.5 rounded-full">x{b.count}</span>}
                            <p className="text-[9px] font-bold text-neutral-800 leading-tight">{b.badgeName}</p>
                          </div>
                        );
                      })}
                    </div>
                  ) : <p className="text-xs text-neutral-400 italic">No activity badges earned yet.</p>}
                </div>

                {/* Section 2: By Parents */}
                <div className="border-t border-neutral-200/50 pt-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-600 mb-2.5 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5" /> Given By Parents ({parentBadges.length})
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {parentBadges.map((b, i) => {
                      const Icon = b.icon;
                      return (
                        <div key={i} className="bg-white p-3 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-sm">
                          <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${b.bg} flex items-center justify-center shrink-0`}>
                            <Icon className={`w-5 h-5 ${b.color}`} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                            <p className="text-[9px] font-bold text-orange-600">From {b.sender} • {b.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Section 3: By Teachers */}
                <div className="border-t border-neutral-200/50 pt-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-600 mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Given By Teachers ({teacherBadges.length})
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {teacherBadges.map((b, i) => {
                      const Icon = b.icon;
                      return (
                        <div key={i} className="bg-white p-3 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-sm">
                          <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${b.bg} flex items-center justify-center shrink-0`}>
                            <Icon className={`w-5 h-5 ${b.color}`} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                            <p className="text-[9px] font-bold text-purple-600">By {b.sender} • {b.date}</p>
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
    </div>
  );
}