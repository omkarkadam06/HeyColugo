




// NEW CODE    ***********************




// import React, { useEffect, useState } from 'react';
// import { 
//   ArrowLeft, Calendar, Clock, CheckCircle2, XCircle, MinusCircle, 
//   Trophy, Target, Sparkles, TrendingUp, AlertCircle, Lightbulb, 
//   ArrowRight, Star, Leaf, Award, FileText, Zap, Brain, Compass, 
//   CalendarCheck, Shield, Sprout, Link, Book, BookOpen, Bot, 
//   ChevronDown, Rocket, Pencil, Check // 👈 Added missing icons here
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// export default function ResultPage() {
//   const navigate = useNavigate();
//   const [animate, setAnimate] = useState(false);

//   // --- DYNAMIC DATA STATES ---
//   const [history, setHistory] = useState([]);
//   const [selectedAttemptId, setSelectedAttemptId] = useState("");
//   const [resultData, setResultData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // --- BADGE DICTIONARY ---
//   const getBadgeDetails = (badgeName) => {
//     const dict = {
//       "Growing Mind": { desc: "You improved today. Every small step matters.", icon: Sprout, color: "text-green-600", bg: "bg-green-100", border: "border-green-200" },
//       "Curious Explorer": { desc: "Curiosity is where every great learner begins.", icon: Compass, color: "text-blue-500", bg: "bg-blue-100", border: "border-blue-200" },
//       "Deep Thinker": { desc: "You did not just remember the answer—you understood it.", icon: Brain, color: "text-purple-600", bg: "bg-purple-100", border: "border-purple-200" },
//       "Consistency Champion": { desc: "Progress loves consistency, not perfection.", icon: CalendarCheck, color: "text-orange-500", bg: "bg-orange-100", border: "border-orange-200" },
//       "Strong Roots": { desc: "Strong learners grow by strengthening their roots.", icon: Leaf, color: "text-emerald-600", bg: "bg-emerald-100", border: "border-emerald-200" },
//       "Purposeful Learner": { desc: "Learning with purpose always goes further.", icon: Target, color: "text-teal-600", bg: "bg-teal-100", border: "border-teal-200" },
//       "Resilient Learner": { desc: "Every setback became your next step forward.", icon: Shield, color: "text-indigo-500", bg: "bg-indigo-100", border: "border-indigo-200" },
//       "Connection Maker": { desc: "You connected ideas instead of memorizing facts.", icon: Link, color: "text-pink-600", bg: "bg-pink-100", border: "border-pink-200" },
//       "Lifelong Learner": { desc: "You're growing into a learner, not just a scorer.", icon: Book, color: "text-cyan-600", bg: "bg-cyan-100", border: "border-cyan-200" },
//       "Reflection Star": { desc: "The best learners grow by reflecting, not just finishing.", icon: Star, color: "text-amber-500", bg: "bg-amber-100", border: "border-amber-200" }
//     };
//     return dict[badgeName] || dict["Consistency Champion"]; 
//   };

//   const [companionTree, setCompanionTree] = useState(null);

//   // 2. Fetch the latest tree data when the page loads
//   useEffect(() => {
//     const fetchTreeData = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

//         const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setCompanionTree(data.companionTree);
//         }
//       } catch (error) {
//         console.error("Failed to load tree data:", error);
//       }
//     };

//     fetchTreeData();
//   }, []);

//   // 1. Fetch History on mount
//   useEffect(() => {
//     setAnimate(true);
//     const fetchHistory = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch(`${API_BASE_URL}/api/tests/history`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (response.ok) {
//           const data = await response.json();
//           setHistory(data);
//           if (data.length > 0) setSelectedAttemptId(data[0].attemptId);
//           else setLoading(false);
//         }
//       } catch (err) {
//         console.error("Error fetching history", err);
//         setLoading(false);
//       }
//     };
//     fetchHistory();
//   }, []);

//   // 2. Fetch Detailed Test Data when dropdown changes
//   useEffect(() => {
//     if (!selectedAttemptId) return;
//     const fetchResultDetails = async () => {
//       setLoading(true);
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch(`${API_BASE_URL}/api/tests/result/${selectedAttemptId}`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (response.ok) {
//           const data = await response.json();
//           setResultData(data);
//         }
//       } catch (err) {
//         console.error("Error fetching details", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchResultDetails();
//   }, [selectedAttemptId]);

//   // Loading/Empty States
//   if (loading && !resultData) return <div className="flex-1 h-screen flex flex-col items-center justify-center bg-[#FDFBF7]"><div className="w-10 h-10 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-4"></div><p className="font-semibold text-neutral-500">Loading your results...</p></div>;
//   if (!loading && history.length === 0) return <div className="flex-1 h-screen flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center"><Leaf className="w-16 h-16 text-[#7C9A7B] opacity-50 mb-4"/><h2 className="text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-2">No Tests Completed Yet</h2><p className="text-neutral-500 text-sm mb-6 max-w-sm">It looks like you haven't completed any tests. Start your journey today!</p><button onClick={() => navigate('/dashboard')} className="bg-[#5B7B5B] text-white px-8 py-3 rounded-2xl font-bold shadow-md hover:-translate-y-1 transition-transform">Go to Dashboard</button></div>;
//   if (!resultData) return null;

//   // --- DYNAMIC MATH ---
//   const score = resultData.overallScore || 0;
//   const totalScore = resultData.totalMarks || 1;
//   const percentage = ((score / totalScore) * 100).toFixed(1);
//   const fakePercentile = Math.max(30, Math.round(percentage * 0.85));

//   const performanceData = Object.keys(resultData.chapterPerformance || {}).map(chapter => {
//     const stats = resultData.chapterPerformance[chapter];
//     const acc = stats.totalMarks > 0 ? Math.round((stats.securedMarks / stats.totalMarks) * 100) : 0;

//     let status = 'Needs Care'; let color = 'bg-orange-500';
//     if (acc >= 75) { status = 'Strong'; color = 'bg-[#5B7B5B]'; }
//     else if (acc >= 50) { status = 'Good'; color = 'bg-[#7C9A7B]'; }
//     else if (acc >= 40) { status = 'Average'; color = 'bg-amber-400'; }

//     return { chapter: chapter.substring(0, 30), marks: `${stats.securedMarks} / ${stats.totalMarks}`, accuracy: acc, status, color };
//   });

//   // --- DYNAMIC TREE GROWTH LOGIC ---
//   const getTreeGrowth = () => {
//     if (!companionTree || !companionTree.allStages) return null;

//     const xpGoals = [0, 50, 150, 300, 500, 800, 1200, 1700, 2500, 4000];
//     const afterXP = companionTree.totalXP;
//     const beforeXP = Math.max(0, afterXP - 10); 

//     const calculateLevel = (xp) => {
//       let level = 1;
//       for (let i = 0; i < xpGoals.length; i++) {
//         if (xp >= xpGoals[i]) level = i + 1;
//         else break;
//       }
//       return Math.min(level, companionTree.maxLevel);
//     };

//     const beforeLevel = calculateLevel(beforeXP);
//     const currentLevel = calculateLevel(afterXP);
//     const didLevelUp = currentLevel > beforeLevel;

//     const isMaxLevel = currentLevel >= companionTree.maxLevel;
//     const nextLevel = isMaxLevel ? currentLevel : currentLevel + 1;

//     const currentStage = companionTree.allStages[currentLevel - 1] || {};
//     const nextStage = companionTree.allStages[nextLevel - 1] || currentStage;

//     const remainingXP = companionTree.nextLevelXP !== "Max" 
//       ? companionTree.nextLevelXP - afterXP 
//       : 0;

//     return {
//       current: {
//         level: currentLevel,
//         label: currentStage.label || "Seedling",
//         img: currentStage.img || companionTree.stageImage
//       },
//       next: {
//         level: nextLevel,
//         label: nextStage.label || "Fully Grown",
//         img: nextStage.img || companionTree.stageImage
//       },
//       didLevelUp,
//       isMaxLevel,
//       xpGained: 10,
//       currentXP: afterXP,
//       nextLevelXP: companionTree.nextLevelXP,
//       remainingXP
//     };
//   };

//   const treeGrowth = getTreeGrowth();

//   return (
//     <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans">

//       {/* 🌟 PREMIUM CSS ANIMATIONS 🌟 */}
//       <style dangerouslySetInnerHTML={{__html: `
//         @keyframes slideUpFade {
//           from { opacity: 0; transform: translateY(24px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-slide-up-fade {
//           animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
//           box-shadow: 0 20px 30px -5px rgba(0, 0, 0, 0.05), 0 10px 15px -5px rgba(0, 0, 0, 0.03);
//           border: 1px solid rgba(124, 154, 123, 0.3);
//         }
//       `}} />

//       <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 pb-32">

//         {/* --- HEADER WITH DROPDOWN --- */}
//         <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-slide-up-fade">
//           <div>
//             <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-neutral-900 font-bold flex items-center gap-2 sm:gap-3 tracking-tight">
//               Great effort, Omkar! <Leaf className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-[#7C9A7B]" />
//             </h1>
//             <p className="text-xs sm:text-sm md:text-base text-neutral-500 mt-1 sm:mt-2 font-medium">
//               You showed up, you tried, you grew. That's what matters.
//             </p>
//           </div>

//           <div className="flex flex-row-reverse sm:flex-row items-center gap-3 sm:gap-4 w-full md:w-auto">
//             {/* THE MAGIC DROPDOWN */}
//             <div className="relative w-full sm:w-auto">
//               <select 
//                 value={selectedAttemptId}
//                 onChange={(e) => setSelectedAttemptId(e.target.value)}
//                 className="w-full appearance-none bg-white border border-[#7C9A7B]/40 text-[#5B7B5B] text-xs sm:text-sm font-bold rounded-2xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#7C9A7B]/20 shadow-sm cursor-pointer"
//               >
//                 {history.map((test) => (
//                   <option key={test.attemptId} value={test.attemptId}>
//                     {test.title} ({new Date(test.date).toLocaleDateString()})
//                   </option>
//                 ))}
//               </select>
//               <ChevronDown className="w-4 h-4 text-[#5B7B5B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//             </div>

//             <button 
//               onClick={() => navigate('/tests')}
//               className="hidden sm:flex shrink-0 items-center justify-center gap-2 px-5 py-3 bg-white border border-neutral-200 rounded-2xl text-xs sm:text-sm font-bold text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
//             >
//               <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Back to Tests</span>
//             </button>
//           </div>
//         </header>

//         {/* --- TEST INFO CARD --- */}
//         <div className="glass-card rounded-[32px] p-5 sm:p-6 md:p-8 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-5 sm:gap-6 relative overflow-hidden animate-slide-up-fade" style={{ animationDelay: '0.1s' }}>
//           <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#7E57C2] to-purple-300"></div>

//           <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 md:gap-10 relative z-10 w-full xl:w-auto pl-2">

//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#F4F0F9] rounded-[20px] flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/20 shrink-0 shadow-inner">
//                 <FileText className="w-6 h-6 sm:w-8 sm:h-8" />
//               </div>
//               <div>
//                 <h2 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold flex flex-wrap items-center gap-2 tracking-tight">
//                   {resultData.title} 
//                   <span className="text-[9px] sm:text-[10px] bg-neutral-100/80 border border-neutral-200 px-2 py-0.5 sm:py-1 rounded-lg text-neutral-500 font-black tracking-widest uppercase">{resultData.subject}</span>
//                 </h2>
//                 <p className="text-[11px] sm:text-xs md:text-sm text-neutral-500 mt-1 sm:mt-1.5 font-medium">Detailed Performance Analysis</p>
//               </div>
//             </div>

//             <div className="hidden md:block w-px h-12 bg-neutral-200/60"></div>

//             <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-10 w-full md:w-auto bg-neutral-50/50 sm:bg-transparent p-4 sm:p-0 rounded-2xl sm:rounded-none border border-neutral-100 sm:border-none">
//               <div>
//                 <p className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5"><Calendar className="w-3.5 h-3.5"/> Test Date</p>
//                 <p className="text-xs sm:text-sm font-bold text-neutral-900">
//                   {new Date(history.find(h => h.attemptId === selectedAttemptId)?.date || new Date()).toLocaleDateString()}
//                 </p>
//               </div>
//               <div>
//                 <p className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5"><Clock className="w-3.5 h-3.5"/> Total Questions</p>
//                 <p className="text-xs sm:text-sm font-bold text-neutral-900">{resultData.stats?.totalQuestions} Questions</p>
//               </div>
//             </div>
//           </div>

//           <div className="absolute right-0 top-0 bottom-0 w-32 sm:w-48 md:w-64 opacity-20 md:opacity-100 flex items-end justify-end pointer-events-none">
//              <img src="/assets/Caracters/ResultSeed1.webp" alt="Mascot" className="w-24 h-24 sm:w-32 sm:h-32 object-contain mr-2 sm:mr-6 mb-0 animate-float" />
//           </div>
//         </div>

//         {/* --- GROWTH TREE CARD --- */}
//       {treeGrowth && (
//         <div 
//           className="glass-card rounded-[32px] p-5 sm:p-6 md:p-8 animate-slide-up-fade relative overflow-hidden" 
//           style={{ animationDelay: '0.2s' }}
//         >
//           {/* Subtle glowing ambient background */}
//           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"></div>
//           <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-100/30 rounded-full mix-blend-multiply filter blur-3xl opacity-40 pointer-events-none"></div>

//           {/* Section Header */}
//           <div className="relative z-10 mb-5 sm:mb-8">
//             <h3 className="font-serif text-[#5B7B5B] font-bold text-lg sm:text-xl md:text-2xl mb-1 flex items-center gap-2 tracking-tight">
//               Your Growth Tree <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C9A7B]" />
//             </h3>
//             <p className="text-xs sm:text-sm text-neutral-500 font-medium">
//               Every test adds a new leaf to your journey.
//             </p>
//           </div>

//           {/* 🌟 MAIN TREES CONTAINER: 2-Columns on Mobile, 3-Columns with progress in middle on LG+ 🌟 */}
//           <div className="grid grid-cols-2 lg:grid-cols-[300px_1fr_260px] items-center justify-items-center gap-3 sm:gap-6 lg:gap-8 relative z-10">

//             {/* 1. CURRENT STATUS CARD */}
//             <div className="flex flex-col items-center p-4 sm:p-6 bg-white/90 backdrop-blur-md border-2 border-[#5B7B5B]/20 rounded-[28px] w-full relative shadow-[0_8px_30px_rgba(91,123,91,0.08)] transform hover:-translate-y-1.5 transition-all duration-500 group">
//               {treeGrowth.didLevelUp && (
//                 <Sparkles className="absolute top-3 right-3 sm:top-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 text-amber-500 animate-pulse" />
//               )}

//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2 sm:mb-4">
//                 Current Status
//               </p>

//               {/* Tree Image & Ground Pedestal */}
//               <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 mb-3 sm:mb-5">
//                 <div className="absolute bottom-1 w-full h-3 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[3px]"></div>
//                 <img 
//                   src={treeGrowth.current.img} 
//                   alt={`Level ${treeGrowth.current.level}`} 
//                   className="w-full h-full object-contain drop-shadow-xl relative z-10 group-hover:scale-110 transition-transform duration-500 origin-bottom" 
//                 />
//               </div>

//               {/* Level & Label Footer */}
//               <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-auto border-t border-neutral-100 pt-3 gap-1 sm:gap-0">
//                 <span className="text-sm sm:text-base md:text-lg font-black text-[#5B7B5B]">
//                   Level {treeGrowth.current.level}
//                 </span>
//                 <span className="text-[9px] sm:text-[10px] font-bold text-[#5B7B5B] uppercase tracking-wider bg-[#F0F5F0] px-2.5 py-1 rounded-xl shadow-inner border border-[#5B7B5B]/10">
//                   {treeGrowth.current.label}
//                 </span>
//               </div>
//             </div>

//             {/* 2. MIDDLE PROGRESSION MATH (Moves below trees on mobile, sits between on Desktop) */}
//             <div className="col-span-2 lg:col-span-1 flex flex-col items-center justify-center py-2 sm:py-4 w-full order-last lg:order-none mt-2 lg:mt-0">
//               <span className="text-sm sm:text-base font-black text-white bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] px-5 sm:px-6 py-1.5 sm:py-2 rounded-full mb-2 sm:mb-4 shadow-[0_4px_15px_rgba(91,123,91,0.3)] border border-[#5B7B5B] animate-bounce">
//                 +{treeGrowth.xpGained} XP
//               </span>

//               {/* Responsive Arrow & Dividers */}
//               <div className="flex items-center gap-2 sm:gap-3 text-[#7C9A7B]">
//                 <div className="h-1 w-10 sm:w-16 bg-mist-green/40 rounded-full"></div>
//                 <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6  " />
//                 <div className="h-1 w-10 sm:w-16 bg-mist-green/40 rounded-full"></div>
//               </div>

//               {!treeGrowth.isMaxLevel ? (
//                 <div className="mt-3 sm:mt-4 flex flex-col items-center">
//                   <p className="text-[10px] sm:text-xs font-bold text-[#5B7B5B] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-xl border border-mist-green/40 shadow-sm mb-1">
//                     {treeGrowth.currentXP} / {treeGrowth.nextLevelXP} XP
//                   </p>
//                   <p className="text-[9px] sm:text-[10px] text-neutral-400 font-black uppercase tracking-widest text-center">
//                     {treeGrowth.remainingXP} XP to Level {treeGrowth.next.level}
//                   </p>
//                 </div>
//               ) : (
//                 <div className="mt-3 sm:mt-4 flex flex-col items-center">
//                   <p className="text-[10px] text-amber-600 font-black uppercase tracking-widest text-center bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-xl shadow-sm">
//                     Max Level Reached!
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* 3. NEXT STATUS CARD */}
//             <div className="flex flex-col items-center p-4 sm:p-6 bg-white/50 backdrop-blur-sm border-2 border-dashed border-neutral-200/80 rounded-[28px] w-full relative opacity-90 hover:opacity-100 transition-opacity duration-300">
//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2 sm:mb-4">
//                 {treeGrowth.isMaxLevel ? "Final Form" : "Next Evolution"}
//               </p>

//               {/* Tree Image */}
//               <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-3 sm:mb-5">
//                 <img 
//                   src={treeGrowth.next.img} 
//                   alt={`Level ${treeGrowth.next.level}`} 
//                   className={`w-full h-full object-contain drop-shadow-md transition-all duration-500 ${!treeGrowth.isMaxLevel ? 'opacity-50 grayscale-[40%]' : ''}`} 
//                 />
//               </div>

//               {/* Level & Label Footer */}
//               <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-auto border-t border-neutral-200/50 pt-3 gap-1 sm:gap-0">
//                 <span className="text-xs sm:text-sm font-bold text-neutral-400">
//                   Level {treeGrowth.next.level}
//                 </span>
//                 <span className="text-[9px] sm:text-[10px] font-bold text-neutral-400 uppercase bg-neutral-100/80 px-2.5 py-1 rounded-lg">
//                   {treeGrowth.next.label}
//                 </span>
//               </div>
//             </div>

//           </div>

//           {/* Dynamic Unlock / Progress Banner */}
//           <div className="mt-6 sm:mt-10 w-full max-w-xl mx-auto bg-gradient-to-r from-amber-50/90 to-orange-50/90 backdrop-blur-md border border-amber-200/60 rounded-[24px] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-5 shadow-inner relative z-10 overflow-hidden">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm">
//               {treeGrowth.didLevelUp ? (
//                 <Star className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 fill-amber-500 animate-pulse" />
//               ) : (
//                 <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
//               )}
//             </div>

//             <div className="flex-1">
//               <h4 className="font-bold text-neutral-900 mb-0.5 sm:mb-1 text-xs sm:text-base tracking-tight">
//                 {treeGrowth.didLevelUp ? "New leaf unlocked!" : `+${treeGrowth.xpGained} XP Gained!`}
//               </h4>
//               <p className="text-[10px] sm:text-xs text-neutral-600 font-medium leading-relaxed">
//                 {treeGrowth.didLevelUp 
//                   ? "Your consistency has helped your tree grow to the next level. Keep it up!" 
//                   : "You are making steady progress. Keep watering your tree with more tests!"}
//               </p>
//             </div>

//             <Sparkles className="absolute -right-2 -bottom-2 sm:-right-4 sm:-bottom-4 w-16 h-16 sm:w-24 sm:h-24 text-amber-400 opacity-10 pointer-events-none rotate-12" />
//           </div>
//         </div>
//       )}

//         {/* --- SCORE DASHBOARD --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

//           {/* Circular Score */}
//           <div className="animate-slide-up-fade lg:col-span-4 xl:col-span-3 glass-card rounded-[32px] p-6 md:p-8 flex flex-col items-center justify-center" style={{ animationDelay: '0.3s' }}>
//             <p className="text-xs sm:text-sm font-black text-neutral-400 uppercase tracking-widest w-full text-center sm:text-left mb-6 sm:mb-8">Overall Score</p>

//             <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center mb-6 sm:mb-8">
//               <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
//                 <circle cx="50" cy="50" r="42" fill="none" stroke="#F0F5F0" strokeWidth="8" />
//                 <circle 
//                   cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGradient)" strokeWidth="8" strokeLinecap="round"
//                   strokeDasharray={`${2 * Math.PI * 42}`} 
//                   strokeDashoffset={animate ? `${2 * Math.PI * 42 * (1 - score/totalScore)}` : `${2 * Math.PI * 42}`}
//                   className="transition-all duration-1500 ease-out"
//                 />
//                 <defs>
//                   <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                     <stop offset="0%" stopColor="#7C9A7B" />
//                     <stop offset="100%" stopColor="#5B7B5B" />
//                   </linearGradient>
//                 </defs>
//               </svg>
//               <div className="absolute flex flex-col items-center justify-center bg-white w-28 h-28 sm:w-32 sm:h-32 rounded-full shadow-inner">
//                 <span className="text-4xl sm:text-5xl font-serif font-bold text-neutral-900 tracking-tight">{score}</span>
//                 <span className="text-[10px] sm:text-xs font-black text-neutral-400 uppercase tracking-widest border-t border-neutral-100 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">/ {totalScore}</span>
//               </div>
//             </div>

//             <div className="text-center w-full bg-neutral-50/50 p-4 rounded-[20px] border border-neutral-100">
//               <h3 className="text-xl sm:text-2xl font-bold text-[#5B7B5B] mb-1">{percentage}% Good job!</h3>
//               <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">You scored better than <span className="font-bold text-neutral-700">{fakePercentile}%</span> of students.</p>
//             </div>
//           </div>

//           {/* Meaning & Stats */}
//           <div className="animate-slide-up-fade lg:col-span-8 xl:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6" style={{ animationDelay: '0.4s' }}>

//             {/* Mascot Meaning */}
//             <div className="bg-gradient-to-br from-[#FFF9F5] to-orange-50 rounded-[32px] p-6 border border-orange-100 flex flex-col items-center text-center relative shadow-sm hover:shadow-md transition-shadow group">
//               <Sparkles className="absolute top-5 right-5 w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
//               <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2 text-sm sm:text-base tracking-tight"><Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500"/> What this score means</h4>
//               <p className="text-[11px] sm:text-xs text-neutral-600 font-medium leading-relaxed mb-4 sm:mb-6 px-2">
//                 {percentage >= 80 ? "You're understanding the concepts beautifully. Excellent work!" : "Every expert was a beginner. Review your weak areas and try again!"}
//               </p>
//               <img src="/assets/Caracters/ResultSeed2.webp" alt="Happy Mascot" className="w-28 h-28 sm:w-36 sm:h-36 object-contain mt-auto group-hover:-translate-y-2 transition-transform duration-500 drop-shadow-lg" />
//             </div>

//             {/* Quick Stats Grid */}
//             <div className="glass-card rounded-[32px] p-5 sm:p-8 flex flex-col justify-center">
//               <div className="space-y-4 sm:space-y-5">
//                 <div className="flex items-center justify-between border-b border-neutral-100 pb-3 sm:pb-4 group">
//                   <span className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black text-neutral-400 uppercase tracking-widest"><div className="p-1.5 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors"><FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500"/></div> Total Qs</span>
//                   <span className="text-sm sm:text-base font-bold text-neutral-900 bg-neutral-50 px-3 py-1 rounded-lg">{resultData.stats?.totalQuestions}</span>
//                 </div>
//                 <div className="flex items-center justify-between border-b border-neutral-100 pb-3 sm:pb-4 group">
//                   <span className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black text-neutral-400 uppercase tracking-widest"><div className="p-1.5 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors"><Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500"/></div> Attempted</span>
//                   <span className="text-sm sm:text-base font-bold text-neutral-900 bg-neutral-50 px-3 py-1 rounded-lg">{resultData.stats?.attempted}</span>
//                 </div>
//                 <div className="flex items-center justify-between border-b border-neutral-100 pb-3 sm:pb-4 group">
//                   <span className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black text-emerald-600 uppercase tracking-widest"><div className="p-1.5 bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600"/></div> Correct</span>
//                   <span className="text-sm sm:text-base font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">{resultData.stats?.correct}</span>
//                 </div>
//                 <div className="flex items-center justify-between border-b border-neutral-100 pb-3 sm:pb-4 group">
//                   <span className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black text-rose-500 uppercase tracking-widest"><div className="p-1.5 bg-rose-50 rounded-lg group-hover:bg-rose-100 transition-colors"><XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500"/></div> Incorrect</span>
//                   <span className="text-sm sm:text-base font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">{resultData.stats?.incorrect}</span>
//                 </div>
//                 <div className="flex items-center justify-between group">
//                   <span className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black text-amber-500 uppercase tracking-widest"><div className="p-1.5 bg-amber-50 rounded-lg group-hover:bg-amber-100 transition-colors"><MinusCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500"/></div> Unattempted</span>
//                   <span className="text-sm sm:text-base font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">{resultData.stats?.unattempted}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Percentile Graph */}
//             <div className="glass-card rounded-[32px] p-6 sm:p-8 flex flex-col justify-between">
//               <div>
//                 <p className="text-[10px] sm:text-xs font-black text-neutral-400 uppercase tracking-widest w-full text-center mb-2">Your Percentile</p>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <span className="text-4xl sm:text-5xl font-serif font-bold text-[#5B7B5B] tracking-tight">{fakePercentile}<span className="text-lg sm:text-xl text-[#7C9A7B]">th</span></span>
//                 </div>
//               </div>

//               <div className="flex-1 flex items-end justify-center gap-1.5 sm:gap-2 mb-4 px-2 sm:px-4">
//                 {[30, 45, 50, 65, 80, 95, 100, 85, 60, 40].map((h, i) => (
//                   <div key={i} className="w-full relative flex flex-col items-center justify-end h-24 sm:h-32 group cursor-pointer">
//                     {i === 7 && <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 mb-1.5 absolute -top-6 sm:-top-8 animate-bounce drop-shadow-md" fill="currentColor" />}
//                     <div 
//                       className={`w-full rounded-t-md transition-all duration-1000 delay-300 ${i === 7 ? 'bg-gradient-to-t from-[#5B7B5B] to-[#7C9A7B] shadow-sm' : 'bg-neutral-100 group-hover:bg-neutral-200'}`}
//                       style={{ height: animate ? `${h}%` : '0%' }}
//                     ></div>
//                   </div>
//                 ))}
//               </div>
//               <p className="text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider text-center bg-neutral-50 border border-neutral-100 p-2.5 sm:p-3 rounded-xl shadow-inner leading-relaxed">
//                 Better than <span className="text-[#5B7B5B] text-xs font-black">{fakePercentile}%</span> of students.
//               </p>
//             </div>

//           </div>
//         </div>

//         {/* --- PERFORMANCE & BADGES --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

//           {/* Performance Table */}
//           <div className="animate-slide-up-fade lg:col-span-7 glass-card rounded-[32px] p-5 sm:p-6 md:p-8 flex flex-col" style={{ animationDelay: '0.5s' }}>
//             <div className="flex items-center justify-between mb-4 sm:mb-6">
//               <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl tracking-tight">Performance by Chapter</h3>
//               <button className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] bg-[#F0F5F0] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:bg-[#E2EBE2] transition-colors shadow-sm">View All</button>
//             </div>

//             <div className="overflow-x-auto hide-scroll rounded-[20px] border border-neutral-100 bg-white">
//               <table className="w-full text-left min-w-[500px]">
//                 <thead className="bg-neutral-50/80 border-b border-neutral-100">
//                   <tr className="text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black">
//                     <th className="py-4 px-4 sm:px-6 w-1/2 rounded-tl-[20px]">Chapter</th>
//                     <th className="py-4 px-4 text-center">Marks</th>
//                     <th className="py-4 px-4 text-center">Accuracy</th>
//                     <th className="py-4 px-4 sm:px-6 rounded-tr-[20px]">Performance</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-neutral-50/50">
//                   {performanceData.length === 0 ? (
//                     <tr><td colSpan="4" className="text-center py-8 text-xs sm:text-sm text-neutral-500 font-medium italic">No chapter data available.</td></tr>
//                   ) : performanceData.map((item, index) => (
//                     <tr key={index} className="group hover:bg-neutral-50/80 transition-colors">
//                       <td className="py-4 sm:py-5 px-4 sm:px-6">
//                         <div className="flex items-center gap-3 sm:gap-4">
//                           <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${item.color} shadow-sm shrink-0 group-hover:scale-125 transition-transform`}></div>
//                           <span className="text-xs sm:text-sm font-bold text-neutral-800 leading-snug">{item.chapter}</span>
//                         </div>
//                       </td>
//                       <td className="py-4 sm:py-5 px-4 text-center text-xs sm:text-sm font-bold text-neutral-600 bg-neutral-50/30 group-hover:bg-transparent transition-colors">{item.marks}</td>
//                       <td className="py-4 sm:py-5 px-4 text-center text-xs sm:text-sm font-bold text-neutral-600">{item.accuracy}%</td>
//                       <td className="py-4 sm:py-5 px-4 sm:px-6">
//                         <div className="flex flex-col gap-1.5">
//                           <div className="w-full sm:w-24 bg-neutral-100 rounded-full h-1.5 overflow-hidden shadow-inner">
//                             <div className={`${item.color} h-full rounded-full transition-all duration-1000 delay-700`} style={{ width: animate ? `${item.accuracy}%` : '0%' }}></div>
//                           </div>
//                           <span className={`text-[8px] sm:text-[9px] font-black uppercase tracking-widest ${item.color.replace('bg-', 'text-')}`}>{item.status}</span>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Badges & Tiny Wins */}
//           <div className="animate-slide-up-fade lg:col-span-5 glass-card rounded-[32px] p-5 sm:p-6 md:p-8 flex flex-col" style={{ animationDelay: '0.6s' }}>
//             <div className="flex items-center justify-between mb-5 sm:mb-6">
//               <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl tracking-tight">Badges Earned</h3>
//               <button className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] bg-[#F0F5F0] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:bg-[#E2EBE2] transition-colors shadow-sm">See All</button>
//             </div>

//             {/* DYNAMIC BADGE GRID */}
//             <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8">
//               {(resultData?.earnedBadges || []).slice(0, 3).map((badgeName, idx) => {
//                 const details = getBadgeDetails(badgeName);
//                 const Icon = details.icon;

//                 return (
//                   <div key={idx} className={`bg-white border ${details.border} rounded-[20px] p-3 sm:p-4 flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-default`}>
//                     <div className={`w-10 h-10 sm:w-12 sm:h-12 ${details.bg} rounded-[14px] flex items-center justify-center ${details.color} mb-2.5 sm:mb-3 shadow-inner`}>
//                       <Icon className="w-5 h-5 sm:w-6 sm:h-6"/>
//                     </div>
//                     <h4 className="text-[9px] sm:text-[10px] font-black text-neutral-800 uppercase tracking-widest leading-tight mb-1">{badgeName}</h4>
//                     {/* Hidden on very small mobile to save space, visible on sm+ */}
//                     <p className="text-[8px] sm:text-[9px] text-neutral-500 font-medium leading-relaxed hidden sm:block">{details.desc}</p>
//                   </div>
//                 );
//               })}

//               {/* Fallback if no badges exist yet */}
//               {(!resultData?.earnedBadges || resultData?.earnedBadges?.length === 0) && (
//                 <div className="col-span-3 text-center py-6 sm:py-8 text-xs sm:text-sm text-neutral-400 font-medium bg-neutral-50/50 rounded-[24px] border border-dashed border-neutral-200">
//                   <Trophy className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-neutral-300" />
//                   Complete this test to earn your first badges!
//                 </div>
//               )}
//             </div>

//             {/* DYNAMIC TINY WINS */}
//             <div className="bg-gradient-to-br from-[#F0F5F0] to-emerald-50 rounded-[24px] p-5 sm:p-6 border border-[#5B7B5B]/20 relative flex-1 overflow-hidden shadow-inner">
//               <h4 className="font-bold text-[#5B7B5B] flex items-center gap-2 mb-4 sm:mb-5 text-sm sm:text-base tracking-tight"><Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500"/> Tiny Wins Today!</h4>
//               <ul className="space-y-3 sm:space-y-4 z-10 relative">
//                 <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-700 bg-white/60 p-2 sm:p-2.5 rounded-[12px] border border-white">
//                   <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B7B5B] shrink-0 mt-0.5"/> 
//                   <span className="leading-snug">Attempted <span className="font-bold text-neutral-900">{Math.round(((resultData?.stats?.attempted || 0) / (resultData?.stats?.totalQuestions || 1)) * 100)}%</span> of the questions</span>
//                 </li>
//                 <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-700 bg-white/60 p-2 sm:p-2.5 rounded-[12px] border border-white">
//                   <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B7B5B] shrink-0 mt-0.5"/> 
//                   <span className="leading-snug">{resultData?.checkMode === 'ai' ? "Submitted for AI evaluation successfully" : "Managed your time effectively"}</span>
//                 </li>
//                 <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-700 bg-white/60 p-2 sm:p-2.5 rounded-[12px] border border-white">
//                   <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B7B5B] shrink-0 mt-0.5"/> 
//                   <span className="leading-snug">Earned <span className="font-bold text-amber-600">+10 XP</span> for your Growth Tree!</span>
//                 </li>
//               </ul>
//               <img src="/assets/Caracters/ResultSeed3.webp" alt="Mascot" className="absolute -bottom-4 -right-4 w-32 h-32 sm:w-40 sm:h-40 object-contain opacity-40 mix-blend-multiply pointer-events-none" />
//             </div>
//           </div>
//         </div>

//         {/* --- STRENGTHS & GUIDANCE --- */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>

//           {/* Strengths */}
//           <div className="glass-card rounded-[32px] p-6 md:p-8 flex flex-col relative overflow-hidden group">
//             <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl mb-6 flex items-center gap-2.5 tracking-tight">Your Strengths <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500"/></h3>
//             <ul className="space-y-4 sm:space-y-5 relative z-10 flex-1 bg-white/50 p-4 sm:p-5 rounded-[20px] border border-neutral-100">
//               {resultData.strengths?.length > 0 ? resultData.strengths.map((str, idx) => (
//                 <li key={idx} className="flex items-start gap-3 sm:gap-3.5">
//                   <div className="bg-emerald-100 p-1.5 rounded-full text-emerald-600 shrink-0 shadow-inner"><CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5"/></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">Good conceptual clarity in <span className="font-bold text-neutral-900">{str}</span>.</p>
//                 </li>
//               )) : (
//                 <div className="flex flex-col items-center justify-center py-6 opacity-60">
//                    <Target className="w-8 h-8 text-green-400 mb-2" />
//                    <p className="text-xs sm:text-sm font-medium text-500 italic text-center">Keep practicing to build your core strengths!</p>
//                 </div>
//               )}
//             </ul>
//             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -z-10 group-hover:bg-emerald-100 transition-colors duration-500"></div>
//             <img src="/assets/Caracters/ResultSeed4.webp" alt="Strong Mascot" className="w-28 h-28 sm:w-32 sm:h-32 object-contain self-center mt-6 sm:mt-8 group-hover:-translate-y-2 transition-transform duration-500 drop-shadow-md relative z-10" />
//           </div>

//           {/* Areas to Care For */}
//           <div className="glass-card rounded-[32px] p-6 md:p-8 flex flex-col relative overflow-hidden group">
//             <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl mb-6 flex items-center gap-2.5 tracking-tight">Areas to Care For <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500"/></h3>
//             <ul className="space-y-4 sm:space-y-5 relative z-10 flex-1 bg-white/50 p-4 sm:p-5 rounded-[20px] border border-neutral-100">
//               {resultData.areasToCareFor?.length > 0 ? resultData.areasToCareFor.map((area, idx) => (
//                 <li key={idx} className="flex items-start gap-3 sm:gap-3.5">
//                   <div className="bg-orange-100 p-1.5 rounded-full text-orange-500 shrink-0 shadow-inner"><MinusCircle className="w-4 h-4 sm:w-4.5 sm:h-4.5"/></div>
//                   <p className="text-xs sm:text-sm font-medium text-neutral-600 leading-relaxed">Work on <span className="font-bold text-neutral-900">{area}</span> concepts.</p>
//                 </li>
//               )) : (
//                 <div className="flex flex-col items-center justify-center py-6 opacity-60">
//                    <Sparkles className="w-8 h-8 text-neutral-400 mb-2" />
//                    <p className="text-xs sm:text-sm font-medium text-neutral-500 italic text-center">No major weak areas detected. Excellent work!</p>
//                 </div>
//               )}
//             </ul>
//             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-50 rounded-full blur-2xl -z-10 group-hover:bg-orange-100 transition-colors duration-500"></div>
//             <img src="/assets/Caracters/ResultSeed5.webp" alt="Study Mascot" className="w-28 h-28 sm:w-32 sm:h-32 object-contain self-center mt-6 sm:mt-8 group-hover:-translate-y-2 transition-transform duration-500 drop-shadow-md relative z-10" />
//           </div>

//           {/* Guidance */}
//           <div className="bg-gradient-to-br from-[#F4F0F9] to-white border border-[#7E57C2]/20 rounded-[32px] p-6 md:p-8 flex flex-col shadow-sm relative group">
//             <h3 className="font-serif text-[#7E57C2] font-bold text-lg sm:text-xl mb-6 flex items-center gap-2.5 tracking-tight">HeyColugo Guidance <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6"/></h3>
//             <ul className="space-y-4 sm:space-y-5 relative z-10 flex-1 bg-white/60 backdrop-blur-sm p-4 sm:p-5 rounded-[20px] border border-white">
//               <li className="flex items-start gap-3 sm:gap-3.5">
//                 <div className="bg-purple-100 p-1.5 rounded-[10px] text-purple-600 shrink-0"><Zap className="w-4 h-4 sm:w-4.5 sm:h-4.5"/></div>
//                 <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed">Review your weak topics using notes & videos.</p>
//               </li>
//               <li className="flex items-start gap-3 sm:gap-3.5">
//                 <div className="bg-purple-100 p-1.5 rounded-[10px] text-purple-600 shrink-0"><Brain className="w-4 h-4 sm:w-4.5 sm:h-4.5"/></div>
//                 <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed">Solve more assertion-reason and application-based questions.</p>
//               </li>
//               <li className="flex items-start gap-3 sm:gap-3.5">
//                 <div className="bg-purple-100 p-1.5 rounded-[10px] text-purple-600 shrink-0"><TrendingUp className="w-4 h-4 sm:w-4.5 sm:h-4.5"/></div>
//                 <p className="text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed">Take another test in 2-3 days to track your improvement.</p>
//               </li>
//             </ul>
//             <div className="mt-6 sm:mt-8 bg-purple-50/50 rounded-2xl p-4 sm:p-5 border border-purple-100/50 group-hover:bg-purple-50 transition-colors">
//               <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#7E57C2] mb-1.5">Remember:</p>
//               <p className="text-xs sm:text-sm text-neutral-700 font-bold leading-relaxed">Small consistent steps today lead to big results tomorrow. <Sprout className="w-4 h-4 inline text-[#7E57C2]"/></p>
//             </div>
//           </div>
//         </div>

//         {/* --- AI EVALUATION SUMMARY --- */}
//         {resultData?.checkMode === 'ai' && resultData?.overallAiFeedback && (
//           <div className="animate-slide-up-fade bg-gradient-to-br from-[#F4F0F9] to-white rounded-[32px] p-6 md:p-8 lg:p-10 border border-purple-200/60 shadow-[0_8px_30px_rgba(147,51,234,0.06)] flex flex-col relative overflow-hidden group" style={{ animationDelay: '0.8s' }}>
//             <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none group-hover:opacity-70 transition-opacity duration-700"></div>

//             <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-6 relative z-10">
//               <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-[20px] flex items-center justify-center text-purple-600 shadow-sm border border-purple-100 group-hover:scale-110 transition-transform duration-500">
//                 <Brain className="w-6 h-6 sm:w-7 sm:h-7" />
//               </div>
//               <div>
//                 <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl md:text-2xl leading-tight tracking-tight">AI Expert Notes</h3>
//                 <p className="text-[9px] sm:text-[10px] font-black text-purple-500 uppercase tracking-widest mt-0.5 sm:mt-1">Personalized Feedback</p>
//               </div>
//             </div>

//             <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 sm:p-6 md:p-8 border border-purple-100/50 shadow-inner relative z-10 group-hover:shadow-sm transition-shadow duration-500">
//               <p className="text-sm sm:text-base text-neutral-700 leading-loose font-medium italic">
//                 "{resultData.overallAiFeedback}"
//               </p>
//             </div>
//           </div>
//         )}

//         {/* --- WHAT'S NEXT FOR YOU? --- */}
//         <div className="animate-slide-up-fade" style={{ animationDelay: '0.9s' }}>
//           <h3 className="font-serif text-neutral-900 font-bold text-xl sm:text-2xl md:text-3xl mb-1.5 sm:mb-2 flex items-center gap-2.5 tracking-tight">What's Next for You? <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" /></h3>
//           <p className="text-xs sm:text-sm text-neutral-500 mb-6 sm:mb-8 font-medium">Personalized next steps to help you grow further.</p>

//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">

//             {/* Card 1 */}
//             <button className="glass-card rounded-[24px] p-5 sm:p-6 text-left flex flex-col group relative overflow-hidden">
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-300 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
//                 <div className="w-12 h-12 bg-orange-50 rounded-[16px] flex items-center justify-center text-orange-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-400 shadow-inner"><BookOpen className="w-6 h-6"/></div>
//                 <span className="text-[9px] sm:text-[10px] font-black text-orange-600 bg-orange-100 px-2.5 py-1 rounded-[8px] uppercase tracking-widest shadow-sm">Priority</span>
//               </div>
//               <h4 className="font-bold text-neutral-900 mb-1.5 sm:mb-2 text-sm sm:text-base leading-tight">Revise Weak Topics</h4>
//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-3">Focus: Friction</p>
//               <p className="text-[11px] sm:text-xs text-neutral-500 font-medium leading-relaxed flex-1">Quick revision with notes, key formulas & concept videos.</p>
//               <div className="flex items-center justify-between w-full mt-5 pt-4 border-t border-neutral-100">
//                 <span className="text-[10px] sm:text-[11px] font-bold text-neutral-400 bg-neutral-50 px-2.5 py-1.5 rounded-lg"><Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1.5 -mt-0.5"/> 15-20 min</span>
//                 <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
//                    <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </div>
//             </button>

//             {/* Card 2 */}
//             <button className="glass-card rounded-[24px] p-5 sm:p-6 text-left flex flex-col group relative overflow-hidden">
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
//                 <div className="w-12 h-12 bg-[#F0F5F0] rounded-[16px] flex items-center justify-center text-[#5B7B5B] group-hover:scale-110 group-hover:rotate-3 transition-all duration-400 shadow-inner"><Target className="w-6 h-6"/></div>
//                 <span className="text-[9px] sm:text-[10px] font-black text-[#5B7B5B] bg-[#E2EBE2] px-2.5 py-1 rounded-[8px] uppercase tracking-widest shadow-sm"><Leaf className="w-3 h-3 inline"/></span>
//               </div>
//               <h4 className="font-bold text-neutral-900 mb-1.5 sm:mb-2 text-sm sm:text-base leading-tight">Practice More</h4>
//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-3">Long & Tricky Qs</p>
//               <p className="text-[11px] sm:text-xs text-neutral-500 font-medium leading-relaxed flex-1">Solve long answer questions & numericals to build confidence.</p>
//               <div className="flex items-center justify-between w-full mt-5 pt-4 border-t border-neutral-100">
//                 <span className="text-[10px] sm:text-[11px] font-bold text-neutral-400 bg-neutral-50 px-2.5 py-1.5 rounded-lg"><Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1.5 -mt-0.5"/> 25-30 min</span>
//                 <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-[#F0F5F0] transition-colors">
//                   <ArrowRight className="w-4 h-4 text-[#5B7B5B] group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </div>
//             </button>

//             {/* Card 3 */}
//             <button 
//               onClick={() => navigate('/tests')}
//               className="glass-card rounded-[24px] p-5 sm:p-6 text-left flex flex-col group relative overflow-hidden"
//             >
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#7E57C2] to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
//                 <div className="w-12 h-12 bg-[#F4F0F9] rounded-[16px] flex items-center justify-center text-[#7E57C2] group-hover:scale-110 group-hover:rotate-3 transition-all duration-400 shadow-inner"><FileText className="w-6 h-6"/></div>
//                 <span className="text-[9px] sm:text-[10px] font-black text-[#7E57C2] bg-[#EDE7F6] px-2.5 py-1 rounded-[8px] uppercase tracking-widest shadow-sm">Smart Step</span>
//               </div>
//               <h4 className="font-bold text-neutral-900 mb-1.5 sm:mb-2 text-sm sm:text-base leading-tight">Take Improvement Test</h4>
//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-3">Test again</p>
//               <p className="text-[11px] sm:text-xs text-neutral-500 font-medium leading-relaxed flex-1">AI generated test focused specifically on your weak areas.</p>
//               <div className="flex items-center justify-between w-full mt-5 pt-4 border-t border-neutral-100">
//                 <span className="text-[10px] sm:text-[11px] font-bold text-neutral-400 bg-neutral-50 px-2.5 py-1.5 rounded-lg"><Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1.5 -mt-0.5"/> 45-60 min</span>
//                 <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-[#F4F0F9] transition-colors">
//                   <ArrowRight className="w-4 h-4 text-[#7E57C2] group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </div>
//             </button>

//             {/* Card 4 */}
//             <button className="glass-card rounded-[24px] p-5 sm:p-6 text-left flex flex-col group relative overflow-hidden">
//               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <div className="flex items-center justify-between w-full mb-4 sm:mb-5">
//                 <div className="w-12 h-12 bg-blue-50 rounded-[16px] flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-400 shadow-inner"><Bot className="w-6 h-6"/></div>
//                 <span className="text-[9px] sm:text-[10px] font-black text-blue-600 bg-blue-100 px-2.5 py-1 rounded-[8px] uppercase tracking-widest shadow-sm">Always Here</span>
//               </div>
//               <h4 className="font-bold text-neutral-900 mb-1.5 sm:mb-2 text-sm sm:text-base leading-tight">Ask HeyColugo AI</h4>
//               <p className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-3">Clear doubts instantly</p>
//               <p className="text-[11px] sm:text-xs text-neutral-500 font-medium leading-relaxed flex-1">Ask any question and get simple, step-by-step explanations.</p>
//               <div className="flex items-center justify-between w-full mt-5 pt-4 border-t border-neutral-100">
//                 <span className="text-[10px] sm:text-[11px] font-bold text-neutral-400 bg-neutral-50 px-2.5 py-1.5 rounded-lg"><Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1.5 -mt-0.5"/> 5-10 min</span>
//                 <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
//                   <ArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </div>
//             </button>

//           </div>
//         </div>

//         {/* --- BOTTOM BANNER --- */}
//         <div className={`animate-slide-up-fade w-full bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] border border-[#5B7B5B]/20 rounded-[32px] p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left relative overflow-hidden shadow-inner mt-4 sm:mt-6`} style={{ animationDelay: '1s' }}>
//           <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 z-10 bg-white p-3 rounded-[24px] shadow-sm">
//             <img src="/assets/Caracters/ColugoBadge.webp" alt="Mascot" className="w-full h-full object-contain animate-float" />
//           </div>
//           <div className="z-10 flex-1">
//             <h3 className="font-serif text-[#4A644A] font-bold text-xl sm:text-2xl md:text-3xl mb-1.5 sm:mb-2 flex items-center justify-center sm:justify-start gap-2.5 tracking-tight">
//               You are growing every day, Omkar! <Leaf className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
//             </h3>
//             <p className="text-xs sm:text-sm md:text-base text-[#5B7B5B] font-medium leading-relaxed max-w-xl">We're proud of your effort. Let's keep going — your best is yet to come!</p>
//           </div>
//           <img 
//             src="/assets/Caracters/Plantss.webp" 
//             alt="Decorative leaf" 
//             className="absolute -right-8 -bottom-8 sm:-right-10 sm:-bottom-10 w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 opacity-90 pointer-events-none scale-x-[-1] rotate-12 object-contain" 
//           />
//         </div>

//       </div>
//     </div>
//   );
// }


// New design code start

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft, Calendar, Clock, CheckCircle2, XCircle, MinusCircle,
  Trophy, Target, Sparkles, TrendingUp, AlertCircle, Lightbulb,
  ArrowRight, Star, Leaf, Award, FileText, Zap, Brain, Compass,
  CalendarCheck, Shield, Sprout, Link, Book, BookOpen, Bot,
  ChevronDown, Rocket, Pencil, Check, Home
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION
import MyTree from './MyTree';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation(); // 👈 Naya
  const passedAttemptId = location.state?.attemptId; // 👈 Naya (Dashboard se aayi hui ID)
  const [animate, setAnimate] = useState(false);

  // --- DYNAMIC DATA STATES ---
  const [history, setHistory] = useState([]);
  // const [selectedAttemptId, setSelectedAttemptId] = useState("");
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 👇 UPDATE: Agar Dashboard se ID aayi hai, toh use default banao, warna khali chhod do
  const [selectedAttemptId, setSelectedAttemptId] = useState(passedAttemptId || "");

  const getScoreMeaning = (pct) => {
    if (pct >= 90) return "Outstanding! You have completely mastered this topic. Keep shining! 🌟";
    if (pct >= 75) return "Great job! Your concepts are really solid. Just a quick review of your mistakes and you are perfect. 🚀";
    if (pct >= 50) return "Good effort! You are getting the hang of it. Focus on the incorrect answers and you will nail it next time. 👍";
    if (pct >= 35) return "Every expert was once a beginner. Review your weak areas and try again, you've got this! 💡";
    return "This topic is a bit tricky, but that's perfectly okay! Take a deep breath, revise the chapter, and give it another shot. 🌱";
  };

  const getGreetingMessage = (score) => {
    if (score === 100) return "Flawless!";
    if (score >= 90) return "Outstanding!";
    if (score >= 80) return "Excellent work!";
    if (score >= 70) return "Great job!";
    if (score >= 60) return "Good effort!";
    if (score >= 50) return "Solid foundation!";
    if (score >= 40) return "Keep it up!";
    if (score >= 30) return "Making progress!";
    if (score >= 20) return "Keep practicing!";
    if (score >= 10) return "Taking root!";
    return "Room to grow!";
  };
  // --- BADGE DICTIONARY ---
  const getBadgeDetails = (badgeName) => {
    const dict = {
      "Growing Mind": { desc: "You improved today. Every small step matters.", icon: Sprout, color: "text-green-600", bg: "bg-green-100", border: "border-green-200" },
      "Curious Explorer": { desc: "Curiosity is where every great learner begins.", icon: Compass, color: "text-blue-500", bg: "bg-blue-100", border: "border-blue-200" },
      "Deep Thinker": { desc: "You did not just remember the answer—you understood it.", icon: Brain, color: "text-purple-600", bg: "bg-purple-100", border: "border-purple-200" },
      "Consistency Champion": { desc: "Progress loves consistency, not perfection.", icon: CalendarCheck, color: "text-orange-500", bg: "bg-orange-100", border: "border-orange-200" },
      "Strong Roots": { desc: "Strong learners grow by strengthening their roots.", icon: Leaf, color: "text-emerald-600", bg: "bg-emerald-100", border: "border-emerald-200" },
      "Purposeful Learner": { desc: "Learning with purpose always goes further.", icon: Target, color: "text-teal-600", bg: "bg-teal-100", border: "border-teal-200" },
      "Resilient Learner": { desc: "Every setback became your next step forward.", icon: Shield, color: "text-indigo-500", bg: "bg-indigo-100", border: "border-indigo-200" },
      "Connection Maker": { desc: "You connected ideas instead of memorizing facts.", icon: Link, color: "text-pink-600", bg: "bg-pink-100", border: "border-pink-200" },
      "Lifelong Learner": { desc: "You're growing into a learner, not just a scorer.", icon: Book, color: "text-cyan-600", bg: "bg-cyan-100", border: "border-cyan-200" },
      "Reflection Star": { desc: "The best learners grow by reflecting, not just finishing.", icon: Star, color: "text-amber-500", bg: "bg-amber-100", border: "border-amber-200" }
    };
    return dict[badgeName] || dict["Consistency Champion"];
  };

  const [companionTree, setCompanionTree] = useState(null);

  // 1. Fetch the latest tree data
  useEffect(() => {
    const fetchTreeData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();
          setCompanionTree(data.companionTree);
        }
      } catch (error) {
        console.error("Failed to load tree data:", error);
      }
    };
    fetchTreeData();
  }, []);

  // 2. Fetch History on mount
  // useEffect(() => {
  //   setAnimate(true);
  //   const fetchHistory = async () => {
  //     try {
  //       const token = localStorage.getItem('token');
  //       const response = await fetch(`${API_BASE_URL}/api/tests/history`, {
  //         headers: { 'Authorization': `Bearer ${token}` }
  //       });
  //       if (response.ok) {
  //         const data = await response.json();
  //         setHistory(data);
  //         if (data.length > 0) setSelectedAttemptId(data[0].attemptId);
  //         else setLoading(false);
  //       } else {
  //         Swal.fire('Oops!', 'Failed to fetch test history.', 'error');
  //         setLoading(false);
  //       }
  //     } catch (err) {
  //       console.error("Error fetching history", err);
  //       Swal.fire('Connection Error', 'Could not reach the server.', 'error');
  //       setLoading(false);
  //     }
  //   };
  //   fetchHistory();
  // }, []);

  // 2. Fetch History on mount
  useEffect(() => {
    setAnimate(true);
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/tests/history`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setHistory(data);

          // 👇 UPDATE: First test tabhi select karo jab Dashboard se koi ID pass nahi hui
          if (!passedAttemptId && data.length > 0) {
            setSelectedAttemptId(data[0].attemptId);
          } else if (data.length === 0) {
            setLoading(false);
          }

        } else {
          Swal.fire('Oops!', 'Failed to fetch test history.', 'error');
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching history", err);
        Swal.fire('Connection Error', 'Could not reach the server.', 'error');
        setLoading(false);
      }
    };
    fetchHistory();
  }, [passedAttemptId]); // 👈 Array mein passedAttemptId add kar do

  // 3. Fetch Detailed Test Data when dropdown changes
  useEffect(() => {
    if (!selectedAttemptId) return;
    const fetchResultDetails = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/tests/result/${selectedAttemptId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setResultData(data);
        }
      } catch (err) {
        console.error("Error fetching details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResultDetails();
  }, [selectedAttemptId]);

  // Loading/Empty States
  if (loading && !resultData) {
    return (
      <div className="flex-1 h-screen flex flex-col items-center justify-center bg-[#FDFBF7]">
        <div className="w-10 h-10 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-4 shadow-sm"></div>
        <p className="font-bold text-[11px] sm:text-xs text-neutral-500 uppercase tracking-widest animate-pulse">Loading Results...</p>
      </div>
    );
  }

  if (!loading && history.length === 0) {
    return (
      <div className="flex-1 h-screen flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
        <Leaf className="w-16 h-16 text-[#7C9A7B] opacity-50 mb-4 animate-float" />
        <h2 className="text-xl md:text-2xl font-serif font-bold text-neutral-800 mb-2 tracking-tight">No Tests Completed Yet</h2>
        <p className="text-neutral-500 text-xs sm:text-sm mb-6 max-w-xs font-medium">It looks like you haven't completed any tests. Start your journey today!</p>
        <button onClick={() => navigate('/dashboard')} className="bg-[#5B7B5B] text-white px-8 py-3.5 rounded-[16px] text-xs sm:text-sm font-bold shadow-md hover:-translate-y-1 transition-transform">
          Go to Dashboard
        </button>
      </div>
    );
  }

  if (!resultData) return null;

  // --- DYNAMIC MATH ---
  const score = resultData.overallScore || 0;
  const totalScore = resultData.totalMarks || 1;
  const percentage = ((score / totalScore) * 100).toFixed(1);
  const fakePercentile = Math.max(30, Math.round(percentage * 0.85));

  const performanceData = Object.keys(resultData.chapterPerformance || {}).map(chapter => {
    const stats = resultData.chapterPerformance[chapter];
    const acc = stats.totalMarks > 0 ? Math.round((stats.securedMarks / stats.totalMarks) * 100) : 0;

    let status = 'Needs Care'; let color = 'bg-orange-500';
    if (acc >= 75) { status = 'Strong'; color = 'bg-[#5B7B5B]'; }
    else if (acc >= 50) { status = 'Good'; color = 'bg-[#7C9A7B]'; }
    else if (acc >= 40) { status = 'Average'; color = 'bg-amber-400'; }

    return { chapter: chapter.substring(0, 30), marks: `${stats.securedMarks} / ${stats.totalMarks}`, accuracy: acc, status, color };
  });

  // --- DYNAMIC TREE GROWTH LOGIC ---
  // const getTreeGrowth = () => {
  //   if (!companionTree) return null;

  //   const xpGoals = [0, 50, 150, 300, 500, 600];
  //   const afterXP = Number(companionTree.totalXP) || 0;
  //   const beforeXP = Math.max(0, afterXP - 10);

  //   const calculateLevel = (xp) => {
  //     let level = 1;
  //     for (let i = 0; i < xpGoals.length; i++) {
  //       if (xp >= xpGoals[i]) level = i + 1;
  //       else break;
  //     }
  //     return Math.min(level, companionTree.maxLevel || 6);
  //   };

  //   const beforeLevel = calculateLevel(beforeXP);
  //   const currentLevel = calculateLevel(afterXP);
  //   const didLevelUp = currentLevel > beforeLevel;

  //   const maxLevel = companionTree.maxLevel || 6;
  //   const isMaxLevel = currentLevel >= maxLevel;
  //   const nextLevel = isMaxLevel ? currentLevel : currentLevel + 1;

  //   const stages = companionTree.allStages || [];
  //   const currentStage = stages[currentLevel - 1] || {};
  //   const nextStage = stages[nextLevel - 1] || currentStage;

  //   const nextXP = companionTree.nextLevelXP === "Max" ? 600 : (Number(companionTree.nextLevelXP) || 600);
  //   const remainingXP = companionTree.nextLevelXP !== "Max" ? Math.max(0, nextXP - afterXP) : 0;

  //   return {
  //     current: {
  //       level: currentLevel,
  //       label: currentStage.label || "Seedling",
  //     },
  //     next: {
  //       level: nextLevel,
  //       label: nextStage.label || "Fully Grown",
  //     },
  //     didLevelUp,
  //     isMaxLevel,
  //     xpGained: 10,
  //     currentXP: afterXP,
  //     nextLevelXP: nextXP,
  //     remainingXP,
  //     svgTreeType: companionTree.svgTreeType || "apple",
  //     badgeCount: (resultData?.earnedBadges?.length || 0),
  //   };
  // };

  // --- DYNAMIC TREE GROWTH LOGIC (Synced with 600 XP Max & Tree Rewards) ---
  const getTreeGrowth = () => {
    if (!companionTree) return null;

    const xpGoals = [0, 40, 120, 240, 420, 600];
    const STAGES_LABELS = ["Seed", "Germination", "Sapling", "Young tree", "Growing tree", "Full tree"];

    const afterXP = Math.min(Number(companionTree.totalXP) || 0, 600);
    const beforeXP = Math.max(0, afterXP - 10);

    const calculateLevel = (xp) => {
      let level = 1;
      for (let i = 0; i < xpGoals.length; i++) {
        if (xp >= xpGoals[i]) level = i + 1;
        else break;
      }
      return Math.min(level, xpGoals.length);
    };

    const beforeLevel = calculateLevel(beforeXP);
    const currentLevel = calculateLevel(afterXP);
    const didLevelUp = currentLevel > beforeLevel;

    const maxLevel = xpGoals.length;
    const isMaxLevel = currentLevel >= maxLevel;
    const nextLevel = isMaxLevel ? currentLevel : currentLevel + 1;

    const nextXP = isMaxLevel ? 600 : xpGoals[nextLevel - 1];
    const remainingXP = isMaxLevel ? 0 : Math.max(0, nextXP - afterXP);

    return {
      current: {
        level: currentLevel,
        label: STAGES_LABELS[currentLevel - 1] || "Seed",
      },
      next: {
        level: nextLevel,
        label: STAGES_LABELS[nextLevel - 1] || "Full tree",
      },
      didLevelUp,
      isMaxLevel,
      xpGained: 10,
      currentXP: afterXP,
      nextLevelXP: nextXP,
      remainingXP,
      svgTreeType: companionTree.svgTreeType || "apple",
      treeRewards: companionTree.treeRewards || {
        flowers: 0,
        fruits: 0,
        butterflies: 0,
        birds: 0,
      },
    };
  };

  const treeGrowth = getTreeGrowth();

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans relative">

      {/* 🌟 PREMIUM CSS ANIMATIONS & SCROLL FIXES 🌟 */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
          animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0; 
        }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 4px 10px -2px rgba(0, 0, 0, 0.03);
          transition: all 0.3s ease;
        }
      `}} />

      {/* Massive bottom padding ensures fixed mobile footer doesn't cover content */}
      <div className="max-w-[1200px] mx-auto w-full p-3 sm:p-5 md:p-8 space-y-4 sm:space-y-6 pb-[100px] sm:pb-12">

        {/* --- HEADER WITH DROPDOWN (Mobile Compact) --- */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 animate-slide-up-fade">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-serif text-neutral-900 font-bold flex items-center gap-1.5 sm:gap-2 tracking-tight">
                Great effort <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C9A7B]" />
              </h1>
              <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1 font-medium">
                You showed up, you tried, you grew. That's what matters.
              </p>
            </div>

            {/* Mobile Back Button (Desktop hides this) */}
            <button
              onClick={() => navigate('/tests')}
              className="sm:hidden p-2 bg-white border border-neutral-200 rounded-[12px] text-neutral-600 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 w-full md:w-auto">
            {/* COMPACT DROPDOWN */}
            <div className="relative w-full sm:w-auto">
              <select
                value={selectedAttemptId}
                onChange={(e) => setSelectedAttemptId(e.target.value)}
                className="w-full appearance-none bg-white border border-[#7C9A7B]/40 text-[#5B7B5B] text-[10px] sm:text-xs font-bold rounded-[14px] px-3 py-2.5 sm:py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[#7C9A7B]/20 shadow-sm cursor-pointer"
              >
                {history.map((test) => (
                  <option key={test.attemptId} value={test.attemptId}>
                    {test.title} ({new Date(test.date).toLocaleDateString()})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5B7B5B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Desktop Back Button */}
            <button
              onClick={() => navigate('/tests')}
              className="hidden sm:flex shrink-0 items-center justify-center gap-1.5 px-4 py-2.5 bg-white border border-neutral-200 rounded-[14px] text-xs font-bold text-neutral-700 hover:bg-neutral-50 hover:shadow-md transition-all shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Tests
            </button>
          </div>
        </header>

        {/* --- TEST INFO CARD --- */}
        <div className="glass-card rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden animate-slide-up-fade" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#7E57C2] to-purple-300"></div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 relative z-10 w-full md:w-auto pl-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-[#F4F0F9] rounded-[14px] sm:rounded-[20px] flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/20 shrink-0 shadow-inner">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base md:text-xl font-serif text-neutral-900 font-bold flex flex-wrap items-center gap-1.5 tracking-tight leading-tight">
                  {resultData.title}
                  <span className="text-[8px] sm:text-[9px] bg-neutral-100/80 border border-neutral-200 px-1.5 py-0.5 rounded-md text-neutral-500 font-black tracking-widest uppercase">{resultData.subject}</span>
                </h2>
                <p className="text-[9px] sm:text-[11px] text-neutral-500 mt-0.5 font-medium">Detailed Performance Analysis</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-neutral-200/60"></div>

            {/* Compact Grid for Mobile */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full sm:w-auto bg-neutral-50/50 sm:bg-transparent p-3 sm:p-0 rounded-[16px] sm:rounded-none border border-neutral-100 sm:border-none">
              <div>
                <p className="flex items-center gap-1 text-[8px] sm:text-[9px] text-neutral-400 uppercase tracking-widest font-black mb-0.5 sm:mb-1"><Calendar className="w-3 h-3" /> Test Date</p>
                <p className="text-[11px] sm:text-sm font-bold text-neutral-900">
                  {new Date(history.find(h => h.attemptId === selectedAttemptId)?.date || new Date()).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-[8px] sm:text-[9px] text-neutral-400 uppercase tracking-widest font-black mb-0.5 sm:mb-1"><Clock className="w-3 h-3" /> Total Questions</p>
                <p className="text-[11px] sm:text-sm font-bold text-neutral-900">{resultData.stats?.totalQuestions} Questions</p>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 opacity-20 md:opacity-100 flex items-end justify-end pointer-events-none">
            <img src="/assets/Caracters/ResultSeed1.webp" alt="Mascot" className="w-20 h-20 sm:w-28 sm:h-28 object-contain mr-2 sm:mr-4 mb-0 animate-float" />
          </div>
        </div>


        {/* --- GROWTH TREE CARD (Mobile Optimized) --- */}
        {treeGrowth && (
          <div className="glass-card rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 animate-slide-up-fade relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-100/40 rounded-full mix-blend-multiply blur-3xl opacity-60 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-100/30 rounded-full mix-blend-multiply blur-3xl opacity-40 pointer-events-none"></div>

            <div className="relative z-10 mb-4">
              <h3 className="font-serif text-[#5B7B5B] font-bold text-base sm:text-lg mb-0.5 flex items-center gap-1.5 tracking-tight">
                Your Growth Tree <Leaf className="w-4 h-4 text-[#7C9A7B]" />
              </h3>
              <p className="text-[9px] sm:text-[11px] text-neutral-500 font-medium">Every test adds a new leaf to your journey.</p>
            </div>

            {/* 🌟 MAIN TREES CONTAINER: Compact Mobile View 🌟 */}
            <div className="flex flex-row items-center justify-between gap-2 sm:gap-6 relative z-10">

              {/* 1. CURRENT STATUS CARD */}
              <div className="flex flex-col items-center p-2.5 sm:p-5 bg-white/90 backdrop-blur-md border border-[#5B7B5B]/20 rounded-[20px] w-[40%] sm:w-[35%] relative shadow-sm">
                {treeGrowth.didLevelUp && <Sparkles className="absolute top-2 right-2 w-3 h-3 text-amber-500 animate-pulse" />}
                <p className="text-[7px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-1.5 sm:mb-3">Current Status</p>

                {/* Explicit size container for MyTree SVG */}
                {/* 1. CURRENT STATUS CARD tree container */}
                <div className="relative w-32 h-32 sm:w-44 sm:h-44 mb-2 flex items-end justify-center overflow-visible">
                  <div className="absolute bottom-0 w-full h-2 bg-gradient-to-b from-neutral-100 to-transparent rounded-full blur-[2px]"></div>
                  <div className="w-[130%] h-[130%] relative z-10 flex items-end justify-center">
                    <MyTree
                      xp={treeGrowth.currentXP}
                      type={treeGrowth.svgTreeType}
                      flowers={treeGrowth.treeRewards.flowers}
                      fruits={treeGrowth.treeRewards.fruits}
                      butterflies={treeGrowth.treeRewards.butterflies}
                      birds={treeGrowth.treeRewards.birds}
                      playBirdSound={false}
                    />
                  </div>
                </div>

                <span className="text-[10px] sm:text-xs font-black text-[#5B7B5B] leading-tight">Level {treeGrowth.current.level}</span>
                <span className="text-[7px] sm:text-[8px] font-bold text-[#5B7B5B] uppercase tracking-wider bg-[#F0F5F0] px-1.5 py-0.5 rounded-md mt-0.5 truncate w-full text-center">{treeGrowth.current.label}</span>
              </div>

              {/* 2. MIDDLE PROGRESSION MATH */}
              <div className="flex flex-col items-center justify-center flex-1 px-1">
                <span className="text-[10px] sm:text-xs font-black text-white bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] px-2.5 py-1 rounded-full mb-1.5 sm:mb-2 shadow-sm animate-bounce whitespace-nowrap">
                  +{treeGrowth.xpGained} XP
                </span>
                <div className="flex items-center gap-1 text-[#7C9A7B] w-full justify-center">
                  <div className="h-0.5 w-6 sm:w-10 bg-mist-green/40 rounded-full"></div>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <div className="h-0.5 w-6 sm:w-10 bg-mist-green/40 rounded-full"></div>
                </div>
                {!treeGrowth.isMaxLevel ? (
                  <div className="mt-1.5 sm:mt-2 text-center w-full">
                    <p className="text-[8px] sm:text-[10px] font-bold text-[#5B7B5B] bg-white/80 px-2 py-0.5 rounded-lg border border-mist-green/40 mb-0.5 whitespace-nowrap">
                      {treeGrowth.currentXP} / {treeGrowth.nextLevelXP} XP
                    </p>
                    <p className="text-[6px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest whitespace-nowrap">
                      Need {treeGrowth.remainingXP} XP to Level {treeGrowth.next.level}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1.5 text-[7px] text-amber-600 font-black uppercase tracking-widest bg-amber-50 px-2 py-0.5 rounded-lg text-center">Max Level Reached!</p>
                )}
              </div>

              {/* 3. NEXT STATUS CARD */}
              <div className="flex flex-col items-center p-2.5 sm:p-5 bg-white/50 border border-dashed border-neutral-200/80 rounded-[20px] w-[40%] sm:w-[35%] relative">
                <p className="text-[7px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-1.5 sm:mb-3">{treeGrowth.isMaxLevel ? "Final Form" : "Next Evolution"}</p>

                {/* Explicit size container for Next Evolution preview */}
                {/* 3. NEXT STATUS CARD tree container */}
                <div className={`relative w-32 h-32 sm:w-44 sm:h-44 mb-2 flex items-end justify-center overflow-visible ${!treeGrowth.isMaxLevel ? 'opacity-60' : ''}`}>
                  <div className="w-[130%] h-[130%] relative z-10 flex items-end justify-center">
                    <MyTree
                      xp={treeGrowth.isMaxLevel ? 600 : treeGrowth.nextLevelXP}
                      type={treeGrowth.svgTreeType}
                      flowers={treeGrowth.treeRewards.flowers}
                      fruits={treeGrowth.treeRewards.fruits}
                      butterflies={treeGrowth.treeRewards.butterflies}
                      birds={treeGrowth.treeRewards.birds}
                      playBirdSound={false}
                    />
                  </div>
                </div>

                <span className="text-[9px] sm:text-[11px] font-bold text-neutral-400 leading-tight">Level {treeGrowth.next.level}</span>
                <span className="text-[6px] sm:text-[7px] font-bold text-neutral-400 uppercase bg-neutral-100/80 px-1.5 py-0.5 rounded-md mt-0.5 truncate w-full text-center">{treeGrowth.next.label}</span>
              </div>

            </div>

            {/* Dynamic Unlock Banner */}
            <div className="mt-4 sm:mt-5 w-full bg-gradient-to-r from-amber-50/90 to-orange-50/90 border border-amber-200/60 rounded-[16px] p-3 flex items-center gap-2.5 shadow-inner relative z-10 overflow-hidden">
              <div className="w-8 h-8 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm">
                {treeGrowth.didLevelUp ? <Star className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" /> : <Leaf className="w-4 h-4 text-emerald-500" />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-neutral-900 text-[10px] sm:text-xs tracking-tight leading-tight">
                  {treeGrowth.didLevelUp ? "New leaf unlocked!" : `+${treeGrowth.xpGained} XP Gained!`}
                </h4>
                <p className="text-[8px] sm:text-[10px] text-neutral-600 font-medium leading-tight mt-0.5">
                  {treeGrowth.didLevelUp ? "Your consistency has helped your tree grow to the next level. Keep it up!" : "You are making steady progress. Keep watering your tree with more tests!"}
                </p>
              </div>
              <Sparkles className="absolute -right-2 -bottom-2 w-12 h-12 text-amber-400 opacity-10 pointer-events-none" />
            </div>
          </div>
        )}

        {/* --- SCORE DASHBOARD --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">

          {/* Circular Score */}
          <div className="animate-slide-up-fade lg:col-span-4 xl:col-span-3 glass-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 flex flex-col items-center justify-center" style={{ animationDelay: '0.3s' }}>
            <p className="text-[9px] sm:text-xs font-black text-neutral-400 uppercase tracking-widest w-full text-center sm:text-left mb-4 sm:mb-6">Overall Score</p>

            <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mb-5">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#F0F5F0" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGradient)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={animate ? `${2 * Math.PI * 42 * (1 - score / totalScore)}` : `${2 * Math.PI * 42}`}
                  className="transition-all duration-1500 ease-out"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C9A7B" />
                    <stop offset="100%" stopColor="#5B7B5B" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center justify-center bg-white w-24 h-24 sm:w-28 sm:h-28 rounded-full shadow-inner">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight">{score}</span>
                <span className="text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest border-t border-neutral-100 pt-1 mt-1">/ {totalScore}</span>
              </div>
            </div>

            {/* <div className="text-center w-full bg-neutral-50/50 p-3 sm:p-4 rounded-[16px] border border-neutral-100">
              <h3 className="text-sm sm:text-base font-bold text-[#5B7B5B] mb-0.5">{percentage}% Good job!</h3>
              <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">You scored better than <span className="font-bold text-neutral-700">{fakePercentile}%</span> of students.</p>
            </div> */}
            <div className="text-center w-full bg-neutral-50/50 p-3 sm:p-4 rounded-[16px] border border-neutral-100">
              <h3 className="text-sm sm:text-base font-bold text-[#5B7B5B] mb-0.5">
                {percentage}% {getGreetingMessage(percentage)}
              </h3>
              <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">
                You scored better than <span className="font-bold text-neutral-700">{fakePercentile}%</span> of students.
              </p>
            </div>
          </div>

          {/* Meaning & Stats */}
          <div className="animate-slide-up-fade lg:col-span-8 xl:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" style={{ animationDelay: '0.4s' }}>

            {/* Mascot Meaning */}
            <div className="bg-gradient-to-br from-[#FFF9F5] to-orange-50 rounded-[24px] p-4 sm:p-5 border border-orange-100 flex flex-col items-center text-center relative shadow-sm group">
              <Sparkles className="absolute top-4 right-4 w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <h4 className="font-bold text-neutral-900 mb-1.5 flex items-center gap-1.5 text-xs sm:text-sm"><Lightbulb className="w-3.5 h-3.5 text-amber-500" /> What this score means</h4>

              {/* 🌟 DYNAMIC MESSAGE CALLED HERE */}
              <p className="text-[10px] sm:text-[11px] text-neutral-600 font-medium leading-relaxed mb-3 px-1">
                {getScoreMeaning(percentage)}
              </p>

              <img src="/assets/Caracters/ResultSeed2.webp" alt="Happy Mascot" className="w-20 h-20 sm:w-28 sm:h-28 object-contain mt-auto group-hover:-translate-y-1 transition-transform duration-500 drop-shadow-sm" />
            </div>

            {/* Quick Stats Grid */}
            <div className="glass-card rounded-[24px] p-4 sm:p-5 flex flex-col justify-center">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest"><div className="p-1 bg-blue-50 rounded-md"><FileText className="w-3 h-3 text-blue-500" /></div> Total Qs</span>
                  <span className="text-xs sm:text-sm font-bold text-neutral-900 bg-neutral-50 px-2 py-0.5 rounded-md">{resultData.stats?.totalQuestions}</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-neutral-400 uppercase tracking-widest"><div className="p-1 bg-purple-50 rounded-md"><Target className="w-3 h-3 text-purple-500" /></div> Attempted</span>
                  <span className="text-xs sm:text-sm font-bold text-neutral-900 bg-neutral-50 px-2 py-0.5 rounded-md">{resultData.stats?.attempted}</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-emerald-600 uppercase tracking-widest"><div className="p-1 bg-emerald-50 rounded-md"><CheckCircle2 className="w-3 h-3 text-emerald-600" /></div> Correct</span>
                  <span className="text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">{resultData.stats?.correct}</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                  <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-rose-500 uppercase tracking-widest"><div className="p-1 bg-rose-50 rounded-md"><XCircle className="w-3 h-3 text-rose-500" /></div> Incorrect</span>
                  <span className="text-xs sm:text-sm font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">{resultData.stats?.incorrect}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-amber-500 uppercase tracking-widest"><div className="p-1 bg-amber-50 rounded-md"><MinusCircle className="w-3 h-3 text-amber-500" /></div> Unattempted</span>
                  <span className="text-xs sm:text-sm font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">{resultData.stats?.unattempted}</span>
                </div>
              </div>
            </div>

            {/* Percentile Graph */}
            <div className="glass-card rounded-[24px] p-4 sm:p-5 flex flex-col justify-between sm:col-span-2 md:col-span-1">
              <div>
                <p className="text-[9px] font-black text-neutral-400 uppercase tracking-widest w-full text-center mb-1">Your Percentile</p>
                <div className="text-center mb-4">
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-[#5B7B5B] tracking-tight">{fakePercentile}<span className="text-base text-[#7C9A7B]">th</span></span>
                </div>
              </div>

              <div className="flex-1 flex items-end justify-center gap-1 mb-3 px-1">
                {[30, 45, 50, 65, 80, 95, 100, 85, 60, 40].map((h, i) => (
                  <div key={i} className="w-full relative flex flex-col items-center justify-end h-16 sm:h-20 group cursor-pointer">
                    {i === 7 && <Star className="w-3.5 h-3.5 text-amber-400 mb-1 absolute -top-5 animate-bounce drop-shadow-sm" fill="currentColor" />}
                    <div
                      className={`w-full rounded-t-sm transition-all duration-1000 delay-300 ${i === 7 ? 'bg-gradient-to-t from-[#5B7B5B] to-[#7C9A7B]' : 'bg-neutral-100'}`}
                      style={{ height: animate ? `${h}%` : '0%' }}
                    ></div>
                  </div>
                ))}
              </div>
              <p className="text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wider text-center bg-neutral-50 border border-neutral-100 p-2 rounded-lg leading-relaxed">
                Better than <span className="text-[#5B7B5B] font-black">{fakePercentile}%</span> of students.
              </p>
            </div>

          </div>
        </div>

        {/* --- PERFORMANCE & BADGES --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">

          {/* Performance Table */}
          <div className="animate-slide-up-fade lg:col-span-7 glass-card rounded-[24px] p-4 sm:p-6 flex flex-col overflow-hidden" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-neutral-900 font-bold text-sm sm:text-lg tracking-tight">Performance by Chapter</h3>
              <button className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-[#5B7B5B] bg-[#F0F5F0] px-2.5 py-1.5 rounded-lg hover:bg-[#E2EBE2] transition-colors">View All</button>
            </div>

            <div className="overflow-x-auto hide-scroll rounded-[16px] border border-neutral-100 bg-white">
              <table className="w-full text-left min-w-[400px]">
                <thead className="bg-neutral-50/80 border-b border-neutral-100">
                  <tr className="text-[8px] sm:text-[9px] text-neutral-400 uppercase tracking-widest font-black">
                    <th className="py-3 px-3 sm:px-4 w-1/2 rounded-tl-[16px]">Chapter</th>
                    <th className="py-3 px-3 text-center">Marks</th>
                    <th className="py-3 px-3 text-center">Accuracy</th>
                    <th className="py-3 px-3 sm:px-4 rounded-tr-[16px]">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50/50">
                  {performanceData.length === 0 ? (
                    <tr><td colSpan="4" className="text-center py-6 text-[10px] sm:text-xs text-neutral-500 font-medium italic">No chapter data available.</td></tr>
                  ) : performanceData.map((item, index) => (
                    <tr key={index} className="hover:bg-neutral-50/80 transition-colors">
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                          <span className="text-[10px] sm:text-xs font-bold text-neutral-800 leading-snug whitespace-normal">{item.chapter}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center text-[10px] sm:text-xs font-bold text-neutral-600">{item.marks}</td>
                      <td className="py-3 px-3 text-center text-[10px] sm:text-xs font-bold text-neutral-600">{item.accuracy}%</td>
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex flex-col gap-1">
                          <div className="w-full bg-neutral-100 rounded-full h-1 overflow-hidden">
                            <div className={`${item.color} h-full rounded-full transition-all duration-1000 delay-700`} style={{ width: animate ? `${item.accuracy}%` : '0%' }}></div>
                          </div>
                          <span className={`text-[7px] sm:text-[8px] font-black uppercase tracking-widest ${item.color.replace('bg-', 'text-')}`}>{item.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Badges & Tiny Wins */}
          <div className="animate-slide-up-fade lg:col-span-5 glass-card rounded-[24px] p-4 sm:p-6 flex flex-col" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-neutral-900 font-bold text-sm sm:text-lg tracking-tight">Badges Earned</h3>
              <button className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-[#5B7B5B] bg-[#F0F5F0] px-2.5 py-1.5 rounded-lg hover:bg-[#E2EBE2] transition-colors">See All</button>
            </div>

            {/* DYNAMIC BADGE GRID */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {(resultData?.earnedBadges || []).slice(0, 3).map((badgeName, idx) => {
                const details = getBadgeDetails(badgeName);
                const Icon = details.icon;
                return (
                  <div key={idx} className={`bg-white border ${details.border} rounded-[16px] p-2 flex flex-col items-center text-center shadow-sm`}>
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 ${details.bg} rounded-[10px] flex items-center justify-center ${details.color} mb-1.5 shadow-inner`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h4 className="text-[7px] sm:text-[9px] font-black text-neutral-800 uppercase tracking-widest leading-tight line-clamp-2 mb-0.5">{badgeName}</h4>
                    <p className="text-[7px] text-neutral-500 font-medium leading-tight hidden sm:block">{details.desc}</p>
                  </div>
                );
              })}

              {(!resultData?.earnedBadges || resultData?.earnedBadges?.length === 0) && (
                <div className="col-span-3 text-center py-4 text-[10px] text-neutral-400 font-medium bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200">
                  <Trophy className="w-5 h-5 mx-auto mb-1 text-neutral-300" />
                  Complete this test to earn your first badges!
                </div>
              )}
            </div>

            {/* DYNAMIC TINY WINS */}
            <div className="bg-gradient-to-br from-[#F0F5F0] to-emerald-50 rounded-[16px] p-3 sm:p-4 border border-[#5B7B5B]/20 relative flex-1 overflow-hidden shadow-inner">
              <h4 className="font-bold text-[#5B7B5B] flex items-center gap-1.5 mb-2 text-xs sm:text-sm tracking-tight"><Sparkles className="w-3.5 h-3.5 text-amber-500" /> Tiny Wins Today!</h4>
              <ul className="space-y-2 z-10 relative">
                <li className="flex items-start gap-2 text-[9px] sm:text-[10px] font-medium text-neutral-700 bg-white/60 p-1.5 rounded-lg border border-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B7B5B] shrink-0" />
                  <span className="leading-snug">Attempted <span className="font-bold text-neutral-900">{Math.round(((resultData?.stats?.attempted || 0) / (resultData?.stats?.totalQuestions || 1)) * 100)}%</span> of the questions</span>
                </li>
                <li className="flex items-start gap-2 text-[9px] sm:text-[10px] font-medium text-neutral-700 bg-white/60 p-1.5 rounded-lg border border-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B7B5B] shrink-0" />
                  <span className="leading-snug">{resultData?.checkMode === 'ai' ? "Submitted for AI evaluation successfully" : "Managed your time effectively"}</span>
                </li>
                <li className="flex items-start gap-2 text-[9px] sm:text-[10px] font-medium text-neutral-700 bg-white/60 p-1.5 rounded-lg border border-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B7B5B] shrink-0" />
                  <span className="leading-snug">Earned <span className="font-bold text-amber-600">+10 XP</span> for your Growth Tree!</span>
                </li>
              </ul>
              <img src="/assets/Caracters/ResultSeed3.webp" alt="Mascot" className="absolute -bottom-2 -right-2 w-20 h-20 sm:w-28 sm:h-28 object-contain opacity-30 mix-blend-multiply pointer-events-none" />
            </div>
          </div>
        </div>

        {/* --- STRENGTHS & GUIDANCE --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>

          {/* Strengths */}
          <div className="glass-card rounded-[24px] p-4 sm:p-6 flex flex-col relative overflow-hidden group">
            <h3 className="font-serif text-neutral-900 font-bold text-sm sm:text-base mb-3 flex items-center gap-1.5 tracking-tight">Your Strengths <Award className="w-4 h-4 text-emerald-500" /></h3>
            <ul className="space-y-2 relative z-10 flex-1 bg-white/50 p-3 rounded-[16px] border border-neutral-100">
              {resultData.strengths?.length > 0 ? resultData.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 shrink-0"><CheckCircle2 className="w-3 h-3" /></div>
                  <p className="text-[10px] sm:text-xs font-medium text-neutral-600 leading-tight">Good conceptual clarity in <span className="font-bold text-neutral-900">{str}</span>.</p>
                </li>
              )) : (
                <div className="flex flex-col items-center justify-center py-4 opacity-60">
                  <Target className="w-5 h-5 text-green-400 mb-1" />
                  <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic text-center">Keep practicing to build your core strengths!</p>
                </div>
              )}
            </ul>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-50 rounded-full blur-2xl -z-10 group-hover:bg-emerald-100 transition-colors duration-500"></div>
            <img src="/assets/Caracters/ResultSeed4.webp" alt="Strong Mascot" className="w-20 h-20 sm:w-24 sm:h-24 object-contain self-center mt-3 relative z-10" />
          </div>

          {/* Areas to Care For */}
          <div className="glass-card rounded-[24px] p-4 sm:p-6 flex flex-col relative overflow-hidden group">
            <h3 className="font-serif text-neutral-900 font-bold text-sm sm:text-base mb-3 flex items-center gap-1.5 tracking-tight">Areas to Care For <AlertCircle className="w-4 h-4 text-orange-500" /></h3>
            <ul className="space-y-2 relative z-10 flex-1 bg-white/50 p-3 rounded-[16px] border border-neutral-100">
              {resultData.areasToCareFor?.length > 0 ? resultData.areasToCareFor.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="bg-orange-100 p-1 rounded-full text-orange-500 shrink-0"><MinusCircle className="w-3 h-3" /></div>
                  <p className="text-[10px] sm:text-xs font-medium text-neutral-600 leading-tight">Work on <span className="font-bold text-neutral-900">{area}</span> concepts.</p>
                </li>
              )) : (
                <div className="flex flex-col items-center justify-center py-4 opacity-60">
                  <Sparkles className="w-5 h-5 text-neutral-400 mb-1" />
                  <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic text-center">No major weak areas detected. Excellent work!</p>
                </div>
              )}
            </ul>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-50 rounded-full blur-2xl -z-10 group-hover:bg-orange-100 transition-colors duration-500"></div>
            <img src="/assets/Caracters/ResultSeed5.webp" alt="Study Mascot" className="w-20 h-20 sm:w-24 sm:h-24 object-contain self-center mt-3 relative z-10" />
          </div>

          {/* Guidance */}
          <div className="bg-gradient-to-br from-[#F4F0F9] to-white border border-[#7E57C2]/20 rounded-[24px] p-4 sm:p-6 flex flex-col shadow-sm relative group">
            <h3 className="font-serif text-[#7E57C2] font-bold text-sm sm:text-base mb-3 flex items-center gap-1.5 tracking-tight">HeyColugo Guidance <Lightbulb className="w-4 h-4" /></h3>
            <ul className="space-y-2 relative z-10 flex-1 bg-white/60 p-3 rounded-[16px] border border-white">
              <li className="flex items-start gap-2">
                <div className="bg-purple-100 p-1 rounded-md text-purple-600 shrink-0"><Zap className="w-3 h-3" /></div>
                <p className="text-[10px] sm:text-xs font-medium text-neutral-700 leading-tight">Review your weak topics using notes & videos.</p>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-purple-100 p-1 rounded-md text-purple-600 shrink-0"><Brain className="w-3 h-3" /></div>
                <p className="text-[10px] sm:text-xs font-medium text-neutral-700 leading-tight">Solve more assertion-reason and application-based questions.</p>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-purple-100 p-1 rounded-md text-purple-600 shrink-0"><TrendingUp className="w-3 h-3" /></div>
                <p className="text-[10px] sm:text-xs font-medium text-neutral-700 leading-tight">Take another test in 2-3 days to track your improvement.</p>
              </li>
            </ul>
            <div className="mt-3 bg-purple-50/50 rounded-xl p-2.5 border border-purple-100/50">
              <p className="text-[8px] font-black uppercase tracking-widest text-[#7E57C2] mb-0.5">Remember:</p>
              <p className="text-[9px] sm:text-[10px] text-neutral-700 font-bold leading-snug">Small consistent steps today lead to big results tomorrow. <Sprout className="w-3 h-3 inline text-[#7E57C2]" /></p>
            </div>
          </div>
        </div>

        {/* --- AI EVALUATION SUMMARY --- */}
        {resultData?.checkMode === 'ai' && resultData?.overallAiFeedback && (
          <div className="animate-slide-up-fade bg-gradient-to-br from-[#F4F0F9] to-white rounded-[24px] p-5 sm:p-6 border border-purple-200/60 shadow-[0_8px_30px_rgba(147,51,234,0.06)] flex flex-col relative overflow-hidden mt-4" style={{ animationDelay: '0.8s' }}>
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none transition-opacity duration-700"></div>

            <div className="flex items-center gap-3 mb-3 relative z-10">
              <div className="w-10 h-10 bg-white rounded-[12px] flex items-center justify-center text-purple-600 shadow-sm border border-purple-100">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-neutral-900 font-bold text-sm sm:text-base leading-tight tracking-tight">AI Expert Notes</h3>
                <p className="text-[8px] sm:text-[9px] font-black text-purple-500 uppercase tracking-widest mt-0.5">Personalized Feedback</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-md rounded-[16px] p-4 border border-purple-100/50 shadow-inner relative z-10">
              <p className="text-[10px] sm:text-xs text-neutral-700 leading-relaxed font-medium italic">
                "{resultData.overallAiFeedback}"
              </p>
            </div>
          </div>
        )}

        {/* --- WHAT'S NEXT FOR YOU? (Swipeable horizontal cards on mobile) --- */}
        <div className="animate-slide-up-fade mt-6" style={{ animationDelay: '0.9s' }}>
          <h3 className="font-serif text-neutral-900 font-bold text-lg sm:text-xl md:text-2xl mb-1 flex items-center gap-1.5 tracking-tight">What's Next for You? <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" /></h3>
          <p className="text-[10px] sm:text-xs text-neutral-500 mb-4 font-medium">Personalized next steps to help you grow further.</p>

          {/* 🌟 Mobile Horizontal Scroll Container 🌟 */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto hide-scroll pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">

            {/* Card 1 */}
            <button className="glass-card min-w-[240px] sm:min-w-0 rounded-[20px] p-4 text-left flex flex-col shrink-0 relative overflow-hidden border border-neutral-200 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-300 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-orange-50 rounded-[12px] flex items-center justify-center text-orange-500 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform"><BookOpen className="w-5 h-5" /></div>
                <span className="text-[8px] font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-md uppercase tracking-widest">Priority</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1 text-xs sm:text-sm">Revise Weak Topics</h4>
              <p className="text-[8px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-2">Focus: Friction</p>
              <p className="text-[10px] text-neutral-500 font-medium leading-snug flex-1">Quick revision with notes, key formulas & concept videos.</p>
              <div className="flex items-center justify-between w-full mt-3 pt-3 border-t border-neutral-100">
                <span className="text-[9px] font-bold text-neutral-400 bg-neutral-50 px-2 py-1 rounded-lg"><Clock className="w-3 h-3 inline mr-1 -mt-0.5" /> 15-20 min</span>
                <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                  <ArrowRight className="w-3 h-3 text-orange-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Card 2 */}
            <button className="glass-card min-w-[240px] sm:min-w-0 rounded-[20px] p-4 text-left flex flex-col shrink-0 relative overflow-hidden border border-neutral-200 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-[#F0F5F0] rounded-[12px] flex items-center justify-center text-[#5B7B5B] shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform"><Target className="w-5 h-5" /></div>
                <span className="text-[8px] font-black text-[#5B7B5B] bg-[#E2EBE2] px-2 py-0.5 rounded-md uppercase tracking-widest"><Leaf className="w-2.5 h-2.5 inline" /></span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1 text-xs sm:text-sm">Practice More</h4>
              <p className="text-[8px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-2">Long & Tricky Qs</p>
              <p className="text-[10px] text-neutral-500 font-medium leading-snug flex-1">Solve long answer questions & numericals to build confidence.</p>
              <div className="flex items-center justify-between w-full mt-3 pt-3 border-t border-neutral-100">
                <span className="text-[9px] font-bold text-neutral-400 bg-neutral-50 px-2 py-1 rounded-lg"><Clock className="w-3 h-3 inline mr-1 -mt-0.5" /> 25-30 min</span>
                <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-[#F0F5F0] transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#5B7B5B] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Card 3 */}
            <button onClick={() => navigate('/tests')} className="glass-card min-w-[240px] sm:min-w-0 rounded-[20px] p-4 text-left flex flex-col shrink-0 relative overflow-hidden border border-neutral-200 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#7E57C2] to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-[#F4F0F9] rounded-[12px] flex items-center justify-center text-[#7E57C2] shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform"><FileText className="w-5 h-5" /></div>
                <span className="text-[8px] font-black text-[#7E57C2] bg-[#EDE7F6] px-2 py-0.5 rounded-md uppercase tracking-widest">Smart Step</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1 text-xs sm:text-sm">Take Improvement Test</h4>
              <p className="text-[8px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-2">Test again</p>
              <p className="text-[10px] text-neutral-500 font-medium leading-snug flex-1">AI generated test focused specifically on your weak areas.</p>
              <div className="flex items-center justify-between w-full mt-3 pt-3 border-t border-neutral-100">
                <span className="text-[9px] font-bold text-neutral-400 bg-neutral-50 px-2 py-1 rounded-lg"><Clock className="w-3 h-3 inline mr-1 -mt-0.5" /> 45-60 min</span>
                <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-[#F4F0F9] transition-colors">
                  <ArrowRight className="w-3 h-3 text-[#7E57C2] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Card 4 */}
            <button className="glass-card min-w-[240px] sm:min-w-0 rounded-[20px] p-4 text-left flex flex-col shrink-0 relative overflow-hidden border border-neutral-200 group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-blue-50 rounded-[12px] flex items-center justify-center text-blue-500 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform"><Bot className="w-5 h-5" /></div>
                <span className="text-[8px] font-black text-blue-600 bg-blue-100 px-2 py-0.5 rounded-md uppercase tracking-widest">Always Here</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1 text-xs sm:text-sm">Ask HeyColugo AI</h4>
              <p className="text-[8px] sm:text-[9px] font-black text-neutral-400 uppercase tracking-widest mb-2">Clear doubts instantly</p>
              <p className="text-[10px] text-neutral-500 font-medium leading-snug flex-1">Ask any question and get simple, step-by-step explanations.</p>
              <div className="flex items-center justify-between w-full mt-3 pt-3 border-t border-neutral-100">
                <span className="text-[9px] font-bold text-neutral-400 bg-neutral-50 px-2 py-1 rounded-lg"><Clock className="w-3 h-3 inline mr-1 -mt-0.5" /> 5-10 min</span>
                <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                  <ArrowRight className="w-3 h-3 text-blue-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

          </div>
        </div>

        {/* --- BOTTOM BANNER --- */}
        <div className={`animate-slide-up-fade w-full bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] border border-[#5B7B5B]/20 rounded-[24px] p-5 sm:p-8 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left relative overflow-hidden shadow-inner mt-4 sm:mt-6`} style={{ animationDelay: '1s' }}>
          <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 z-10 bg-white p-2.5 rounded-[16px] shadow-sm">
            <img src="/assets/Caracters/ColugoBadge.webp" alt="Mascot" className="w-full h-full object-contain animate-float" />
          </div>
          <div className="z-10 flex-1">
            <h3 className="font-serif text-[#4A644A] font-bold text-lg sm:text-2xl mb-1 flex items-center justify-center sm:justify-start gap-1.5 tracking-tight">
              You are growing every day <Leaf className="w-4 h-4 sm:w-5 sm:h-5" />
            </h3>
            <p className="text-[10px] sm:text-xs text-[#5B7B5B] font-medium leading-relaxed max-w-xl">We're proud of your effort. Let's keep going — your best is yet to come!</p>
          </div>
          <img
            src="/assets/Caracters/Plantss.webp"
            alt="Decorative leaf"
            className="absolute -right-6 -bottom-6 w-32 h-32 opacity-90 pointer-events-none scale-x-[-1] rotate-12 object-contain"
          />
        </div>

      </div>

      {/* --- FIXED MOBILE BOTTOM BAR --- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-neutral-200 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] p-3 z-50">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-neutral-900 text-white font-bold text-[11px] py-3.5 rounded-[14px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <Home className="w-4 h-4" /> Back to Dashboard
        </button>
      </div>

    </div>
  );
}