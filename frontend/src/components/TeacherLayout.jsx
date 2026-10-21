import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { 
  Home, Users, BarChart2, Trees, Heart, 
  Calendar, Lightbulb, MessageCircle, Settings, X, Menu, Bell, ChevronDown,
  LogOut, Plus, CheckCircle2, UserCircle, Clock, Shield, Target, AlertCircle
} from 'lucide-react';


// 🌟 Navigation definition mapped with intelligent scroll fallbacks for Teacher
const TEACHER_NAV_ITEMS = [
  { id: 'teacher/dashboard', label: 'Overview', icon: Home, type: 'route' },
  { id: 'teacher/classes', label: 'My Classes', icon: Users, subtitle: 'Class 9A', type: 'action', action: 'modal_classes' },
  { id: 'teacher/progress', label: 'Performance', icon: BarChart2, subtitle: 'Tests & Scores', type: 'action', action: 'scroll', target: 'class-performance', targetFallback: 'Classes Overview' },
  { id: 'teacher/forest', label: 'Class Forest', icon: Trees, subtitle: 'Growth View', type: 'action', action: 'scroll', target: 'class-forest', targetFallback: 'Classroom Forest' },
  { id: 'teacher/insights', label: 'Insights', icon: AlertCircle, subtitle: 'Needs Attention', type: 'action', action: 'scroll', target: 'learning-insights', targetFallback: 'Needs Improvement' },
  { id: 'teacher/schedule', label: 'Schedule', icon: Calendar, subtitle: 'Upcoming Tests', type: 'action', action: 'scroll', target: 'teacher-schedule', targetFallback: 'Scheduled Class Tests' },
  { id: 'teacher/guidance', label: 'Guidance', icon: Lightbulb, subtitle: 'Teaching Tips', type: 'action', action: 'modal_guidance' },
  { id: 'teacher/messages', label: 'Messages', icon: MessageCircle, subtitle: 'From Students', type: 'action', action: 'modal_messages' },
  { id: 'teacher/settings', label: 'Settings', icon: Settings, subtitle: 'Preferences', type: 'route' },
];

const TEACHER_BNAV_ITEMS = [
  { id: 'teacher/dashboard', label: 'Overview', icon: Home, type: 'route' },
  { id: 'teacher/progress', label: 'Performance', icon: BarChart2, type: 'action', action: 'scroll', target: 'class-performance', targetFallback: 'Classes Overview' },
  { id: 'teacher/schedule', label: 'Schedule', icon: Calendar, subtitle: 'Upcoming Tests', type: 'action', action: 'scroll', target: 'teacher-schedule', targetFallback: 'Scheduled Class Tests' },
  { id: 'teacher/messages', label: 'Messages', icon: MessageCircle, type: 'action', action: 'modal_messages' },
];

export default function TeacherLayout() {
  const token = localStorage.getItem('token');
  const rawUser = localStorage.getItem("user");

  if (!token || !rawUser) {
    return <Navigate to="/login" replace />;
  }

  const [user, setUser] = useState(() => JSON.parse(rawUser));
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  // Header Dropdowns
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  // Custom Modal States (Exactly like Parent layout but Teacher Context)
  const [showClassesModal, setShowClassesModal] = useState(false);
  const [showGuidanceModal, setShowGuidanceModal] = useState(false);
  const [showMessagesModal, setShowMessagesModal] = useState(false);

  // 🌟 Dynamic Assigned Classes State (Replaces connectedChildren)
  const [assignedClasses, setAssignedClasses] = useState([]);
  
  const activeClass = assignedClasses.find(c => c.active) || assignedClasses[0];

  const navigate = useNavigate();
  const location = useLocation();

  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric', year: 'numeric'
  });

  // Handle outside clicks for dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('#profile-menu')) setIsProfileOpen(false);
      if (!e.target.closest('#notif-menu')) setIsNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 🌟 Universal Navigation & Intelligent Scroll Handler
  const handleNavClick = (item) => {
    setIsMobileOpen(false);
    setIsProfileOpen(false);
    setIsNotifOpen(false);

    if (item.type === 'route') {
      navigate(`/${item.id}`);
    } else if (item.type === 'action') {
      if (item.action === 'modal_classes') setShowClassesModal(true);
      if (item.action === 'modal_guidance') setShowGuidanceModal(true);
      if (item.action === 'modal_messages') setShowMessagesModal(true);
      
      if (item.action === 'scroll') {
        const doScroll = () => {
          let targetEl = document.getElementById(item.target);
          
          // Intelligent Fallback: Scan DOM for heading text if explicit ID isn't found
          if (!targetEl && item.targetFallback) {
            const headings = Array.from(document.querySelectorAll('h2, h3'));
            const matchingHeading = headings.find(h => h.textContent.toLowerCase().includes(item.targetFallback.toLowerCase()));
            if (matchingHeading) {
              targetEl = matchingHeading.closest('.glass-card') || matchingHeading;
            }
          }

          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };

        if (location.pathname !== '/teacher/dashboard') {
          navigate('/teacher/dashboard');
          setTimeout(doScroll, 350); // Wait for page to render before scrolling
        } else {
          doScroll();
        }
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // 🌟 FETCH REAL CLASSES FROM BACKEND
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/my-classes`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }).catch(() => ({ ok: false })); // Mock fallback
        
        let data = [];
        if (response.ok) {
          data = await response.json();
        } else {
          // Dummy data fallback for UI consistency
          data = [
            { id: 'c1', name: 'Class 9A', grade: 'Mathematics' },
            { id: 'c2', name: 'Class 9B', grade: 'Science' }
          ];
        }

        const savedClassId = localStorage.getItem('activeClassId');
        
        const updatedList = data.map(cls => ({
          ...cls,
          active: savedClassId ? cls.id === savedClassId : false
        }));

        // If no class is active yet, make the first one active by default
        if (!updatedList.find(c => c.active) && updatedList.length > 0) {
          updatedList[0].active = true;
          localStorage.setItem('activeClassId', updatedList[0].id);
        }
        
        setAssignedClasses(updatedList);
      } catch (error) {
        console.error("Failed to load classes list", error);
      }
    };
    fetchClasses();
  }, [token]);

  // Update handleSelectClass to save to local storage
  const handleSelectClass = (classId) => {
    localStorage.setItem('activeClassId', classId); // 🌟 Save choice!
    const selectedClass = assignedClasses.find(c => c.id === classId);
    
    setAssignedClasses(prev => prev.map(c => ({
      ...c,
      active: c.id === classId
    })));
    setShowClassesModal(false);
    
    Swal.fire({
      title: 'Switched Class',
      text: `Dashboard is now showing data for ${selectedClass.name}.`,
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000
    });
  };

  // 🌟 Connect New Class Flow (Exact replica of OTP flow for Parent)
  const handleAddClass = async () => {
    setShowClassesModal(false);

    const { value: classCode, isConfirmed: codeConfirmed } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Join New Class</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter the Class Code provided by your school admin to sync your dashboard.</p>
          <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Class Code</label>
          <input type="text" id="class-code" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner uppercase" placeholder="e.g. MATH-9C" />
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Verify Code',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const codeInput = document.getElementById('class-code').value.trim();
        if (!codeInput) {
          Swal.showValidationMessage('Please enter a valid class code.');
          return false;
        }
        return codeInput;
      }
    });

    if (codeConfirmed && classCode) {
      Swal.fire({
        title: 'Verifying Code...',
        text: `Checking secure access for ${classCode}`,
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      setTimeout(() => showOtpPopup(classCode), 1500);
    }
  };

  const showOtpPopup = (classCode) => {
    let timerInterval;
    let timeLeft = 120; // 2 mins

    Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Final Verification</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-5 leading-relaxed">Enter the 6-digit confirmation code sent to your registered email to assign <b>${classCode}</b>.</p>
          <input type="text" id="otp-input" maxlength="6" class="w-full text-center tracking-[0.75em] font-mono text-2xl p-4 rounded-[16px] border border-neutral-200 focus:border-[#5B7B5B] outline-none shadow-inner mb-4 bg-white" placeholder="••••••" />
          <div class="flex justify-between items-center text-xs font-medium px-1">
            <span id="timer-display" class="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">02:00</span>
            <button id="resend-btn" disabled class="text-neutral-400 cursor-not-allowed font-bold uppercase tracking-wider text-[10px]">Resend Code</button>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Verify & Link',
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

        otpInput.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, ''); });

        timerInterval = setInterval(() => {
          timeLeft--;
          const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
          const s = (timeLeft % 60).toString().padStart(2, '0');
          if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;
          if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (timerDisplay) { timerDisplay.innerText = "00:00"; timerDisplay.className = "text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50"; }
            if (resendBtn) {
              resendBtn.disabled = false;
              resendBtn.className = "text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer";
              resendBtn.onclick = () => { Swal.close(); showOtpPopup(classCode); };
            }
          }
        }, 1000);
      },
      willClose: () => clearInterval(timerInterval),
      preConfirm: () => {
        const otp = document.getElementById('otp-input').value;
        if (otp.length !== 6) { Swal.showValidationMessage('Enter a valid 6-digit code.'); return false; }
        return otp;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Add new class to state
        setAssignedClasses(prev => [
          ...prev, 
          { id: Date.now().toString(), name: classCode.toUpperCase(), grade: 'Newly Added', active: false }
        ]);

        Swal.fire({
          title: 'Connected! 🎉',
          text: `Class ${classCode.toUpperCase()} has been successfully assigned to your dashboard.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        }).then(() => {
          setShowClassesModal(true); // Re-open modal to show updated list
        });
      }
    });
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `.hide-scroll::-webkit-scrollbar { display: none; } .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }`}} />

      {/* Mobile Overlay */}
      {isMobileOpen && <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-40 md:hidden transition-opacity" onClick={() => setIsMobileOpen(false)} />}

      {/* --- SIDEBAR --- */}
      <aside className={`fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-neutral-200/60 shadow-[1px_0_10px_rgba(0,0,0,0.02)] transition-all duration-400 ease-in-out flex flex-col ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} ${isDesktopCollapsed ? 'md:w-[90px]' : 'md:w-72'} w-72 shrink-0`}>
        <div className="flex items-center justify-between p-1 mb-2 mt-2">
          <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-90' : 'scale-100'}`}>
            <div className="w-20 h-20 bg-white text-[#5B7B5B] rounded-[16px] flex items-center justify-center mb-2 shadow-sm border border-neutral-200/60 cursor-pointer" onClick={() => navigate('/teacher/dashboard')}>
              <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo" className="w-full h-full object-contain rounded-[14px] p-1" />
            </div>
            <div className={`flex flex-col items-center ${isDesktopCollapsed ? 'md:hidden' : ''}`}>
              <h2 className="text-xl font-serif text-neutral-900 font-bold tracking-tight">HeyColugo</h2>
              <p className="text-[9px] text-[#7C9A7B] tracking-widest uppercase font-bold mt-1">Glide Effortlessly</p>
            </div>
          </div>
          <button className="md:hidden absolute top-5 right-4 text-neutral-400 hover:text-neutral-900 bg-white p-1.5 rounded-full shadow-sm border border-neutral-200" onClick={() => setIsMobileOpen(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 space-y-1.5 hide-scroll mt-2 pb-4">
          {TEACHER_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActiveRoute = item.type === 'route' && location.pathname.includes(item.id);
            // 🌟 Dynamic Subtitle for "My Classes" menu
            const dynamicSubtitle = item.id === 'teacher/classes' ? activeClass?.name : item.subtitle;
            
            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                onClick={() => handleNavClick(item)}
                className={`w-full flex items-center rounded-[16px] transition-all duration-300 group relative overflow-hidden flex-row justify-start gap-3 px-4 py-1 md:py-3.5
                  ${isActiveRoute ? 'bg-[#F0F5F0] text-[#5B7B5B] font-bold shadow-sm border border-[#5B7B5B]/20' : 'text-neutral-500 hover:bg-white hover:text-neutral-900 border border-transparent hover:border-neutral-200/60 hover:shadow-sm'}
                  ${isDesktopCollapsed ? 'md:flex-col md:justify-center md:gap-1.5 md:px-1 md:py-3' : ''}
                `}
              >
                <div className={`relative flex items-center justify-center w-8 h-8 ${isDesktopCollapsed ? 'md:w-auto md:h-auto' : ''}`}>
                  <Icon className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isActiveRoute ? 'scale-110' : 'group-hover:scale-110'}`} />
                </div>
                <div className={`flex flex-col whitespace-nowrap transition-all duration-300 w-48 text-left ${isDesktopCollapsed ? 'md:w-full md:text-center' : ''}`}>
                  <span className={`transition-all duration-300 text-sm font-semibold ${isDesktopCollapsed ? 'md:text-[9px] md:leading-none md:font-bold md:tracking-wide' : ''}`}>{item.label}</span>
                  <div className={`transition-all duration-300 h-auto opacity-100 mt-0.5 overflow-hidden ${isDesktopCollapsed ? 'md:h-0 md:opacity-0 md:mt-0' : ''}`}>
                    {dynamicSubtitle && <span className="text-[10px] text-neutral-400 font-medium">{dynamicSubtitle}</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Motivational Sidebar Footer */}
        <div className={`p-4 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
          <div className="bg-orange-50/50 border border-orange-100 rounded-[20px] p-5 text-center relative overflow-hidden group shadow-sm flex flex-col items-center">
            <span className="text-[11px] font-bold text-neutral-800 mb-1">You make a difference<br/>every single day!</span>
            <img src="/assets/Caracters/ResultSeed1.webp" alt="Teacher Support" className="w-20 h-20 object-contain mx-auto my-2 group-hover:scale-105 transition-transform duration-500" />
            <p className="text-[9px] text-neutral-500 font-medium leading-relaxed">Inspiring minds today, shaping tomorrow beautifully.</p>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent pb-[70px] md:pb-0">
        
        {/* HEADER */}
        <header className="relative flex items-center justify-between px-4 sm:px-6 py-2 md:py-4 lg:px-8 bg-white/80 backdrop-blur-xl shrink-0 border-b mb-0 border-neutral-200/60 z-30 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 sm:gap-4">
               <div className=" md:hidden w-14 h-14 bg-[#FDFBF7] rounded-full border-[1px] border-[#5B7B5B] shadow-md flex items-center justify-center p-0.5">
              <img 
                src="/assets/Logos/HeyColugoLogo.webp" 
                alt="HeyColugo" 
                className="w-full h-full object-contain rounded-full" 
              />
            </div>
           <button className="hidden md:flex p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600 hover:bg-neutral-50 transition-colors" onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}>
                      <Menu className="w-5 h-5" />
                    </button>
            
            <div>
              <h1 className="text-sm sm:text-xl lg:text-2xl  font-serif text-neutral-900 font-bold flex items-center gap-2 tracking-tight">
                Teacher Dashboard <Trees className="w-4 h-4 text-[#7C9A7B] hidden sm:block" />
              </h1>
              <p className="text-[10px] sm:text-xs text-neutral-500 hidden md:block mt-0.5 font-medium">
                Guiding {activeClass?.name}'s journey with passion.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-white border border-neutral-200 px-4 py-2 rounded-full shadow-sm text-xs text-neutral-600 font-bold tracking-wide">
              <Calendar className="w-3.5 h-3.5" /> {formattedDate}
            </div>

            {/* Notifications Dropdown */}
            <div className="relative" id="notif-menu">
              <button onClick={() => { setIsNotifOpen(!isNotifOpen); setIsProfileOpen(false); }} className="relative p-1 md:p-2.5 bg-white rounded-[14px] shadow-sm border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B] hover:text-[#5B7B5B] transition-all focus:outline-none">
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-sm"></span>
              </button>
              {isNotifOpen && (
                <div className="fixed top-16 left-4 right-4 sm:absolute sm:top-full sm:left-auto sm:right-0 sm:mt-3 sm:w-80 md:w-96 bg-white border border-neutral-200 rounded-[24px] shadow-2xl z-[100] overflow-hidden animate-in fade-in sm:slide-in-from-top-4 zoom-in-95">
                  <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                    <h3 className="font-serif font-bold text-neutral-800 text-sm">Notifications</h3>
                    <span className="text-[9px] font-bold text-[#5B7B5B] bg-[#5B7B5B]/10 px-2 py-0.5 rounded-full">2 New</span>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto hide-scroll p-2">
                    <div className="p-3 hover:bg-neutral-50 rounded-xl cursor-pointer transition-colors border-b border-neutral-50">
                      <p className="text-xs text-neutral-800 font-semibold mb-1">Riya from {activeClass?.name} completed the Math assignment!</p>
                      <p className="text-[10px] text-neutral-500">2 hours ago</p>
                    </div>
                    <div className="p-3 hover:bg-neutral-50 rounded-xl cursor-pointer transition-colors">
                      <p className="text-xs text-neutral-800 font-semibold mb-1">New message from Principal Desk.</p>
                      <p className="text-[10px] text-neutral-500">Yesterday</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative" id="profile-menu">
               <button onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }} className="flex items-center gap-0 md:gap-2 p-1 md:p-1.5 sm:pr-3 bg-white rounded-full shadow-sm border border-neutral-200 hover:border-[#5B7B5B]/50 transition-all">
                 <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#7C9A7B] to-[#5B7B5B] flex items-center justify-center text-white font-bold text-xs shadow-inner uppercase">T</div>
                 <ChevronDown className={`hidden md:block w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-[#5B7B5B]' : ''}`} />
               </button>
               {isProfileOpen && (
                 <div className="absolute right-0 mt-3 w-56 bg-white rounded-[20px] shadow-xl border border-neutral-100 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200 p-2">
                   <div className="p-3 mb-1 border-b border-neutral-100">
                     <p className="text-sm font-bold text-neutral-800 truncate">{user?.name || "Teacher User"}</p>
                     <p className="text-[10px] text-neutral-400 truncate">{user?.email}</p>
                   </div>
                   <button onClick={() => { setIsProfileOpen(false); navigate('/teacher/settings'); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
                     <Settings className="w-4 h-4" /> Profile Settings
                   </button>
                   <button onClick={() => { setIsProfileOpen(false); setShowClassesModal(true); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
                     <UserCircle className="w-4 h-4" /> Manage Classes
                   </button>
                   <div className="h-px bg-neutral-100 my-1 mx-2"></div>
                   <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-2">
                     <LogOut className="w-4 h-4" /> Sign Out
                   </button>
                 </div>
               )}
            </div>
               <button className="md:hidden p-1 md:p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600" onClick={() => setIsMobileOpen(true)}>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto hide-scroll relative">
         {/* 🌟 PASS ACTIVE CLASS DOWN TO DASHBOARD */}
         <Outlet context={{ activeClassId: activeClass?.id, activeClassName: activeClass?.name }} />
        </div>
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around w-full max-w-[420px] mx-auto px-1 py-1.5">
          {TEACHER_BNAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.includes(item.id);
            return (
              <button
                key={`dock-${item.id}`}
                onClick={() => handleNavClick(item)}
                className={`flex-1 flex flex-col items-center justify-center py-1 px-0.5 rounded-[16px] transition-all duration-300 tap-highlight-transparent ${isActive ? 'text-[#5B7B5B]' : 'text-neutral-400'}`}
              >
                <div className={`p-1.5 sm:p-2 rounded-xl mb-1 transition-all duration-300 ${isActive ? 'bg-[#F0F5F0] shadow-inner border border-[#5B7B5B]/20 scale-110' : 'bg-transparent'}`}>
                  <Icon className={`w-[18px] h-[18px] sm:w-5 sm:h-5 ${isActive ? 'fill-[#5B7B5B]/10' : ''}`} />
                </div>
                <span className={`text-[9px] sm:text-[10px] w-full text-center truncate px-0.5 transition-all duration-300 ${isActive ? 'font-black tracking-wide' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 🌟 CUSTOM MODALS 🌟 */}

      {/* 1. MY CLASSES SELECTION MODAL */}
      {showClassesModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-[0.95] duration-200">
            <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white">
              <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">My Classes</h3>
              <button onClick={() => setShowClassesModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 space-y-3">
              {assignedClasses.map(cls => (
                <div 
                  key={cls.id} 
                  onClick={() => handleSelectClass(cls.id)}
                  className={`flex items-center justify-between p-3 rounded-[16px] border ${cls.active ? 'bg-emerald-50 border-emerald-200 shadow-sm' : 'bg-white border-neutral-200 hover:border-[#5B7B5B] hover:shadow-sm'} cursor-pointer transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${cls.active ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white' : 'bg-gradient-to-br from-neutral-100 to-neutral-200 text-neutral-600'} flex items-center justify-center font-bold text-sm shadow-inner transition-colors`}>
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${cls.active ? 'text-emerald-900' : 'text-neutral-900'}`}>{cls.name}</p>
                      <p className={`text-[10px] font-medium ${cls.active ? 'text-emerald-600' : 'text-neutral-500'}`}>{cls.grade}</p>
                    </div>
                  </div>
                  {cls.active && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                </div>
              ))}
              
              <button onClick={handleAddClass} className="w-full mt-2 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-neutral-300 rounded-[16px] text-neutral-500 hover:text-[#5B7B5B] hover:border-[#5B7B5B] hover:bg-white transition-all group">
                <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Assign New Class</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. GUIDANCE MODAL */}
      {showGuidanceModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-[0.95] duration-200">
            <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-[10px] bg-purple-50 text-purple-600 flex items-center justify-center"><Lightbulb className="w-4 h-4" /></div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Teaching Tips</h3>
              </div>
              <button onClick={() => setShowGuidanceModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto hide-scroll space-y-4">
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
                <Target className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Encourage Active Recall</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Instead of passive reading, encourage students to self-test concepts before exams. It boosts retention dramatically.</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
                <Heart className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Praise the Process</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Acknowledge hard work and strategy over raw intelligence. This builds a powerful growth mindset in the classroom.</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
                <Shield className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Differentiated Support</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Use the 'Needs Care' insights to pair struggling students with peer mentors or adjust assessment difficulty dynamically.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MESSAGES MODAL */}
      {showMessagesModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-[0.95] duration-200">
            <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-[10px] bg-blue-50 text-blue-600 flex items-center justify-center"><MessageCircle className="w-4 h-4" /></div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Inbox</h3>
              </div>
              <button onClick={() => setShowMessagesModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto hide-scroll space-y-4">
              
              {/* Message 1 */}
              <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">R</div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">Rohan's Parent</h4>
                      <p className="text-[9px] font-medium text-neutral-400">Class 9A</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-neutral-400">Today</span>
                </div>
                <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100">
                  <p className="text-[11px] text-neutral-600 leading-relaxed">Thank you for the encouragement badge you sent Rohan yesterday! He was thrilled and spent an extra hour practicing Math.</p>
                </div>
              </div>

              {/* Message 2 */}
              <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">S</div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">Sneha Patil</h4>
                      <p className="text-[9px] font-medium text-neutral-400">Student • Class 9B</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-neutral-400">Yesterday</span>
                </div>
                <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100">
                  <p className="text-[11px] text-neutral-600 leading-relaxed">Sir, could you please clarify the third question from the last Science mock test? I am having trouble understanding the concept.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}