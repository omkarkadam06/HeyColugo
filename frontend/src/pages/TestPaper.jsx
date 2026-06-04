import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, Pause, Play, MoreVertical, Highlighter, Strikethrough, 
  FileText, Lightbulb, X, ChevronDown, UserCheck, Bot, UserCog, 
  Flag, ArrowLeft, ArrowRight, Download, Printer, Leaf, Sparkles, Clock, BookOpen, Upload // <-- Added Upload icon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TestPaper() {
  const navigate = useNavigate();
  
  // --- STATE ---
  const [timeLeft, setTimeLeft] = useState(5385); // 1 hr 29 mins 45 secs in seconds
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [answer, setAnswer] = useState('');
  const [selectedCheckMode, setSelectedCheckMode] = useState(null);
  
  // --- NEW FUNCTIONALITY STATES ---
  const [activeQuestion, setActiveQuestion] = useState(1);
  const [activeTool, setActiveTool] = useState(null); // 'highlight', 'strike', or 'note'
  const [showSolutionModal, setShowSolutionModal] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null); // <-- New state for file uploader
  
  // Mock answered questions for UI demonstration
  const answeredQuestions = [2, 5, 8]; 
  const totalQuestions = 30; // Defined total questions

  // --- TIMER LOGIC ---
  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;
    const timerId = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timerId);
  }, [isPaused, timeLeft]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // --- HANDLERS ---
  const toggleTool = (tool) => {
    setActiveTool(prevTool => prevTool === tool ? null : tool);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Generate text for ALL questions
    let allQuestionsText = '';
    
    for (let i = 1; i <= totalQuestions; i++) {
      allQuestionsText += `Question ${i}:\n`;
      if (i === 1) {
        allQuestionsText += `A particle moves in a straight line such that its position at any time t is given by x(t) = 4t³ - 12t² + 9t + 5.\nFind the velocity of the particle at t = 2 s.\n\nYour Answer:\n${answer || '(No answer provided)'}\n`;
      } else {
        allQuestionsText += `(Question text for Q.${i} would appear here...)\n\nYour Answer:\n(No answer provided)\n`;
      }
      allQuestionsText += `\n-----------------------------------\n\n`;
    }

    const content = `
HeyColugo - AI Generated Test
Physics • Class 11 • JEE Preparation
Total Marks: 180 | Questions: ${totalQuestions}
===================================

${allQuestionsText}
Keep believing in yourself. We're with you!
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HeyColugo_Full_Test.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // --- FILE UPLOAD HANDLER ---
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  // --- BULLETPROOF PRINT STYLES ---
  const printStyles = `
    @media print {
      /* Force ALL parent containers in the entire app to expand to full document height */
      * {
        overflow: visible !important;
        height: auto !important;
        max-height: none !important;
      }
      
      /* Completely hide the interactive screen layout */
      #normal-ui {
        display: none !important;
      }
      
      /* Make the print document visible and take up the page */
      #print-all-container {
        display: block !important;
        width: 100% !important;
        background: white !important;
      }

      /* Prevent questions from slicing in half across pages */
      .avoid-break {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }
  `;

  return (
    <>
      <style>{printStyles}</style>

      {/* ======================================================== */}
      {/* 1. NORMAL SCREEN UI (Hidden on Print)                      */}
      {/* ======================================================== */}
      <div id="normal-ui" className="flex-1 flex flex-col h-full bg-[#FDFBF7] font-sans relative overflow-hidden">
        
        {/* --- TOP FOCUS HEADER --- */}
        <header className="bg-white/90 backdrop-blur-md border-b border-mist-green/30 px-4 md:px-8 py-3 flex items-center justify-between shadow-sm shrink-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-neutral-600" />
            </button>
            <div className="flex items-center gap-2">
              {/* <Leaf className="w-6 h-6 text-[#5B7B5B]" /> */}
          <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
              <img 
                src="/src/assets/Logos/HeyColugoLogo.png" 
                alt="HeyColugo Logo" 
                className="w-full h-full object-contain rounded-full drop-shadow-sm"
              />
            </div>
              
              <h1 className="text-xl font-serif text-[#5B7B5B] font-bold hidden sm:block">HeyColugo</h1>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-[#5B7B5B] font-medium text-lg font-mono bg-[#F0F5F0] px-4 py-1.5 rounded-full border border-[#5B7B5B]/20">
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold mt-1">Time Left</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsPaused(!isPaused)} 
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              {isPaused ? <Play className="w-4 h-4 text-amber-500"/> : <Pause className="w-4 h-4 text-[#5B7B5B]"/>} 
              {isPaused ? 'Resume' : 'Pause Test'}
            </button>
            <button className="p-2 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors bg-white">
              <MoreVertical className="w-5 h-5 text-neutral-600" />
            </button>
          </div>
        </header>

        {/* --- SCROLLABLE MAIN CONTENT --- */}
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
          <div className="max-w-[1400px] mx-auto w-full p-4 md:p-6 lg:p-8 space-y-6">
            
            {/* --- TEST INFO CARD --- */}
            <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-6">
              <img src="/src/assets/Caracters/Plantss.png" alt="Decorative leaf" className="absolute -right-4 -bottom-4 w-32 h-32 object-contain opacity-1 pointer-events-none" />
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-[#F4F0F9] rounded-2xl flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/10">
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-serif text-neutral-900 font-bold flex items-center gap-2">
                    AI Generated Test 
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1 font-medium">Physics &nbsp;•&nbsp; Class 11 &nbsp;•&nbsp; JEE Preparation</p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-6 relative z-10 bg-white p-3 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="text-center px-4">
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1">Total Marks</p>
                  <p className="text-xl font-serif text-neutral-900 font-bold">180</p>
                </div>
                <div className="w-px h-10 bg-neutral-100"></div>
                <div className="text-center px-4">
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1">Questions</p>
                  <p className="text-xl font-serif text-neutral-900 font-bold">60</p>
                </div>
                <div className="w-px h-10 bg-neutral-100"></div>
                <div className="text-center px-4">
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1">Marks / Q</p>
                  <p className="text-xl font-serif text-neutral-900 font-bold">3</p>
                </div>
              </div>
            </div>

            {/* --- TWO COLUMN LAYOUT --- */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-8">
              
              {/* LEFT COLUMN: QUESTION AREA */}
              <div className="flex flex-col gap-6">
                
                {/* Mascot Greeting */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-mist-green/30 pb-4 px-2 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 shrink-0 relative">
                      <img src="/src/assets/Caracters/TestPlant.png" alt="Mascot" className="w-full h-full object-contain animate-float" />
                    </div>
                    <div className="bg-[#F0F5F0] border border-[#5B7B5B]/20 px-4 py-3 rounded-2xl rounded-tl-none relative">
                      <h3 className="text-[#5B7B5B] font-semibold flex items-center gap-2 text-sm">
                        Take your time. You've got this! <Leaf className="w-3.5 h-3.5"/>
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1 font-medium">Read each question carefully and choose the best answer.</p>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-neutral-500 border-b-2 border-neutral-200 pb-1 w-32 text-center shrink-0">
                    Date &nbsp; &nbsp; / &nbsp; &nbsp; / &nbsp; &nbsp;
                  </div>
                </div>

                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 justify-center px-2">
                  <button 
                    onClick={() => toggleTool('highlight')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTool === 'highlight' ? 'bg-[#F0F5F0] border-[#5B7B5B]/30 text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    <Highlighter className="w-3.5 h-3.5"/> Highlight
                  </button>
                  <button 
                    onClick={() => toggleTool('strike')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTool === 'strike' ? 'bg-[#F0F5F0] border-[#5B7B5B]/30 text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    <Strikethrough className="w-3.5 h-3.5"/> Strike
                  </button>
                  <button 
                    onClick={() => toggleTool('note')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTool === 'note' ? 'bg-[#F0F5F0] border-[#5B7B5B]/30 text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    <FileText className="w-3.5 h-3.5"/> Note
                  </button>
                  <button 
                    onClick={() => setShowHint(!showHint)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ml-auto ${showHint ? 'bg-[#F0F5F0] text-[#5B7B5B] border border-[#5B7B5B]/30' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    <Lightbulb className={`w-3.5 h-3.5 ${showHint ? 'fill-[#5B7B5B]' : ''}`} /> Hint
                  </button>
                </div>

                {/* The Question Card */}
                <div className="bg-white rounded-[32px] p-6 md:p-8 border border-mist-green/40 shadow-sm relative">
                  <div className="absolute left-16 top-0 bottom-0 w-px bg-red-200/60 hidden md:block z-0"></div>

                   <div className="flex gap-4 md:gap-8 relative z-10">
                     <div className="w-10 h-10 shrink-0 rounded-2xl border-2 border-mist-green/50 bg-[#F9FBF9] flex items-center justify-center font-serif text-[#5B7B5B] font-bold text-lg shadow-sm">
                       Q.{activeQuestion}
                     </div>
                     
                     <div className="flex-1 space-y-6 pt-1">
                       <p className={`text-neutral-800 text-[17px] leading-[2.2] font-medium tracking-wide ${activeTool === 'highlight' ? 'selection:bg-[#F0F5F0] selection:text-[#5B7B5B]' : activeTool === 'strike' ? 'line-through' : ''}`}>
                         {activeQuestion === 1 ? (
                           <>
                             A particle moves in a straight line such that its position at any time <span className="font-serif italic font-bold">t</span> is given by <span className="font-serif italic font-bold">x(t) = 4t³ - 12t² + 9t + 5</span>.
                             <br/><br/>
                             Find the velocity of the particle at <span className="font-serif italic font-bold">t = 2 s</span>.
                           </>
                         ) : (
                           <span className="text-neutral-400 italic">This is a placeholder for Question {activeQuestion}.</span>
                         )}
                       </p>
                       
                       <div className="text-right text-sm font-bold text-[#5B7B5B] uppercase tracking-wider">[ 3 marks ]</div>

                       {/* Hint Box */}
                       <div className={`transition-all duration-500 overflow-hidden ${showHint ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0 mt-0'}`}>
                         <div className="bg-[#F9FBF9] border border-[#7C9A7B]/30 rounded-3xl p-6 relative shadow-inner">
                           <button onClick={() => setShowHint(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors bg-white p-1 rounded-full shadow-sm"><X className="w-4 h-4"/></button>
                           <div className="flex items-center gap-2 text-[#5B7B5B] font-bold mb-4 text-sm">
                             <Lightbulb className="w-4 h-4 fill-[#5B7B5B]" /> Hint
                           </div>
                           <p className="text-sm text-neutral-700 leading-loose mb-6 font-medium">
                             Velocity is the time derivative of position. <br/>
                             So, <span className="font-serif italic font-bold">v(t) = dx(t) / dt</span> .
                           </p>
                           <button className="w-full py-3 bg-white border border-[#7C9A7B]/20 rounded-2xl text-xs font-bold text-[#5B7B5B] hover:bg-[#F0F5F0] transition-colors flex items-center justify-center gap-2 shadow-sm">
                             Show next hint <ChevronDown className="w-3.5 h-3.5"/>
                           </button>
                         </div>
                       </div>

                       {/* Answer Textarea */}
                       <div className="relative mt-8 group">
                         <textarea 
                           value={activeQuestion === 1 ? answer : ''}
                           onChange={(e) => { if(activeQuestion === 1) setAnswer(e.target.value); }}
                           placeholder="Type / write your answer here..."
                           className="w-full min-h-[200px] p-6 rounded-3xl border-2 border-neutral-200 focus:border-[#5B7B5B] focus:ring-0 transition-all resize-y text-neutral-800 leading-[32px] bg-white font-medium shadow-sm"
                           style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #f3f4f6 31px, #f3f4f6 32px)', backgroundAttachment: 'local' }}
                         ></textarea>
                         <div className="absolute bottom-4 right-4 p-2 bg-white rounded-full border border-neutral-100 shadow-sm opacity-50 group-focus-within:opacity-100 transition-opacity">
                           <Leaf className="w-5 h-5 text-[#7C9A7B]" />
                         </div>
                       </div>

                       {/* View Solution Button */}
                       <button 
                         onClick={() => setShowSolutionModal(true)}
                         className="px-6 py-3.5 bg-[#F0F5F0] text-[#5B7B5B] border border-[#5B7B5B]/30 rounded-2xl font-bold text-sm hover:bg-[#E2EBE2] transition-colors flex items-center gap-2 shadow-sm"
                       >
                         <BookOpen className="w-4 h-4" /> View Solution
                       </button>
                     </div>
                   </div>
                </div>

             
              </div>

              {/* RIGHT COLUMN: NAVIGATOR & WIDGETS */}
              <div className="flex flex-col gap-6">
                
                {/* Question Navigator */}
                <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm">
                  <h3 className="font-serif text-[#5B7B5B] font-bold flex items-center gap-2 mb-1 text-lg">
                    Question Navigator <Leaf className="w-4 h-4"/>
                  </h3>
                  <p className="text-xs text-neutral-500 mb-6 font-medium">Tap a number to go to that question</p>
                  
                  <div className="grid grid-cols-5 gap-2.5">
                    {[...Array(totalQuestions)].map((_, i) => {
                      const num = i + 1;
                      const isActive = num === activeQuestion;
                      const isAnswered = answeredQuestions.includes(num);
                      
                      let stateClass = "bg-white border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]/50";
                      if (isActive) stateClass = "bg-[#5B7B5B] border-[#5B7B5B] text-white shadow-md shadow-[#5B7B5B]/20";
                      else if (isAnswered) stateClass = "bg-[#F0F5F0] border-[#5B7B5B] text-[#5B7B5B] font-bold";

                      return (
                        <button 
                          key={num}
                          onClick={() => setActiveQuestion(num)}
                          className={`w-full aspect-square rounded-xl border flex items-center justify-center text-sm font-semibold transition-all ${stateClass}`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-center mt-4 text-neutral-400">
                    <MoreVertical className="w-5 h-5 rotate-90" />
                  </div>
                </div>

                {/* Encouragement Card */}
                <div className="bg-[#F6F8F6] rounded-3xl p-6 border border-[#5B7B5B]/10 flex flex-col items-center text-center relative overflow-hidden shadow-inner">
                  <Sparkles className="absolute top-4 right-4 w-5 h-5 text-amber-400 opacity-60" />
                  <Sparkles className="absolute top-10 left-4 w-3 h-3 text-amber-400 opacity-40" />
                  <img src="/src/assets/Caracters/TestPlant2.png" alt="Mascot" className="w-32 h-32 object-contain mb-4 drop-shadow-md animate-float" />
                  <h3 className="font-serif text-[#5B7B5B] font-bold text-lg mb-1">You're doing great!</h3>
                  <p className="text-xs text-neutral-600 font-medium">Stay calm and do your best. <span className="text-[#5B7B5B]">♡</span></p>
                </div>

                {/* Download / Print Card */}
                <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex items-center gap-4">
                  <div className="flex-1 space-y-4">
                     <div>
                       <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2 mb-1">
                         <FileText className="w-4 h-4 text-[#5B7B5B]" /> Download / Print
                       </h3>
                       <p className="text-[10px] text-neutral-500 font-medium leading-relaxed">Save a copy of your test with HeyColugo bookmark.</p>
                     </div>
                     <div className="space-y-2">
                       <button 
                         onClick={handleDownload}
                         className="w-full flex items-center justify-center gap-2 py-2 bg-[#F9FBF9] border border-[#5B7B5B]/20 rounded-xl text-xs font-bold text-[#5B7B5B] hover:bg-[#F0F5F0] transition-colors"
                       >
                         <Download className="w-3.5 h-3.5"/> Download PDF
                       </button>
                       <button 
                         onClick={handlePrint}
                         className="w-full flex items-center justify-center gap-2 py-2 bg-white border border-neutral-200 rounded-xl text-xs font-bold text-neutral-600 hover:bg-neutral-50 transition-colors"
                       >
                         <Printer className="w-3.5 h-3.5"/> Print
                       </button>
                     </div>
                  </div>
                  <div className="w-24 shrink-0 bg-[#FDFBF7] rounded-xl border border-neutral-200 p-2 flex flex-col items-center justify-center shadow-inner rotate-3">
                     <Leaf className="w-6 h-6 text-[#5B7B5B] mb-1 opacity-80" />
                     <p className="text-[8px] font-bold text-[#5B7B5B] uppercase">HeyColugo</p>
                     <p className="text-[6px] text-neutral-400 mt-1">AI Generated Test</p>
                     <div className="w-full h-px bg-neutral-200 my-2"></div>
                     <div className="w-full space-y-1">
                       <div className="w-full h-1 bg-neutral-200 rounded-full"></div>
                       <div className="w-3/4 h-1 bg-neutral-200 rounded-full"></div>
                       <div className="w-full h-1 bg-neutral-200 rounded-full"></div>
                     </div>
                  </div>
                </div>

              </div>
              
            </div>
               {/* Submit Modes Area */}
                <div className="mt-6 space-y-4 mb-10 ">
                  <h3 className="text-lg font-serif text-neutral-900 font-bold px-2">Submit Your Test</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button 
                      onClick={() => setSelectedCheckMode('self')}
                      className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'self' ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50 hover:shadow-sm'}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-[#E8F5E9] rounded-full flex items-center justify-center text-green-600 border border-green-200"><UserCheck className="w-6 h-6"/></div>
                        <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'self' ? 'text-[#5B7B5B] translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`}/>
                      </div>
                      <h4 className="font-bold text-neutral-900">Self Check</h4>
                      <p className="text-xs text-neutral-500 mt-1 font-medium leading-relaxed">Check your answers yourself and see how you did.</p>
                    </button>

                    <button 
                      onClick={() => setSelectedCheckMode('ai')}
                      className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'ai' ? 'border-[#7E57C2] bg-[#F4F0F9] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7E57C2]/50 hover:shadow-sm'}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-[#EDE7F6] rounded-full flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/20"><Bot className="w-6 h-6"/></div>
                        <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'ai' ? 'text-[#7E57C2] translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`}/>
                      </div>
                      <h4 className="font-bold text-neutral-900">AI Check</h4>
                      <p className="text-xs text-neutral-500 mt-1 font-medium leading-relaxed">Get AI feedback and improve instantly.</p>
                    </button>

                    <button 
                      onClick={() => setSelectedCheckMode('expert')}
                      className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'expert' ? 'border-amber-600 bg-[#FFF9E6] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-amber-500/50 hover:shadow-sm'}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-[#FFF3E0] rounded-full flex items-center justify-center text-amber-600 border border-amber-200"><UserCog className="w-6 h-6"/></div>
                        <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'expert' ? 'text-amber-600 translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`}/>
                      </div>
                      <h4 className="font-bold text-neutral-900">Expert Check</h4>
                      <p className="text-xs text-neutral-500 mt-1 font-medium leading-relaxed">Get detailed evaluation by our expert teachers.</p>
                    </button>
                  </div>

                  {/* --- NEW: DYNAMIC ACTION AREA BASED ON SUBMIT SELECTION --- */}
                  {selectedCheckMode && (
                    <div className="mt-4 p-6 bg-white border border-mist-green/40 rounded-3xl shadow-sm animate-in fade-in slide-in-from-top-2">
                      
                      {selectedCheckMode === 'self' && (
                        <div className="flex flex-col items-center text-center space-y-3">
                          <div className="w-12 h-12 bg-[#F0F5F0] text-[#5B7B5B] rounded-full flex items-center justify-center">
                            <Download className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-neutral-900">Download Answer Key</h4>
                            <p className="text-sm text-neutral-500 mt-1">Get the official answer sheet to evaluate your performance yourself.</p>
                          </div>
                          <button 
                            onClick={() => alert('Downloading Answer Sheet PDF...')}
                            className="mt-2 px-6 py-2.5 bg-[#5B7B5B] text-white font-bold rounded-xl hover:bg-[#4A644A] transition-colors shadow-sm flex items-center gap-2"
                          >
                            <Download className="w-4 h-4" /> Download PDF
                          </button>
                        </div>
                      )}

                      {(selectedCheckMode === 'ai' || selectedCheckMode === 'expert') && (
                        <div className="flex flex-col items-center text-center space-y-4">
                          <div className="w-12 h-12 bg-[#F4F0F9] text-[#7E57C2] rounded-full flex items-center justify-center">
                            <Upload className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-neutral-900">Upload Your Answer Sheet</h4>
                            <p className="text-sm text-neutral-500 mt-1">
                              {selectedCheckMode === 'ai' 
                                ? 'Upload your scanned answers (PDF) for instant AI evaluation.' 
                                : 'Upload your scanned answers (PDF) for our expert teachers to review.'}
                            </p>
                          </div>
                          
                          {/* File Dropzone */}
                          <div className="w-full max-w-md border-2 border-dashed border-neutral-300 rounded-2xl p-6 bg-[#F9FBF9] hover:bg-[#F0F5F0] transition-colors relative cursor-pointer group">
                            <input 
                              type="file" 
                              accept=".pdf"
                              onChange={handleFileUpload}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                            />
                            <div className="flex flex-col items-center gap-2 pointer-events-none">
                              <Upload className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] transition-colors" />
                              <span className="text-sm font-semibold text-neutral-600">
                                {uploadedFile ? uploadedFile.name : 'Click or drag PDF to upload'}
                              </span>
                            </div>
                          </div>

                          {uploadedFile && (
                            <button 
                              onClick={() => alert(`Submitting ${uploadedFile.name} for ${selectedCheckMode === 'ai' ? 'AI Check' : 'Expert Check'}...`)}
                              className="px-8 py-3 bg-[#5B7B5B] text-white font-bold rounded-xl hover:bg-[#4A644A] transition-colors shadow-sm flex items-center gap-2"
                            >
                              Submit Document <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  {/* --- END DYNAMIC ACTION AREA --- */}

                </div>
                <br></br>   <br></br>
          </div>
        </div>

        {/* --- STICKY FOOTER ACTION BAR --- */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-mist-green/30 px-4 md:px-8 py-4 z-40">
          <div className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4">
            <button className="flex items-center gap-2 text-neutral-500 hover:text-neutral-800 text-sm font-semibold transition-colors mr-auto md:mr-0">
              <Flag className="w-4 h-4" /> Report Issue
            </button>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <button 
                onClick={() => setActiveQuestion(prev => Math.max(1, prev - 1))}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-white border-2 border-neutral-200 rounded-2xl text-sm font-bold transition-colors shadow-sm ${activeQuestion === 1 ? 'opacity-50 cursor-not-allowed text-neutral-400' : 'text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300'}`}
                disabled={activeQuestion === 1}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
              <button 
                onClick={() => setActiveQuestion(prev => Math.min(totalQuestions, prev + 1))}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3.5 bg-[#4A644A] rounded-2xl text-sm font-bold text-white hover:bg-[#3A503A] transition-all shadow-md hover:shadow-lg"
              >
                Save & Next <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between mt-4 pt-4 border-t border-neutral-100">
             <div className="flex items-center gap-2 opacity-60">
               {/* <Leaf className="w-5 h-5 text-[#5B7B5B]" /> */}
  <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
              <img 
                src="/src/assets/Logos/HeyColugoLogo.png" 
                alt="HeyColugo Logo" 
                className="w-full h-full object-contain rounded-full drop-shadow-sm"
              />
            </div>
               <div>
                 <p className="font-serif text-[#5B7B5B] font-bold leading-none text-sm">HeyColugo</p>
                 <p className="text-[9px] text-[#5B7B5B] font-medium tracking-wide">Your learning. Our mission.</p>
               </div>
             </div>
             <p className="text-xs text-neutral-500 font-medium text-center hidden md:block">
               Stay focused, stay calm. <br/> Every question is a step toward your goal. <Leaf className="w-3 h-3 inline text-[#5B7B5B] ml-1 opacity-50"/>
             </p>
             <div className="w-24"></div>
          </div>
        </div>

        {/* --- SOLUTION POPUP MODAL --- */}
        {showSolutionModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-xl shadow-2xl relative animate-in fade-in zoom-in duration-200">
              <button 
                onClick={() => setShowSolutionModal(false)} 
                className="absolute top-4 right-4 p-2 bg-neutral-100 rounded-full hover:bg-neutral-200 text-neutral-600 transition-colors"
              >
                <X className="w-5 h-5"/>
              </button>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F0F5F0] rounded-xl flex items-center justify-center text-[#5B7B5B]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-neutral-900 font-bold">Solution for Q.{activeQuestion}</h3>
                  <p className="text-sm text-neutral-500 font-medium">Physics • Kinematics</p>
                </div>
              </div>
              <div className="bg-[#F9FBF9] border border-mist-green/30 p-6 rounded-2xl">
                <p className="text-neutral-800 text-[15px] leading-loose font-medium mb-4">
                  Given position function: <span className="font-serif italic font-bold">x(t) = 4t³ - 12t² + 9t + 5</span>
                </p>
                <p className="text-neutral-800 text-[15px] leading-loose font-medium mb-4">
                  Step 1: Find the derivative to get velocity.<br/>
                  <span className="font-serif italic font-bold text-[#5B7B5B]">v(t) = dx/dt = 12t² - 24t + 9</span>
                </p>
                <p className="text-neutral-800 text-[15px] leading-loose font-medium">
                  Step 2: Substitute t = 2 seconds.<br/>
                  <span className="font-serif italic font-bold">v(2) = 12(2)² - 24(2) + 9</span><br/>
                  <span className="font-serif italic font-bold">v(2) = 48 - 48 + 9 = 9 m/s</span>
                </p>
              </div>
              <div className="mt-8 flex justify-end">
                <button 
                  onClick={() => setShowSolutionModal(false)}
                  className="px-6 py-3 bg-[#5B7B5B] text-white rounded-xl font-bold text-sm hover:bg-[#4A644A] transition-colors shadow-sm"
                >
                  Understood
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 2. HIDDEN PRINT CONTAINER (Shows ALL questions on Print)   */}
      {/* ======================================================== */}
      <div id="print-all-container" className="hidden bg-white text-neutral-900 font-sans w-full">
        <div className="border-b border-neutral-200 pb-6 mb-8 flex items-center justify-between pt-4">
          <div>
            <h1 className="text-3xl font-serif text-[#5B7B5B] font-bold flex items-center gap-2">
              <Leaf className="w-8 h-8"/> HeyColugo
            </h1>
            <h2 className="text-xl font-bold mt-2">AI Generated Test</h2>
            <p className="text-neutral-500 font-medium">Physics • Class 11 • JEE Preparation</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold">Total Marks: 180</p>
            <p className="text-neutral-500">Questions: {totalQuestions}</p>
          </div>
        </div>
        
        <div className="space-y-12">
          {[...Array(totalQuestions)].map((_, i) => {
            const num = i + 1;
            return (
              <div key={num} className="avoid-break mb-12">
                <div className="flex gap-4 mb-4">
                  <div className="font-serif font-bold text-lg text-[#5B7B5B]">Q.{num}</div>
                  <div className="flex-1">
                    {num === 1 ? (
                      <p className="text-lg leading-relaxed font-medium">
                        A particle moves in a straight line such that its position at any time <span className="font-serif italic font-bold">t</span> is given by <span className="font-serif italic font-bold">x(t) = 4t³ - 12t² + 9t + 5</span>.<br/><br/>
                        Find the velocity of the particle at <span className="font-serif italic font-bold">t = 2 s</span>.
                      </p>
                    ) : (
                      <p className="text-lg italic text-neutral-400">
                        (Question text for Q.{num} would appear here...)
                      </p>
                    )}
                  </div>
                  <div className="text-sm font-bold text-neutral-400 shrink-0">[ 3 marks ]</div>
                </div>

                <div className="ml-10 p-6 border-2 border-neutral-200 rounded-2xl bg-[#F9FBF9] min-h-[120px]">
                  <p className="font-bold text-sm text-[#5B7B5B] mb-2 uppercase tracking-wider">Your Answer:</p>
                  <p className="text-neutral-800 font-medium whitespace-pre-wrap text-lg">
                    {num === 1 && answer ? answer : ''}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </>
  );
}