import React, { useState, useRef } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Swal from 'sweetalert2';
import { 
  Sun, Users, Target, Heart, TrendingUp, BookOpen, Clock, AlertCircle, Sparkles,
  Award, MessageSquare, Mic, Megaphone, FileText, ChevronLeft, ChevronRight,
  BarChart2, Trees, Shield, Lightbulb, Trophy, Calendar, CheckCircle2, XCircle, 
  Coffee, Link, Copy, Search, Send, LineChart, Star, Leaf
} from 'lucide-react';

// --- HELPERS FOR 3D BADGES ---
const getDashboardBadgeUI = (badgeName) => {
  const mapping = {
    "Math Genius": { bg: "from-blue-400 to-blue-600", color: "text-white", icon: Target },
    "Science Star": { bg: "from-emerald-400 to-emerald-600", color: "text-white", icon: Sparkles },
    "Consistent": { bg: "from-amber-400 to-orange-500", color: "text-white", icon: Calendar },
    "Helping Hand": { bg: "from-rose-400 to-rose-600", color: "text-white", icon: Heart },
    "Top Scorer": { bg: "from-purple-400 to-indigo-600", color: "text-white", icon: Trophy },
    "Improver": { bg: "from-cyan-400 to-blue-500", color: "text-white", icon: BarChart2 },
  };
  return mapping[badgeName] || { bg: "from-neutral-400 to-neutral-600", color: "text-white", icon: Award };
};

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { activeClassId, activeClassName } = useOutletContext() || {};
  
  // --- STATES ---
  const [isOnboarded, setIsOnboarded] = useState(false); // Make true to skip onboarding during dev
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [teacherCode, setTeacherCode] = useState(null);
  const [activeBadgeTab, setActiveBadgeTab] = useState('class9a');

  // Appreciation Modal States
  const [showAppreciateModal, setShowAppreciateModal] = useState(false);
  const [appreciateType, setAppreciateType] = useState(null); 
  const [activeClassTab, setActiveClassTab] = useState('9A');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [appreciateStep, setAppreciateStep] = useState(1);
  const [selectedBadgeToGive, setSelectedBadgeToGive] = useState(null);
  const [noteContent, setNoteContent] = useState('');
// Component ke andar top par yeh add karna:
// --- ADD THESE STATES & REFS AT THE TOP OF YOUR COMPONENT ---
  const [testSearchTerm, setTestSearchTerm] = useState('');
  const upcomingTestsScrollRef = useRef(null);

  // Note: activeClassName comes from useOutletContext() at the top of your TeacherDashboard
  const currentClassName = activeClassName || 'Class 9A'; 

  const upcomingTestsData = [
    { id: 1, subject: 'Algebra Quiz', targetClass: 'Class 9A', date: 'May 26', time: '10:00 AM', icon: Target, student: 'Riya Sharma', format: 'Weekly Quiz' },
    { id: 2, subject: 'Physics Revision', targetClass: 'Class 9A', date: 'May 28', time: '11:30 AM', icon: FileText, student: 'Ishita Roy', format: 'Remedial Test' },
    { id: 3, subject: 'Chemistry Test', targetClass: 'Class 9B', date: 'May 30', time: '09:00 AM', icon: Sparkles, student: 'Arjun Mehta', format: 'Chapter Test' },
    { id: 4, subject: 'Geometry Basics', targetClass: 'Class 9A', date: 'Jun 2', time: '02:00 PM', icon: Target, student: 'Dev Verma', format: 'Mock Test' },
    { id: 5, subject: 'Biology Assessment', targetClass: 'Class 9B', date: 'Jun 4', time: '11:00 AM', icon: FileText, student: 'Kabir Verma', format: 'Unit Test' }
  ];

  // Filtering logic: Match exact active class AND search by student name
  const filteredTests = upcomingTestsData.filter(t => {
    const matchClass = t.targetClass === currentClassName;
    const matchSearch = t.student.toLowerCase().includes(testSearchTerm.toLowerCase());
    return matchClass && matchSearch;
  });



const classesScrollRef = useRef(null);

const overviewClasses = [
  { id: 'c1', name: 'Class 9A', students: 28, avgScore: 76, scoreTrend: '5%', tests: 12, improved: 18, color: 'blue' },
  { id: 'c2', name: 'Class 9B', students: 30, avgScore: 72, scoreTrend: '4%', tests: 10, improved: 15, color: 'emerald' },
  { id: 'c3', name: 'Class 10A', students: 35, avgScore: 81, scoreTrend: '2%', tests: 8, improved: 22, color: 'purple' },
];
  // --- MOCK DATA ---
  const [studentRequests, setStudentRequests] = useState([
    { id: 1, name: 'Shivay Kadam', grade: '9th Grade', section: '9A', email: 'shivay@gmail.com' },
    { id: 2, name: 'Aarav Patel', grade: '9th Grade', section: '9B', email: 'aarav@gmail.com' }
  ]);

  const upcomingTests = [
    { id: 1, subject: 'Algebra Quiz', class: 'Class 9A & 9B', date: 'May 26', icon: Target },
    { id: 2, subject: 'Full Syllabus Mock Test', class: 'Class 9A', date: 'May 28', icon: FileText },
    { id: 3, subject: 'Chemistry - Chapter Test', class: 'Class 9B', date: 'May 30', icon: Sparkles }
  ];

  const studentsCare = [
    { id: 101, name: 'Riya Sharma', reason: 'Inconsistent in last few days', img: 'https://i.pravatar.cc/100?img=1', class: '9A' },
    { id: 102, name: 'Arjun Mehta', reason: 'Needs confidence boost', img: 'https://i.pravatar.cc/100?img=11', class: '9B' },
    { id: 103, name: 'Ishita Roy', reason: 'Struggling with concepts', img: 'https://i.pravatar.cc/100?img=5', class: '9A' },
    { id: 104, name: 'Kabir Verma', reason: 'May benefit from lighter revision', img: 'https://i.pravatar.cc/100?img=12', class: '9B' }
  ];

  const breakthroughs = [
    { name: 'Riya Sharma', reason: 'Improved in Algebra after 3 weeks of practice! 🌱', img: 'https://i.pravatar.cc/100?img=1' },
    { name: 'Ishita Roy', reason: 'Scored higher in test and stayed calm. Well done! 🌟', img: 'https://i.pravatar.cc/100?img=5' },
    { name: 'Dev Verma', reason: 'Understood difficult concepts in Physics. Great job! 🚀', img: 'https://i.pravatar.cc/100?img=11' }
  ];

  const availableBadges = ["Math Genius", "Science Star", "Consistent", "Helping Hand", "Improver", "Top Scorer"];

  // --- HANDLERS ---
  const generateUniqueId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'TCHR-';
    for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    setTeacherCode(result);
  };

  const handleCopyAndEnter = () => {
    navigator.clipboard.writeText(teacherCode);
    Swal.fire({ title: 'Copied!', text: 'Code copied to clipboard. Share it with your students!', icon: 'success', timer: 2000, showConfirmButton: false });
    setShowConnectModal(false);
    setIsOnboarded(true); 
  };

  const handleAcceptRequest = (req) => {
    Swal.fire({ title: 'Accepted!', text: `${req.name} added to ${req.section}.`, icon: 'success', timer: 1500, showConfirmButton: false });
    setStudentRequests(prev => prev.filter(r => r.id !== req.id));
  };

  const handleRejectRequest = (req) => {
    Swal.fire({
      title: 'Reject Request',
      text: `Reason for rejecting ${req.name}?`,
      input: 'text',
      showCancelButton: true,
      confirmButtonText: 'Reject',
      confirmButtonColor: '#d33',
      customClass: { popup: 'rounded-[24px]' }
    }).then((res) => {
      if (res.isConfirmed) {
        setStudentRequests(prev => prev.filter(r => r.id !== req.id));
        Swal.fire({ title: 'Rejected', icon: 'info', timer: 1500, showConfirmButton: false });
      }
    });
  };

  const openAppreciateModal = (type, student = null) => {
    setAppreciateType(type);
    setSelectedStudent(student);
    setAppreciateStep(student ? 2 : 1);
    setSelectedBadgeToGive(null);
    setNoteContent('');
    setShowAppreciateModal(true);
  };

  const handleSendAppreciation = () => {
    if(!selectedStudent) return;
    Swal.fire({ title: 'Sent! 🎉', text: `${appreciateType} sent to ${selectedStudent.name}.`, icon: 'success', confirmButtonColor: '#5B7B5B', customClass: { popup: 'rounded-[24px]' } });
    setShowAppreciateModal(false);
  };

  // ==========================================
  // 1. EMPTY STATE / ONBOARDING VIEW
  // ==========================================
  if (!isOnboarded) {
    return (
      <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans flex items-center justify-center p-4">
        <style dangerouslySetInnerHTML={{__html: `
          .glass-card { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.6); box-shadow: 0 4px 10px -2px rgba(0,0,0,0.03); }
        `}} />
        
        <div className="max-w-4xl w-full mx-auto animate-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card rounded-[32px] p-6 sm:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center border border-white shadow-xl">
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#5B7B5B]/10 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Left Content */}
            <div className="flex-1 text-center md:text-left relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-[20px] text-[#5B7B5B] mb-5 shadow-sm border border-emerald-100">
                <Trees className="w-8 h-8" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 mb-3 tracking-tight">Set Up Your Classroom</h2>
              <p className="text-sm sm:text-base text-neutral-500 mb-6 leading-relaxed max-w-md mx-auto md:mx-0">
                Generate your unique Teacher ID, share it with your students, and start tracking their growth effortlessly.
              </p>
              
              <button 
                onClick={() => { setShowConnectModal(true); generateUniqueId(); }} 
                className="w-full md:w-auto bg-neutral-900 text-white font-bold text-sm px-8 py-4 rounded-[16px] hover:bg-[#5B7B5B] transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Link className="w-5 h-5" /> Generate Teacher ID
              </button>
            </div>

            {/* Right Guide */}
            <div className="flex-1 w-full bg-neutral-50/50 rounded-[24px] p-6 border border-neutral-100 shadow-inner relative z-10">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#5B7B5B] mb-5 flex items-center gap-1.5"><Sparkles className="w-4 h-4"/> How it works</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#5B7B5B] shadow-sm shrink-0 border border-neutral-200">1</div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">Create Unique Code</h4>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Click the button to generate a secure 6-character code.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#5B7B5B] shadow-sm shrink-0 border border-neutral-200">2</div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">Share with Students</h4>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Students enter this code in their 'Connect Teacher' tab.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-[#5B7B5B] shadow-sm shrink-0 border border-neutral-200">3</div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">Approve & Start</h4>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Accept requests to instantly view analytics and send badges.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GENERATE ID POPUP */}
        {showConnectModal && (
          <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-[0.95] duration-200">
              <div className="p-6 text-center border-b border-neutral-100 bg-white">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600"><Shield className="w-6 h-6"/></div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Your Unique ID</h3>
                <p className="text-[10px] text-neutral-500 mt-1">Share this code with your students to link them to your classes.</p>
              </div>
              <div className="p-6 text-center bg-neutral-50/50">
                <div className="bg-white border-2 border-dashed border-[#5B7B5B]/30 rounded-[16px] p-4 mb-4 flex items-center justify-center">
                  <span className="text-3xl font-mono font-black text-[#5B7B5B] tracking-widest">{teacherCode}</span>
                </div>
                <button onClick={handleCopyAndEnter} className="w-full bg-[#5B7B5B] text-white font-bold text-sm py-3.5 rounded-[14px] hover:bg-[#4A644A] transition-colors shadow-sm flex items-center justify-center gap-2">
                  <Copy className="w-4 h-4" /> Share & Go to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // 2. MAIN TEACHER DASHBOARD VIEW (Grid Layout)
  // ==========================================
  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans relative">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideUpFade { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up-fade { animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        .glass-card { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.6); box-shadow: 0 4px 10px -2px rgba(0,0,0,0.03); }
      `}} />

      <div className="max-w-[1400px] mx-auto w-full p-3 sm:p-5 md:p-6 space-y-4 sm:space-y-6 pb-[100px] sm:pb-12">

        {/* 🌟 PENDING REQUESTS 🌟 */}
        {studentRequests.length > 0 && (
          <div className="animate-slide-up-fade glass-card rounded-[24px] p-4 sm:p-5 border-l-4 border-l-amber-400">
            <h3 className="font-serif font-bold text-neutral-900 flex items-center gap-2 mb-3"><Users className="w-4 h-4 text-amber-500"/> Pending Requests</h3>
            <div className="flex overflow-x-auto hide-scroll gap-3 pb-1">
              {studentRequests.map(req => (
                <div key={req.id} className="min-w-[280px] bg-white border border-neutral-100 p-3 rounded-[16px] flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center font-bold text-neutral-600 shadow-inner">{req.name.charAt(0)}</div>
                    <div><p className="text-sm font-bold text-neutral-900 leading-tight">{req.name}</p><p className="text-[10px] text-neutral-500">{req.grade} • {req.section}</p></div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button onClick={() => handleAcceptRequest(req)} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-[8px] text-[9px] font-bold">Accept</button>
                    <button onClick={() => handleRejectRequest(req)} className="text-neutral-400 px-3 py-1 rounded-[8px] text-[9px] font-bold hover:text-rose-500">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

   {/* 🌟 ROW 1: MOOD BANNER 🌟 */}
        <div className="glass-card rounded-[24px] p-0 overflow-hidden flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-amber-50/50 to-blue-50/30 animate-slide-up-fade">
          
          <div className="p-6 md:p-8 flex-1 flex items-center gap-4 sm:gap-6">
            {/* 🌟 Left Side Weather / Sun Icon 🌟 */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl opacity-40 animate-pulse"></div>
              <Sun className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500 fill-yellow-400 relative z-10 animate-[spin_10s_linear_infinite]" />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                Classroom Mood Today
              </h3>
              <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-neutral-900 leading-tight mb-1 sm:mb-2">
                Calm & Positive
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed">
                Students are engaged and showing steady progress. A great day to introduce new concepts.
              </p>
            </div>
          </div>

          {/* 🌟 Right Side Image (Matched to left content height) 🌟 */}
          <div className="hidden md:flex items-center justify-end pr-6 lg:pr-10 shrink-0">
            <img 
              src="/assets/Caracters/TeacherBG.webp" 
              alt="Classroom" 
              className="w-auto h-28 lg:h-36 object-contain drop-shadow-sm transition-transform duration-500 hover:scale-105" 
              onError={(e) => e.target.style.display = 'none'} 
            />
          </div>
          
        </div>

       {/* 🌟 ROW 2: CLASSES & OVERALL GROWTH 🌟 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 animate-slide-up-fade" style={{ animationDelay: '0.1s' }}>
          
          {/* Horizontally Scrolling Classes Overview */}
          <div className="glass-card rounded-[24px] p-4 sm:p-6 lg:col-span-8 flex flex-col bg-white overflow-hidden">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-100 pb-3 shrink-0">
              <h2 className="text-sm sm:text-base font-serif font-bold text-neutral-900">Your Classes Overview</h2>
              <button className="text-[9px] font-bold text-[#5B7B5B] uppercase hover:underline">View All Classes</button>
            </div>
            
            <div className="relative  flex items-center group flex-1">
              <button onClick={() => classesScrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' })} className="hidden sm:flex absolute -left-2 z-10 bg-white/90 shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div ref={classesScrollRef} className="flex flex-row gap-3 sm:gap-4 overflow-x-auto hide-scroll snap-x snap-mandatory w-full pb-2">
                {overviewClasses.map((cls) => (
                  <div key={cls.id} className="shrink-0 w-[85%] sm:w-[260px] snap-start bg-neutral-50/80 rounded-[20px] p-4 border border-neutral-100 hover:border-[#5B7B5B]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-full bg-${cls.color}-100 text-${cls.color}-600 flex items-center justify-center`}>
                        <Users className="w-5 h-5"/>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-neutral-900">{cls.name}</h4>
                        <p className="text-[10px] text-neutral-500">{cls.students} Students</p>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div className="text-center">
                        <p className="text-[9px] text-neutral-400 font-bold uppercase">Avg. Score</p>
                        <p className="text-lg font-bold text-neutral-900">{cls.avgScore}% <span className="text-[10px] text-emerald-500">↑ {cls.scoreTrend}</span></p>
                      </div>
                      <div className="text-center">
                        <p className="text-[9px] text-neutral-400 font-bold uppercase">Tests</p>
                        <p className="text-lg font-bold text-neutral-900">{cls.tests}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[9px] text-neutral-400 font-bold uppercase">Improved</p>
                        <p className="text-lg font-bold text-neutral-900">{cls.improved}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button onClick={() => classesScrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })} className="hidden sm:flex absolute -right-2 z-10 bg-white/90 shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] transition-all opacity-0 group-hover:opacity-100">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
{/* 🌟 OVERALL CLASS GROWTH (Circular Animated Progress) 🌟 */}
          <div className="glass-card rounded-[24px] p-5 lg:col-span-4 flex flex-col items-center justify-center text-center relative overflow-hidden group">
            
            {/* Background Subtle Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-40 pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>

            <div className="w-full flex items-center justify-between mb-4 relative z-10 border-b border-neutral-100 pb-3">
              <h2 className="text-sm sm:text-base font-serif font-bold text-neutral-900">Overall Growth</h2>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#5B7B5B]">Monthly</span>
            </div>

            {/* Custom CSS for Circle Draw & Tree Float */}
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes drawGrowth {
                from { stroke-dashoffset: 283; }
                to { stroke-dashoffset: 71; } /* 283 - (283 * 0.75) = 70.75 */
              }
              .animate-growth-circle {
                stroke-dasharray: 283;
                animation: drawGrowth 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              }
              @keyframes floatTree {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-5px) scale(1.02); }
              }
              .animate-float-tree {
                animation: floatTree 4s ease-in-out infinite;
              }
            `}} />

            {/* Circular Progress Container */}
            <div className="relative w-36 h-36 flex items-center justify-center mb-4 relative z-10">
              
              {/* SVG Circle */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90 drop-shadow-sm" viewBox="0 0 100 100">
                {/* Track */}
                <circle cx="50" cy="50" r="45" fill="none" stroke="#F0F5F0" strokeWidth="6" />
                {/* Animated Progress (75%) */}
                <circle
                  cx="50" cy="50" r="45" fill="none" stroke="url(#growthGradient)" strokeWidth="6" strokeLinecap="round"
                  className="animate-growth-circle"
                />
                <defs>
                  <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C9A7B" />
                    <stop offset="100%" stopColor="#5B7B5B" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Centered Tree Image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                <img src="/assets/Caracters/FullTree.webp" alt="Growth Tree" className="w-16 h-16 sm:w-20 sm:h-20 object-contain animate-float-tree mt-1 drop-shadow-md" />
              </div>
            </div>

            {/* Stats & Badge */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-end gap-1.5 mb-1.5">
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#5B7B5B] leading-none tracking-tight">75<span className="text-xl sm:text-2xl text-[#7C9A7B]">%</span></h3>
              </div>
              <p className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> Good Progress
              </p>
            </div>
            
            <p className="text-[10px] text-neutral-500 mt-3 font-medium px-2 leading-relaxed relative z-10">
              Your classes are showing consistent improvement across core subjects this month.
            </p>
          </div>
          
        </div>

        {/* 🌟 ROW 3: FOREST & TOP PERFORMING 🌟 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 animate-slide-up-fade" style={{ animationDelay: '0.2s' }}>
          
          <div className="glass-card rounded-[24px] p-5 sm:p-6 lg:col-span-8 flex flex-col">
            <div className="flex justify-between items-end mb-4 border-b border-neutral-100 pb-3">
              <div><h2 className="text-sm sm:text-base font-serif font-bold text-[#5B7B5B]">Classroom Forest 🌳</h2><p className="text-[10px] text-neutral-500">Every learner is growing in their own way.</p></div>
              <button className="text-[9px] font-bold text-[#5B7B5B] uppercase hover:underline">View All Students</button>
            </div>
            <div className="flex-1 flex items-end justify-between px-2 sm:px-6 mt-2">
              <div className="flex flex-col items-center group w-1/4">
                <img src="/assets/PlantGrowth/Thriving.webp" alt="Thriving" className="w-14 h-20 sm:w-16 sm:h-24 object-contain mb-2 group-hover:-translate-y-2 transition-transform" />
                <p className="text-[9px] font-bold text-emerald-700 w-full text-center">Thriving</p>
                <p className="text-sm font-black text-emerald-600">12</p>
              </div>
              <div className="flex flex-col items-center group w-1/4">
                <img src="/assets/PlantGrowth/GrowingSteady.webp" alt="On Track" className="w-12 h-16 sm:w-14 h-20 object-contain mb-2 opacity-85 group-hover:-translate-y-2 transition-transform" />
                <p className="text-[9px] font-bold text-[#5B7B5B] w-full text-center">On Track</p>
                <p className="text-sm font-black text-[#5B7B5B]">9</p>
              </div>
              <div className="flex flex-col items-center group w-1/4">
                <img src="/assets/PlantGrowth/NeedCares.webp" alt="Needs Support" className="w-10 h-12 sm:w-12 sm:h-16 object-contain mb-2 opacity-60 grayscale-[30%] group-hover:-translate-y-2 transition-transform" />
                <p className="text-[9px] font-bold text-amber-600 w-full text-center">Needs Support</p>
                <p className="text-sm font-black text-amber-500">6</p>
              </div>
              <div className="flex flex-col items-center group w-1/4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-dashed border-rose-300 rounded-full flex items-center justify-center mb-2 bg-rose-50"><AlertCircle className="w-4 h-4 text-rose-400"/></div>
                <p className="text-[9px] font-bold text-rose-600 w-full text-center">Needs Care</p>
                <p className="text-sm font-black text-rose-500">1</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[24px] p-5 sm:p-6 lg:col-span-4 flex flex-col">
            <h2 className="text-sm font-serif font-bold text-neutral-900 mb-1">Top Performing Topics</h2>
            <p className="text-[10px] text-neutral-500 mb-4 border-b border-neutral-100 pb-3">Topics students are doing well in</p>
            <div className="space-y-4 flex-1 content-center">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-[10px] bg-emerald-50 flex items-center justify-center"><LineChart className="w-4 h-4 text-emerald-600"/></div><div><p className="text-xs font-bold text-neutral-900">Algebra</p><p className="text-[10px] font-medium text-emerald-600">84% Avg. Score</p></div></div>
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-[10px] bg-emerald-50 flex items-center justify-center"><Leaf className="w-4 h-4 text-emerald-600"/></div><div><p className="text-xs font-bold text-neutral-900">Cell: Structure</p><p className="text-[10px] font-medium text-emerald-600">82% Avg. Score</p></div></div>
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-[10px] bg-blue-50 flex items-center justify-center"><Sparkles className="w-4 h-4 text-blue-600"/></div><div><p className="text-xs font-bold text-neutral-900">Chemical Reactions</p><p className="text-[10px] font-medium text-blue-600">78% Avg. Score</p></div></div>
            </div>
          </div>
        </div>

        {/* 🌟 ROW 4: ENCOURAGEMENT, BREAKTHROUGHS, UPCOMING 🌟 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 animate-slide-up-fade" style={{ animationDelay: '0.3s' }}>
          
          <div className="glass-card rounded-[24px] p-5">
            <div className="flex justify-between items-center mb-4"><h2 className="text-sm font-serif font-bold text-neutral-900 flex items-center gap-1.5">Needs Encouragement <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-100"/></h2></div>
            <div className="space-y-3">
              {studentsCare.slice(0,3).map(stu => (
                <div key={stu.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><img src={stu.img} className="w-8 h-8 rounded-full shadow-sm" alt="stu"/><div><p className="text-[11px] font-bold text-neutral-900">{stu.name}</p><p className="text-[8px] text-neutral-500">{stu.reason}</p></div></div>
                  <button onClick={() => openAppreciateModal('Note', stu)} className="text-[8px] font-bold text-neutral-600 bg-neutral-100 px-2 py-1 rounded hover:bg-neutral-200">Send Note</button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-[24px] p-5">
            <h2 className="text-sm font-serif font-bold text-neutral-900 flex items-center gap-1.5 mb-4">Recent Breakthroughs <Sparkles className="w-3.5 h-3.5 text-amber-400"/></h2>
            <div className="space-y-3">
              {breakthroughs.map((b, i) => (
                <div key={i} className="flex items-start gap-2">
                  <img src={b.img} className="w-8 h-8 rounded-full shadow-sm shrink-0" alt="stu"/>
                  <div><p className="text-[11px] font-bold text-neutral-900">{b.name}</p><p className="text-[9px] text-neutral-600 leading-snug bg-emerald-50/50 p-1.5 rounded-md mt-0.5">{b.reason}</p></div>
                </div>
              ))}
            </div>
          </div>

       {/* 🌟 UPCOMING TESTS (Class Specific, Horizontal Scroll, Student Search) 🌟 */}
        <div className="glass-card rounded-[24px] p-5 lg:col-span-12 flex flex-col relative overflow-hidden group border border-neutral-200/60 shadow-sm">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3 border-b border-neutral-100 pb-3">
            <div>
              <h2 className="text-sm sm:text-base font-serif font-bold text-neutral-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#5B7B5B]" /> Upcoming Tests
              </h2>
              <p className="text-[10px] text-neutral-500 mt-0.5">Showing scheduled assessments for <strong>{currentClassName}</strong></p>
            </div>

            {/* Search Bar for Student Name */}
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by student name..."
                value={testSearchTerm}
                onChange={(e) => setTestSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-[10px] font-medium rounded-[12px] border border-neutral-200 outline-none focus:border-[#5B7B5B] shadow-inner bg-white placeholder-neutral-400 transition-colors"
              />
            </div>
          </div>

          {/* Horizontal Scroll Area */}
          <div className="relative w-full flex items-center">
            
            <button onClick={() => upcomingTestsScrollRef.current?.scrollBy({ left: -250, behavior: 'smooth' })} className="hidden sm:flex absolute -left-3 z-10 bg-white shadow-md border border-neutral-100 rounded-full p-1.5 text-neutral-500 hover:text-[#5B7B5B] opacity-0 group-hover:opacity-100 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div ref={upcomingTestsScrollRef} className="flex flex-row gap-3 overflow-x-auto hide-scroll snap-x snap-mandatory w-full pb-2 pt-1">
              {filteredTests.length > 0 ? filteredTests.map(t => {
                const Icon = t.icon;
                return (
                  <div key={t.id} className="shrink-0 w-[85%] sm:w-[260px] snap-start bg-white border border-neutral-100 hover:border-emerald-200 p-4 rounded-[20px] shadow-sm transition-all flex flex-col justify-between gap-3 relative overflow-hidden group/card">
                    
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-[12px] bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100 group-hover/card:scale-105 transition-transform">
                        <Icon className="w-5 h-5 text-emerald-600"/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-neutral-900 truncate">{t.subject}</h4>
                        <p className="text-[10px] text-neutral-500 mt-0.5 font-medium">{t.format}</p>
                      </div>
                    </div>

                    <div className="bg-neutral-50/80 p-2.5 rounded-[12px] border border-neutral-100/60 mt-1">
                      <p className="text-[10px] font-bold text-neutral-700 flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-rose-400"/> {t.student}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-1 pt-3 border-t border-neutral-100">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-[#5B7B5B] tracking-wide">{t.date}</span>
                        <span className="text-[8px] text-neutral-400 font-bold uppercase tracking-wider">{t.time}</span>
                      </div>
                      <button className="bg-neutral-900 text-white px-4 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-[#5B7B5B] transition-colors shadow-sm">
                        Manage
                      </button>
                    </div>
                  </div>
                );
              }) : (
                <div className="w-full py-10 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center mb-2"><Search className="w-5 h-5 text-neutral-300"/></div>
                  <p className="text-neutral-500 text-xs font-bold">No tests found for {currentClassName}</p>
                  <p className="text-neutral-400 text-[9px] mt-0.5">Adjust your search term or switch classes to see more.</p>
                </div>
              )}
            </div>

            <button onClick={() => upcomingTestsScrollRef.current?.scrollBy({ left: 250, behavior: 'smooth' })} className="hidden sm:flex absolute -right-3 z-10 bg-white shadow-md border border-neutral-100 rounded-full p-1.5 text-neutral-500 hover:text-[#5B7B5B] opacity-0 group-hover:opacity-100 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        </div>

        {/* 🌟 ROW 5: APPRECIATE ACTION & TEACHER CORNER 🌟 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 animate-slide-up-fade" style={{ animationDelay: '0.4s' }}>
          
          <div className="glass-card rounded-[24px] p-5 sm:p-6 lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm sm:text-base font-serif font-bold text-neutral-900">Appreciate Your Students</h2>
              <p className="text-[10px] text-neutral-500 mb-3 sm:mb-0">Recognize effort. Encourage growth.</p>
            </div>
            <div className="flex gap-2 sm:gap-4">
              <button onClick={() => openAppreciateModal('Badge')} className="flex flex-col items-center group"><div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 mb-1 group-hover:scale-110 transition-transform"><Award className="w-4 h-4"/></div><span className="text-[9px] font-bold text-neutral-600">Send Badge</span></button>
              <button onClick={() => openAppreciateModal('Note')} className="flex flex-col items-center group"><div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-1 group-hover:scale-110 transition-transform"><Heart className="w-4 h-4"/></div><span className="text-[9px] font-bold text-neutral-600">Write a Note</span></button>
              <button onClick={() => openAppreciateModal('Voice')} className="flex flex-col items-center group"><div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-1 group-hover:scale-110 transition-transform"><Mic className="w-4 h-4"/></div><span className="text-[9px] font-bold text-neutral-600">Voice Note</span></button>
              <button onClick={() => openAppreciateModal('Shoutout')} className="flex flex-col items-center group"><div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-1 group-hover:scale-110 transition-transform"><Megaphone className="w-4 h-4"/></div><span className="text-[9px] font-bold text-neutral-600">Class Shoutout</span></button>
            </div>
          </div>

          <div className="glass-card rounded-[24px] p-5 lg:col-span-4 flex flex-col justify-center bg-gradient-to-br from-[#F4F0F9] to-white relative overflow-hidden">
            <h2 className="text-sm font-serif font-bold text-neutral-900 mb-1 relative z-10">Teacher's Corner</h2>
            <p className="text-[10px] text-neutral-500 mb-3 relative z-10">Your wellbeing matters too.</p>
            <div className="flex items-center gap-3 bg-white p-2.5 rounded-[16px] shadow-sm relative z-10 w-max border border-neutral-100 cursor-pointer hover:border-purple-200">
              <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center"><Leaf className="w-4 h-4"/></div>
              <div><p className="text-[10px] font-bold text-neutral-800 leading-tight">Take a Break</p><p className="text-[8px] text-neutral-500">You deserve it.</p></div>
            </div>
            <img src="/assets/Caracters/Plantss.webp" alt="plant" className="absolute -right-4 -bottom-4 w-24 h-24 opacity-60 object-contain" />
          </div>

        </div>

      </div>

      {/* ==========================================
          DETAILED APPRECIATION MODAL
      ========================================== */}
      {showAppreciateModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-[0.95] duration-200">
            <div className="p-4 sm:p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white">
              <h3 className="font-serif text-lg font-bold text-neutral-900 flex items-center gap-2"><Award className="w-5 h-5 text-amber-500"/> Send {appreciateType}</h3>
              <button onClick={() => setShowAppreciateModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 rounded-full"><XCircle className="w-4 h-4 text-neutral-500" /></button>
            </div>
            
            <div className="p-4 sm:p-5 bg-neutral-50/50">
              {/* STEP 1: SELECT STUDENT */}
              {appreciateStep === 1 && (
                <div className="animate-in fade-in">
                  <div className="flex bg-white p-1 rounded-[12px] border border-neutral-200 mb-4 shadow-sm">
                    <button onClick={() => setActiveClassTab('9A')} className={`flex-1 py-1.5 text-[10px] font-bold rounded-[8px] transition-all ${activeClassTab === '9A' ? 'bg-[#5B7B5B] text-white' : 'text-neutral-500'}`}>Class 9A</button>
                    <button onClick={() => setActiveClassTab('9B')} className={`flex-1 py-1.5 text-[10px] font-bold rounded-[8px] transition-all ${activeClassTab === '9B' ? 'bg-[#5B7B5B] text-white' : 'text-neutral-500'}`}>Class 9B</button>
                  </div>
                  <div className="max-h-48 overflow-y-auto hide-scroll space-y-2 mb-4">
                    {studentsCare.filter(s => s.class === activeClassTab).map(stu => (
                      <label key={stu.id} className={`flex items-center gap-3 p-2.5 rounded-[16px] border cursor-pointer ${selectedStudent?.id === stu.id ? 'bg-emerald-50 border-emerald-300' : 'bg-white'}`}>
                        <input type="radio" name="studentSelect" className="hidden" onChange={() => setSelectedStudent(stu)} />
                        <img src={stu.img} className="w-8 h-8 rounded-full" alt="stu"/>
                        <div className="flex-1"><p className="text-xs font-bold text-neutral-900">{stu.name}</p></div>
                        {selectedStudent?.id === stu.id && <CheckCircle2 className="w-5 h-5 text-emerald-600"/>}
                      </label>
                    ))}
                  </div>
                  <button onClick={() => setAppreciateStep(2)} disabled={!selectedStudent} className={`w-full py-3.5 rounded-[14px] font-bold text-xs transition-all ${selectedStudent ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
                    Continue to {appreciateType}
                  </button>
                </div>
              )}

              {/* STEP 2: ACTION DETAILS */}
              {appreciateStep === 2 && (
                <div className="animate-in fade-in">
                  <div className="flex items-center gap-3 bg-white p-3 rounded-[16px] border border-neutral-200 shadow-sm mb-4">
                    <img src={selectedStudent?.img} className="w-10 h-10 rounded-full" alt="stu" />
                    <div className="flex-1">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Sending to</p>
                      <p className="text-sm font-bold text-neutral-900">{selectedStudent?.name}</p>
                    </div>
                    <button onClick={() => setAppreciateStep(1)} className="text-[10px] font-bold text-[#5B7B5B] bg-[#F0F5F0] px-2 py-1 rounded-md">Change</button>
                  </div>

                  {appreciateType === 'Badge' && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {availableBadges.map(badge => {
                        const ui = getDashboardBadgeUI(badge);
                        const isSelected = selectedBadgeToGive === badge;
                        return (
                          <div key={badge} onClick={() => setSelectedBadgeToGive(badge)} className={`flex flex-col items-center justify-center p-3 rounded-[16px] border cursor-pointer ${isSelected ? 'bg-amber-50 border-amber-300 scale-105' : 'bg-white hover:border-amber-200'}`}>
                            <div className={`w-8 h-8 rounded-[10px] bg-gradient-to-br ${ui.bg} flex items-center justify-center mb-1`}><ui.icon className="w-4 h-4 text-white" /></div>
                            <span className={`text-[8px] font-bold text-center ${isSelected ? 'text-amber-700' : 'text-neutral-600'}`}>{badge}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {appreciateType === 'Note' && (
                    <textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Write a personalized note..." className="w-full h-24 p-3 text-xs rounded-[16px] border border-neutral-200 bg-white mb-4 outline-none resize-none" />
                  )}

                  <button onClick={handleSendAppreciation} disabled={(appreciateType === 'Badge' && !selectedBadgeToGive) || (appreciateType === 'Note' && !noteContent)} className={`w-full py-3.5 rounded-[14px] font-bold text-xs flex items-center justify-center gap-2 ${((appreciateType === 'Badge' && selectedBadgeToGive) || (appreciateType === 'Note' && noteContent) || appreciateType !== 'Badge' && appreciateType !== 'Note') ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
                    Send {appreciateType} <Send className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
<br></br><br></br>
    </div>
  );
}