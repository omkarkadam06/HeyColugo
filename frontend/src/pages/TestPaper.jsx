
// import React, { useState, useEffect, useRef } from 'react';
// import {
//   ChevronLeft, Pause, Play, MoreVertical, Highlighter, Strikethrough,
//   FileText, Lightbulb, X, ChevronDown, UserCheck, Bot, UserCog,
//   Flag, ArrowLeft, ArrowRight, Download, Printer, Leaf, Sparkles, Clock, BookOpen, Send, Upload, CheckCircle2
// } from 'lucide-react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { jsPDF } from "jspdf";

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// export default function TestPaper() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const hasFetched = useRef(false);

//   // --- REAL DATA STATES ---
//   const [testPaper, setTestPaper] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);


//   // --- SHARED UI STATES ---
//   const [timeLeft, setTimeLeft] = useState(3600); // Default 1 hr, updated by DB
//   const [isPaused, setIsPaused] = useState(false);
//   const [showHint, setShowHint] = useState(false);
//   const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
//   const [activeTool, setActiveTool] = useState(null);

//   // --- MCQ & SUBJECTIVE STATES ---
//   const [mcqAnswers, setMcqAnswers] = useState({});
//   const [crossedOutOptions, setCrossedOutOptions] = useState({});
//   const [solvedQuestions, setSolvedQuestions] = useState({});
//   const [selectedCheckMode, setSelectedCheckMode] = useState(null);
//   const [uploadedFile, setUploadedFile] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // ==========================================
//   // 1. FETCH & GENERATE PAPER ON LOAD
//   // ==========================================
//   useEffect(() => {
//     const generatePaper = async () => {
//       if (!location.state) {
//         navigate('/dashboard');
//         return;
//       }
//       if (hasFetched.current) return;
//       hasFetched.current = true;

//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch(`${API_BASE_URL}/api/tests/generate`, {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(location.state)
//         });

//         if (!response.ok) {
//           const errData = await response.json();
//           throw new Error(errData.message || "Failed to generate test");
//         }

//         const generatedData = await response.json();
//         setTestPaper(generatedData);
//         setTimeLeft(generatedData.durationSeconds || 3600);
//         setIsLoading(false);

//       } catch (err) {
//         console.error("Error generating test:", err);
//         setError(err.message);
//         setIsLoading(false);
//       }
//     };

//     generatePaper();
//   }, [location.state, navigate]);


//   const [isSyncingPause, setIsSyncingPause] = useState(false);

//   const handlePauseToggle = async () => {
//     setIsSyncingPause(true);
//     try {
//       const token = localStorage.getItem('token');
      
//       // If currently running, we want to PAUSE it
//       if (!isPaused) {
        
//         // 🚨 FIX: We are safely passing an empty array for now so it doesn't crash.
//         // (Later, if you want to save partial answers when they pause, you can map over 
//         // whatever state variable actually holds their selected MCQ options).
//         const currentResponses = []; 
  
//         const res = await fetch(`${API_BASE_URL}/api/tests/pause`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//           body: JSON.stringify({
//             testAttemptId: activeAttemptId, // Make sure this matches your attempt ID variable!
//             timeLeftSeconds: timeLeft,
//             responses: currentResponses
//           })
//         });
  
//         if (res.ok) {
//           setIsPaused(true);
//         } else {
//           const data = await res.json();
//           alert(data.message || "Failed to save pause state to server.");
//         }
//       } 
//       // If currently paused, we want to RESUME it
//       else {
//         const res = await fetch(`${API_BASE_URL}/api/tests/resume`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//           body: JSON.stringify({ testAttemptId: activeAttemptId })
//         });
  
//         if (res.ok) {
//           setIsPaused(false);
//         } else {
//           const data = await res.json();
//           alert(data.message || "Failed to resume test on server.");
//         }
//       }
//     } catch (error) {
//       console.error("Pause toggle error:", error);
//     } finally {
//       setIsSyncingPause(false);
//     }
//   };

//   // ==========================================
//   // 2. TIMER LOGIC
//   // ==========================================
//   useEffect(() => {
//     if (isPaused || timeLeft <= 0 || isLoading || error) return;
//     const timerId = setInterval(() => setTimeLeft((t) => t - 1), 1000);
//     return () => clearInterval(timerId);
//   }, [isPaused, timeLeft, isLoading, error]);

//   const formatTime = (seconds) => {
//     const h = Math.floor(seconds / 3600);
//     const m = Math.floor((seconds % 3600) / 60);
//     const s = seconds % 60;
//     return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
//   };

//   // ==========================================
//   // 3. HANDLERS & API SUBMIT
//   // ==========================================
//   const toggleTool = (tool) => setActiveTool(prev => prev === tool ? null : tool);

//   const handleMcqOptionClick = (qId, option) => {
//     if (activeTool === 'strike') {
//       setCrossedOutOptions(prev => {
//         const currentlyCrossed = prev[qId] || [];
//         if (currentlyCrossed.includes(option)) {
//           return { ...prev, [qId]: currentlyCrossed.filter(o => o !== option) };
//         } else {
//           if (mcqAnswers[qId] === option) {
//             const newAnswers = { ...mcqAnswers };
//             delete newAnswers[qId];
//             setMcqAnswers(newAnswers);
//           }
//           return { ...prev, [qId]: [...currentlyCrossed, option] };
//         }
//       });
//     } else {
//       const currentlyCrossed = crossedOutOptions[qId] || [];
//       if (currentlyCrossed.includes(option)) return;
//       setMcqAnswers(prev => ({ ...prev, [qId]: option }));
//     }
//   };

//   const toggleSolved = (qId) => {
//     setSolvedQuestions(prev => ({ ...prev, [qId]: !prev[qId] }));
//   };

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) setUploadedFile(file);
//   };

//   const downloadAnswerKey = () => {
//     const doc = new jsPDF();
//     let yPos = 20;
//     const margin = 15;
//     const maxLineWidth = 180;

//     doc.setFontSize(16);
//     doc.setFont("helvetica", "bold");
//     doc.text(`HeyColugo - Answer Key`, margin, yPos);

//     yPos += 8;
//     doc.setFontSize(12);
//     doc.setFont("helvetica", "normal");
//     doc.text(`Test: ${testPaper.title}`, margin, yPos);

//     yPos += 15;

//     testPaper.questions.forEach((q, i) => {
//       const qData = q.questionId || q;
//       const qText = `Q${i + 1}. ${qData.questionText || qData.text || 'Question text missing'} [${q.marksAllocated || qData.marks || 2} Marks]`;
//       const aText = `Answer:\n${qData.sampleAnswer || 'No sample answer provided in database.'}`;

//       const splitQText = doc.splitTextToSize(qText, maxLineWidth);
//       const splitAText = doc.splitTextToSize(aText, maxLineWidth);
//       const estimatedSpaceNeeded = (splitQText.length + splitAText.length) * 6 + 15;

//       if (yPos + estimatedSpaceNeeded > 280) {
//         doc.addPage();
//         yPos = 20;
//       }

//       doc.setFont("helvetica", "bold");
//       doc.setFontSize(11);
//       doc.text(splitQText, margin, yPos);
//       yPos += splitQText.length * 5 + 3;

//       doc.setFont("helvetica", "normal");
//       doc.setFontSize(10);
//       doc.text(splitAText, margin, yPos);
//       yPos += splitAText.length * 5 + 10;
//     });

//     doc.save(`${testPaper.title.replace(/\s+/g, '_')}_Answer_Key.pdf`);
//   };

//   const handleSubmitTest = async () => {
//     const isMCQTest = testPaper.paperFormat === 'MCQ';

//     if (!isMCQTest && !uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
//       return alert('Please upload your answer sheet PDF before submitting!');
//     }

//     setIsSubmitting(true);

//     try {
//       const token = localStorage.getItem('token');
//       let finalFileUrl = "";

//       if (!isMCQTest && uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
//         const formData = new FormData();
//         formData.append('pdf', uploadedFile);

//         const uploadRes = await fetch(`${API_BASE_URL}/api/upload-pdf`, {
//           method: 'POST',
//           body: formData
//         });

//         if (!uploadRes.ok) {
//           throw new Error("Failed to upload the PDF. Please check your internet connection and try again.");
//         }

//         const uploadData = await uploadRes.json();
//         finalFileUrl = uploadData.fileUrl;
//       }

//       const response = await fetch(`${API_BASE_URL}/api/tests/submit`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({
//           testPaperId: testPaper._id,
//           mcqAnswers: isMCQTest ? mcqAnswers : {},
//           timeLeftSeconds: timeLeft,
//           uploadedFileUrl: finalFileUrl,
//           checkMode: isMCQTest ? 'auto' : selectedCheckMode
//         })
//       });

//       const result = await response.json();

//       if (response.ok) {
//         if (isMCQTest) {
//           alert(`🎉 Test Graded! You scored ${result.scoreSecured} out of ${result.totalMarks}.`);
//         } else {
//           if (selectedCheckMode === 'self') {
//             downloadAnswerKey();
//             alert(`✅ Test Submitted! Your answer key is downloading. Compare your physical answers to the key!`);
//           } else {
//             alert(`✅ Document uploaded securely! Your paper has been submitted for ${selectedCheckMode.toUpperCase()} evaluation.`);
//           }
//         }
//         navigate('/dashboard');
//       } else {
//         throw new Error(result.message);
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error submitting test: " + err.message);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handlePrint = () => window.print();

//   // ==========================================
//   // 4. LOADING & ERROR SCREENS
//   // ==========================================
//   if (isLoading) {
//     return (
//       <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
//         <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-6 shadow-sm"></div>
//         <h2 className="text-xl sm:text-2xl font-serif text-[#5B7B5B] font-bold tracking-tight">Generating your test...</h2>
//         <p className="text-xs sm:text-sm text-neutral-500 mt-2 font-medium">Our AI is fetching the best questions from the master bank.</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
//         <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100"><X className="w-8 h-8 sm:w-10 sm:h-10" /></div>
//         <h2 className="text-xl sm:text-2xl font-serif text-neutral-900 font-bold tracking-tight">Oops! Something went wrong.</h2>
//         <p className="text-sm text-neutral-600 mt-3 max-w-md">{error}</p>
//         <button onClick={() => navigate('/dashboard')} className="mt-8 px-8 py-3.5 bg-[#5B7B5B] text-white rounded-2xl font-bold hover:bg-[#4A644A] transition-all shadow-md hover:-translate-y-1 text-sm">Return to Dashboard</button>
//       </div>
//     );
//   }

//   // ==========================================
//   // 5. DYNAMIC HELPER VARIABLES
//   // ==========================================
//   const isMCQTest = testPaper.paperFormat === 'MCQ';
//   const totalQuestions = testPaper.questions.length;
//   const currentQ = testPaper.questions[activeQuestionIndex];

//   const qData = currentQ.questionId || currentQ;
//   const qText = qData.questionText || qData.text || "Question text missing";
//   const qOptions = qData.options || [];
//   const qHint = qData.hint || "";
//   const qId = qData._id || currentQ._id;
//   const qMarks = currentQ.marksAllocated || qData.marks || 1;

//   const isQuestionAnswered = (id) => isMCQTest ? !!mcqAnswers[id] : !!solvedQuestions[id];

//   const answeredCount = testPaper.questions.filter(q => {
//     const id = q.questionId?._id || q.questionId || q._id;
//     return isQuestionAnswered(id);
//   }).length;


//   // ==========================================
//   // RENDER UI
//   // ==========================================
//   return (
//     <>
//       <style>{`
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
//           transition: all 0.3s ease;
//         }
        
//         @media print {
//           * { overflow: visible !important; height: auto !important; max-height: none !important; }
//           #normal-ui { display: none !important; }
//           #print-all-container { display: block !important; width: 100% !important; background: white !important; }
//           .avoid-break { page-break-inside: avoid; break-inside: avoid; }
//         }
//       `}</style>

//       {/* 1. NORMAL SCREEN UI */}
//       <div id="normal-ui" className="flex-1 flex flex-col h-screen bg-[#FDFBF7] font-sans relative overflow-hidden">

//         {/* --- STICKY HEADER --- */}
//         <header className="bg-white/90 backdrop-blur-xl border-b border-neutral-200/60 px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex items-center justify-between shadow-sm shrink-0 z-40">
//           <div className="flex items-center gap-3 sm:gap-4">
//             <button onClick={() => navigate(-1)} className="p-2 sm:p-2.5 border border-neutral-200 rounded-[14px] hover:bg-neutral-50 transition-colors shadow-sm">
//               <ChevronLeft className="w-5 h-5 text-neutral-600" />
//             </button>
//             <div className="flex items-center gap-2.5">
//               <div className="w-9 h-9 sm:w-10 sm:h-10 bg-mist-green/30 text-primary rounded-full flex items-center justify-center shadow-inner border border-mist-green/50 shrink-0">
//                 <img src="/assets/Logos/HeyColugoLogo.webp" alt="Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
//               </div>
//               <h1 className="text-lg sm:text-xl font-serif text-[#5B7B5B] font-bold hidden sm:block tracking-tight">HeyColugo</h1>
//             </div>
//           </div>

//           {/* <div className="flex flex-col items-center">
//             <div className={`flex items-center gap-2 font-medium text-sm sm:text-base md:text-lg font-mono px-4 sm:px-6 py-2 rounded-full border shadow-sm transition-all duration-300 ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-[#F0F5F0] text-[#5B7B5B] border-[#5B7B5B]/20'}`}>
//               <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
//               {formatTime(timeLeft)}
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             <button onClick={() => setIsPaused(!isPaused)} className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm border ${isPaused ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'}`}>
//               {isPaused ? <Play className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Pause className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
//               <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
//             </button>
//           </div> */}

//           <div className="flex flex-col items-center">
//             <div className={`flex items-center gap-2 font-medium text-sm sm:text-base md:text-lg font-mono px-4 sm:px-6 py-2 rounded-full border shadow-sm transition-all duration-300 ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-[#F0F5F0] text-[#5B7B5B] border-[#5B7B5B]/20'}`}>
//               <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
//               {formatTime(timeLeft)}
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             <button
//               onClick={handlePauseToggle}
//               disabled={isSyncingPause}
//               className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm border ${isPaused
//                   ? 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100'
//                   : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
//                 } ${isSyncingPause ? 'opacity-50 cursor-wait' : ''}`}
//             >
//               {isPaused ? <Play className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Pause className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
//               <span className="hidden sm:inline">
//                 {isSyncingPause ? 'Saving...' : (isPaused ? 'Resume' : 'Pause')}
//               </span>
//             </button>
//           </div>
//         </header>

//         {/* --- MAIN SCROLLABLE CONTENT --- */}
//         <div className="flex-1 overflow-y-auto hide-scroll pb-[120px] md:pb-32">

//           {/* Subtle Background Glow */}
//           <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#7C9A7B] rounded-full mix-blend-multiply filter blur-[120px] opacity-[0.05] pointer-events-none"></div>

//           <div className="max-w-[1400px] mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 relative z-10">

//             {/* --- TEST HEADER INFO --- */}
//             <div
//               className="glass-card rounded-[32px] p-5 sm:p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-5 sm:gap-6 animate-slide-up-fade"
//               style={{ animationDelay: '0.1s' }}
//             >
//               <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>

//               <div className="flex items-center gap-4 sm:gap-5 relative z-10 w-full md:w-auto">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-[20px] flex items-center justify-center text-[#5B7B5B] border border-mist-green/40 shadow-inner shrink-0">
//                   <FileText className="w-6 h-6 sm:w-8 sm:h-8" />
//                 </div>
//                 <div>
//                   <h2 className="text-lg sm:text-xl md:text-2xl font-serif text-neutral-900 font-bold flex flex-wrap items-center gap-2 tracking-tight leading-tight">
//                     {testPaper.title} <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
//                   </h2>
//                   <p className="text-[11px] sm:text-sm text-neutral-500 mt-1 sm:mt-1.5 font-bold tracking-wide uppercase flex flex-wrap gap-2">
//                     <span className="text-[#5B7B5B]">{testPaper.subject}</span>
//                     <span className="text-neutral-300">|</span>
//                     {testPaper.paperFormat}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between w-full md:w-auto gap-4 sm:gap-8 relative z-10 bg-white/60 backdrop-blur-md p-3 sm:p-4 rounded-[20px] border border-neutral-100 shadow-sm">
//                 <div className="text-center px-2 sm:px-4">
//                   <p className="text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5">Total Marks</p>
//                   <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold">{testPaper.totalMarks}</p>
//                 </div>
//                 <div className="w-px h-10 sm:h-12 bg-neutral-200/60"></div>
//                 <div className="text-center px-2 sm:px-4">
//                   <p className="text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5">Questions</p>
//                   <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold">{totalQuestions}</p>
//                 </div>
//               </div>

//               <img src="/assets/Caracters/Plantss.webp" alt="Leaf" className="absolute -right-6 -bottom-6 w-32 h-32 object-contain pointer-events-none opacity-20 md:opacity-100" />
//             </div>

//             {/* --- MAIN SPLIT LAYOUT --- */}
//             <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 sm:gap-8">

//               {/* LEFT: QUESTION AREA */}
//               <div className="flex flex-col gap-5 sm:gap-6">

//                 {/* Motivational Header */}
//                 <div
//                   className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-mist-green/30 pb-4 sm:pb-5 px-2 gap-4 animate-slide-up-fade"
//                   style={{ animationDelay: '0.2s' }}
//                 >
//                   <div className="flex items-center gap-3 sm:gap-5 w-full sm:w-auto">
//                     <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 relative">
//                       <img src="/assets/Caracters/TestPlant.webp" alt="Mascot" className="w-full h-full object-contain animate-float drop-shadow-md" />
//                     </div>
//                     <div className="bg-white border border-[#5B7B5B]/10 px-4 sm:px-5 py-3 sm:py-3.5 rounded-[20px] rounded-tl-none shadow-sm flex-1 sm:flex-auto">
//                       <h3 className="text-[#5B7B5B] font-bold flex items-center gap-2 text-xs sm:text-sm tracking-tight">
//                         {isMCQTest ? "Select the best option!" : "Take your time. You've got this!"} <Leaf className="w-3.5 h-3.5" />
//                       </h3>
//                       <p className="text-[10px] sm:text-xs text-neutral-500 mt-1 font-medium leading-relaxed">
//                         {isMCQTest ? "Use the strike tool to eliminate wrong answers." : "Write answers physically, evaluate them later."}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="text-xs sm:text-sm font-black text-[#5B7B5B] bg-[#F0F5F0] border border-[#5B7B5B]/20 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] shrink-0 shadow-inner tracking-wide w-full sm:w-auto text-center sm:text-left">
//                     {isMCQTest ? `Answered: ${answeredCount} / ${totalQuestions}` : `Question ${activeQuestionIndex + 1} of ${totalQuestions}`}
//                   </div>
//                 </div>

//                 {/* Toolbar */}
//                 <div
//                   className="flex overflow-x-auto hide-scroll items-center gap-2 sm:gap-3 px-1 pb-2 sm:pb-0 animate-slide-up-fade"
//                   style={{ animationDelay: '0.3s' }}
//                 >
//                   {/* <button onClick={() => toggleTool('highlight')} className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-sm ${activeTool === 'highlight' ? 'bg-[#F0F5F0] border-2 border-[#5B7B5B]/50 text-[#5B7B5B] scale-105' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:shadow-md'}`}>
//                     <Highlighter className="w-4 h-4" /> Highlight
//                   </button> */}
//                   {isMCQTest && (
//                     <button onClick={() => toggleTool('strike')} className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-sm ${activeTool === 'strike' ? 'bg-[#FDF3F3] border-2 border-red-300 text-red-600 scale-105' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:shadow-md'}`}>
//                       <Strikethrough className="w-4 h-4" /> {activeTool === 'strike' ? 'Eliminating...' : 'Strike Options'}
//                     </button>
//                   )}
//                   <button onClick={() => setShowHint(!showHint)} className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-sm ml-auto ${showHint ? 'bg-[#F0F5F0] text-[#5B7B5B] border-2 border-[#5B7B5B]/40' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:shadow-md'}`}>
//                     <Lightbulb className={`w-4 h-4 ${showHint ? 'fill-[#5B7B5B]' : ''}`} /> Hint
//                   </button>
//                 </div>

//                 {/* Main Question Box */}
//                 <div
//                   className="glass-card rounded-[32px] p-5 sm:p-8 relative flex flex-col min-h-[300px] sm:min-h-[400px] animate-slide-up-fade"
//                   style={{ animationDelay: '0.4s' }}
//                 >
//                   <div className="absolute left-10 sm:left-14 top-0 bottom-0 w-px bg-neutral-200/60 hidden sm:block z-0"></div>

//                   <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 relative z-10 w-full">

//                     <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-[20px] bg-white border border-mist-green/40 shadow-sm flex items-center justify-center font-serif text-[#5B7B5B] font-bold text-lg sm:text-xl">
//                       Q.{currentQ.questionNumber}
//                     </div>

//                     <div className="flex-1 w-full max-w-full">

//                       <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
//                         <p className={`text-neutral-900 text-base sm:text-lg md:text-[19px] leading-relaxed font-medium tracking-tight ${activeTool === 'highlight' ? 'selection:bg-[#F0F5F0] selection:text-[#5B7B5B]' : ''}`}>
//                           {qText}
//                         </p>
//                         <div className="text-right text-[10px] sm:text-xs font-black text-[#5B7B5B] uppercase tracking-widest shrink-0 bg-[#F0F5F0] border border-[#5B7B5B]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[12px] shadow-inner self-start">
//                           [ {qMarks} {qMarks > 1 ? 'marks' : 'mark'} ]
//                         </div>
//                       </div>

//                       {/* HINT DROPDOWN */}
//                       <div className={`transition-all duration-500 overflow-hidden ${showHint && qHint ? 'max-h-96 opacity-100 mb-6 sm:mb-8' : 'max-h-0 opacity-0 mb-0'}`}>
//                         <div className="bg-[#F9FBF9] border border-[#7C9A7B]/30 rounded-[24px] p-5 sm:p-6 relative shadow-inner">
//                           <button onClick={() => setShowHint(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 transition-colors bg-white p-1.5 rounded-full shadow-sm hover:scale-110 transform"><X className="w-4 h-4" /></button>
//                           <div className="flex items-center gap-2 text-[#5B7B5B] font-bold mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-wider">
//                             <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 fill-[#5B7B5B]" /> Hint
//                           </div>
//                           <p className="text-xs sm:text-sm text-neutral-700 font-medium leading-relaxed pr-8">{qHint}</p>
//                         </div>
//                       </div>

//                       {/* CONDITIONAL RENDER: MCQ vs SUBJECTIVE */}
//                       {isMCQTest ? (
//                         <div className="space-y-3 sm:space-y-4 w-full mt-auto">
//                           {qOptions.map((opt, idx) => {
//                             const isSelected = mcqAnswers[qId] === opt;
//                             const isCrossedOut = (crossedOutOptions[qId] || []).includes(opt);

//                             let buttonStyle = "border-neutral-200 bg-white hover:border-[#7C9A7B]/50 hover:shadow-md text-neutral-700";
//                             if (isSelected) buttonStyle = "border-[#5B7B5B] bg-[#F0F5F0] text-[#5B7B5B] shadow-sm transform -translate-y-0.5";
//                             if (isCrossedOut) buttonStyle = "border-neutral-200 bg-neutral-50/50 text-neutral-400 opacity-50";
//                             if (activeTool === 'strike' && !isCrossedOut) buttonStyle += " hover:bg-red-50 hover:border-red-300 hover:text-red-500 cursor-crosshair";

//                             return (
//                               <button key={idx} onClick={() => handleMcqOptionClick(qId, opt)} className={`w-full text-left p-4 sm:p-5 rounded-[20px] border-2 transition-all duration-300 font-medium flex items-start gap-3 sm:gap-4 text-sm sm:text-base ${buttonStyle}`}>
//                                 <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isSelected ? 'border-[#5B7B5B]' : isCrossedOut ? 'border-neutral-300 bg-neutral-200' : 'border-neutral-300'}`}>
//                                   {isSelected && <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#5B7B5B] rounded-full"></div>}
//                                   {isCrossedOut && <X className="w-3 h-3 sm:w-4 sm:h-4 text-neutral-500" />}
//                                 </div>
//                                 <span className={`${isCrossedOut ? 'line-through decoration-red-300/50 decoration-2' : ''} leading-relaxed`}>{opt}</span>
//                               </button>
//                             )
//                           })}
//                         </div>
//                       ) : (
//                         // SUBJECTIVE "MARK AS SOLVED"
//                         <div className="mt-8 flex flex-col items-center justify-center p-6 sm:p-10 bg-white border-2 border-dashed border-[#5B7B5B]/30 rounded-[32px] text-center shadow-sm">
//                           <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F0F5F0] border border-[#5B7B5B]/20 rounded-[24px] flex items-center justify-center shadow-inner mb-4 sm:mb-5">
//                             <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-[#5B7B5B]" />
//                           </div>
//                           <h4 className="text-lg sm:text-xl font-serif font-bold text-neutral-900 mb-2">Solve on Paper</h4>
//                           <p className="text-xs sm:text-sm text-neutral-500 max-w-md mb-6 sm:mb-8 leading-relaxed font-medium">
//                             Please solve this question physically on a piece of paper or notebook. Once you're done, mark it as completed below.
//                           </p>
//                           <button
//                             onClick={() => toggleSolved(qId)}
//                             className={`px-6 sm:px-10 py-3 sm:py-4 rounded-[20px] font-bold text-sm sm:text-base transition-all duration-300 flex items-center gap-2.5 shadow-sm ${solvedQuestions[qId] ? 'bg-[#5B7B5B] text-white shadow-md transform hover:-translate-y-1' : 'bg-white border-2 border-neutral-200 text-neutral-700 hover:border-[#5B7B5B] hover:shadow-md'}`}
//                           >
//                             {solvedQuestions[qId] ? <><CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" /> Completed</> : "Mark as Completed"}
//                           </button>
//                         </div>
//                       )}

//                     </div>
//                   </div>
//                 </div>

//               </div>

//               {/* RIGHT: NAVIGATOR & TOOLS */}
//               <div className="flex flex-col gap-6">

//                 <div
//                   className="glass-card rounded-[32px] p-6 border border-mist-green/40 flex flex-col animate-slide-up-fade"
//                   style={{ animationDelay: '0.5s' }}
//                 >
//                   <h3 className="font-serif text-[#5B7B5B] font-bold flex items-center justify-between mb-2 text-lg">
//                     Navigator <Leaf className="w-4 h-4 sm:w-5 sm:h-5 opacity-50" />
//                   </h3>
//                   <p className="text-[10px] sm:text-xs text-neutral-500 mb-6 font-semibold tracking-wide">Tap a number to jump to a question</p>

//                   <div className="grid grid-cols-5 sm:grid-cols-6 xl:grid-cols-5 gap-2 sm:gap-3">
//                     {testPaper.questions.map((q, i) => {
//                       const num = i + 1;
//                       const isCurrent = i === activeQuestionIndex;
//                       const loopQId = q.questionId?._id || q.questionId || q._id;
//                       const isAnswered = isQuestionAnswered(loopQId);

//                       let stateClass = "bg-white border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]/50 hover:shadow-sm";
//                       if (isCurrent) stateClass = "bg-neutral-900 border-neutral-900 text-white shadow-md transform scale-105";
//                       else if (isAnswered) stateClass = "bg-[#7C9A7B] border-[#7C9A7B] text-white font-bold shadow-sm opacity-90";

//                       return (
//                         <button
//                           key={num}
//                           onClick={() => {
//                             setActiveQuestionIndex(i);
//                             setShowHint(false);
//                           }}
//                           className={`w-full aspect-square rounded-[14px] sm:rounded-[16px] border-2 flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${stateClass}`}
//                         >
//                           {num}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div
//                   className="glass-card rounded-[24px] p-5 border border-mist-green/40 flex items-center gap-4 animate-slide-up-fade"
//                   style={{ animationDelay: '0.6s' }}
//                 >
//                   <div className="flex-1 space-y-4">
//                     <div>
//                       <h3 className="text-xs sm:text-sm font-bold text-neutral-900 flex items-center gap-2 mb-1.5">
//                         <FileText className="w-4 h-4 text-[#5B7B5B]" /> Save Questions
//                       </h3>
//                       <p className="text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-widest leading-relaxed">Download for offline practice.</p>
//                     </div>
//                     <button onClick={handlePrint} className="w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 bg-white border border-neutral-200 rounded-[14px] text-[11px] sm:text-xs font-bold text-neutral-700 hover:border-[#5B7B5B] hover:text-[#5B7B5B] transition-colors shadow-sm">
//                       <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Print / PDF
//                     </button>
//                   </div>
//                 </div>

//               </div>
//             </div>

//             {/* --- CONDITIONAL SUBMIT AREA --- */}
//             {isMCQTest ? (
//               <div className="mt-8 pt-8 border-t border-mist-green/30 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>
//                 <div className="bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] rounded-[32px] p-6 sm:p-8 md:p-10 border border-[#5B7B5B]/20 shadow-inner flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left relative overflow-hidden">
//                   <div className="relative z-10 flex-1">
//                     <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#4A644A] font-bold mb-2 sm:mb-3 tracking-tight">Ready to finish?</h3>
//                     <p className="text-xs sm:text-sm text-[#5B7B5B] font-medium max-w-lg mx-auto md:mx-0 leading-relaxed">
//                       You have answered <strong className="text-neutral-900 font-black">{answeredCount} out of {totalQuestions}</strong> questions. Your multiple choice test will be graded instantly.
//                     </p>
//                   </div>
//                   <button onClick={handleSubmitTest} disabled={isSubmitting} className="w-full md:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-neutral-900 text-white font-bold rounded-[20px] hover:bg-[#5B7B5B] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 text-sm sm:text-base relative z-10 disabled:opacity-50">
//                     {isSubmitting ? <span className="animate-pulse">Submitting...</span> : <><Bot className="w-5 h-5 sm:w-6 sm:h-6" /> Submit for Instant Grading</>}
//                   </button>
//                   <Sparkles className="absolute left-10 bottom-10 w-24 h-24 text-white opacity-20 pointer-events-none rotate-12" />
//                 </div>
//               </div>
//             ) : (
//               <div className="mt-8 pt-8 border-t border-mist-green/30 space-y-5 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>
//                 <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-neutral-900 font-bold tracking-tight mb-2 sm:mb-4 text-center md:text-left">Submit Your Written Answers</h3>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
//                   <button onClick={() => setSelectedCheckMode('self')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'self' ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50 hover:shadow-md hover:-translate-y-1'}`}>
//                     <div className="flex items-center justify-between w-full mb-5">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-50 rounded-[20px] flex items-center justify-center text-emerald-600 border border-emerald-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><UserCheck className="w-6 h-6 sm:w-7 sm:h-7" /></div>
//                       <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'self' ? 'text-[#5B7B5B] translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-emerald-500'}`} />
//                     </div>
//                     <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">Self Check</h4>
//                     <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Download the official answer key to self-evaluate.</p>
//                   </button>

//                   <button onClick={() => setSelectedCheckMode('ai')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'ai' ? 'border-[#7E57C2] bg-[#F4F0F9] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-[#7E57C2]/50 hover:shadow-md hover:-translate-y-1'}`}>
//                     <div className="flex items-center justify-between w-full mb-5">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-50 rounded-[20px] flex items-center justify-center text-purple-600 border border-purple-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><Bot className="w-6 h-6 sm:w-7 sm:h-7" /></div>
//                       <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'ai' ? 'text-[#7E57C2] translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-purple-500'}`} />
//                     </div>
//                     <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">AI Check</h4>
//                     <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Upload PDF for instant AI feedback.</p>
//                   </button>

//                   <button onClick={() => setSelectedCheckMode('expert')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'expert' ? 'border-amber-500 bg-[#FFF9E6] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-amber-500/50 hover:shadow-md hover:-translate-y-1'}`}>
//                     <div className="flex items-center justify-between w-full mb-5">
//                       <div className="w-12 h-12 sm:w-14 sm:h-14 bg-amber-50 rounded-[20px] flex items-center justify-center text-amber-500 border border-amber-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><UserCog className="w-6 h-6 sm:w-7 sm:h-7" /></div>
//                       <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'expert' ? 'text-amber-500 translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-amber-500'}`} />
//                     </div>
//                     <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">Expert Check</h4>
//                     <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Upload PDF for detailed teacher evaluation.</p>
//                   </button>
//                 </div>

//                 {selectedCheckMode && (
//                   <div className="mt-6 p-6 sm:p-8 bg-white border border-mist-green/40 rounded-[32px] shadow-md animate-in fade-in slide-in-from-bottom-4 duration-500">
//                     {selectedCheckMode === 'self' && (
//                       <div className="flex flex-col items-center text-center space-y-4 sm:space-y-5">
//                         <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#F0F5F0] text-[#5B7B5B] rounded-[24px] flex items-center justify-center shadow-inner"><Download className="w-7 h-7 sm:w-8 sm:h-8" /></div>
//                         <div>
//                           <h4 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-1">Download Answer Key</h4>
//                           <p className="text-xs sm:text-sm text-neutral-500 font-medium max-w-sm mx-auto">Get the official answer sheet to evaluate your performance physically.</p>
//                         </div>
//                         <button onClick={handleSubmitTest} disabled={isSubmitting} className="mt-2 px-8 sm:px-10 py-3 sm:py-4 bg-[#5B7B5B] text-white font-bold text-sm sm:text-base rounded-[20px] hover:bg-[#4A644A] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2.5">
//                           {isSubmitting ? "Finishing..." : <><Download className="w-5 h-5" /> Download Key & Finish Test</>}
//                         </button>
//                       </div>
//                     )}

//                     {(selectedCheckMode === 'ai' || selectedCheckMode === 'expert') && (
//                       <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6">
//                         <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] flex items-center justify-center shadow-inner ${selectedCheckMode === 'ai' ? 'bg-[#F4F0F9] text-[#7E57C2]' : 'bg-[#FFF9E6] text-amber-500'}`}>
//                           <Upload className="w-7 h-7 sm:w-8 sm:h-8" />
//                         </div>
//                         <div>
//                           <h4 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-1">Upload Your Answer Sheet</h4>
//                           <p className="text-xs sm:text-sm text-neutral-500 font-medium">Please upload your scanned answers in PDF format.</p>
//                         </div>

//                         <div className="w-full max-w-lg border-2 border-dashed border-neutral-300 rounded-[32px] p-8 sm:p-10 bg-[#FDFBF7] hover:bg-white hover:border-[#5B7B5B] transition-all duration-300 relative cursor-pointer group shadow-sm hover:shadow-md">
//                           <input type="file" accept=".pdf" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
//                           <div className="flex flex-col items-center gap-3 pointer-events-none">
//                             <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-400 group-hover:text-[#5B7B5B] transition-colors group-hover:-translate-y-2 duration-300" />
//                             <span className="text-xs sm:text-sm font-bold text-neutral-700">{uploadedFile ? uploadedFile.name : 'Tap or drag PDF to upload'}</span>
//                             {!uploadedFile && <span className="text-[10px] sm:text-xs font-medium text-neutral-400">PDFs up to 10MB</span>}
//                           </div>
//                         </div>

//                         {uploadedFile && (
//                           <button onClick={handleSubmitTest} disabled={isSubmitting} className="px-8 sm:px-12 py-3.5 sm:py-4 bg-neutral-900 text-white font-bold text-sm sm:text-base rounded-[20px] hover:bg-[#5B7B5B] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2.5 w-full md:w-auto justify-center">
//                             {isSubmitting ? "Uploading Securely..." : <>Submit Document <ArrowRight className="w-5 h-5" /></>}
//                           </button>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}

//           </div>
//         </div>

//         {/* --- STICKY FOOTER ACTION BAR --- */}
//         <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 px-4 sm:px-6 md:px-8 py-4 sm:py-5 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
//           <div className="max-w-[1400px] mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4">

//             <button className="hidden md:flex items-center gap-2 text-neutral-400 hover:text-red-500 text-xs sm:text-sm font-bold transition-colors uppercase tracking-widest mr-auto sm:mr-0">
//               <Flag className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> Report Issue
//             </button>

//             <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
//               <button
//                 onClick={() => setActiveQuestionIndex(prev => Math.max(0, prev - 1))}
//                 className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white border border-neutral-200 rounded-[20px] text-xs sm:text-sm font-bold transition-all shadow-sm ${activeQuestionIndex === 0 ? 'opacity-50 cursor-not-allowed text-neutral-400' : 'text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5'}`}
//                 disabled={activeQuestionIndex === 0}
//               >
//                 <ArrowLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> Prev
//               </button>
//               <button
//                 onClick={() => {
//                   if (activeQuestionIndex < totalQuestions - 1) setActiveQuestionIndex(prev => prev + 1);
//                   else window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//                 }}
//                 className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 sm:px-12 py-3.5 sm:py-4 bg-neutral-900 rounded-[20px] text-xs sm:text-sm font-bold text-white hover:bg-[#5B7B5B] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
//               >
//                 {activeQuestionIndex < totalQuestions - 1 ? (<>Next <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" /></>) : (<>Finish <Send onClick={handleSubmitTest} className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" /></>)}
//               </button>
//             </div>
//           </div>
//         </div>

//       </div>

//       {/* 2. HIDDEN PRINT CONTAINER (Fixed for Subjective) */}
//       <div id="print-all-container" className="hidden bg-white text-neutral-900 font-sans w-full">
//         <div className="border-b border-neutral-200 pb-6 mb-8 flex items-center justify-between pt-4">
//           <div>
//             <h1 className="text-3xl font-serif text-[#5B7B5B] font-bold flex items-center gap-2"><Leaf className="w-8 h-8" /> HeyColugo</h1>
//             <h2 className="text-xl font-bold mt-2">{testPaper?.title}</h2>
//             <p className="text-neutral-500 font-medium capitalize">{testPaper?.subject} • {isMCQTest ? 'MCQ Format' : 'Subjective Format'}</p>
//           </div>
//           <div className="text-right">
//             <p className="text-lg font-bold">Total Marks: {testPaper?.totalMarks}</p>
//             <p className="text-neutral-500">Questions: {totalQuestions}</p>
//           </div>
//         </div>

//         <div className="space-y-12">
//           {testPaper?.questions.map((q, i) => {
//             const num = i + 1;
//             const safeQData = q.questionId || q;
//             const textToPrint = safeQData.questionText || safeQData.text;
//             const optionsToPrint = safeQData.options || [];

//             return (
//               <div key={q._id} className="avoid-break mb-12">
//                 <div className="flex gap-4 mb-4">
//                   <div className="font-serif font-bold text-lg text-[#5B7B5B]">Q.{num}</div>
//                   <div className="flex-1">
//                     <p className="text-lg leading-relaxed font-medium mb-4">{textToPrint}</p>
//                     {isMCQTest && (
//                       <div className="space-y-2">
//                         {optionsToPrint.map((opt, idx) => <p key={idx} className="text-base text-neutral-700">{opt}</p>)}
//                       </div>
//                     )}
//                   </div>
//                   <div className="text-sm font-bold text-neutral-400 shrink-0">[ {q.marksAllocated} marks ]</div>
//                 </div>

//                 {!isMCQTest && (
//                   <div className="ml-10 p-4 border-2 border-neutral-200 rounded-2xl bg-[#F9FBF9] min-h-[150px]">
//                     <p className="font-bold text-sm text-[#5B7B5B] mb-1 uppercase tracking-wider">Write your answer below:</p>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft, Pause, Play, MoreVertical, Highlighter, Strikethrough,
  FileText, Lightbulb, X, ChevronDown, UserCheck, Bot, UserCog,
  Flag, ArrowLeft, ArrowRight, Download, Printer, Leaf, Sparkles, Clock, BookOpen, Send, Upload, CheckCircle2
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { jsPDF } from "jspdf";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function TestPaper() {
  const navigate = useNavigate();
  const location = useLocation();

  const hasFetched = useRef(false);

  // --- REAL DATA STATES ---
  const [testPaper, setTestPaper] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeAttemptId, setActiveAttemptId] = useState(null);

  // --- SHARED UI STATES ---
  const [timeLeft, setTimeLeft] = useState(3600); // Default 1 hr, updated by DB
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [activeTool, setActiveTool] = useState(null);
  const [isSyncingPause, setIsSyncingPause] = useState(false); 

  // --- MCQ & SUBJECTIVE STATES ---
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [crossedOutOptions, setCrossedOutOptions] = useState({});
  const [solvedQuestions, setSolvedQuestions] = useState({});
  const [selectedCheckMode, setSelectedCheckMode] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ==========================================
  // 1.5 ANTI-CHEAT & EMERGENCY AUTO-SAVE
  // ==========================================
  // We use a ref to hold the absolute latest state without triggering infinite re-renders for the event listeners
  const latestData = useRef({
    attemptId: null,
    testPaper: null,
    timeLeft: 3600,
    answers: {},
    isPaused: false,
    isSubmitting: false // Prevents pausing if they are actually submitting
  });

  // Sync React state to the ref continuously 
  useEffect(() => {
    latestData.current = {
      attemptId: activeAttemptId,
      testPaper,
      timeLeft,
      answers: mcqAnswers,
      isPaused,
      isSubmitting
    };
  }, [activeAttemptId, testPaper, timeLeft, mcqAnswers, isPaused, isSubmitting]);

  // Attach the browser event listeners
  useEffect(() => {
    const triggerEmergencyPause = () => {
      const { attemptId, testPaper: tp, timeLeft: tl, answers, isPaused: currentlyPaused, isSubmitting: currentlySubmitting } = latestData.current;
      
      // Do nothing if there's no active attempt, it's already paused, or they are submitting
      if (!attemptId || !tp || currentlyPaused || currentlySubmitting) return;

      const token = localStorage.getItem('token');
      if (!token) return;

      const isMCQ = tp.paperFormat === 'MCQ';
      const currentResponses = isMCQ ? tp.questions.map(q => {
        const qId = q.questionId?._id || q.questionId || q._id;
        return {
          questionId: qId,
          userAnswer: answers[qId] || "",
          isAttempted: !!answers[qId]
        };
      }) : [];

      // 🔥 keepalive: true is the magic key that lets this run while the tab is closing
      fetch(`${API_BASE_URL}/api/tests/pause`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          testAttemptId: attemptId,
          timeLeftSeconds: tl,
          responses: currentResponses
        }),
        keepalive: true 
      }).catch(err => console.error("Emergency save failed:", err));
    };

    // Trigger 1: User switches tabs or minimizes the browser (Anti-Cheat)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && !latestData.current.isPaused && !latestData.current.isSubmitting) {
         triggerEmergencyPause();
         setIsPaused(true); // Force the UI into the paused/locked state
      }
    };

    // Trigger 2: User refreshes or closes the tab
    const handleBeforeUnload = () => {
      triggerEmergencyPause();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      // Trigger 3: Component unmounts (e.g., user clicks the Back button)
      triggerEmergencyPause();
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // ==========================================
  // 1. FETCH GENERATE / RESUME PAPER ON LOAD
  // ==========================================
  useEffect(() => {
    const fetchPaper = async () => {
      if (!location.state) {
        navigate('/dashboard');
        return;
      }
      if (hasFetched.current) return;
      hasFetched.current = true;

      try {
        const token = localStorage.getItem('token');
        const isResume = location.state.isResume;
        
        // Handle Resume vs Generate dynamically
        const endpoint = isResume ? '/api/tests/resume' : '/api/tests/generate';
        
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(isResume ? { testAttemptId: location.state.testAttemptId } : location.state)
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || "Failed to load test");
        }

        const data = await response.json();
        
        // Setup data depending on backend response structure (generate vs resume)
        const paperData = isResume ? (data.attempt.testPaperId || data.attempt.testPaper) : (data.testPaper || data);
        const attemptData = isResume ? data.attempt : (data.attempt || data);
        
        setTestPaper(paperData);
        setActiveAttemptId(attemptData._id); // Save attempt ID for pause/submit
        setTimeLeft(attemptData.timeLeftSeconds || paperData.durationSeconds || 3600);
        
        // If resuming, pre-fill previous answers
        if (isResume && attemptData.responses) {
          const restoredMcq = {};
          const restoredSolved = {};
          
          attemptData.responses.forEach(resp => {
            if (resp.isAttempted) {
              if (paperData.paperFormat === 'MCQ') {
                restoredMcq[resp.questionId] = resp.userAnswer;
              } else {
                restoredSolved[resp.questionId] = true;
              }
            }
          });
          
          if (paperData.paperFormat === 'MCQ') setMcqAnswers(restoredMcq);
          else setSolvedQuestions(restoredSolved);
        }

        setIsLoading(false);

      } catch (err) {
        console.error("Error loading test:", err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchPaper();
  }, [location.state, navigate]);


 // ==========================================
  // 2. PAUSE & RESUME LOGIC 
  // ==========================================
  const handlePauseToggle = async () => {
    setIsSyncingPause(true);
    try {
      const token = localStorage.getItem('token');
      
      if (!isPaused) {
        
        const isMCQ = testPaper.paperFormat === 'MCQ';
        
        // MCQ maps answers. Subjective sends an empty array
        const currentResponses = isMCQ ? testPaper.questions.map(q => {
          const qId = q.questionId?._id || q.questionId || q._id;
          return {
            questionId: qId,
            userAnswer: mcqAnswers[qId] || "",
            isAttempted: !!mcqAnswers[qId]
          };
        }) : []; // Subjective just pauses the timer
  
        const res = await fetch(`${API_BASE_URL}/api/tests/pause`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({
            testAttemptId: activeAttemptId, 
            timeLeftSeconds: timeLeft,
            responses: currentResponses
          })
        });
  
        if (res.ok) setIsPaused(true);
        else {
          const data = await res.json();
          alert(data.message || "Failed to save pause state to server.");
        }
      } 
      else {
        const res = await fetch(`${API_BASE_URL}/api/tests/resume`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ testAttemptId: activeAttemptId })
        });
  
        if (res.ok) setIsPaused(false);
        else {
          const data = await res.json();
          alert(data.message || "Failed to resume test on server.");
        }
      }
    } catch (error) {
      console.error("Pause toggle error:", error);
    } finally {
      setIsSyncingPause(false);
    }
  };

  // ==========================================
  // 3. TIMER LOGIC
  // ==========================================
  useEffect(() => {
    if (isPaused || timeLeft <= 0 || isLoading || error) return;
    const timerId = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timerId);
  }, [isPaused, timeLeft, isLoading, error]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // ==========================================
  // 4. HANDLERS & API SUBMIT
  // ==========================================
  const toggleTool = (tool) => setActiveTool(prev => prev === tool ? null : tool);

  const handleMcqOptionClick = (qId, option) => {
    if (activeTool === 'strike') {
      setCrossedOutOptions(prev => {
        const currentlyCrossed = prev[qId] || [];
        if (currentlyCrossed.includes(option)) {
          return { ...prev, [qId]: currentlyCrossed.filter(o => o !== option) };
        } else {
          if (mcqAnswers[qId] === option) {
            const newAnswers = { ...mcqAnswers };
            delete newAnswers[qId];
            setMcqAnswers(newAnswers);
          }
          return { ...prev, [qId]: [...currentlyCrossed, option] };
        }
      });
    } else {
      const currentlyCrossed = crossedOutOptions[qId] || [];
      if (currentlyCrossed.includes(option)) return;
      setMcqAnswers(prev => ({ ...prev, [qId]: option }));
    }
  };

  const handleMarkAsCompleted = (qId) => {
    setSolvedQuestions(prev => ({ ...prev, [qId]: true }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file);
  };

  const downloadAnswerKey = () => {
    const doc = new jsPDF();
    let yPos = 20;
    const margin = 15;
    const maxLineWidth = 180;

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(`HeyColugo - Answer Key`, margin, yPos);

    yPos += 8;
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Test: ${testPaper.title}`, margin, yPos);

    yPos += 15;

    testPaper.questions.forEach((q, i) => {
      const qData = q.questionId || q;
      const qText = `Q${i + 1}. ${qData.questionText || qData.text || 'Question text missing'} [${q.marksAllocated || qData.marks || 2} Marks]`;
      const aText = `Answer:\n${qData.sampleAnswer || 'No sample answer provided in database.'}`;

      const splitQText = doc.splitTextToSize(qText, maxLineWidth);
      const splitAText = doc.splitTextToSize(aText, maxLineWidth);
      const estimatedSpaceNeeded = (splitQText.length + splitAText.length) * 6 + 15;

      if (yPos + estimatedSpaceNeeded > 280) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(splitQText, margin, yPos);
      yPos += splitQText.length * 5 + 3;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(splitAText, margin, yPos);
      yPos += splitAText.length * 5 + 10;
    });

    doc.save(`${testPaper.title.replace(/\s+/g, '_')}_Answer_Key.pdf`);
  };

  const handleSubmitTest = async () => {
    const isMCQTest = testPaper.paperFormat === 'MCQ';

    if (!isMCQTest && !uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
      return alert('Please upload your answer sheet PDF before submitting!');
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      let finalFileUrl = "";

      if (!isMCQTest && uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
        const formData = new FormData();
        formData.append('pdf', uploadedFile);

        const uploadRes = await fetch(`${API_BASE_URL}/api/upload-pdf`, {
          method: 'POST',
          body: formData
        });

        if (!uploadRes.ok) {
          throw new Error("Failed to upload the PDF. Please check your internet connection and try again.");
        }

        const uploadData = await uploadRes.json();
        finalFileUrl = uploadData.fileUrl;
      }

      // Convert format for final submit
      const finalResponses = testPaper.questions.map(q => {
        const qId = q.questionId?._id || q.questionId || q._id;
        return {
          questionId: qId,
          userAnswer: isMCQTest ? (mcqAnswers[qId] || "") : "",
          isAttempted: isMCQTest ? !!mcqAnswers[qId] : !!solvedQuestions[qId]
        };
      });

      const response = await fetch(`${API_BASE_URL}/api/tests/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          testAttemptId: activeAttemptId,
          responses: finalResponses,
          timeLeftSeconds: timeLeft,
          uploadedFileUrl: finalFileUrl,
          checkMode: isMCQTest ? 'auto' : selectedCheckMode
        })
      });

      const result = await response.json();

      if (response.ok) {
        if (isMCQTest) {
          alert(`🎉 Test Graded! You scored ${result.scoreSecured} out of ${result.totalMarks}.`);
        } else {
          if (selectedCheckMode === 'self') {
            downloadAnswerKey();
            alert(`✅ Test Submitted! Your answer key is downloading. Compare your physical answers to the key!`);
          } else {
            alert(`✅ Document uploaded securely! Your paper has been submitted for ${selectedCheckMode.toUpperCase()} evaluation.`);
          }
        }
        navigate('/dashboard');
      } else {
        throw new Error(result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting test: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => window.print();

  // ==========================================
  // 5. LOADING & ERROR SCREENS
  // ==========================================
  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-6 shadow-sm"></div>
        <h2 className="text-xl sm:text-2xl font-serif text-[#5B7B5B] font-bold tracking-tight">Loading your test...</h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-2 font-medium">Getting everything ready.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100"><X className="w-8 h-8 sm:w-10 sm:h-10" /></div>
        <h2 className="text-xl sm:text-2xl font-serif text-neutral-900 font-bold tracking-tight">Oops! Something went wrong.</h2>
        <p className="text-sm text-neutral-600 mt-3 max-w-md">{error}</p>
        <button onClick={() => navigate('/dashboard')} className="mt-8 px-8 py-3.5 bg-[#5B7B5B] text-white rounded-2xl font-bold hover:bg-[#4A644A] transition-all shadow-md hover:-translate-y-1 text-sm">Return to Dashboard</button>
      </div>
    );
  }

  // ==========================================
  // 6. DYNAMIC HELPER VARIABLES
  // ==========================================
  const isMCQTest = testPaper.paperFormat === 'MCQ';
  const totalQuestions = testPaper.questions.length;
  const currentQ = testPaper.questions[activeQuestionIndex];

  const qData = currentQ.questionId || currentQ;
  const qText = qData.questionText || qData.text || "Question text missing";
  const qOptions = qData.options || [];
  const qHint = qData.hint || "";
  const qId = qData._id || currentQ._id;
  const qMarks = currentQ.marksAllocated || qData.marks || 1;

  const isQuestionAnswered = (id) => isMCQTest ? !!mcqAnswers[id] : !!solvedQuestions[id];

  const answeredCount = testPaper.questions.filter(q => {
    const id = q.questionId?._id || q.questionId || q._id;
    return isQuestionAnswered(id);
  }).length;


  // ==========================================
  // RENDER UI
  // ==========================================
  return (
    <>
      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
          animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0; 
        }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
          transition: all 0.3s ease;
        }
        
        @media print {
          * { overflow: visible !important; height: auto !important; max-height: none !important; }
          #normal-ui { display: none !important; }
          #print-all-container { display: block !important; width: 100% !important; background: white !important; }
          .avoid-break { page-break-inside: avoid; break-inside: avoid; }
        }
      `}</style>

      {/* 1. NORMAL SCREEN UI */}
      <div id="normal-ui" className="flex-1 flex flex-col h-screen bg-[#FDFBF7] font-sans relative overflow-hidden">

        {/* --- STICKY HEADER --- */}
        <header className="bg-white/90 backdrop-blur-xl border-b border-neutral-200/60 px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex items-center justify-between shadow-sm shrink-0 z-40">
          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => navigate(-1)} className="p-2 sm:p-2.5 border border-neutral-200 rounded-[14px] hover:bg-neutral-50 transition-colors shadow-sm">
              <ChevronLeft className="w-5 h-5 text-neutral-600" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-mist-green/30 text-primary rounded-full flex items-center justify-center shadow-inner border border-mist-green/50 shrink-0">
                <img src="/assets/Logos/HeyColugoLogo.webp" alt="Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
              </div>
              <h1 className="text-lg sm:text-xl font-serif text-[#5B7B5B] font-bold hidden sm:block tracking-tight">HeyColugo</h1>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className={`flex items-center gap-2 font-medium text-sm sm:text-base md:text-lg font-mono px-4 sm:px-6 py-2 rounded-full border shadow-sm transition-all duration-300 ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-[#F0F5F0] text-[#5B7B5B] border-[#5B7B5B]/20'}`}>
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* Pause button now available for all test types */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePauseToggle}
              disabled={isSyncingPause}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-[16px] text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm border ${isPaused
                  ? 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                } ${isSyncingPause ? 'opacity-50 cursor-wait' : ''}`}
            >
              {isPaused ? <Play className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Pause className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
              <span className="hidden sm:inline">
                {isSyncingPause ? 'Saving...' : (isPaused ? 'Resume' : 'Pause')}
              </span>
            </button>
          </div>
        </header>

        {/* --- MAIN SCROLLABLE CONTENT --- */}
        <div className="flex-1 overflow-y-auto hide-scroll pb-[120px] md:pb-32">
          
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#7C9A7B] rounded-full mix-blend-multiply filter blur-[120px] opacity-[0.05] pointer-events-none"></div>

          <div className="max-w-[1400px] mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 relative z-10">

            {/* Anti-Cheat Overlay active when paused */}
            {isPaused ? (
              <div className="flex flex-col items-center justify-center p-12 sm:p-24 bg-white/80 backdrop-blur-md rounded-[32px] border border-neutral-200 shadow-sm text-center animate-slide-up-fade mt-10">
                <Pause className="w-16 h-16 text-amber-500 mb-6" />
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 mb-4">Test Paused</h3>
                <p className="text-neutral-500 max-w-lg text-sm sm:text-base mb-8 leading-relaxed">
                  Your timer is frozen and your progress is securely saved. The questions have been hidden to ensure test integrity. 
                </p>
                <button
                  onClick={handlePauseToggle}
                  disabled={isSyncingPause}
                  className="px-8 py-3.5 bg-amber-500 text-white font-bold rounded-[20px] hover:bg-amber-600 transition-all shadow-md flex items-center gap-2"
                >
                  <Play className="w-5 h-5" /> {isSyncingPause ? "Resuming..." : "Resume Test"}
                </button>
              </div>
            ) : (
              <>
                {/* --- TEST HEADER INFO --- */}
                <div
                  className="glass-card rounded-[32px] p-5 sm:p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-5 sm:gap-6 animate-slide-up-fade"
                  style={{ animationDelay: '0.1s' }}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>

                  <div className="flex items-center gap-4 sm:gap-5 relative z-10 w-full md:w-auto">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-[20px] flex items-center justify-center text-[#5B7B5B] border border-mist-green/40 shadow-inner shrink-0">
                      <FileText className="w-6 h-6 sm:w-8 sm:h-8" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl md:text-2xl font-serif text-neutral-900 font-bold flex flex-wrap items-center gap-2 tracking-tight leading-tight">
                        {testPaper.title} <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                      </h2>
                      <p className="text-[11px] sm:text-sm text-neutral-500 mt-1 sm:mt-1.5 font-bold tracking-wide uppercase flex flex-wrap gap-2">
                        <span className="text-[#5B7B5B]">{testPaper.subject}</span>
                        <span className="text-neutral-300">|</span>
                        {testPaper.paperFormat}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full md:w-auto gap-4 sm:gap-8 relative z-10 bg-white/60 backdrop-blur-md p-3 sm:p-4 rounded-[20px] border border-neutral-100 shadow-sm">
                    <div className="text-center px-2 sm:px-4">
                      <p className="text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5">Total Marks</p>
                      <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold">{testPaper.totalMarks}</p>
                    </div>
                    <div className="w-px h-10 sm:h-12 bg-neutral-200/60"></div>
                    <div className="text-center px-2 sm:px-4">
                      <p className="text-[9px] sm:text-[10px] text-neutral-400 uppercase tracking-widest font-black mb-1 sm:mb-1.5">Questions</p>
                      <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold">{totalQuestions}</p>
                    </div>
                  </div>

                  <img src="/assets/Caracters/Plantss.webp" alt="Leaf" className="absolute -right-6 -bottom-6 w-32 h-32 object-contain pointer-events-none opacity-20 md:opacity-100" />
                </div>

                {/* --- MAIN SPLIT LAYOUT --- */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 sm:gap-8">

                  {/* LEFT: QUESTION AREA */}
                  <div className="flex flex-col gap-5 sm:gap-6">

                    {/* Motivational Header */}
                    <div
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-mist-green/30 pb-4 sm:pb-5 px-2 gap-4 animate-slide-up-fade"
                      style={{ animationDelay: '0.2s' }}
                    >
                      <div className="flex items-center gap-3 sm:gap-5 w-full sm:w-auto">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 relative">
                          <img src="/assets/Caracters/TestPlant.webp" alt="Mascot" className="w-full h-full object-contain animate-float drop-shadow-md" />
                        </div>
                        <div className="bg-white border border-[#5B7B5B]/10 px-4 sm:px-5 py-3 sm:py-3.5 rounded-[20px] rounded-tl-none shadow-sm flex-1 sm:flex-auto">
                          <h3 className="text-[#5B7B5B] font-bold flex items-center gap-2 text-xs sm:text-sm tracking-tight">
                            {isMCQTest ? "Select the best option!" : "Take your time. You've got this!"} <Leaf className="w-3.5 h-3.5" />
                          </h3>
                          <p className="text-[10px] sm:text-xs text-neutral-500 mt-1 font-medium leading-relaxed">
                            {isMCQTest ? "Use the strike tool to eliminate wrong answers." : "Write answers physically, evaluate them later."}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-black text-[#5B7B5B] bg-[#F0F5F0] border border-[#5B7B5B]/20 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] shrink-0 shadow-inner tracking-wide w-full sm:w-auto text-center sm:text-left">
                        {isMCQTest ? `Answered: ${answeredCount} / ${totalQuestions}` : `Question ${activeQuestionIndex + 1} of ${totalQuestions}`}
                      </div>
                    </div>

                    {/* Toolbar */}
                    <div
                      className="flex overflow-x-auto hide-scroll items-center gap-2 sm:gap-3 px-1 pb-2 sm:pb-0 animate-slide-up-fade"
                      style={{ animationDelay: '0.3s' }}
                    >
                      {isMCQTest && (
                        <button onClick={() => toggleTool('strike')} className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-sm ${activeTool === 'strike' ? 'bg-[#FDF3F3] border-2 border-red-300 text-red-600 scale-105' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:shadow-md'}`}>
                          <Strikethrough className="w-4 h-4" /> {activeTool === 'strike' ? 'Eliminating...' : 'Strike Options'}
                        </button>
                      )}
                      <button onClick={() => setShowHint(!showHint)} className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[14px] text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-sm ml-auto ${showHint ? 'bg-[#F0F5F0] text-[#5B7B5B] border-2 border-[#5B7B5B]/40' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:shadow-md'}`}>
                        <Lightbulb className={`w-4 h-4 ${showHint ? 'fill-[#5B7B5B]' : ''}`} /> Hint
                      </button>
                    </div>

                    {/* Main Question Box */}
                    <div
                      className="glass-card rounded-[32px] p-5 sm:p-8 relative flex flex-col min-h-[300px] sm:min-h-[400px] animate-slide-up-fade"
                      style={{ animationDelay: '0.4s' }}
                    >
                      <div className="absolute left-10 sm:left-14 top-0 bottom-0 w-px bg-neutral-200/60 hidden sm:block z-0"></div>

                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 relative z-10 w-full">

                        <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-[20px] bg-white border border-mist-green/40 shadow-sm flex items-center justify-center font-serif text-[#5B7B5B] font-bold text-lg sm:text-xl">
                          Q.{currentQ.questionNumber}
                        </div>

                        <div className="flex-1 w-full max-w-full">

                          <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                            <p className={`text-neutral-900 text-base sm:text-lg md:text-[19px] leading-relaxed font-medium tracking-tight ${activeTool === 'highlight' ? 'selection:bg-[#F0F5F0] selection:text-[#5B7B5B]' : ''}`}>
                              {qText}
                            </p>
                            <div className="text-right text-[10px] sm:text-xs font-black text-[#5B7B5B] uppercase tracking-widest shrink-0 bg-[#F0F5F0] border border-[#5B7B5B]/10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[12px] shadow-inner self-start">
                              [ {qMarks} {qMarks > 1 ? 'marks' : 'mark'} ]
                            </div>
                          </div>

                          {/* HINT DROPDOWN */}
                          <div className={`transition-all duration-500 overflow-hidden ${showHint && qHint ? 'max-h-96 opacity-100 mb-6 sm:mb-8' : 'max-h-0 opacity-0 mb-0'}`}>
                            <div className="bg-[#F9FBF9] border border-[#7C9A7B]/30 rounded-[24px] p-5 sm:p-6 relative shadow-inner">
                              <button onClick={() => setShowHint(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 transition-colors bg-white p-1.5 rounded-full shadow-sm hover:scale-110 transform"><X className="w-4 h-4" /></button>
                              <div className="flex items-center gap-2 text-[#5B7B5B] font-bold mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-wider">
                                <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 fill-[#5B7B5B]" /> Hint
                              </div>
                              <p className="text-xs sm:text-sm text-neutral-700 font-medium leading-relaxed pr-8">{qHint}</p>
                            </div>
                          </div>

                          {/* CONDITIONAL RENDER: MCQ vs SUBJECTIVE */}
                          {isMCQTest ? (
                            <div className="space-y-3 sm:space-y-4 w-full mt-auto">
                              {qOptions.map((opt, idx) => {
                                const isSelected = mcqAnswers[qId] === opt;
                                const isCrossedOut = (crossedOutOptions[qId] || []).includes(opt);

                                let buttonStyle = "border-neutral-200 bg-white hover:border-[#7C9A7B]/50 hover:shadow-md text-neutral-700";
                                if (isSelected) buttonStyle = "border-[#5B7B5B] bg-[#F0F5F0] text-[#5B7B5B] shadow-sm transform -translate-y-0.5";
                                if (isCrossedOut) buttonStyle = "border-neutral-200 bg-neutral-50/50 text-neutral-400 opacity-50";
                                if (activeTool === 'strike' && !isCrossedOut) buttonStyle += " hover:bg-red-50 hover:border-red-300 hover:text-red-500 cursor-crosshair";

                                return (
                                  <button key={idx} onClick={() => handleMcqOptionClick(qId, opt)} className={`w-full text-left p-4 sm:p-5 rounded-[20px] border-2 transition-all duration-300 font-medium flex items-start gap-3 sm:gap-4 text-sm sm:text-base ${buttonStyle}`}>
                                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isSelected ? 'border-[#5B7B5B]' : isCrossedOut ? 'border-neutral-300 bg-neutral-200' : 'border-neutral-300'}`}>
                                      {isSelected && <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#5B7B5B] rounded-full"></div>}
                                      {isCrossedOut && <X className="w-3 h-3 sm:w-4 sm:h-4 text-neutral-500" />}
                                    </div>
                                    <span className={`${isCrossedOut ? 'line-through decoration-red-300/50 decoration-2' : ''} leading-relaxed`}>{opt}</span>
                                  </button>
                                )
                              })}
                            </div>
                          ) : (
                            // SUBJECTIVE "MARK AS SOLVED"
                            <div className="mt-8 flex flex-col items-center justify-center p-6 sm:p-10 bg-white border-2 border-dashed border-[#5B7B5B]/30 rounded-[32px] text-center shadow-sm">
                              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F0F5F0] border border-[#5B7B5B]/20 rounded-[24px] flex items-center justify-center shadow-inner mb-4 sm:mb-5">
                                <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-[#5B7B5B]" />
                              </div>
                              <h4 className="text-lg sm:text-xl font-serif font-bold text-neutral-900 mb-2">Solve on Paper</h4>
                              <p className="text-xs sm:text-sm text-neutral-500 max-w-md mb-6 sm:mb-8 leading-relaxed font-medium">
                                Please solve this question physically on a piece of paper or notebook. Once you're done, mark it as completed below.
                              </p>
                              
                              <button
                                onClick={() => handleMarkAsCompleted(qId)}
                                disabled={solvedQuestions[qId]} 
                                className={`px-6 sm:px-10 py-3 sm:py-4 rounded-[20px] font-bold text-sm sm:text-base transition-all duration-300 flex items-center gap-2.5 shadow-sm ${
                                  solvedQuestions[qId] 
                                    ? 'bg-[#5B7B5B] text-white shadow-md cursor-not-allowed opacity-90'
                                    : 'bg-white border-2 border-neutral-200 text-neutral-700 hover:border-[#5B7B5B] hover:shadow-md hover:-translate-y-0.5'
                                }`}
                              >
                                {solvedQuestions[qId] ? <><CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" /> Completed</> : "Mark as Completed"}
                              </button>
                            </div>
                          )}

                        </div>
                      </div>
                    </div>

                  </div>

                  {/* RIGHT: NAVIGATOR & TOOLS */}
                  <div className="flex flex-col gap-6">

                    <div
                      className="glass-card rounded-[32px] p-6 border border-mist-green/40 flex flex-col animate-slide-up-fade"
                      style={{ animationDelay: '0.5s' }}
                    >
                      <h3 className="font-serif text-[#5B7B5B] font-bold flex items-center justify-between mb-2 text-lg">
                        Navigator <Leaf className="w-4 h-4 sm:w-5 sm:h-5 opacity-50" />
                      </h3>
                      <p className="text-[10px] sm:text-xs text-neutral-500 mb-6 font-semibold tracking-wide">Tap a number to jump to a question</p>

                      <div className="grid grid-cols-5 sm:grid-cols-6 xl:grid-cols-5 gap-2 sm:gap-3">
                        {testPaper.questions.map((q, i) => {
                          const num = i + 1;
                          const isCurrent = i === activeQuestionIndex;
                          const loopQId = q.questionId?._id || q.questionId || q._id;
                          const isAnswered = isQuestionAnswered(loopQId);

                          let stateClass = "bg-white border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]/50 hover:shadow-sm";
                          if (isCurrent) stateClass = "bg-neutral-900 border-neutral-900 text-white shadow-md transform scale-105";
                          else if (isAnswered) stateClass = "bg-[#7C9A7B] border-[#7C9A7B] text-white font-bold shadow-sm opacity-90";

                          return (
                            <button
                              key={num}
                              onClick={() => {
                                setActiveQuestionIndex(i);
                                setShowHint(false);
                              }}
                              className={`w-full aspect-square rounded-[14px] sm:rounded-[16px] border-2 flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${stateClass}`}
                            >
                              {num}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      className="glass-card rounded-[24px] p-5 border border-mist-green/40 flex items-center gap-4 animate-slide-up-fade"
                      style={{ animationDelay: '0.6s' }}
                    >
                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-xs sm:text-sm font-bold text-neutral-900 flex items-center gap-2 mb-1.5">
                            <FileText className="w-4 h-4 text-[#5B7B5B]" /> Save Questions
                          </h3>
                          <p className="text-[9px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-widest leading-relaxed">Download for offline practice.</p>
                        </div>
                        <button onClick={handlePrint} className="w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 bg-white border border-neutral-200 rounded-[14px] text-[11px] sm:text-xs font-bold text-neutral-700 hover:border-[#5B7B5B] hover:text-[#5B7B5B] transition-colors shadow-sm">
                          <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Print / PDF
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* --- CONDITIONAL SUBMIT AREA --- */}
                {isMCQTest ? (
                  <div className="mt-8 pt-8 border-t border-mist-green/30 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>
                    <div className="bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] rounded-[32px] p-6 sm:p-8 md:p-10 border border-[#5B7B5B]/20 shadow-inner flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left relative overflow-hidden">
                      <div className="relative z-10 flex-1">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#4A644A] font-bold mb-2 sm:mb-3 tracking-tight">Ready to finish?</h3>
                        <p className="text-xs sm:text-sm text-[#5B7B5B] font-medium max-w-lg mx-auto md:mx-0 leading-relaxed">
                          You have answered <strong className="text-neutral-900 font-black">{answeredCount} out of {totalQuestions}</strong> questions. Your multiple choice test will be graded instantly.
                        </p>
                      </div>
                      <button onClick={handleSubmitTest} disabled={isSubmitting} className="w-full md:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-neutral-900 text-white font-bold rounded-[20px] hover:bg-[#5B7B5B] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 text-sm sm:text-base relative z-10 disabled:opacity-50">
                        {isSubmitting ? <span className="animate-pulse">Submitting...</span> : <><Bot className="w-5 h-5 sm:w-6 sm:h-6" /> Submit for Instant Grading</>}
                      </button>
                      <Sparkles className="absolute left-10 bottom-10 w-24 h-24 text-white opacity-20 pointer-events-none rotate-12" />
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 pt-8 border-t border-mist-green/30 space-y-5 animate-slide-up-fade" style={{ animationDelay: '0.7s' }}>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-neutral-900 font-bold tracking-tight mb-2 sm:mb-4 text-center md:text-left">Submit Your Written Answers</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                      <button onClick={() => setSelectedCheckMode('self')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'self' ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50 hover:shadow-md hover:-translate-y-1'}`}>
                        <div className="flex items-center justify-between w-full mb-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-50 rounded-[20px] flex items-center justify-center text-emerald-600 border border-emerald-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><UserCheck className="w-6 h-6 sm:w-7 sm:h-7" /></div>
                          <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'self' ? 'text-[#5B7B5B] translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-emerald-500'}`} />
                        </div>
                        <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">Self Check</h4>
                        <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Download the official answer key to self-evaluate.</p>
                      </button>

                      <button onClick={() => setSelectedCheckMode('ai')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'ai' ? 'border-[#7E57C2] bg-[#F4F0F9] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-[#7E57C2]/50 hover:shadow-md hover:-translate-y-1'}`}>
                        <div className="flex items-center justify-between w-full mb-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-50 rounded-[20px] flex items-center justify-center text-purple-600 border border-purple-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><Bot className="w-6 h-6 sm:w-7 sm:h-7" /></div>
                          <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'ai' ? 'text-[#7E57C2] translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-purple-500'}`} />
                        </div>
                        <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">AI Check</h4>
                        <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Upload PDF for instant AI feedback.</p>
                      </button>

                      <button onClick={() => setSelectedCheckMode('expert')} className={`flex flex-col p-5 sm:p-6 rounded-[32px] border-2 transition-all duration-300 text-left group ${selectedCheckMode === 'expert' ? 'border-amber-500 bg-[#FFF9E6] shadow-lg -translate-y-2' : 'border-neutral-100 bg-white hover:border-amber-500/50 hover:shadow-md hover:-translate-y-1'}`}>
                        <div className="flex items-center justify-between w-full mb-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-amber-50 rounded-[20px] flex items-center justify-center text-amber-500 border border-amber-100 shadow-inner group-hover:scale-110 transition-transform duration-300"><UserCog className="w-6 h-6 sm:w-7 sm:h-7" /></div>
                          <ArrowRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 ${selectedCheckMode === 'expert' ? 'text-amber-500 translate-x-2' : 'text-neutral-300 group-hover:translate-x-1 group-hover:text-amber-500'}`} />
                        </div>
                        <h4 className="font-bold text-neutral-900 text-sm sm:text-base mb-1.5">Expert Check</h4>
                        <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-relaxed">Upload PDF for detailed teacher evaluation.</p>
                      </button>
                    </div>

                    {selectedCheckMode && (
                      <div className="mt-6 p-6 sm:p-8 bg-white border border-mist-green/40 rounded-[32px] shadow-md animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {selectedCheckMode === 'self' && (
                          <div className="flex flex-col items-center text-center space-y-4 sm:space-y-5">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#F0F5F0] text-[#5B7B5B] rounded-[24px] flex items-center justify-center shadow-inner"><Download className="w-7 h-7 sm:w-8 sm:h-8" /></div>
                            <div>
                              <h4 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-1">Download Answer Key</h4>
                              <p className="text-xs sm:text-sm text-neutral-500 font-medium max-w-sm mx-auto">Get the official answer sheet to evaluate your performance physically.</p>
                            </div>
                            <button onClick={handleSubmitTest} disabled={isSubmitting} className="mt-2 px-8 sm:px-10 py-3 sm:py-4 bg-[#5B7B5B] text-white font-bold text-sm sm:text-base rounded-[20px] hover:bg-[#4A644A] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2.5">
                              {isSubmitting ? "Finishing..." : <><Download className="w-5 h-5" /> Download Key & Finish Test</>}
                            </button>
                          </div>
                        )}

                        {(selectedCheckMode === 'ai' || selectedCheckMode === 'expert') && (
                          <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6">
                            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] flex items-center justify-center shadow-inner ${selectedCheckMode === 'ai' ? 'bg-[#F4F0F9] text-[#7E57C2]' : 'bg-[#FFF9E6] text-amber-500'}`}>
                              <Upload className="w-7 h-7 sm:w-8 sm:h-8" />
                            </div>
                            <div>
                              <h4 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-1">Upload Your Answer Sheet</h4>
                              <p className="text-xs sm:text-sm text-neutral-500 font-medium">Please upload your scanned answers in PDF format.</p>
                            </div>

                            <div className="w-full max-w-lg border-2 border-dashed border-neutral-300 rounded-[32px] p-8 sm:p-10 bg-[#FDFBF7] hover:bg-white hover:border-[#5B7B5B] transition-all duration-300 relative cursor-pointer group shadow-sm hover:shadow-md">
                              <input type="file" accept=".pdf" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                              <div className="flex flex-col items-center gap-3 pointer-events-none">
                                <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-400 group-hover:text-[#5B7B5B] transition-colors group-hover:-translate-y-2 duration-300" />
                                <span className="text-xs sm:text-sm font-bold text-neutral-700">{uploadedFile ? uploadedFile.name : 'Tap or drag PDF to upload'}</span>
                                {!uploadedFile && <span className="text-[10px] sm:text-xs font-medium text-neutral-400">PDFs up to 10MB</span>}
                              </div>
                            </div>

                            {uploadedFile && (
                              <button onClick={handleSubmitTest} disabled={isSubmitting} className="px-8 sm:px-12 py-3.5 sm:py-4 bg-neutral-900 text-white font-bold text-sm sm:text-base rounded-[20px] hover:bg-[#5B7B5B] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2.5 w-full md:w-auto justify-center">
                                {isSubmitting ? "Uploading Securely..." : <>Submit Document <ArrowRight className="w-5 h-5" /></>}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

          </div>
        </div>

        {/* --- STICKY FOOTER ACTION BAR --- */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 px-4 sm:px-6 md:px-8 py-4 sm:py-5 z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <div className="max-w-[1400px] mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4">

            <button className="hidden md:flex items-center gap-2 text-neutral-400 hover:text-red-500 text-xs sm:text-sm font-bold transition-colors uppercase tracking-widest mr-auto sm:mr-0">
              <Flag className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> Report Issue
            </button>

            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={() => setActiveQuestionIndex(prev => Math.max(0, prev - 1))}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white border border-neutral-200 rounded-[20px] text-xs sm:text-sm font-bold transition-all shadow-sm ${activeQuestionIndex === 0 ? 'opacity-50 cursor-not-allowed text-neutral-400' : 'text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5'}`}
                disabled={activeQuestionIndex === 0}
              >
                <ArrowLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> Prev
              </button>
              <button
                onClick={() => {
                  if (activeQuestionIndex < totalQuestions - 1) setActiveQuestionIndex(prev => prev + 1);
                  else window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 sm:px-12 py-3.5 sm:py-4 bg-neutral-900 rounded-[20px] text-xs sm:text-sm font-bold text-white hover:bg-[#5B7B5B] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
              >
                {activeQuestionIndex < totalQuestions - 1 ? (<>Next <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" /></>) : (<>Finish <Send onClick={handleSubmitTest} className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" /></>)}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 2. HIDDEN PRINT CONTAINER */}
      <div id="print-all-container" className="hidden bg-white text-neutral-900 font-sans w-full">
        <div className="border-b border-neutral-200 pb-6 mb-8 flex items-center justify-between pt-4">
          <div>
            <h1 className="text-3xl font-serif text-[#5B7B5B] font-bold flex items-center gap-2"><Leaf className="w-8 h-8" /> HeyColugo</h1>
            <h2 className="text-xl font-bold mt-2">{testPaper?.title}</h2>
            <p className="text-neutral-500 font-medium capitalize">{testPaper?.subject} • {isMCQTest ? 'MCQ Format' : 'Subjective Format'}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold">Total Marks: {testPaper?.totalMarks}</p>
            <p className="text-neutral-500">Questions: {totalQuestions}</p>
          </div>
        </div>

        <div className="space-y-12">
          {testPaper?.questions.map((q, i) => {
            const num = i + 1;
            const safeQData = q.questionId || q;
            const textToPrint = safeQData.questionText || safeQData.text;
            const optionsToPrint = safeQData.options || [];

            return (
              <div key={q._id} className="avoid-break mb-12">
                <div className="flex gap-4 mb-4">
                  <div className="font-serif font-bold text-lg text-[#5B7B5B]">Q.{num}</div>
                  <div className="flex-1">
                    <p className="text-lg leading-relaxed font-medium mb-4">{textToPrint}</p>
                    {isMCQTest && (
                      <div className="space-y-2">
                        {optionsToPrint.map((opt, idx) => <p key={idx} className="text-base text-neutral-700">{opt}</p>)}
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-bold text-neutral-400 shrink-0">[ {q.marksAllocated} marks ]</div>
                </div>

                {!isMCQTest && (
                  <div className="ml-10 p-4 border-2 border-neutral-200 rounded-2xl bg-[#F9FBF9] min-h-[150px]">
                    <p className="font-bold text-sm text-[#5B7B5B] mb-1 uppercase tracking-wider">Write your answer below:</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}