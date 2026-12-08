



// import React, { useState, useEffect } from 'react';
// import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
// import Swal from 'sweetalert2';
// import { 
//   Home, User, BarChart2, Award, Heart, 
//   Calendar, Lightbulb, MessageCircle, Settings, X, Menu, Bell, ChevronDown,
//   LogOut, Plus, CheckCircle2, UserCircle, BookOpen, Clock, Shield
// } from 'lucide-react';

// // 🌟 Navigation definition mapped with actions (Modals, Scrolling, or Routing)
// const PARENT_NAV_ITEMS = [
//   { id: 'parent/dashboard', label: 'Overview', icon: Home, type: 'route' },
//   { id: 'parent/child', label: 'My Child', icon: User, subtitle: 'Shivay', type: 'action', action: 'modal_child' },
//   { id: 'parent/progress', label: 'Progress', icon: BarChart2, subtitle: 'Learning & Tests', type: 'action', action: 'scroll', target: 'learning-snapshot' },
//   { id: 'parent/badges', label: 'Growth & Badges', icon: Award, subtitle: 'Appreciations', type: 'action', action: 'scroll', target: 'encouragement-badges' },
//   { id: 'parent/wellbeing', label: 'Wellbeing', icon: Heart, subtitle: 'Mood & Balance', type: 'action', action: 'scroll', target: 'wellbeing-checkin' },
//   { id: 'parent/schedule', label: 'Schedule', icon: Calendar, subtitle: 'Upcoming & Events', type: 'action', action: 'scroll', target: 'child-schedule' },
//   { id: 'parent/guidance', label: 'Guidance', icon: Lightbulb, subtitle: 'Tips for Parents', type: 'action', action: 'modal_guidance' },
//   { id: 'parent/messages', label: 'Messages', icon: MessageCircle, subtitle: 'From Teachers', type: 'action', action: 'modal_messages' },
//   { id: 'parent/settings', label: 'Settings', icon: Settings, subtitle: 'Preferences', type: 'route' },
// ];

// const PARENT_BNAV_ITEMS = [
//   { id: 'parent/dashboard', label: 'Overview', icon: Home, type: 'route' },
//   { id: 'parent/progress', label: 'Progress', icon: BarChart2, type: 'action', action: 'scroll', target: 'learning-snapshot' },
//   { id: 'parent/wellbeing', label: 'Wellbeing', icon: Heart, type: 'action', action: 'scroll', target: 'wellbeing-checkin' },
//   { id: 'parent/messages', label: 'Messages', icon: MessageCircle, type: 'action', action: 'modal_messages' },
// ];

// export default function ParentLayout() {
//   const token = localStorage.getItem('token');
//   const rawUser = localStorage.getItem("user");

//   if (!token || !rawUser) {
//     return <Navigate to="/login" replace />;
//   }

//   const [user, setUser] = useState(() => JSON.parse(rawUser));
//   const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(true);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);
  
//   // Header Dropdowns
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isNotifOpen, setIsNotifOpen] = useState(false);
  
//   // Custom Modal States
//   const [showChildModal, setShowChildModal] = useState(false);
//   const [showGuidanceModal, setShowGuidanceModal] = useState(false);
//   const [showMessagesModal, setShowMessagesModal] = useState(false);

//   // Mock Connected Children
//   const [connectedChildren, setConnectedChildren] = useState([
//     { id: 1, name: 'Shivay', grade: '10th Grade', active: true }
//   ]);
  
//   const navigate = useNavigate();
//   const location = useLocation();

//   const today = new Date();
//   const formattedDate = today.toLocaleDateString('en-IN', {
//     timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric', year: 'numeric'
//   });

//   // Handle outside clicks for dropdowns
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (!e.target.closest('#profile-menu')) setIsProfileOpen(false);
//       if (!e.target.closest('#notif-menu')) setIsNotifOpen(false);
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // 🌟 Universal Navigation Handler
//   const handleNavClick = (item) => {
//     setIsMobileOpen(false);
//     setIsProfileOpen(false);
//     setIsNotifOpen(false);

//     if (item.type === 'route') {
//       navigate(`/${item.id}`);
//     } else if (item.type === 'action') {
//       if (item.action === 'modal_child') setShowChildModal(true);
//       if (item.action === 'modal_guidance') setShowGuidanceModal(true);
//       if (item.action === 'modal_messages') setShowMessagesModal(true);
//       if (item.action === 'scroll') {
//         // If not on dashboard, navigate first, then scroll
//         if (location.pathname !== '/parent/dashboard') {
//           navigate('/parent/dashboard');
//           setTimeout(() => document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
//         } else {
//           document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//         }
//       }
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   // 🌟 Connect New Child Flow (Email -> OTP -> Success)
//   const handleConnectNewChild = async () => {
//     setShowChildModal(false); // Close the custom modal first

//     const { value: email, isConfirmed: emailConfirmed } = await Swal.fire({
//       title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Connect New Child</div>',
//       html: `
//         <div class="text-left px-1">
//           <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter your child's HeyColugo registered email to sync their account.</p>
//           <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Child's Email</label>
//           <input type="email" id="child-email" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="student@example.com" />
//         </div>
//       `,
//       showCancelButton: true,
//       confirmButtonText: 'Send Code',
//       cancelButtonText: 'Cancel',
//       buttonsStyling: false,
//       customClass: {
//         popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
//         confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
//         cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
//       },
//       preConfirm: () => {
//         const emailInput = document.getElementById('child-email').value.trim();
//         if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
//           Swal.showValidationMessage('Please enter a valid email address.');
//           return false;
//         }
//         return emailInput;
//       }
//     });

//     if (emailConfirmed && email) {
//       Swal.fire({
//         title: 'Sending Code...',
//         text: `Routing secure OTP to ${email}`,
//         allowOutsideClick: false,
//         didOpen: () => Swal.showLoading()
//       });

//       setTimeout(() => showOtpPopup(email), 1500);
//     }
//   };

//   const showOtpPopup = (email) => {
//     let timerInterval;
//     let timeLeft = 120; // 2 mins

//     Swal.fire({
//       title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Verify Connection</div>',
//       html: `
//         <div class="text-left px-1">
//           <p class="text-xs text-neutral-500 mb-5 leading-relaxed">Enter the 6-digit verification code sent to <b>${email}</b>.</p>
//           <input type="text" id="otp-input" maxlength="6" class="w-full text-center tracking-[0.75em] font-mono text-2xl p-4 rounded-[16px] border border-neutral-200 focus:border-[#5B7B5B] outline-none shadow-inner mb-4 bg-white" placeholder="••••••" />
//           <div class="flex justify-between items-center text-xs font-medium px-1">
//             <span id="timer-display" class="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">02:00</span>
//             <button id="resend-btn" disabled class="text-neutral-400 cursor-not-allowed font-bold uppercase tracking-wider text-[10px]">Resend Code</button>
//           </div>
//         </div>
//       `,
//       showCancelButton: true,
//       confirmButtonText: 'Verify & Link',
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

//         otpInput.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, ''); });

//         timerInterval = setInterval(() => {
//           timeLeft--;
//           const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
//           const s = (timeLeft % 60).toString().padStart(2, '0');
//           if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;
//           if (timeLeft <= 0) {
//             clearInterval(timerInterval);
//             if (timerDisplay) { timerDisplay.innerText = "00:00"; timerDisplay.className = "text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50"; }
//             if (resendBtn) {
//               resendBtn.disabled = false;
//               resendBtn.className = "text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer";
//               resendBtn.onclick = () => { Swal.close(); showOtpPopup(email); };
//             }
//           }
//         }, 1000);
//       },
//       willClose: () => clearInterval(timerInterval),
//       preConfirm: () => {
//         const otp = document.getElementById('otp-input').value;
//         if (otp.length !== 6) { Swal.showValidationMessage('Enter a valid 6-digit code.'); return false; }
//         return otp;
//       }
//     }).then((result) => {
//       if (result.isConfirmed) {
//         setConnectedChildren([...connectedChildren, { id: Date.now(), name: 'New Student', grade: 'Linked', active: false }]);
//         Swal.fire({
//           title: 'Connected! 🎉',
//           text: `Child account successfully linked.`,
//           icon: 'success',
//           confirmButtonColor: '#5B7B5B',
//           customClass: { popup: 'rounded-[24px]' }
//         });
//       }
//     });
//   };

//   return (
//     <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
//       <style dangerouslySetInnerHTML={{ __html: `.hide-scroll::-webkit-scrollbar { display: none; } .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }`}} />

//       {/* Mobile Overlay */}
//       {isMobileOpen && <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-40 md:hidden transition-opacity" onClick={() => setIsMobileOpen(false)} />}

//       {/* --- SIDEBAR --- */}
//       <aside className={`fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-neutral-200/60 shadow-[1px_0_10px_rgba(0,0,0,0.02)] transition-all duration-400 ease-in-out flex flex-col ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} ${isDesktopCollapsed ? 'md:w-[90px]' : 'md:w-72'} w-72 shrink-0`}>
//         <div className="flex items-center justify-between p-1 mb-2 mt-2">
//           <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-90' : 'scale-100'}`}>
//             <div className="w-16 h-16 bg-white text-[#5B7B5B] rounded-[16px] flex items-center justify-center mb-2 shadow-sm border border-neutral-200/60 cursor-pointer" onClick={() => navigate('/parent/dashboard')}>
//               <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo" className="w-full h-full object-contain rounded-[14px] p-1" />
//             </div>
//             <div className={`flex flex-col items-center ${isDesktopCollapsed ? 'md:hidden' : ''}`}>
//               <h2 className="text-xl font-serif text-neutral-900 font-bold tracking-tight">HeyColugo</h2>
//               <p className="text-[9px] text-[#7C9A7B] tracking-widest uppercase font-bold mt-1">Glide Effortlessly</p>
//             </div>
//           </div>
//           <button className="md:hidden absolute top-5 right-4 text-neutral-400 hover:text-neutral-900 bg-white p-1.5 rounded-full shadow-sm border border-neutral-200" onClick={() => setIsMobileOpen(false)}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//         <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 space-y-1.5 hide-scroll mt-2 pb-4">
//           {PARENT_NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             // Define active state for routes
//             const isActiveRoute = item.type === 'route' && location.pathname.includes(item.id);
            
//             return (
//               <button
//                 key={item.id}
//                 title={isDesktopCollapsed ? item.label : ""}
//                 onClick={() => handleNavClick(item)}
//                 className={`w-full flex items-center rounded-[16px] transition-all duration-300 group relative overflow-hidden flex-row justify-start gap-3 px-4 py-1 md:py-3.5
//                   ${isActiveRoute ? 'bg-[#F0F5F0] text-[#5B7B5B] font-bold shadow-sm border border-[#5B7B5B]/20' : 'text-neutral-500 hover:bg-white hover:text-neutral-900 border border-transparent hover:border-neutral-200/60 hover:shadow-sm'}
//                   ${isDesktopCollapsed ? 'md:flex-col md:justify-center md:gap-1.5 md:px-1 md:py-3' : ''}
//                 `}
//               >
//                 <div className={`relative flex items-center justify-center w-8 h-8 ${isDesktopCollapsed ? 'md:w-auto md:h-auto' : ''}`}>
//                   <Icon className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isActiveRoute ? 'scale-110' : 'group-hover:scale-110'}`} />
//                 </div>
//                 <div className={`flex flex-col whitespace-nowrap transition-all duration-300 w-48 text-left ${isDesktopCollapsed ? 'md:w-full md:text-center' : ''}`}>
//                   <span className={`transition-all duration-300 text-sm font-semibold ${isDesktopCollapsed ? 'md:text-[9px] md:leading-none md:font-bold md:tracking-wide' : ''}`}>{item.label}</span>
//                   <div className={`transition-all duration-300 h-auto opacity-100 mt-0.5 overflow-hidden ${isDesktopCollapsed ? 'md:h-0 md:opacity-0 md:mt-0' : ''}`}>
//                     {item.subtitle && <span className="text-[10px] text-neutral-400 font-medium">{item.subtitle}</span>}
//                   </div>
//                 </div>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Motivational Sidebar Footer */}
//         <div className={`p-4 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
//           <div className="bg-orange-50/50 border border-orange-100 rounded-[20px] p-5 text-center relative overflow-hidden group shadow-sm flex flex-col items-center">
//             <span className="text-[11px] font-bold text-neutral-800 mb-1">You're doing<br/>a wonderful job!</span>
//             <img src="/assets/Caracters/Parent.webp" alt="Parent Support" className="w-20 h-20 object-contain mx-auto my-2 group-hover:scale-105 transition-transform duration-500" />
//             <p className="text-[9px] text-neutral-500 font-medium leading-relaxed">Small support today, big confidence beautifully.</p>
//           </div>
//         </div>
//       </aside>

//       {/* --- MAIN CONTENT AREA --- */}
//       <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent pb-[70px] md:pb-0">
        
//         {/* HEADER */}
//         <header className="relative flex items-center justify-between px-4 sm:px-6 py-2 md:py-4 lg:px-8 bg-white/80 backdrop-blur-xl shrink-0 border-b mb-0 border-neutral-200/60 z-30 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
//           <div className="flex items-center gap-3 sm:gap-4">
//             <div className="md:hidden w-12 h-12 bg-[#FDFBF7] rounded-full border-[1px] border-[#5B7B5B] shadow-md flex items-center justify-center p-0.5">
//               <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo" className="w-full h-full object-contain rounded-full" />
//             </div>
//             <button className="hidden md:flex p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600 hover:bg-neutral-50 transition-colors" onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}>
//               <Menu className="w-5 h-5" />
//             </button>
            
//             <div>
//               <h1 className="text-sm sm:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2 tracking-tight">
//                 Parent Dashboard <Heart className="w-4 h-4 text-rose-400 fill-rose-100 hidden sm:block" />
//               </h1>
//               <p className="text-[10px] sm:text-xs text-neutral-500 hidden md:block mt-0.5 font-medium">
//                 Supporting {connectedChildren.find(c => c.active)?.name || 'your child'}'s journey with love.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 sm:gap-4">
//             <div className="hidden lg:flex items-center gap-2 bg-white border border-neutral-200 px-4 py-2 rounded-full shadow-sm text-xs text-neutral-600 font-bold tracking-wide">
//               <Calendar className="w-3.5 h-3.5" /> {formattedDate}
//             </div>

//             {/* Notifications Dropdown */}
//             <div className="relative" id="notif-menu">
//               <button onClick={() => { setIsNotifOpen(!isNotifOpen); setIsProfileOpen(false); }} className="relative p-2 bg-white rounded-[14px] shadow-sm border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B] transition-all">
//                 <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
//                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//               </button>
//               {isNotifOpen && (
//                 <div className="absolute right-0 mt-3 w-[280px] sm:w-[320px] bg-white rounded-[20px] shadow-xl border border-neutral-100 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
//                   <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
//                     <h3 className="font-serif font-bold text-neutral-800 text-sm">Notifications</h3>
//                     <span className="text-[9px] font-bold text-[#5B7B5B] bg-[#5B7B5B]/10 px-2 py-0.5 rounded-full">2 New</span>
//                   </div>
//                   <div className="max-h-[300px] overflow-y-auto hide-scroll p-2">
//                     <div className="p-3 hover:bg-neutral-50 rounded-xl cursor-pointer transition-colors border-b border-neutral-50">
//                       <p className="text-xs text-neutral-800 font-semibold mb-1">Shivay completed a Science test!</p>
//                       <p className="text-[10px] text-neutral-500">2 hours ago</p>
//                     </div>
//                     <div className="p-3 hover:bg-neutral-50 rounded-xl cursor-pointer transition-colors">
//                       <p className="text-xs text-neutral-800 font-semibold mb-1">New message from Mr. Arjun.</p>
//                       <p className="text-[10px] text-neutral-500">Yesterday</p>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Profile Dropdown */}
//             <div className="relative" id="profile-menu">
//                <button onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }} className="flex items-center gap-0 md:gap-2 p-1 md:p-1.5 sm:pr-3 bg-white rounded-full shadow-sm border border-neutral-200 hover:border-[#5B7B5B]/50 transition-all">
//                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 to-rose-400 flex items-center justify-center text-white font-bold text-xs shadow-inner">P</div>
//                  <ChevronDown className={`hidden md:block w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-[#5B7B5B]' : ''}`} />
//                </button>
//                {isProfileOpen && (
//                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-[20px] shadow-xl border border-neutral-100 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200 p-2">
//                    <div className="p-3 mb-1 border-b border-neutral-100">
//                      <p className="text-sm font-bold text-neutral-800 truncate">{user?.name || "Parent User"}</p>
//                      <p className="text-[10px] text-neutral-400 truncate">{user?.email}</p>
//                    </div>
//                    <button onClick={() => { setIsProfileOpen(false); navigate('/parent/settings'); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
//                      <Settings className="w-4 h-4" /> Account Settings
//                    </button>
//                    <button onClick={() => { setIsProfileOpen(false); setShowChildModal(true); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
//                      <UserCircle className="w-4 h-4" /> Manage Children
//                    </button>
//                    <div className="h-px bg-neutral-100 my-1 mx-2"></div>
//                    <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-2">
//                      <LogOut className="w-4 h-4" /> Sign Out
//                    </button>
//                  </div>
//                )}
//             </div>
//                <button className="md:hidden p-1 md:p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600" onClick={() => setIsMobileOpen(true)}>
//               <Menu className="w-4 h-4" />
//             </button>
//           </div>
//         </header>

//         <div className="flex-1 overflow-y-auto hide-scroll relative">
//           <Outlet />
//         </div>
//       </main>

//       {/* MOBILE BOTTOM NAVIGATION */}
//       <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
//         <div className="flex items-center justify-around w-full max-w-[420px] mx-auto px-1 py-1.5">
//           {PARENT_BNAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = location.pathname.includes(item.id);
//             return (
//               <button
//                 key={`dock-${item.id}`}
//                 onClick={() => handleNavClick(item)}
//                 className={`flex-1 flex flex-col items-center justify-center py-1 px-0.5 rounded-[16px] transition-all duration-300 tap-highlight-transparent ${isActive ? 'text-[#5B7B5B]' : 'text-neutral-400'}`}
//               >
//                 <div className={`p-1.5 sm:p-2 rounded-xl mb-1 transition-all duration-300 ${isActive ? 'bg-[#F0F5F0] shadow-inner border border-[#5B7B5B]/20 scale-110' : 'bg-transparent'}`}>
//                   <Icon className={`w-[18px] h-[18px] sm:w-5 sm:h-5 ${isActive ? 'fill-[#5B7B5B]/10' : ''}`} />
//                 </div>
//                 <span className={`text-[9px] sm:text-[10px] w-full text-center truncate px-0.5 transition-all duration-300 ${isActive ? 'font-black tracking-wide' : 'font-medium'}`}>
//                   {item.label}
//                 </span>
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* 🌟 CUSTOM MODALS 🌟 */}

//       {/* 1. MY CHILD MODAL */}
//       {showChildModal && (
//         <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
//           <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-[0.95] duration-200">
//             <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white">
//               <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">My Children</h3>
//               <button onClick={() => setShowChildModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
//             </div>
//             <div className="p-5 space-y-3">
//               {connectedChildren.map(child => (
//                 <div key={child.id} className={`flex items-center justify-between p-3 rounded-[16px] border ${child.active ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-neutral-200 hover:border-[#5B7B5B]'} cursor-pointer transition-colors`}>
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-green-50 flex items-center justify-center text-emerald-600 font-bold text-sm shadow-inner">
//                       {child.name.charAt(0)}
//                     </div>
//                     <div>
//                       <p className="text-sm font-bold text-neutral-900">{child.name}</p>
//                       <p className="text-[10px] text-neutral-500 font-medium">{child.grade}</p>
//                     </div>
//                   </div>
//                   {child.active && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
//                 </div>
//               ))}
              
//               <button onClick={handleConnectNewChild} className="w-full mt-2 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-neutral-300 rounded-[16px] text-neutral-500 hover:text-[#5B7B5B] hover:border-[#5B7B5B] hover:bg-white transition-all group">
//                 <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                 <span className="text-sm font-bold">Connect New Child</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 2. GUIDANCE MODAL */}
//       {showGuidanceModal && (
//         <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
//           <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-[0.95] duration-200">
//             <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white shrink-0">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-[10px] bg-purple-50 text-purple-600 flex items-center justify-center"><Lightbulb className="w-4 h-4" /></div>
//                 <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Parenting Tips</h3>
//               </div>
//               <button onClick={() => setShowGuidanceModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
//             </div>
//             <div className="p-5 overflow-y-auto hide-scroll space-y-4">
//               <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
//                 <Clock className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
//                 <div>
//                   <h4 className="text-sm font-bold text-neutral-900 mb-1">Create a Consistent Routine</h4>
//                   <p className="text-[11px] text-neutral-500 leading-relaxed">Help your child designate a specific time and quiet place for studying every day. Consistency builds habit and reduces daily friction.</p>
//                 </div>
//               </div>
//               <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
//                 <Heart className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
//                 <div>
//                   <h4 className="text-sm font-bold text-neutral-900 mb-1">Focus on Effort, Not Just Grades</h4>
//                   <p className="text-[11px] text-neutral-500 leading-relaxed">Praise the hard work and strategies they use rather than just the final score. This fosters a growth mindset.</p>
//                 </div>
//               </div>
//               <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3">
//                 <Shield className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
//                 <div>
//                   <h4 className="text-sm font-bold text-neutral-900 mb-1">Manage Screen Time</h4>
//                   <p className="text-[11px] text-neutral-500 leading-relaxed">Ensure academic screen time is balanced with physical activities and adequate sleep. Avoid screens 1 hour before bed.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 3. MESSAGES MODAL */}
//       {showMessagesModal && (
//         <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
//           <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-[0.95] duration-200">
//             <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white shrink-0">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-[10px] bg-blue-50 text-blue-600 flex items-center justify-center"><MessageCircle className="w-4 h-4" /></div>
//                 <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Teacher Messages</h3>
//               </div>
//               <button onClick={() => setShowMessagesModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
//             </div>
//             <div className="p-5 overflow-y-auto hide-scroll space-y-4">
              
//               {/* Message 1 */}
//               <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
//                 <div className="flex justify-between items-start mb-2">
//                   <div className="flex items-center gap-2">
//                     <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">A</div>
//                     <div>
//                       <h4 className="text-xs font-bold text-neutral-900">Mr. Arjun</h4>
//                       <p className="text-[9px] font-medium text-neutral-400">Mathematics</p>
//                     </div>
//                   </div>
//                   <span className="text-[9px] font-bold text-neutral-400">Yesterday</span>
//                 </div>
//                 <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100">
//                   <p className="text-[11px] text-neutral-600 leading-relaxed">Shivay has been participating exceptionally well in algebra class. I recommend encouraging him to practice the advanced problem sets over the weekend.</p>
//                 </div>
//               </div>

//               {/* Message 2 */}
//               <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
//                 <div className="flex justify-between items-start mb-2">
//                   <div className="flex items-center gap-2">
//                     <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">S</div>
//                     <div>
//                       <h4 className="text-xs font-bold text-neutral-900">Ms. Sen</h4>
//                       <p className="text-[9px] font-medium text-neutral-400">Science</p>
//                     </div>
//                   </div>
//                   <span className="text-[9px] font-bold text-neutral-400">Mon, 10:30 AM</span>
//                 </div>
//                 <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100">
//                   <p className="text-[11px] text-neutral-600 leading-relaxed">Just a quick note to say the recent biology project submitted was very creative. Keep up the great support at home!</p>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { initAppBridge, appLogout } from '../utils/appBridge'; // 📱 NEW
import { 
  Home, User, BarChart2, Award, Heart, 
  Calendar, Lightbulb, MessageCircle, Settings, X, Menu, Bell, ChevronDown,
  LogOut, Plus, CheckCircle2, UserCircle, Clock, Shield
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// 🌟 Navigation definition mapped with intelligent scroll fallbacks
const PARENT_NAV_ITEMS = [
  { id: 'parent/dashboard', label: 'Overview', icon: Home, type: 'route' },
  { id: 'parent/child', label: 'My Child', icon: User, subtitle: 'Shivay', type: 'action', action: 'modal_child' },
  { id: 'parent/progress', label: 'Progress', icon: BarChart2, subtitle: 'Learning & Tests', type: 'action', action: 'scroll', target: 'learning-snapshot', targetFallback: 'Learning Snapshot' },
  { id: 'parent/badges', label: 'Growth & Badges', icon: Award, subtitle: 'Appreciations', type: 'action', action: 'scroll', target: 'encouragement-badges', targetFallback: 'Encouragement & Badges' },
  { id: 'parent/wellbeing', label: 'Wellbeing', icon: Heart, subtitle: 'Mood & Balance', type: 'action', action: 'scroll', target: 'wellbeing-checkin', targetFallback: 'Wellbeing Check-in' },
  { id: 'parent/schedule', label: 'Schedule', icon: Calendar, subtitle: 'Upcoming & Events', type: 'action', action: 'scroll', target: 'child-schedule', targetFallback: 'Schedule' },
  { id: 'parent/guidance', label: 'Guidance', icon: Lightbulb, subtitle: 'Tips for Parents', type: 'action', action: 'modal_guidance' },
  { id: 'parent/messages', label: 'Messages', icon: MessageCircle, subtitle: 'From Teachers', type: 'action', action: 'modal_messages' },
  { id: 'parent/settings', label: 'Settings', icon: Settings, subtitle: 'Preferences', type: 'route' },
];

const PARENT_BNAV_ITEMS = [
  { id: 'parent/dashboard', label: 'Overview', icon: Home, type: 'route' },
  { id: 'parent/progress', label: 'Progress', icon: BarChart2, type: 'action', action: 'scroll', target: 'learning-snapshot', targetFallback: 'Learning Snapshot' },
  { id: 'parent/wellbeing', label: 'Wellbeing', icon: Heart, type: 'action', action: 'scroll', target: 'wellbeing-checkin', targetFallback: 'Wellbeing Check-in' },
  { id: 'parent/schedule', label: 'Schedule', icon: Calendar, subtitle: 'Upcoming & Events', type: 'action', action: 'scroll', target: 'child-schedule', targetFallback: 'Schedule' },
  { id: 'parent/messages', label: 'Messages', icon: MessageCircle, type: 'action', action: 'modal_messages' },
];

export default function ParentLayout() {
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
  
  // Custom Modal States
  const [showChildModal, setShowChildModal] = useState(false);
  const [showGuidanceModal, setShowGuidanceModal] = useState(false);
  const [showMessagesModal, setShowMessagesModal] = useState(false);

  // 🌟 Dynamic Connected Children State
  const [connectedChildren, setConnectedChildren] = useState([]);
  const activeChild = connectedChildren.find(c => c.active) || connectedChildren[0];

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
    // 📱 Android app: register for push notifications
  useEffect(() => { initAppBridge(); }, []);

  // 🌟 Universal Navigation & Intelligent Scroll Handler
  const handleNavClick = (item) => {
    setIsMobileOpen(false);
    setIsProfileOpen(false);
    setIsNotifOpen(false);

    if (item.type === 'route') {
      navigate(`/${item.id}`);
    } else if (item.type === 'action') {
      if (item.action === 'modal_child') setShowChildModal(true);
      if (item.action === 'modal_guidance') setShowGuidanceModal(true);
      if (item.action === 'modal_messages') setShowMessagesModal(true);
      
      if (item.action === 'scroll') {
        const doScroll = () => {
          let targetEl = document.getElementById(item.target);
          if (!targetEl && item.targetFallback) {
            const headings = Array.from(document.querySelectorAll('h2, h3'));
            const matchingHeading = headings.find(h => h.textContent.toLowerCase().includes(item.targetFallback.toLowerCase()));
            if (matchingHeading) targetEl = matchingHeading.closest('.glass-card') || matchingHeading;
          }
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        if (location.pathname !== '/parent/dashboard') {
          navigate('/parent/dashboard');
          setTimeout(doScroll, 350); 
        } else {
          doScroll();
        }
      }
    }
  };

  const handleLogout = () => {
    appLogout(); // 📱 NEW
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // 🌟 FETCH REAL CHILDREN FROM BACKEND (Extracted for reusability)
  const fetchChildrenList = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/my-children`, {
        headers: { 'Authorization': `Bearer ${token}` }
      }).catch(() => ({ ok: false })); 
      
      let data = [];
      if (response.ok) {
        data = await response.json();
      } else {
        // Fallback dummy data if API fails
        data = [
          { id: 'ch1', name: 'Shivay', grade: '9th Grade' },
          { id: 'ch2', name: 'Riya', grade: '7th Grade' }
        ];
      }

      const savedChildId = localStorage.getItem('activeChildId');
      const updatedList = data.map(child => ({
        ...child,
        active: savedChildId ? child.id === savedChildId : false
      }));

      // Set default active if none selected
      if (!updatedList.find(c => c.active) && updatedList.length > 0) {
        updatedList[0].active = true;
        localStorage.setItem('activeChildId', updatedList[0].id);
      }
      
      setConnectedChildren(updatedList);
    } catch (error) {
      console.error("Failed to load children list", error);
    }
  };

  useEffect(() => {
    fetchChildrenList();
  }, [token]);

  // Handle Child Selection
  const handleSelectChild = (childId) => {
    localStorage.setItem('activeChildId', childId); 
    const selectedChild = connectedChildren.find(c => c.id === childId);
    
    setConnectedChildren(prev => prev.map(c => ({
      ...c,
      active: c.id === childId
    })));
    setShowChildModal(false);
    
    Swal.fire({
      title: 'Switched Profile',
      text: `Dashboard is now showing data for ${selectedChild.name}.`,
      icon: 'success',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000
    });
  };

  // 🌟 API CONNECTED: Connect New Child Flow (Email -> Request API)
  const handleConnectNewChild = async () => {
    setShowChildModal(false);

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
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ childEmail: emailInput })
          });
          
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || 'Failed to send OTP.');
          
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

  // 🌟 API CONNECTED: Show OTP Popup & Verify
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
                // Call request API again to resend code
                handleConnectNewChild(); 
              };
            }
          }
        }, 1000);
      },
      willClose: () => clearInterval(timerInterval),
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
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ childEmail: email, otp })
          });
          
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || 'Verification Failed');
          
          return data.updatedUser || true; // Return updated user if backend sends it
        } catch (error) {
          Swal.showValidationMessage(error.message || 'Invalid OTP');
          return false;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        
        // If backend returns updated user data, update local storage and context
        if (result.value && typeof result.value === 'object') {
          localStorage.setItem('user', JSON.stringify(result.value));
          setUser(result.value);
        }

        Swal.fire({
          title: 'Connected! 🎉',
          text: `You have successfully linked accounts.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        }).then(() => {
          // 🌟 Re-fetch children to dynamically update sidebar and modal without refresh!
          fetchChildrenList();
          setShowChildModal(true);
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
            <div className="w-20 h-20 bg-white text-[#5B7B5B] rounded-[16px] flex items-center justify-center mb-2 shadow-sm border border-neutral-200/60 cursor-pointer" onClick={() => navigate('/parent/dashboard')}>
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
          {PARENT_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActiveRoute = item.type === 'route' && location.pathname.includes(item.id);
            const dynamicSubtitle = item.id === 'parent/child' ? activeChild?.name : item.subtitle;
            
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
            <span className="text-[11px] font-bold text-neutral-800 mb-1">You're doing<br/>a wonderful job!</span>
            <img src="/assets/Caracters/Parent.webp" alt="Parent Support" className="w-20 h-20 object-contain mx-auto my-2 group-hover:scale-105 transition-transform duration-500" />
            <p className="text-[9px] text-neutral-500 font-medium leading-relaxed">Small support today, big confidence beautifully.</p>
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
              <h1 className="text-sm sm:text-xl lg:text-2xl font-serif text-neutral-900 font-bold flex items-center gap-2 tracking-tight">
                Parent Dashboard <Heart className="w-4 h-4 text-rose-400 fill-rose-100 hidden sm:block" />
              </h1>
              <p className="text-[10px] sm:text-xs text-neutral-500 hidden md:block mt-0.5 font-medium">
                Supporting {activeChild?.name}'s journey with love.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-white  px-4 py-2 rounded-full  text-xs text-neutral-600 font-bold tracking-wide">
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
                      <p className="text-xs text-neutral-800 font-semibold mb-1">{activeChild?.name} completed a Science test!</p>
                      <p className="text-[10px] text-neutral-500">2 hours ago</p>
                    </div>
                    <div className="p-3 hover:bg-neutral-50 rounded-xl cursor-pointer transition-colors">
                      <p className="text-xs text-neutral-800 font-semibold mb-1">New message from Mr. Arjun.</p>
                      <p className="text-[10px] text-neutral-500">Yesterday</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative" id="profile-menu">
               <button onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }} className="flex items-center gap-0 md:gap-2 p-1 md:p-1.5 sm:pr-3 bg-white rounded-full shadow-sm border border-neutral-200 hover:border-[#5B7B5B]/50 transition-all">
                 <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#7C9A7B] to-[#5B7B5B] flex items-center justify-center text-white font-bold text-xs shadow-inner uppercase">P</div>
                 <ChevronDown className={`hidden md:block w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-[#5B7B5B]' : ''}`} />
               </button>
               {isProfileOpen && (
                 <div className="absolute right-0 mt-3 w-56 bg-white rounded-[20px] shadow-xl border border-neutral-100 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200 p-2">
                   <div className="p-3 mb-1 border-b border-neutral-100">
                     <p className="text-sm font-bold text-neutral-800 truncate">{user?.name || "Parent User"}</p>
                     <p className="text-[10px] text-neutral-400 truncate">{user?.email}</p>
                   </div>
                   <button onClick={() => { setIsProfileOpen(false); navigate('/parent/parentprofile'); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
                     <Settings className="w-4 h-4" /> Profile Settings
                   </button>
                   <button onClick={() => { setIsProfileOpen(false); setShowChildModal(true); }} className="w-full text-left px-3 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 rounded-xl transition-colors flex items-center gap-2">
                     <UserCircle className="w-4 h-4" /> Manage Children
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
         {/* 🌟 PASS ACTIVE CHILD DOWN TO DASHBOARD */}
         <Outlet context={{ activeChildId: activeChild?.id, activeChildName: activeChild?.name }} />
        </div>
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around w-full max-w-[420px] mx-auto px-1 py-1.5">
          {PARENT_BNAV_ITEMS.map((item) => {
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

      {/* 1. MY CHILD SELECTION MODAL */}
      {showChildModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-[0.95] duration-200">
            <div className="p-5 border-b border-neutral-200/60 flex items-center justify-between bg-white">
              <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">My Children</h3>
              <button onClick={() => setShowChildModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 space-y-3 bg-neutral-50/30">
              {connectedChildren.map(child => (
                <div 
                  key={child.id} 
                  onClick={() => handleSelectChild(child.id)}
                  className={`flex items-center justify-between p-3 rounded-[16px] border ${child.active ? 'bg-emerald-50 border-emerald-300 shadow-sm' : 'bg-white border-neutral-200 hover:border-[#5B7B5B]/50 hover:shadow-sm'} cursor-pointer transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${child.active ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white' : 'bg-gradient-to-br from-neutral-100 to-neutral-200 text-neutral-600'} flex items-center justify-center font-bold text-sm shadow-inner transition-colors`}>
                      {child.name.charAt(0)}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${child.active ? 'text-emerald-900' : 'text-neutral-900'}`}>{child.name}</p>
                      <p className={`text-[10px] font-medium ${child.active ? 'text-emerald-600' : 'text-neutral-500'}`}>{child.grade}</p>
                    </div>
                  </div>
                  {child.active && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                </div>
              ))}
              
              <button onClick={handleConnectNewChild} className="w-full mt-2 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-[#5B7B5B]/30 rounded-[16px] text-neutral-500 hover:text-[#5B7B5B] hover:border-[#5B7B5B] hover:bg-white transition-all group">
                <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Connect New Child</span>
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
                <div className="w-8 h-8 rounded-[10px] bg-purple-50 text-purple-600 flex items-center justify-center shadow-inner"><Lightbulb className="w-4 h-4" /></div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Parenting Tips</h3>
              </div>
              <button onClick={() => setShowGuidanceModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto hide-scroll space-y-4 bg-neutral-50/30">
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3 hover:border-blue-200 transition-colors">
                <Clock className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Create a Consistent Routine</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Help your child designate a specific time and quiet place for studying every day. Consistency builds habit and reduces daily friction.</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3 hover:border-rose-200 transition-colors">
                <Heart className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Focus on Effort, Not Just Grades</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Praise the hard work and strategies they use rather than just the final score. This fosters a growth mindset.</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-[16px] border border-neutral-100 shadow-sm flex items-start gap-3 hover:border-emerald-200 transition-colors">
                <Shield className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Manage Screen Time</h4>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">Ensure academic screen time is balanced with physical activities and adequate sleep. Avoid screens 1 hour before bed.</p>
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
                <div className="w-8 h-8 rounded-[10px] bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner"><MessageCircle className="w-4 h-4" /></div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 tracking-tight">Teacher Messages</h3>
              </div>
              <button onClick={() => setShowMessagesModal(false)} className="w-8 h-8 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-500 rounded-full transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto hide-scroll space-y-4 bg-neutral-50/30">
              
              {/* Message 1 */}
              <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold shadow-inner">A</div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">Mr. Arjun</h4>
                      <p className="text-[9px] font-medium text-neutral-400">Mathematics</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-neutral-400">Yesterday</span>
                </div>
                <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100 shadow-inner">
                  <p className="text-[11px] text-neutral-600 leading-relaxed">{activeChild?.name} has been participating exceptionally well in algebra class. I recommend encouraging him to practice the advanced problem sets over the weekend.</p>
                </div>
              </div>

              {/* Message 2 */}
              <div className="bg-white p-4 rounded-[20px] border border-neutral-100 shadow-sm relative">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shadow-inner">S</div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">Ms. Sen</h4>
                      <p className="text-[9px] font-medium text-neutral-400">Science</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-neutral-400">Mon, 10:30 AM</span>
                </div>
                <div className="bg-neutral-50 p-3 rounded-[12px] rounded-tl-none border border-neutral-100 shadow-inner">
                  <p className="text-[11px] text-neutral-600 leading-relaxed">Just a quick note to say the recent biology project submitted was very creative. Keep up the great support at home!</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}