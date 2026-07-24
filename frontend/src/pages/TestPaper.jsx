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


  // --- SHARED UI STATES ---
  const [timeLeft, setTimeLeft] = useState(3600); // Default 1 hr, updated by DB
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [activeTool, setActiveTool] = useState(null);

  // --- MCQ & SUBJECTIVE STATES ---
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [crossedOutOptions, setCrossedOutOptions] = useState({});
  const [solvedQuestions, setSolvedQuestions] = useState({}); // 👈 Replaces roughNotes for subjective
  const [selectedCheckMode, setSelectedCheckMode] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ==========================================
  // 1. FETCH & GENERATE PAPER ON LOAD
  // ==========================================
  useEffect(() => {
    const generatePaper = async () => {
      if (!location.state) {
        navigate('/dashboard');
        return;
      }
      if (hasFetched.current) return;
      hasFetched.current = true;
      
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/tests/generate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(location.state) 
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || "Failed to generate test");
        }

        const generatedData = await response.json();
        setTestPaper(generatedData);
        setTimeLeft(generatedData.durationSeconds || 3600);
        setIsLoading(false);

      } catch (err) {
        console.error("Error generating test:", err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    generatePaper();
  }, [location.state, navigate]);

  // ==========================================
  // 2. TIMER LOGIC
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
  // 3. HANDLERS & API SUBMIT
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

  // 👈 New Handler for Subjective "Mark as Solved"
  const toggleSolved = (qId) => {
    setSolvedQuestions(prev => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file);
  };

  // 👈 New Function: Downloads the Answer Key for Self Check
// 👈 Upgraded Function: Downloads the Answer Key as a perfectly formatted PDF
const downloadAnswerKey = () => {
  const doc = new jsPDF();
  let yPos = 20; // Starting vertical position
  const margin = 15;
  const maxLineWidth = 180; // Max text width before wrapping to next line

  // 1. Add Title & Header
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(`HeyColugo - Answer Key`, margin, yPos);
  
  yPos += 8;
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(`Test: ${testPaper.title}`, margin, yPos);
  
  yPos += 15; // Padding before the first question

  // 2. Loop through questions and write to PDF
  testPaper.questions.forEach((q, i) => {
    const qData = q.questionId || q;
    
    const qText = `Q${i + 1}. ${qData.questionText || qData.text || 'Question text missing'} [${q.marksAllocated || qData.marks || 2} Marks]`;
    const aText = `Answer:\n${qData.sampleAnswer || 'No sample answer provided in database.'}`;

    // Automatically split long paragraphs into multiple lines so they fit on the page
    const splitQText = doc.splitTextToSize(qText, maxLineWidth);
    const splitAText = doc.splitTextToSize(aText, maxLineWidth);

    // Estimate vertical space (rough calculation: number of lines * height per line)
    const estimatedSpaceNeeded = (splitQText.length + splitAText.length) * 6 + 15;

    // If adding this question pushes us past the bottom of the page (A4 is ~297mm tall), create a new page
    if (yPos + estimatedSpaceNeeded > 280) {
      doc.addPage();
      yPos = 20; // Reset vertical position for the top of the new page
    }

    // Print Question (Bold)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(splitQText, margin, yPos);
    yPos += splitQText.length * 5 + 3; // Move cursor down

    // Print Answer (Normal text)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(splitAText, margin, yPos);
    yPos += splitAText.length * 5 + 10; // Move cursor down and add padding for the next question
  });

  // 3. Trigger the silent download
  doc.save(`${testPaper.title.replace(/\s+/g, '_')}_Answer_Key.pdf`);
};

  // const handleSubmitTest = async () => {
  //   const isMCQTest = testPaper.paperFormat === 'MCQ';

  //   if (!isMCQTest && !uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
  //     return alert('Please upload your answer sheet PDF before submitting!');
  //   }

  //   setIsSubmitting(true);

  //   try {
  //     const token = localStorage.getItem('token');
  //     const response = await fetch(`${API_BASE_URL}/api/tests/submit`, {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //         'Authorization': `Bearer ${token}`
  //       },
  //       body: JSON.stringify({
  //         testPaperId: testPaper._id,
  //         mcqAnswers: isMCQTest ? mcqAnswers : {},
  //         timeLeftSeconds: timeLeft,
  //         uploadedFileUrl: uploadedFile ? uploadedFile.name : "", 
  //         checkMode: isMCQTest ? 'auto' : selectedCheckMode // Send the mode to backend
  //       })
  //     });

  //     const result = await response.json();

  //     if (response.ok) {
  //       if (isMCQTest) {
  //         alert(`🎉 Test Graded! You scored ${result.scoreSecured} out of ${result.totalMarks}.`);
  //       } else {
  //         if (selectedCheckMode === 'self') {
  //           downloadAnswerKey();
  //           alert(`✅ Test Submitted! Your answer key is downloading. Compare your physical answers to the key!`);
  //         } else {
  //           alert(`✅ Document submitted successfully for ${selectedCheckMode} evaluation!`);
  //         }
  //       }
  //       navigate('/dashboard');
  //     } else {
  //       throw new Error(result.message);
  //     }
  //   } catch (err) {
  //     alert("Error submitting test: " + err.message);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmitTest = async () => {
    const isMCQTest = testPaper.paperFormat === 'MCQ';

    // 👇 Add this line!
    console.log("Current Check Mode is:", selectedCheckMode);
    
    if (!isMCQTest && !uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
      return alert('Please upload your answer sheet PDF before submitting!');
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      let finalFileUrl = "";

      // ==========================================
      // 🌟 STEP 1: UPLOAD THE PDF TO CLOUDINARY
      // ==========================================
      if (!isMCQTest && uploadedFile && (selectedCheckMode === 'ai' || selectedCheckMode === 'expert')) {
        // We MUST use FormData to send physical files over HTTP
        const formData = new FormData();
        formData.append('pdf', uploadedFile); // 'pdf' must match upload.single('pdf') in your backend route

        const uploadRes = await fetch(`${API_BASE_URL}/api/upload-pdf`, {
          method: 'POST',
          // Note: DO NOT manually set 'Content-Type' when using FormData. 
          // The browser automatically sets it to 'multipart/form-data' with the correct boundaries!
          body: formData 
        });

        if (!uploadRes.ok) {
          throw new Error("Failed to upload the PDF. Please check your internet connection and try again.");
        }

        const uploadData = await uploadRes.json();
        finalFileUrl = uploadData.fileUrl; // This is the secure https://res.cloudinary.com/... link!
      }

      // ==========================================
      // 🌟 STEP 2: SUBMIT THE TEST ATTEMPT
      // ==========================================
      const response = await fetch(`${API_BASE_URL}/api/tests/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          testPaperId: testPaper._id,
          mcqAnswers: isMCQTest ? mcqAnswers : {},
          timeLeftSeconds: timeLeft,
          uploadedFileUrl: finalFileUrl, // 👈 Send the real Cloudinary URL here!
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
  // 4. LOADING & ERROR SCREENS
  // ==========================================
  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7]">
        <div className="w-12 h-12 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-serif text-[#5B7B5B] font-bold">Generating your test...</h2>
        <p className="text-neutral-500 mt-2 font-medium">Our AI is fetching the best questions from the master bank.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7]">
        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4"><X className="w-8 h-8" /></div>
        <h2 className="text-2xl font-serif text-neutral-900 font-bold">Oops! Something went wrong.</h2>
        <p className="text-neutral-600 mt-2 max-w-md text-center">{error}</p>
        <button onClick={() => navigate('/dashboard')} className="mt-8 px-8 py-3 bg-[#5B7B5B] text-white rounded-xl font-bold hover:bg-[#4A644A] transition-colors">Return to Dashboard</button>
      </div>
    );
  }

  // ==========================================
  // 5. DYNAMIC HELPER VARIABLES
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

  // Determine if a question counts as "answered"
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
        @media print {
          * { overflow: visible !important; height: auto !important; max-height: none !important; }
          #normal-ui { display: none !important; }
          #print-all-container { display: block !important; width: 100% !important; background: white !important; }
          .avoid-break { page-break-inside: avoid; break-inside: avoid; }
        }
      `}</style>

      {/* 1. NORMAL SCREEN UI */}
      <div id="normal-ui" className="flex-1 flex flex-col h-screen bg-[#FDFBF7] font-sans relative overflow-hidden">

        <header className="bg-white/90 backdrop-blur-md border-b border-mist-green/30 px-4 md:px-8 py-3 flex items-center justify-between shadow-sm shrink-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-neutral-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-mist-green/30 text-primary rounded-full flex items-center justify-center shadow-sm border border-mist-green/50">
                <img src="/src/assets/Logos/HeyColugoLogo.webp" alt="Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
              </div>
              <h1 className="text-xl font-serif text-[#5B7B5B] font-bold hidden sm:block">HeyColugo</h1>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className={`flex items-center gap-2 font-medium text-lg font-mono px-4 py-1.5 rounded-full border ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-[#F0F5F0] text-[#5B7B5B] border-[#5B7B5B]/20'}`}>
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setIsPaused(!isPaused)} className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors">
              {isPaused ? <Play className="w-4 h-4 text-amber-500" /> : <Pause className="w-4 h-4 text-[#5B7B5B]" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
          <div className="max-w-[1400px] mx-auto w-full p-4 md:p-6 lg:p-8 space-y-6">

            <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-6">
              <img src="/src/assets/Caracters/Plantss.webp" alt="Leaf" className="absolute -right-4 -bottom-4 w-32 h-32 object-contain pointer-events-none" />

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-[#F4F0F9] rounded-2xl flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/10">
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-serif text-neutral-900 font-bold flex items-center gap-2">
                    {testPaper.title} <Sparkles className="w-4 h-4 text-amber-500" />
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1 font-medium capitalize">{testPaper.subject} &nbsp;•&nbsp; {testPaper.paperFormat} Format</p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-6 relative z-10 bg-white p-3 rounded-2xl border border-neutral-100 shadow-sm">
                <div className="text-center px-4">
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1">Total Marks</p>
                  <p className="text-xl font-serif text-neutral-900 font-bold">{testPaper.totalMarks}</p>
                </div>
                <div className="w-px h-10 bg-neutral-100"></div>
                <div className="text-center px-4">
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1">Questions</p>
                  <p className="text-xl font-serif text-neutral-900 font-bold">{totalQuestions}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-8">

              <div className="flex flex-col gap-6">

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-mist-green/30 pb-4 px-2 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 shrink-0 relative">
                      <img src="/src/assets/Caracters/TestPlant.webp" alt="Mascot" className="w-full h-full object-contain animate-float" />
                    </div>
                    <div className="bg-[#F0F5F0] border border-[#5B7B5B]/20 px-4 py-3 rounded-2xl rounded-tl-none relative">
                      <h3 className="text-[#5B7B5B] font-semibold flex items-center gap-2 text-sm">
                        {isMCQTest ? "Select the best option!" : "Take your time. You've got this!"} <Leaf className="w-3.5 h-3.5" />
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1 font-medium">
                        {isMCQTest ? "Use the strike tool to eliminate wrong answers." : "Write your answers physically, then choose an evaluation method at the end."}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-[#5B7B5B] bg-[#F0F5F0] px-4 py-2 rounded-xl shrink-0">
                    {isMCQTest ? `Answered: ${answeredCount} / ${totalQuestions}` : `Question ${activeQuestionIndex + 1} of ${totalQuestions}`}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 justify-center px-2">
                  <button onClick={() => toggleTool('highlight')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTool === 'highlight' ? 'bg-[#F0F5F0] border border-[#5B7B5B]/50 text-[#5B7B5B]' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}>
                    <Highlighter className="w-3.5 h-3.5" /> Highlight
                  </button>
                  {isMCQTest && (
                    <button onClick={() => toggleTool('strike')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${activeTool === 'strike' ? 'bg-[#FDF3F3] border border-red-300 text-red-600' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}>
                      <Strikethrough className="w-3.5 h-3.5" /> {activeTool === 'strike' ? 'Eliminating...' : 'Strike Options'}
                    </button>
                  )}
                  <button onClick={() => setShowHint(!showHint)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ml-auto ${showHint ? 'bg-[#F0F5F0] text-[#5B7B5B] border border-[#5B7B5B]/30' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}>
                    <Lightbulb className={`w-3.5 h-3.5 ${showHint ? 'fill-[#5B7B5B]' : ''}`} /> Hint
                  </button>
                </div>

                <div className="bg-white rounded-[32px] p-6 md:p-8 border border-mist-green/40 shadow-sm relative">
                  <div className="absolute left-16 top-0 bottom-0 w-px bg-neutral-200/60 hidden md:block z-0"></div>

                  <div className="flex gap-4 md:gap-8 relative z-10">
                    <div className="w-10 h-10 shrink-0 rounded-2xl border-2 border-mist-green/50 bg-[#F9FBF9] flex items-center justify-center font-serif text-[#5B7B5B] font-bold text-lg shadow-sm">
                      Q.{currentQ.questionNumber}
                    </div>

                    <div className="flex-1 pt-1 w-full max-w-full overflow-hidden">
                      <div className="flex justify-between items-start gap-4 mb-6">
                        <p className={`text-neutral-800 text-[17px] leading-[1.8] font-medium tracking-wide ${activeTool === 'highlight' ? 'selection:bg-[#F0F5F0] selection:text-[#5B7B5B]' : ''}`}>
                          {qText}
                        </p>
                        <div className="text-right text-xs font-bold text-[#5B7B5B] uppercase tracking-wider shrink-0 bg-[#F0F5F0] px-3 py-1 rounded-lg">
                          [ {qMarks} {qMarks > 1 ? 'marks' : 'mark'} ]
                        </div>
                      </div>

                      <div className={`transition-all duration-500 overflow-hidden ${showHint && qHint ? 'max-h-96 opacity-100 mb-8' : 'max-h-0 opacity-0 mb-0'}`}>
                        <div className="bg-[#F9FBF9] border border-[#7C9A7B]/30 rounded-3xl p-6 relative shadow-inner">
                          <button onClick={() => setShowHint(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors bg-white p-1 rounded-full shadow-sm"><X className="w-4 h-4" /></button>
                          <div className="flex items-center gap-2 text-[#5B7B5B] font-bold mb-2 text-sm">
                            <Lightbulb className="w-4 h-4 fill-[#5B7B5B]" /> Hint
                          </div>
                          <p className="text-sm text-neutral-700 font-medium">{qHint}</p>
                        </div>
                      </div>

                      {/* CONDITIONAL RENDER: MCQ vs SUBJECTIVE */}
                      {isMCQTest ? (
                        <div className="space-y-3 w-full">
                          {qOptions.map((opt, idx) => {
                            const isSelected = mcqAnswers[qId] === opt;
                            const isCrossedOut = (crossedOutOptions[qId] || []).includes(opt);
                            let buttonStyle = "border-neutral-200 bg-white hover:border-[#7C9A7B] text-neutral-700";
                            if (isSelected) buttonStyle = "border-[#5B7B5B] bg-[#F0F5F0] text-[#5B7B5B] shadow-sm";
                            if (isCrossedOut) buttonStyle = "border-neutral-200 bg-neutral-50 text-neutral-400 opacity-60";
                            if (activeTool === 'strike' && !isCrossedOut) buttonStyle += " hover:bg-red-50 hover:border-red-300 hover:text-red-500 cursor-crosshair";

                            return (
                              <button key={idx} onClick={() => handleMcqOptionClick(qId, opt)} className={`w-full text-left p-4 rounded-2xl border-2 transition-all font-medium flex items-start gap-4 ${buttonStyle}`}>
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? 'border-[#5B7B5B]' : isCrossedOut ? 'border-neutral-300 bg-neutral-200' : 'border-neutral-300'}`}>
                                  {isSelected && <div className="w-2.5 h-2.5 bg-[#5B7B5B] rounded-full"></div>}
                                  {isCrossedOut && <X className="w-3 h-3 text-neutral-500" />}
                                </div>
                                <span className={`${isCrossedOut ? 'line-through' : ''} leading-relaxed`}>{opt}</span>
                              </button>
                            )
                          })}
                        </div>
                      ) : (
                        // 👈 NEW: Subjective "Solve on Paper" UI
                        <div className="mt-8 flex flex-col items-center justify-center p-8 bg-[#F9FBF9] border-2 border-dashed border-[#5B7B5B]/30 rounded-3xl text-center">
                          <div className="w-16 h-16 bg-white border border-neutral-100 rounded-full flex items-center justify-center shadow-sm mb-4">
                            <BookOpen className="w-8 h-8 text-[#5B7B5B]" /> 
                          </div>
                          <h4 className="text-lg font-bold text-neutral-800 mb-2">Solve on Paper</h4>
                          <p className="text-sm text-neutral-500 max-w-md mb-6 leading-relaxed">
                            Please solve this question physically on a piece of paper or notebook. Once you're done, mark it as completed below.
                          </p>
                          <button 
                            onClick={() => toggleSolved(qId)}
                            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${solvedQuestions[qId] ? 'bg-[#5B7B5B] text-white shadow-md' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                          >
                            {solvedQuestions[qId] ? <><CheckCircle2 className="w-5 h-5" /> Completed</> : "Mark as Completed"}
                          </button>
                        </div>
                      )}

                    </div>
                  </div>
                </div>

              </div>

              <div className="flex flex-col gap-6">

                <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm">
                  <h3 className="font-serif text-[#5B7B5B] font-bold flex items-center gap-2 mb-1 text-lg">
                    Navigator <Leaf className="w-4 h-4" />
                  </h3>
                  <p className="text-xs text-neutral-500 mb-6 font-medium">Tap a number to jump to a question</p>

                  <div className="grid grid-cols-5 gap-2.5">
                    {testPaper.questions.map((q, i) => {
                      const num = i + 1;
                      const isCurrent = i === activeQuestionIndex;
                      const loopQId = q.questionId?._id || q.questionId || q._id;
                      const isAnswered = isQuestionAnswered(loopQId);

                      let stateClass = "bg-white border-neutral-200 text-neutral-600 hover:border-[#5B7B5B]/50";
                      if (isCurrent) stateClass = "bg-neutral-800 border-neutral-800 text-white shadow-md";
                      else if (isAnswered) stateClass = "bg-[#5B7B5B] border-[#5B7B5B] text-white font-bold";

                      return (
                        <button 
                          key={num} 
                          onClick={() => {
                            setActiveQuestionIndex(i);
                            setShowHint(false); 
                          }} 
                          className={`w-full aspect-square rounded-xl border flex items-center justify-center text-sm font-semibold transition-all ${stateClass}`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex items-center gap-4">
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2 mb-1">
                        <FileText className="w-4 h-4 text-[#5B7B5B]" /> Save Questions
                      </h3>
                      <p className="text-[10px] text-neutral-500 font-medium leading-relaxed">Download your test for offline practice.</p>
                    </div>
                    <button onClick={handlePrint} className="w-full flex items-center justify-center gap-2 py-2 bg-[#F9FBF9] border border-[#5B7B5B]/20 rounded-xl text-xs font-bold text-[#5B7B5B] hover:bg-[#F0F5F0] transition-colors">
                      <Printer className="w-3.5 h-3.5" /> Print / PDF
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* --- CONDITIONAL SUBMIT AREA --- */}
            {isMCQTest ? (
              <div className="mt-8 pt-8 border-t border-mist-green/30 mb-10">
                <div className="bg-gradient-to-r from-[#F0F5F0] to-white rounded-3xl p-8 border border-[#5B7B5B]/20 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-serif text-neutral-900 font-bold mb-2">Ready to finish?</h3>
                    <p className="text-sm text-neutral-600 font-medium max-w-md">
                      You have answered <strong className="text-[#5B7B5B]">{answeredCount} out of {totalQuestions}</strong> questions. Your multiple choice test will be graded instantly.
                    </p>
                  </div>
                  <button onClick={handleSubmitTest} disabled={isSubmitting} className="w-full md:w-auto px-10 py-4 bg-[#5B7B5B] text-white font-bold rounded-2xl hover:bg-[#4A644A] transition-all shadow-md flex items-center justify-center gap-3 text-lg disabled:opacity-50">
                    {isSubmitting ? <span className="animate-pulse">Submitting...</span> : <><Bot className="w-6 h-6" /> Submit for Instant Grading</>}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 pt-8 border-t border-mist-green/30 mb-10 space-y-4">
                <h3 className="text-xl font-serif text-neutral-900 font-bold mb-2">Submit Your Written Answers</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button onClick={() => setSelectedCheckMode('self')} className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'self' ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50 hover:shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-[#E8F5E9] rounded-full flex items-center justify-center text-green-600 border border-green-200"><UserCheck className="w-6 h-6" /></div>
                      <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'self' ? 'text-[#5B7B5B] translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`} />
                    </div>
                    <h4 className="font-bold text-neutral-900">Self Check</h4>
                    <p className="text-xs text-neutral-500 mt-1 font-medium">Download the official answer key to self-evaluate.</p>
                  </button>

                  <button onClick={() => setSelectedCheckMode('ai')} className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'ai' ? 'border-[#7E57C2] bg-[#F4F0F9] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7E57C2]/50 hover:shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-[#EDE7F6] rounded-full flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/20"><Bot className="w-6 h-6" /></div>
                      <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'ai' ? 'text-[#7E57C2] translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`} />
                    </div>
                    <h4 className="font-bold text-neutral-900">AI Check</h4>
                    <p className="text-xs text-neutral-500 mt-1 font-medium">Upload PDF for instant AI feedback.</p>
                  </button>

                  <button onClick={() => setSelectedCheckMode('expert')} className={`flex flex-col p-5 rounded-3xl border-2 transition-all text-left group ${selectedCheckMode === 'expert' ? 'border-amber-600 bg-[#FFF9E6] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-amber-500/50 hover:shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-[#FFF3E0] rounded-full flex items-center justify-center text-amber-600 border border-amber-200"><UserCog className="w-6 h-6" /></div>
                      <ArrowRight className={`w-5 h-5 transition-transform ${selectedCheckMode === 'expert' ? 'text-amber-600 translate-x-1' : 'text-neutral-300 group-hover:translate-x-1'}`} />
                    </div>
                    <h4 className="font-bold text-neutral-900">Expert Check</h4>
                    <p className="text-xs text-neutral-500 mt-1 font-medium">Upload PDF for detailed teacher evaluation.</p>
                  </button>
                </div>

                {selectedCheckMode && (
                  <div className="mt-4 p-6 bg-white border border-mist-green/40 rounded-3xl shadow-sm animate-in fade-in slide-in-from-top-2">
                    {selectedCheckMode === 'self' && (
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="w-12 h-12 bg-[#F0F5F0] text-[#5B7B5B] rounded-full flex items-center justify-center"><Download className="w-6 h-6" /></div>
                        <div>
                          <h4 className="font-bold text-neutral-900">Download Answer Key</h4>
                          <p className="text-sm text-neutral-500 mt-1">Get the official answer sheet to evaluate your performance.</p>
                        </div>
                        <button onClick={handleSubmitTest} disabled={isSubmitting} className="mt-2 px-6 py-2.5 bg-[#5B7B5B] text-white font-bold rounded-xl hover:bg-[#4A644A] transition-colors shadow-sm flex items-center gap-2">
                          {isSubmitting ? "Finishing..." : <><Download className="w-4 h-4" /> Download Key & Finish Test</>}
                        </button>
                      </div>
                    )}

                    {(selectedCheckMode === 'ai' || selectedCheckMode === 'expert') && (
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-12 h-12 bg-[#F4F0F9] text-[#7E57C2] rounded-full flex items-center justify-center"><Upload className="w-6 h-6" /></div>
                        <div>
                          <h4 className="font-bold text-neutral-900">Upload Your Answer Sheet</h4>
                          <p className="text-sm text-neutral-500 mt-1">Upload your scanned answers (PDF) for evaluation.</p>
                        </div>
                        <div className="w-full max-w-md border-2 border-dashed border-neutral-300 rounded-2xl p-6 bg-[#F9FBF9] hover:bg-[#F0F5F0] transition-colors relative cursor-pointer group">
                          <input type="file" accept=".pdf" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                          <div className="flex flex-col items-center gap-2 pointer-events-none">
                            <Upload className="w-6 h-6 text-neutral-400 group-hover:text-[#5B7B5B] transition-colors" />
                            <span className="text-sm font-semibold text-neutral-600">{uploadedFile ? uploadedFile.name : 'Click or drag PDF to upload'}</span>
                          </div>
                        </div>
                        {uploadedFile && (
                          <button onClick={handleSubmitTest} disabled={isSubmitting} className="px-8 py-3 bg-[#5B7B5B] text-white font-bold rounded-xl hover:bg-[#4A644A] transition-colors shadow-sm flex items-center gap-2">
                            {isSubmitting ? "Submitting..." : <>Submit Document <ArrowRight className="w-4 h-4" /></>}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <br /><br /><br />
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
                onClick={() => setActiveQuestionIndex(prev => Math.max(0, prev - 1))}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-white border-2 border-neutral-200 rounded-2xl text-sm font-bold transition-colors shadow-sm ${activeQuestionIndex === 0 ? 'opacity-50 cursor-not-allowed text-neutral-400' : 'text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300'}`}
                disabled={activeQuestionIndex === 0}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={() => {
                  if (activeQuestionIndex < totalQuestions - 1) setActiveQuestionIndex(prev => prev + 1);
                  else window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3.5 bg-[#4A644A] rounded-2xl text-sm font-bold text-white hover:bg-[#3A503A] transition-all shadow-md hover:shadow-lg"
              >
                {activeQuestionIndex < totalQuestions - 1 ? (<>Save & Next <ArrowRight className="w-4 h-4" /></>) : (<>Review & Submit <Send className="w-4 h-4" /></>)}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 2. HIDDEN PRINT CONTAINER (Fixed for Subjective) */}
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

                {/* 👈 FIX: Gives physical blank space to write on the printed paper instead of showing rough notes! */}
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