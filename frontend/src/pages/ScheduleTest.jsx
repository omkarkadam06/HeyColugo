import React, { useState } from 'react';
import { 
  ArrowLeft, X, Check, Sun, Sunrise, Sunset, Moon, 
  Atom, FlaskConical, Sprout, Pi, BookOpenText, Landmark, Shapes,
  FileText, Copy, Cpu, TrendingUp, Sparkles, Mountain, Pickaxe, 
  CheckCircle2, Download, Printer, ChevronDown, Calendar, Target // <-- Added Calendar & Target here!
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { id: 1, title: 'How often & when?' },
  { id: 2, title: 'Subjects' },
  { id: 3, title: 'Test Type' },
  { id: 4, title: 'Difficulty' },
  { id: 5, title: 'Format' },
  { id: 6, title: 'Focus' },
  { id: 7, title: 'Review' }
];

export default function ScheduleTest() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isFading, setIsFading] = useState(false);


  // --- PRINT & DOWNLOAD HANDLERS ---
  const handlePrint = () => {
    window.print(); // Opens the browser's native print dialog
  };

  const handleDownload = () => {
    // Creates a simple formatted text file with the user's schedule
    const scheduleSummary = `
HeyColugo - Your Test Schedule
-----------------------------------
Frequency  : ${formData.frequency} times a week
Days       : ${formData.days.join(', ')}
Time       : ${formData.time}
Subjects   : ${formData.subjects.join(', ')}
Test Type  : ${formData.testType}
Difficulty : ${formData.difficulty}
Format     : ${formData.format}
Focus      : ${formData.chapter}
Topics     : ${formData.focusType === 'Select Topics' ? formData.topics.join(', ') : 'All topics'}
-----------------------------------
Keep believing in yourself. We're with you!
    `;

    const blob = new Blob([scheduleSummary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HeyColugo_Test_Schedule.txt'; // Downloads as a text file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    frequency: 2,
    days: ['Tue', 'Fri'],
    time: 'Evening',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics'],
    testType: 'AI Generated Paper',
    difficulty: 'Moderate',
    format: '40 Marks',
    chapter: 'Physics - Mechanics',
    focusType: 'Select Topics',
    topics: ['Laws of Motion', 'Friction', 'Work, Power and Energy']
  });

  // --- HANDLERS ---
  const handleNext = () => {
    if (step < 7) {
      setIsFading(true);
      setTimeout(() => {
        setStep(step + 1);
        setIsFading(false);
      }, 300);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setIsFading(true);
      setTimeout(() => {
        setStep(step - 1);
        setIsFading(false);
      }, 300);
    } else {
      navigate('/dashboard'); // Go back to dashboard if on first step
    }
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const array = prev[field];
      if (array.includes(item)) {
        return { ...prev, [field]: array.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...array, item] };
      }
    });
  };

  // --- RENDER HELPERS ---
  const renderProgressBar = () => (
    <div className="w-full max-w-5xl mx-auto mb-10 hidden md:block">
      <div className="flex items-center justify-between relative">
        {/* Connecting Line */}
        <div className="absolute left-0 top-5 w-full h-[2px] bg-neutral-200 z-0"></div>
        <div 
          className="absolute left-0 top-5 h-[2px] bg-[#5B7B5B] transition-all duration-700 z-0" 
          style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
        ></div>

        {STEPS.map((s) => {
          const isActive = s.id === step;
          const isCompleted = s.id < step;
          return (
            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10 bg-[#FDFBF7] px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300 ${
                isActive ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white shadow-md scale-110' : 
                isCompleted ? 'bg-[#F0F5F0] border-[#5B7B5B] text-[#5B7B5B]' : 'bg-white border-neutral-200 text-neutral-400'
              }`}>
                {isCompleted ? <Check className="w-5 h-5" /> : s.id}
              </div>
              <p className={`text-[11px] max-w-[70px] text-center font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-400'}`}>
                {s.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );


  const printStyles = `
    @media print {
      /* Hide everything in the app by default */
      body * {
        visibility: hidden;
      }
      
      /* Make ONLY the summary section visible */
      #printable-summary, #printable-summary * {
        visibility: visible;
      }
      
      /* Move the summary to the very top of the printed page */
      #printable-summary {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        margin: 0;
        padding: 20px;
      }

      /* Destroy the scrollbars and fixed heights that cause clipping */
      html, body, #root, .h-screen, .overflow-hidden, .overflow-y-auto {
        height: auto !important;
        overflow: visible !important;
        background-color: white !important;
      }

      /* Hide the action buttons so they don't show on the paper/PDF */
      .no-print {
        display: none !important;
      }
    }
  `;
  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans scrollbar-hide flex flex-col relative">
      {/* 1. INJECT STYLES HERE */}
      <style>{printStyles}</style>
      {/* Decorative Hanging Plant */}
      <img src="/src/assets/Caracters/HangingPlant.webp" alt="Decoration" className="absolute top-0 right-10 w-24  pointer-events-none hidden lg:block" />

      {/* --- HEADER --- */}
      <div className="p-6 md:px-10 md:pt-10 max-w-7xl mx-auto w-full shrink-0">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={handleBack} className="p-2 border border-neutral-200 rounded-full hover:bg-neutral-100 transition-colors bg-white shadow-sm">
              <ArrowLeft className="w-5 h-5 text-neutral-600" />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif text-neutral-900 flex items-center gap-2">
                Schedule Your Test <Sprout className="w-6 h-6 text-[#7C9A7B]" />
              </h1>
              <p className="text-sm text-neutral-500 mt-1">Let's plan your test in a way that suits you best.</p>
            </div>
          </div>
          {/* <button onClick={() => navigate('/dashboard')} className="p-2 border border-neutral-200 rounded-full hover:bg-neutral-100 transition-colors bg-white shadow-sm hidden sm:block">
            <X className="w-5 h-5 text-neutral-600" />
          </button> */}
        </div>

        {renderProgressBar()}
      </div>

      {/* --- STEP CONTENT CONTAINER --- */}
      <div className={`flex-1 max-w-5xl mx-auto w-full px-6 pb-24 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* ================= STEP 1: How often & when? ================= */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">1</div>
                How often and when?
              </h2>

              {/* Times a week */}
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-3">How many times a week?</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5, 6, 7].map(num => (
                    <button 
                      key={num}
                      onClick={() => setFormData({...formData, frequency: num})}
                      className={`w-12 h-10 rounded-xl font-medium transition-all ${formData.frequency === num ? 'bg-[#5B7B5B] text-white shadow-md' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#7C9A7B]'}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Days */}
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-3">On which days?</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                    const isSelected = formData.days.includes(day);
                    return (
                      <button 
                        key={day}
                        onClick={() => toggleArrayItem('days', day)}
                        className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${isSelected ? 'bg-[#5B7B5B] text-white shadow-md' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-[#7C9A7B]'}`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Time */}
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-3">Preferred time</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { id: 'Morning', time: '6 AM - 12 PM', icon: Sunrise },
                    { id: 'Afternoon', time: '12 PM - 5 PM', icon: Sun },
                    { id: 'Evening', time: '5 PM - 9 PM', icon: Sunset },
                    { id: 'Night', time: '9 PM - 12 AM', icon: Moon }
                  ].map(t => {
                    const isSelected = formData.time === t.id;
                    const Icon = t.icon;
                    return (
                      <button 
                        key={t.id}
                        onClick={() => setFormData({...formData, time: t.id})}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all relative ${isSelected ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}
                      >
                        {isSelected && <div className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>}
                        <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-400'}`} />
                        <span className="font-semibold text-neutral-800 text-sm">{t.id}</span>
                        <span className="text-[10px] text-neutral-500 mt-1">{t.time}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side Mascot/Graphic */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center relative">
              <img src="/src/assets/Caracters/Schedulebanner.webp" alt="Mascot with Calendar" className="w-72 h-auto drop-shadow-xl z-10 animate-float" />
              <div className="bg-[#F6F8F6] p-6 rounded-3xl mt-6 text-center border border-[#5B7B5B]/20 shadow-sm w-full max-w-sm">
                <p className="font-serif text-[#4A644A] font-medium leading-relaxed">
                  "A well-planned test today builds a stronger tomorrow."
                </p>
                <Sprout className="w-5 h-5 text-[#7C9A7B] mx-auto mt-3" />
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: Subjects ================= */}
        {step === 2 && (
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">2</div>
              Select Subjects
            </h2>
            <p className="text-sm text-neutral-500 mb-2">Choose the subjects you want to include in your test.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { id: 'Physics', icon: Atom }, { id: 'Chemistry', icon: FlaskConical }, { id: 'Biology', icon: Sprout },
                { id: 'Mathematics', icon: Pi }, { id: 'English', icon: BookOpenText }, { id: 'History', icon: Landmark },
                { id: 'Other', icon: Shapes }
              ].map(sub => {
                const isSelected = formData.subjects.includes(sub.id);
                const Icon = sub.icon;
                return (
                  <button 
                    key={sub.id}
                    onClick={() => toggleArrayItem('subjects', sub.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all relative text-left ${isSelected ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}
                  >
                    {isSelected && <div className="absolute -top-2 -right-2 w-5 h-5 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3 h-3" /></div>}
                    <div className={`p-2 rounded-xl ${isSelected ? 'bg-white shadow-sm text-[#5B7B5B]' : 'bg-neutral-50 text-neutral-500'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-neutral-800 text-sm">{sub.id}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 3: Test Type ================= */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">3</div>
              Choose Test Type
            </h2>
            <p className="text-sm text-neutral-500 mb-2">Select the type of test you want to take.</p>
            
            <div className="flex flex-col gap-4">
              {[
                { id: 'Previous Papers', desc: 'Solve real exam papers from previous years.', icon: FileText },
                { id: 'Sample Papers', desc: 'Practice with high-quality sample papers.', icon: Copy },
                { id: 'AI Generated Paper', desc: 'Get a new test paper generated by AI.', icon: Cpu },
                { id: 'Improvement Test', desc: 'Focus on your weak areas and improve.', icon: TrendingUp }
              ].map(type => {
                const isSelected = formData.testType === type.id;
                const Icon = type.icon;
                return (
                  <button 
                    key={type.id}
                    onClick={() => setFormData({...formData, testType: type.id})}
                    className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left ${isSelected ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${isSelected ? 'bg-white shadow-sm text-[#5B7B5B]' : 'bg-neutral-50 text-neutral-400'}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-neutral-800">{type.id}</h4>
                        <p className="text-xs text-neutral-500 mt-1">{type.desc}</p>
                      </div>
                    </div>
                    {isSelected && <div className="w-6 h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center shrink-0"><Check className="w-3.5 h-3.5" /></div>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 4: Difficulty ================= */}
        {step === 4 && (
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">4</div>
              Choose Difficulty Level
            </h2>
            <p className="text-sm text-neutral-500 mb-2">Select the difficulty level for your AI generated test.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { id: 'Easy', desc: 'Build your basics', icon: Sparkles, color: 'text-green-500' },
                { id: 'Moderate', desc: 'Strengthen your understanding', icon: Pickaxe, color: 'text-amber-500' },
                { id: 'High', desc: 'Challenge yourself with advanced questions', icon: Mountain, color: 'text-red-500' }
              ].map(diff => {
                const isSelected = formData.difficulty === diff.id;
                const Icon = diff.icon;
                return (
                  <button 
                    key={diff.id}
                    onClick={() => setFormData({...formData, difficulty: diff.id})}
                    className={`flex flex-col items-center text-center p-8 rounded-3xl border-2 transition-all relative ${isSelected ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-md -translate-y-1' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}
                  >
                    {isSelected && <div className="absolute top-4 right-4 w-6 h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>}
                    <Icon className={`w-12 h-12 mb-4 ${diff.color}`} />
                    <h4 className="font-semibold text-neutral-900 text-lg mb-2">{diff.id}</h4>
                    <p className="text-xs text-neutral-500 px-2 leading-relaxed">{diff.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 5: Format ================= */}
        {step === 5 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">5</div>
              Choose Test Format
            </h2>
            <p className="text-sm text-neutral-500 mb-2">Select the marks or format of your test.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['20 Marks', '40 Marks', '50 Marks', '80 Marks', 'MCQ Based Test\n(Multiple Choice Questions)'].map(format => {
                const isSelected = formData.format === format;
                const isWide = format.includes('MCQ');
                return (
                  <button 
                    key={format}
                    onClick={() => setFormData({...formData, format})}
                    className={`flex items-center justify-center p-6 rounded-2xl border-2 transition-all relative whitespace-pre-wrap text-center ${isWide ? 'col-span-2 md:col-span-2' : ''} ${isSelected ? 'border-[#5B7B5B] bg-[#F9FBF9] shadow-sm' : 'border-neutral-100 bg-white hover:border-[#7C9A7B]/50'}`}
                  >
                    {isSelected && <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#5B7B5B] text-white rounded-full flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>}
                    <span className="font-semibold text-neutral-700 text-sm md:text-base leading-relaxed">{format}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 6: Focus ================= */}
        {step === 6 && (
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">6</div>
              Focus on What Matters
            </h2>
            <p className="text-sm text-neutral-500 mb-4">Select chapter and topics for your improvement test.</p>
            
            <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm space-y-6">
              
              {/* Dropdown */}
              <div>
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2 block">Select Chapter</label>
                <div className="relative">
                  <select 
                    value={formData.chapter}
                    onChange={(e) => setFormData({...formData, chapter: e.target.value})}
                    className="w-full appearance-none bg-[#FDFBF7] border border-neutral-200 rounded-xl px-4 py-3.5 text-sm font-medium text-neutral-800 focus:outline-none focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B]"
                  >
                    <option>Physics - Mechanics</option>
                    <option>Chemistry - Organic</option>
                    <option>Biology - Human Physiology</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
                </div>
              </div>

              {/* Radio Toggles */}
              <div>
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3 block">What would you like to focus on?</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'Full Chapter', desc: 'All topics from this chapter' },
                    { id: 'Select Topics', desc: 'Choose specific topics' }
                  ].map(ft => (
                    <button 
                      key={ft.id}
                      onClick={() => setFormData({...formData, focusType: ft.id})}
                      className={`flex flex-col p-4 rounded-xl border-2 transition-all text-left ${formData.focusType === ft.id ? 'border-[#5B7B5B] bg-[#F9FBF9]' : 'border-neutral-100 bg-transparent'}`}
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.focusType === ft.id ? 'border-[#5B7B5B]' : 'border-neutral-300'}`}>
                          {formData.focusType === ft.id && <div className="w-2 h-2 bg-[#5B7B5B] rounded-full"></div>}
                        </div>
                        <span className="font-semibold text-neutral-800 text-sm">{ft.id}</span>
                      </div>
                      <span className="text-[10px] text-neutral-500 pl-7">{ft.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkboxes (Only if Select Topics) */}
              <div className={`transition-all duration-300 overflow-hidden ${formData.focusType === 'Select Topics' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3 block">Select Topics</label>
                <div className="space-y-3">
                  {['Laws of Motion', 'Friction', 'Work, Power and Energy', 'Systems of Particles and Rotational Motion'].map(topic => {
                    const isChecked = formData.topics.includes(topic);
                    return (
                      <label key={topic} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-5 h-5 rounded-[4px] border-2 flex items-center justify-center transition-colors ${isChecked ? 'bg-[#5B7B5B] border-[#5B7B5B] text-white' : 'border-neutral-300 bg-white group-hover:border-[#7C9A7B]'}`}>
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className={`text-sm ${isChecked ? 'text-neutral-900 font-medium' : 'text-neutral-600'}`}>{topic}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ================= STEP 7: Review ================= */}
        {step === 7 && (
        <div className="max-w-5xl mx-auto flex flex-col gap-6" id="printable-summary">
           <h2 className="text-xl font-serif text-neutral-900 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#5B7B5B] text-white flex items-center justify-center text-sm font-bold">7</div>
              Review & Schedule
            </h2>
            <p className="text-sm text-neutral-500 mb-2">Review your test details and confirm the schedule.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Summary List */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm space-y-5">
                
                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><Calendar className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Frequency</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.frequency} times a week</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><CheckCircle2 className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Days</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.days.join(', ')}</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><Sunset className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Time</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.time} (5 PM - 9 PM)</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><BookOpenText className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Subjects</span></div>
                  <div className="flex flex-wrap gap-2">
                    {formData.subjects.map(s => <span key={s} className="px-2 py-1 bg-[#F0F5F0] text-[#5B7B5B] rounded-md text-[10px] font-bold">{s}</span>)}
                  </div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><Cpu className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Test Type</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.testType}</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><Mountain className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Difficulty</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.difficulty}</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start border-b border-neutral-50 pb-4">
                  <div className="flex items-center gap-2 text-neutral-500"><FileText className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Test Format</span></div>
                  <div className="text-sm font-semibold text-neutral-800">{formData.format}</div>
                </div>

                <div className="grid grid-cols-[120px_1fr] gap-4 items-start">
                  <div className="flex items-center gap-2 text-neutral-500"><Target className="w-4 h-4"/> <span className="text-xs font-medium uppercase tracking-wider">Focus</span></div>
                  <div>
                    <div className="text-sm font-semibold text-neutral-800 mb-1">{formData.chapter}</div>
                    {formData.focusType === 'Select Topics' && (
                      <div className="text-[11px] text-neutral-500 leading-snug">Topics: {formData.topics.join(', ')}</div>
                    )}
                  </div>
                </div>

              </div>

              {/* Success Card & Action Button */}
              <div className="flex flex-col items-center justify-center gap-8">
                <div className="bg-[#F9FBF9] w-full rounded-3xl p-8 border border-[#5B7B5B]/20 flex flex-col items-center text-center relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-bl-[100px] opacity-40 mix-blend-overlay"></div>
                   
                   <img src="/src/assets/Caracters/ScheduleFinish.webp" alt="Success Mascot" className="w-40 h-40 object-contain drop-shadow-lg mb-6 animate-float" />
                   
                   <h3 className="text-2xl font-serif text-[#4A644A] mb-2">You're all set!</h3>
                   <p className="text-sm text-neutral-600 font-medium">Your test will be scheduled as per your preferences. Stay consistent and keep growing.</p>
                   <Sprout className="w-5 h-5 text-[#7C9A7B] mt-4" />
                </div>
                
                <div className="w-full flex items-center gap-4 mt-auto no-print">
                  <button onClick={handleBack} className="px-6 py-4 rounded-xl border border-neutral-200 text-neutral-600 font-semibold hover:bg-neutral-50 transition-colors">
                    Back
                  </button>
                  <button 
                    onClick={() => {
                      alert('Test Scheduled Successfully!');
                      navigate('/dashboard');
                    }} 
                    className="flex-1 bg-[#4A644A] text-white py-4 rounded-xl font-semibold hover:bg-[#3A503A] transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" /> Schedule Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* --- FOOTER NAVIGATION BUTTONS (For Steps 1-6) --- */}
      {step < 7 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-neutral-100 p-4 z-40">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <button 
              onClick={handleBack} 
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-neutral-500 hover:bg-neutral-100'}`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            
            {/* Dots Indicator */}
            <div className="hidden sm:flex items-center gap-2">
              {STEPS.map(s => (
                <div key={s.id} className={`w-2 h-2 rounded-full transition-all duration-300 ${s.id === step ? 'w-6 bg-[#5B7B5B]' : 'bg-neutral-200'}`}></div>
              ))}
            </div>

            <button 
              onClick={handleNext} 
              className="flex items-center gap-2 bg-[#5B7B5B] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#4A644A] transition-all shadow-md group"
            >
              Continue <ChevronDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* --- EXTRA FOOTER DETAILS (Optional as per screenshot) --- */}
      {step === 7 && (
        <div className="w-full bg-[#FAF8F3] border-t border-[#7C9A7B]/20 py-4 px-6 mt-10 shrink-0">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white rounded-lg border border-[#7C9A7B]/30">
              {/* <Sprout className="w-5 h-5 text-[#5B7B5B]" /> */}
                          <img 
  src="/src/assets/Caracters/ColugoBadge.webp" 
  alt="Motivational Plant" 
  className="w-16 h-16 object-contain mx-auto  group-hover:scale-110 transition-transform opacity-70" 
/>
              </div>
              <div>
                <p className="font-semibold text-sm text-neutral-800">HeyColugo Bookmark</p>
                <p className="text-xs text-neutral-500">Your trust. Our promise.</p>
              </div>
            </div>
            <p className="text-xs font-medium text-center text-[#5B7B5B]">Every test you take is a step toward your goal.<br/>Keep believing in yourself. We're with you!</p>
         <div className="flex items-center gap-3 no-print">
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
              >
                <Download className="w-4 h-4" /> Download Details
              </button>
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
              >
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}