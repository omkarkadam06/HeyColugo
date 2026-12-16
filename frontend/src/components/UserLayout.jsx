












// import React, { useState, useEffect } from 'react';
// import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
// import { 
//   LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
//   Trophy, User, Settings, X, Menu, Calendar, Bell, ChevronDown, Leaf, AlertCircle
// } from 'lucide-react';

// // 👇 1. ADDED 'type' TO DISTINGUISH BETWEEN ROUTES AND SCROLL SECTIONS
// const NAV_ITEMS = [
//   { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, type: 'route' },
//   { id: 'tests', label: 'Tests', icon: FileText, subtitle: 'Topic / Chapter / Full', type: 'route' },
//   { id: 'journey', label: 'My Journey', icon: Map, type: 'scroll' },
//   { id: 'resultpage', label: 'Growth Tree', icon: Sprout, type: 'scroll' },
//   { id: 'insights', label: 'Insights', icon: Lightbulb, type: 'scroll' },
//   { id: 'wellbeing', label: 'Wellbeing', icon: Heart, type: 'scroll' },
//   { id: 'achievements', label: 'Achievements', icon: Trophy, type: 'scroll' },
//   { id: 'MyProfile', label: 'Profile', icon: User, type: 'route' },
//   { id: 'settings', label: 'Settings', icon: Settings, type: 'route' },
// ];

// export default function UserLayout() {
//   const token = localStorage.getItem('token');
//   const rawUser = localStorage.getItem("user");

//   if (!token || !rawUser) {
//     return <Navigate to="/login" replace />;
//   }

//   const [user, setUser] = useState(() => JSON.parse(rawUser));
//   const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(true);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isNotifOpen, setIsNotifOpen] = useState(false);
//   const [notifications, setNotifications] = useState([]);
  
//   const navigate = useNavigate();
//   const location = useLocation();
//   const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

//   const today = new Date();
//   const formattedDate = today.toLocaleDateString('en-IN', {
//     timeZone: 'Asia/Kolkata', 
//     month: 'long',
//     day: 'numeric',
//     year: 'numeric'
//   });

//   // 👇 2. ADDED THIS USEEFFECT: Handles scrolling when navigating from another page (e.g., Profile -> Dashboard#insights)
//   useEffect(() => {
//     if (location.hash) {
//       // Small timeout ensures the Dashboard component has fully rendered before we try to scroll
//       setTimeout(() => {
//         const id = location.hash.replace('#', '');
//         const element = document.getElementById(id);
//         if (element) {
//           element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//         }
//       }, 100);
//     }
//   }, [location]);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   useEffect(() => {
//     const fetchNotifications = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) return;
//         const response = await fetch(`${API_BASE_URL}/api/notifications`, {
//           headers: { 'Authorization': `Bearer ${token}` }
//         });
//         if (response.ok) {
//           const data = await response.json();
//           setNotifications(data);
//         }
//       } catch (error) {
//         console.error("Error fetching notifications:", error);
//       }
//     };
//     fetchNotifications();
//     const intervalId = setInterval(fetchNotifications, 15000); 
//     return () => clearInterval(intervalId);
//   }, [API_BASE_URL]);

//   const unreadCount = notifications.filter(n => !n.isRead).length;

//   const getTimeAgo = (dateString) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const seconds = Math.round((now - date) / 1000);
//     const minutes = Math.round(seconds / 60);
//     const hours = Math.round(minutes / 60);
//     const days = Math.round(hours / 24);

//     if (seconds < 60) return 'Just now';
//     if (minutes < 60) return `${minutes}m ago`;
//     if (hours < 24) return `${hours}h ago`;
//     if (days === 1) return 'Yesterday';
//     return `${days}d ago`;
//   };

//   const markAllAsRead = async () => {
//     setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
//     const token = localStorage.getItem('token');
//     fetch(`${API_BASE_URL}/api/notifications/mark-read`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//       body: JSON.stringify({}) 
//     }).catch(err => console.error("Failed to mark all as read", err));
//   };

//   const handleNotificationClick = async (notif) => {
//     if (!notif.isRead) {
//       setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
//       const token = localStorage.getItem('token');
//       fetch(`${API_BASE_URL}/api/notifications/mark-read`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
//         body: JSON.stringify({ notificationId: notif._id })
//       }).catch(err => console.error("Failed to update backend", err));
//     }
//     setIsNotifOpen(false);
//     alert(`${notif.title}\n\n${notif.message}`);
//   };

//   const getNotificationUI = (type) => {
//     switch (type) {
//       case 'evaluation': return { icon: FileText, color: 'text-[#7E57C2]', bg: 'bg-[#F4F0F9]', border: 'border-[#7E57C2]/10' };
//       case 'achievement': return { icon: Trophy, color: 'text-amber-500', bg: 'bg-[#FFF9E6]', border: 'border-amber-200' };
//       case 'wellbeing': return { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' };
//       case 'alert':
//       default: return { icon: AlertCircle, color: 'text-[#5B7B5B]', bg: 'bg-[#F0F5F0]', border: 'border-[#5B7B5B]/20' };
//     }
//   };

//   return (
//     <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
      
//       {isMobileOpen && (
//         <div 
//           className="fixed inset-0 bg-black/20 z-40 md:hidden transition-opacity"
//           onClick={() => setIsMobileOpen(false)}
//         />
//       )}

//       {/* --- SIDEBAR --- */}
//       <aside 
//         className={`
//           fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.16)]
//           transition-all duration-400 ease-in-out flex flex-col
//           ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
//           ${isDesktopCollapsed ? 'md:w-24' : 'md:w-72'}
//           w-72 shrink-0
//         `}
//       >
//         <div className="flex items-center justify-between p-6 mb-4">
//           <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-75' : 'scale-100'}`}>
//             <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
//               <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
//             </div>
//             {!isDesktopCollapsed && (
//               <>
//                 <h2 className="text-2xl font-serif text-primary font-semibold">HeyColugo</h2>
//                 <p className="text-[10px] text-neutral/60 tracking-wider uppercase font-semibold mt-1">Study the natural way</p>
//               </>
//             )}
//           </div>
//           <button 
//             className="md:hidden absolute top-6 right-4 text-neutral/60 hover:text-primary"
//             onClick={() => setIsMobileOpen(false)}
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         <nav className="flex-1 overflow-y-auto overflow-x-hidden px-1 space-y-1 scrollbar-hide">
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
            
//             // 👇 3. DYNAMIC ACTIVE STATE: Checks path for routes, and checks hash for scroll sections
//             const isActive = item.type === 'scroll' 
//               ? location.hash === `#${item.id}` 
//               : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

//             return (
//               // <button
//               //   key={item.id}
//               //   title={isDesktopCollapsed ? item.label : ""}
//               //   onClick={() => {
//               //     setIsMobileOpen(false);
                  
//               //     // 👇 4. NEW SCROLL LOGIC
//               //     if (item.type === 'scroll') {
//               //       // Check if we are already on the dashboard page
//               //       const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    
//               //       if (isCurrentlyOnDashboard) {
//               //         // Just scroll down
//               //         const element = document.getElementById(item.id);
//               //         if (element) {
//               //           element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               //           // Update URL hash manually so the active state highlights
//               //           window.history.pushState(null, '', `#${item.id}`);
//               //         }
//               //       } else {
//               //         // Navigate back to dashboard with the hash attached
//               //         navigate(`/dashboard#${item.id}`);
//               //       }
//               //     } else {
//               //       // Standard Route Navigation
//               //       navigate(`/${item.id}`);
//               //     }
//               //   }}
//               //   className={`
//               //     w-full flex items-center gap-0 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative
//               //     ${isActive 
//               //       ? 'bg-mist-green/30 text-primary font-semibold shadow-sm' 
//               //       : 'text-neutral/70 hover:bg-mist-green/15 hover:text-primary'
//               //     }
//               //     ${isDesktopCollapsed ? 'justify-center' : 'justify-start'}
//               //   `}
//               // >
//               //   <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                
//               //   <div className={`flex flex-col text-left whitespace-nowrap pl-0 transition-all duration-300 overflow-hidden ${
//               //     isDesktopCollapsed ? 'w-0 opacity-0' : 'w-48 opacity-100'
//               //   }`}>
//               //     <span className="text-sm md:text-base pl-3">{item.label}</span>
//               //     {item.subtitle && (
//               //       <span className="text-[10px] text-neutral/50 font-normal mt-0.5 pl-3">{item.subtitle}</span>
//               //     )}
//               //   </div>
//               // </button>

//               <button
//       key={item.id}
//       title={isDesktopCollapsed ? item.label : ""}
//       onClick={() => {
//         setIsMobileOpen(false);
        
//         // 👇 4. NEW SCROLL LOGIC
//         if (item.type === 'scroll') {
//           // Check if we are already on the dashboard page
//           const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
          
//           if (isCurrentlyOnDashboard) {
//             // Just scroll down
//             const element = document.getElementById(item.id);
//             if (element) {
//               element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               // Update URL hash manually so the active state highlights
//               window.history.pushState(null, '', `#${item.id}`);
//             }
//           } else {
//             // Navigate back to dashboard with the hash attached
//             navigate(`/dashboard#${item.id}`);
//           }
//         } else {
//           // Standard Route Navigation
//           navigate(`/${item.id}`);
//         }
//       }}
//       className={`
//         w-full flex items-center rounded-2xl transition-all duration-200 group relative
//         ${isActive 
//           ? 'bg-mist-green/30 text-primary font-semibold shadow-sm' 
//           : 'text-neutral/70 hover:bg-mist-green/15 hover:text-primary'
//         }
//         /* 👇 Toggle between horizontal (open) and vertical (closed) layout */
//         ${isDesktopCollapsed 
//           ? 'flex-col justify-center gap-1 px-1 py-3' 
//           : 'flex-row justify-start gap-0 px-4 py-3.5'
//         }
//       `}
//     >
//       <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
      
//       <div className={`flex flex-col whitespace-nowrap transition-all duration-300 overflow-hidden ${
//         isDesktopCollapsed ? 'w-full text-center' : 'w-48 text-left pl-0'
//       }`}>
//         {/* 👇 Title changes size and padding based on collapsed state */}
//         <span className={`transition-all duration-300 ${
//           isDesktopCollapsed 
//             ? 'text-[10px] leading-tight font-medium' // Tiny text under icon
//             : 'text-sm md:text-base pl-3' // Normal text beside icon
//         }`}>
//           {item.label}
//         </span>
        
//         {/* 👇 Subtitle is hidden when sidebar is closed to save space */}
//         <div className={`transition-all duration-300 ${
//           isDesktopCollapsed ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100 mt-0.5 pl-3'
//         }`}>
//           {item.subtitle && (
//             <span className="text-[10px] text-neutral/50 font-normal">{item.subtitle}</span>
//           )}
//         </div>
//       </div>
//     </button>
//             );
//           })}
//         </nav>

//         <div className={`p-6 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
//           <div className="bg-[#F5F2EA] border border-mist-green/50 rounded-3xl p-6 text-center relative overflow-hidden group">
//             <img src="/assets/Caracters/MiniPlant.webp" alt="Motivational Plant" className="w-16 h-16 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform opacity-70" />
//             <p className="text-sm text-neutral-800 font-medium leading-relaxed">Small steps every day lead to big growth.</p>
//             <Heart className="w-4 h-4 text-neutral/40 mx-auto mt-4" />
//           </div>
//         </div>
//       </aside>

//       {/* --- MAIN CONTENT AREA --- */}
//       {/* Added pb-[76px] md:pb-0 so bottom nav doesn't cover content on mobile */}
//       <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent pb-[76px] md:pb-0">
        
//         {/* --- GLOBAL HEADER --- */}
//         <header className="flex items-center justify-between px-6 py-6 lg:px-10 bg-transparent shrink-0">
//           <div className="flex items-center gap-4">
//             <button className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral" onClick={() => setIsMobileOpen(true)}><Menu className="w-5 h-5" /></button>
//             <button className="hidden md:flex p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral hover:bg-mist-green/10 transition-colors" onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}><Menu className="w-5 h-5" /></button>
            
//             <div>
//               <h1 className="text-xl lg:text-2xl font-serif text-neutral-900 flex items-center gap-2">
//                 Hi,  {user?.fullName?.split(' ')[0] || "User"}!<Leaf className="w-5 h-5 lg:w-6 lg:h-6 hidden lg:block text-success" />
//               </h1>
//               <p className="text-sm text-neutral/60 hidden sm:block mt-1">
//                 Every test is a step forward. You're on your learning journey, and that matters.
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 lg:gap-5">
//             <div className="hidden lg:flex items-center gap-2 bg-white border border-mist-green/40 px-4 py-2 rounded-full shadow-sm text-sm text-neutral/80 font-medium">
//               <Calendar className="w-4 h-4 text-primary" /> {formattedDate}
//             </div>

//             {/* --- NOTIFICATION BELL --- */}
//             <div className="relative">
//               <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2.5 bg-white rounded-full shadow-sm border border-mist-green/40 text-neutral-600 hover:text-[#5B7B5B] transition-colors focus:outline-none">
//                 <Bell className="w-5 h-5" />
//                 {unreadCount > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-400 text-white text-[9px] font-bold flex items-center justify-center rounded-full border border-white shadow-sm">{unreadCount}</span>}
//               </button>

//               {isNotifOpen && (
//                 <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90vw] sm:absolute sm:top-full sm:left-auto sm:-translate-x-0 sm:right-0 sm:mt-2 sm:w-96 bg-white border border-mist-green/40 rounded-3xl shadow-2xl z-[100] overflow-hidden animate-in fade-in sm:slide-in-from-top-2 zoom-in-95 sm:zoom-in-100">
//                   <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 bg-neutral-50/50">
//                     <h3 className="font-bold text-neutral-900">Notifications <span className="text-xs text-neutral-500 font-normal ml-1">({unreadCount} unread)</span></h3>
//                     {unreadCount > 0 && <button onClick={markAllAsRead} className="text-[10px] font-bold uppercase tracking-wider text-[#5B7B5B] hover:text-[#4A644A] transition-colors">Mark all as read</button>}
//                   </div>

//                   <div className="max-h-[60vh] sm:max-h-[350px] overflow-y-auto scrollbar-hide flex flex-col">
//                     {notifications.length > 0 ? (
//                       notifications.map((notif) => {
//                         const ui = getNotificationUI(notif.type);
//                         const Icon = ui.icon;
//                         return (
//                           <div key={notif._id} onClick={() => handleNotificationClick(notif)} className={`flex items-start gap-4 p-4 border-b border-neutral-50 transition-colors cursor-pointer group ${!notif.isRead ? `${ui.bg}/40 hover:bg-neutral-50` : 'hover:bg-neutral-50 opacity-70'}`}>
//                             <div className={`w-10 h-10 shrink-0 ${ui.bg} border ${ui.border} rounded-full flex items-center justify-center ${ui.color} group-hover:scale-110 transition-transform`}><Icon className="w-5 h-5" /></div>
//                             <div className="flex-1">
//                               <h4 className="text-sm font-bold text-neutral-900">{notif.title}</h4>
//                               <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{notif.message}</p>
//                               <span className="text-[10px] font-bold text-neutral-400 mt-2 block">{getTimeAgo(notif.createdAt)}</span>
//                             </div>
//                             {!notif.isRead && <div className={`w-2 h-2 rounded-full ${ui.color.replace('text-', 'bg-')} mt-1.5 shrink-0`}></div>}
//                           </div>
//                         );
//                       })
//                     ) : <div className="p-8 text-center text-sm text-neutral-500 font-medium">You're all caught up!</div>}
//                   </div>
//                   <div className="p-3 bg-neutral-50 border-t border-neutral-100 text-center"><button onClick={() => setIsNotifOpen(false)} className="text-xs font-bold text-neutral-500 hover:text-[#5B7B5B] transition-colors">View all notifications</button></div>
//                 </div>
//               )}
//             </div>

//             {/* --- PROFILE DROPDOWN --- */}
//             <div className="relative">
//               <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2 p-1.5 pr-3 bg-white rounded-full shadow-sm border border-mist-green/40 hover:bg-mist-green/10 transition-colors">
//                 <div className="w-8 h-8 rounded-full bg-mist-green/50 flex items-center justify-center text-primary font-bold uppercase">{user?.fullName ? user.fullName.charAt(0) : "O"}</div>
//                 <ChevronDown className={`w-4 h-4 text-neutral-600 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
//               </button>

//               {isProfileOpen && (
//                 <div className="absolute right-0 mt-2 w-40 bg-white border border-mist-green/40 rounded-2xl shadow-lg z-50 py-2 animate-in fade-in slide-in-from-top-2">
//                   <button onClick={() => { navigate('/MyProfile'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">My Profile</button>
//                   <div className="w-full h-px bg-neutral-100 my-1"></div>
//                     <button onClick={() => { navigate('/PrivacyPolicy'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Privacy Policy</button>
//                   <div className="w-full h-px bg-neutral-100 my-1"></div>
//                     <button onClick={() => { navigate('/TermsOfService'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Terms Service</button>
//                   <div className="w-full h-px bg-neutral-100 my-1"></div>
//                      <button onClick={() => { navigate('/DataDeletion'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Data Deletion</button>
//                   <div className="w-full h-px bg-neutral-100 my-1"></div>
//                   <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login', { replace: true }); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">Logout</button>
//                 </div>
//               )}
//             </div>

//           </div>
//         </header>

//         {/* --- PAGE INJECTION POINT --- */}
//         <Outlet />

//       </main>

//       {/* --- MOBILE BOTTOM NAVIGATION (DOCK) --- */}
//       <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-mist-green/40 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] pb-1">
//         <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide px-2 py-1.5">
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = item.type === 'scroll' 
//               ? location.hash === `#${item.id}` 
//               : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

//             return (
//               <button
//                 key={`dock-${item.id}`}
//                 onClick={() => {
//                   if (item.type === 'scroll') {
//                     const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
//                     if (isCurrentlyOnDashboard) {
//                       const element = document.getElementById(item.id);
//                       if (element) {
//                         element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                         window.history.pushState(null, '', `#${item.id}`);
//                       }
//                     } else {
//                       navigate(`/dashboard#${item.id}`);
//                     }
//                   } else {
//                     navigate(`/${item.id}`);
//                   }
//                 }}
//                 className={`flex flex-col items-center justify-center shrink-0 min-w-[4.5rem] py-1.5 px-1 rounded-xl transition-all duration-200 ${
//                   isActive ? 'text-primary' : 'text-neutral/50 hover:text-primary hover:bg-mist-green/10'
//                 }`}
//               >
//                 <div className={`p-1.5 rounded-lg mb-1 transition-colors ${isActive ? 'bg-mist-green/20' : 'bg-transparent'}`}>
//                   <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
//                 </div>
//                 <span className={`text-[9px] font-medium whitespace-nowrap ${isActive ? 'font-bold' : ''}`}>
//                   {item.label}
//                 </span>
//               </button>
//             );
//           })}
//         </div>
//       </div>

//     </div>
//   );
// }


//NEW UI MOBILE FRIENDLY  *************************************8


import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION
import { initAppBridge, appLogout } from '../utils/appBridge'; // 📱 NEW
import { 
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
  Trophy, User, Settings, X, Menu, Calendar, Bell, ChevronDown, Leaf, AlertCircle
} from 'lucide-react';

// 👇 1. ADDED 'type' TO DISTINGUISH BETWEEN ROUTES AND SCROLL SECTIONS
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, type: 'route' },
  { id: 'tests', label: 'Tests', icon: FileText, subtitle: 'Topic / Chapter / Full', type: 'route' },
  { id: 'journey', label: 'My Journey', icon: Map, type: 'scroll' },
  { id: 'resultpage', label: 'Growth Tree', icon: Sprout, type: 'scroll' },
  { id: 'insights', label: 'Insights', icon: Lightbulb, type: 'scroll' },
  { id: 'wellbeing', label: 'Wellbeing', icon: Heart, type: 'scroll' },
  { id: 'achievements', label: 'Achievements', icon: Trophy, type: 'scroll' },
  { id: 'MyProfile', label: 'Profile', icon: User, type: 'route' },
  { id: 'settings', label: 'Settings', icon: Settings, type: 'route' },
];

// 👇 1. ADDED 'type' TO DISTINGUISH BETWEEN ROUTES AND SCROLL SECTIONS
const BNAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, type: 'route' },
  { id: 'tests', label: 'Tests', icon: FileText, subtitle: 'Topic / Chapter / Full', type: 'route' },
  { id: 'journey', label: 'My Journey', icon: Map, type: 'scroll' },
  { id: 'resultpage', label: 'Growth Tree', icon: Sprout, type: 'scroll' },
  // { id: 'insights', label: 'Insights', icon: Lightbulb, type: 'scroll' },
  { id: 'wellbeing', label: 'Wellbeing', icon: Heart, type: 'scroll' },
  // { id: 'achievements', label: 'Achievements', icon: Trophy, type: 'scroll' },
  // { id: 'MyProfile', label: 'Profile', icon: User, type: 'route' },
  // { id: 'settings', label: 'Settings', icon: Settings, type: 'route' },
];

export default function UserLayout() {
  const token = localStorage.getItem('token');
  const rawUser = localStorage.getItem("user");

  if (!token || !rawUser) {
    return <Navigate to="/login" replace />;
  }

  const [user, setUser] = useState(() => JSON.parse(rawUser));
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata', 
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // 👇 2. Handles scrolling when navigating from another page
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

    // 📱 Android app: register for push notifications
  useEffect(() => { initAppBridge(); }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const response = await fetch(`${API_BASE_URL}/api/notifications`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setNotifications(data);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };
    fetchNotifications();
    const intervalId = setInterval(fetchNotifications, 15000); 
    return () => clearInterval(intervalId);
  }, [API_BASE_URL]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.round((now - date) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'Yesterday';
    return `${days}d ago`;
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    const token = localStorage.getItem('token');
    fetch(`${API_BASE_URL}/api/notifications/mark-read`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({}) 
    }).catch(err => console.error("Failed to mark all as read", err));
  };

  const handleNotificationClick = async (notif) => {
    if (!notif.isRead) {
      setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
      const token = localStorage.getItem('token');
      fetch(`${API_BASE_URL}/api/notifications/mark-read`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ notificationId: notif._id })
      }).catch(err => console.error("Failed to update backend", err));
    }
    setIsNotifOpen(false);
    
    // 🌟 REPLACED STANDARD ALERT WITH SWEETALERT
    Swal.fire({
      title: notif.title,
      text: notif.message,
      icon: 'info',
      confirmButtonColor: '#5B7B5B'
    });
  };

  const getNotificationUI = (type) => {
    switch (type) {
      case 'evaluation': return { icon: FileText, color: 'text-[#7E57C2]', bg: 'bg-[#F4F0F9]', border: 'border-[#7E57C2]/10' };
      case 'achievement': return { icon: Trophy, color: 'text-amber-500', bg: 'bg-[#FFF9E6]', border: 'border-amber-200' };
      case 'wellbeing': return { icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' };
      case 'alert':
      default: return { icon: AlertCircle, color: 'text-[#5B7B5B]', bg: 'bg-[#F0F5F0]', border: 'border-[#5B7B5B]/20' };
    }
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
      
      {/* 🌟 HIDE SCROLLBAR & COMPACT UI STYLES */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside 
        className={`
          fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-neutral-200/60 shadow-[1px_0_10px_rgba(0,0,0,0.02)]
          transition-all duration-400 ease-in-out flex flex-col
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${isDesktopCollapsed ? 'md:w-[90px]' : 'md:w-72'}
          w-72 shrink-0
        `}
      >
        <div className="flex items-center justify-between p-1 mb-2">
          <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-90' : 'scale-100'}`}>
            <div className="w-20 h-20 bg-white text-[#5B7B5B] rounded-[16px] flex items-center justify-center mb-2 shadow-sm border border-neutral-200/60">
              <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-[14px] drop-shadow-sm p-1" />
            </div>
            {/* {!isDesktopCollapsed && (
              <>
                <h2 className="text-xl font-serif text-neutral-900 font-bold tracking-tight">HeyColugo</h2>
                <p className="text-[9px] text-[#7C9A7B] tracking-widest uppercase font-bold mt-1">Study Natural</p>
              </>
            )} */}
            <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'md:scale-90' : 'scale-100'}`}>
            {/* <div className="w-20 h-20 bg-white text-[#5B7B5B] rounded-[16px] flex items-center justify-center mb-2 shadow-sm border border-neutral-200/60">
              <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-[14px] drop-shadow-sm p-1" />
            </div> */}
            
            {/* 👇 CSS Wrapper: Always visible on mobile, hides on desktop when collapsed 👇 */}
            <div className={`flex flex-col items-center ${isDesktopCollapsed ? 'md:hidden' : ''}`}>
              <h2 className="text-xl font-serif text-neutral-900 font-bold tracking-tight">HeyColugo</h2>
              <p className="text-[9px] text-[#7C9A7B] tracking-widest uppercase font-bold mt-1">Study Natural</p>
            </div>
            {/* 👆 END CSS WRAPPER 👆 */}
          </div>
          </div>
          <button 
            className="md:hidden absolute top-5 right-4 text-neutral-400 hover:text-neutral-900 bg-white p-1.5 rounded-full shadow-sm border border-neutral-200"
            onClick={() => setIsMobileOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 space-y-1.5 hide-scroll">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            
            // 👇 3. DYNAMIC ACTIVE STATE
            const isActive = item.type === 'scroll' 
              ? location.hash === `#${item.id}` 
              : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                onClick={() => {
                  setIsMobileOpen(false);
                  
                  // 👇 4. SCROLL LOGIC
                  if (item.type === 'scroll') {
                    const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    if (isCurrentlyOnDashboard) {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.history.pushState(null, '', `#${item.id}`);
                      }
                    } else {
                      navigate(`/dashboard#${item.id}`);
                    }
                  } else {
                    navigate(`/${item.id}`);
                  }
                }}
                className={`
                  w-full flex items-center rounded-[16px] transition-all duration-300 group relative overflow-hidden
                  ${isActive 
                    ? 'bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] text-[#5B7B5B] font-bold shadow-sm border border-[#5B7B5B]/20' 
                    : 'text-neutral-500 hover:bg-white hover:text-neutral-900 border border-transparent hover:border-neutral-200/60 hover:shadow-sm'
                  }
                
                  ${isDesktopCollapsed 
                    ? 'flex-col justify-center gap-1.5 px-1 py-3' 
                    : 'flex-row justify-start gap-3 px-4 py-3.5'
                  }
                `}
              >
                <div className={`relative flex items-center justify-center ${isDesktopCollapsed ? '' : 'w-8 h-8'}`}>
                  <Icon className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                </div>
                
                <div className={`flex flex-col whitespace-nowrap transition-all duration-300 ${
                  isDesktopCollapsed ? 'w-full text-center' : 'w-48 text-left'
                }`}>
                
                  <span className={`transition-all duration-300 ${
                    isDesktopCollapsed 
                      ? 'text-[9px] leading-none font-bold tracking-wide' 
                      : 'text-sm font-semibold'
                  }`}>
                    {item.label}
                  </span>
                  
                
                  <div className={`transition-all duration-300 ${
                    isDesktopCollapsed ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100 mt-0.5'
                  }`}>
                    {item.subtitle && (
                      <span className="text-[10px] text-neutral-400 font-medium">{item.subtitle}</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav> */}

        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 space-y-1.5 hide-scroll">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            
            // 👇 3. DYNAMIC ACTIVE STATE
            const isActive = item.type === 'scroll' 
              ? location.hash === `#${item.id}` 
              : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                onClick={() => {
                  setIsMobileOpen(false);
                  
                  // 👇 4. SCROLL LOGIC
                  if (item.type === 'scroll') {
                    const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    if (isCurrentlyOnDashboard) {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.history.pushState(null, '', `#${item.id}`);
                      }
                    } else {
                      navigate(`/dashboard#${item.id}`);
                    }
                  } else {
                    navigate(`/${item.id}`);
                  }
                }}
                className={`
                  w-full flex items-center rounded-[16px] transition-all duration-300 group relative overflow-hidden
                  ${isActive 
                    ? 'bg-gradient-to-r from-[#F0F5F0] to-[#E2EBE2] text-[#5B7B5B] font-bold shadow-sm border border-[#5B7B5B]/20' 
                    : 'text-neutral-500 hover:bg-white hover:text-neutral-900 border border-transparent hover:border-neutral-200/60 hover:shadow-sm'
                  }
                  /* 👇 Always horizontal on mobile, conditionally vertical on desktop */
                  flex-row justify-start gap-3 px-4 py-1 md:py-3.5
                  ${isDesktopCollapsed ? 'md:flex-col md:justify-center md:gap-1.5 md:px-1 md:py-3' : ''}
                `}
              >
                <div className={`relative flex items-center justify-center w-8 h-8 ${isDesktopCollapsed ? 'md:w-auto md:h-auto' : ''}`}>
                  <Icon className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                </div>
                
                <div className={`flex flex-col whitespace-nowrap transition-all duration-300 w-48 text-left ${
                  isDesktopCollapsed ? 'md:w-full md:text-center' : ''
                }`}>
                  {/* 👇 Title logic: defaults to full text, shrinks only on desktop if collapsed */}
                  <span className={`transition-all duration-300 text-sm font-semibold ${
                    isDesktopCollapsed 
                      ? 'md:text-[9px] md:leading-none md:font-bold md:tracking-wide' 
                      : ''
                  }`}>
                    {item.label}
                  </span>
                  
                  {/* 👇 Subtitle logic: defaults to visible, hides only on desktop if collapsed */}
                  <div className={`transition-all duration-300 h-auto opacity-100 mt-0.5 overflow-hidden ${
                    isDesktopCollapsed ? 'md:h-0 md:opacity-0 md:mt-0' : ''
                  }`}>
                    {item.subtitle && (
                      <span className="text-[10px] text-neutral-400 font-medium">{item.subtitle}</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Motivational Sidebar Footer */}
        <div className={`p-4 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
          <div className="bg-white border border-mist-green/40 rounded-[20px] p-5 text-center relative overflow-hidden group shadow-sm">
            <img src="/assets/Caracters/MiniPlant.webp" alt="Motivational Plant" className="w-14 h-14 object-contain mx-auto mb-2 group-hover:scale-110 transition-transform duration-500" />
            <p className="text-[11px] text-neutral-600 font-medium leading-relaxed">Small steps every day lead to big growth.</p>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent pb-[70px] md:pb-0">
        
  {/* --- GLOBAL HEADER --- */}
        <header className="relative flex items-center justify-between px-4 sm:px-6 py-2 md:py-4 lg:px-8 bg-white/80 backdrop-blur-xl shrink-0 border-b mb-0 border-neutral-200/60 z-30 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          
          {/* 👇 FLOATING CENTER LOGO FOR MOBILE 👇 */}
          {/* <div className="md:hidden absolute left-1/2 -translate-x-1/2 -bottom-5 z-[60]">
            <div className="w-10 h-10 bg-[#FDFBF7] rounded-full border-b-[1px] border-[#5B7B5B] shadow-md flex items-center justify-center p-0.5">
              <img 
                src="/assets/Logos/HeyColugoLogo.webp" 
                alt="HeyColugo" 
                className="w-full h-full object-contain rounded-full" 
              />
            </div>
            
          </div> */}
          {/* 👆 END FLOATING CENTER LOGO 👆 */}

          <div className="flex items-center gap-3 sm:gap-4">
            {/* <button className="md:hidden p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600 hover:text-neutral-900" onClick={() => setIsMobileOpen(true)}>
              <Menu className="w-5 h-5" />
            </button> */}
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
                Hi, {user?.fullName?.split(' ')[0] || "User"}! <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-[#5B7B5B] hidden sm:block animate-pulse" />
              </h1>
              <p className="text-[10px] sm:text-xs text-neutral-500 hidden md:block mt-0.5 font-medium">
                Every test is a step forward. Your journey matters.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <div className="hidden lg:flex items-center gap-2   px-4 py-2 rounded-full  text-xs text-[#5B7B5B] font-bold tracking-wide">
              <Calendar className="w-3.5 h-3.5" /> {formattedDate}
            </div>

            {/* --- NOTIFICATION BELL --- */}
            <div className="relative">
              <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-1 md:p-2.5 bg-white rounded-[14px] shadow-sm border border-neutral-200 text-neutral-600 hover:border-[#5B7B5B] hover:text-[#5B7B5B] transition-all focus:outline-none">
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-sm">{unreadCount}</span>}
              </button>

              {isNotifOpen && (
                <div className="fixed top-16 left-4 right-4 sm:absolute sm:top-full sm:left-auto sm:right-0 sm:mt-3 sm:w-80 md:w-96 bg-white border border-neutral-200 rounded-[24px] shadow-2xl z-[100] overflow-hidden animate-in fade-in sm:slide-in-from-top-4 zoom-in-95">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 bg-[#FDFBF7]">
                    <h3 className="font-serif font-bold text-neutral-900 text-sm sm:text-base">Notifications <span className="text-[10px] sm:text-xs text-neutral-500 font-medium ml-1">({unreadCount} unread)</span></h3>
                    {unreadCount > 0 && <button onClick={markAllAsRead} className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] hover:text-[#4A644A] transition-colors">Mark Read</button>}
                  </div>

                  <div className="max-h-[50vh] sm:max-h-[350px] overflow-y-auto hide-scroll flex flex-col">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => {
                        const ui = getNotificationUI(notif.type);
                        const Icon = ui.icon;
                        return (
                          <div key={notif._id} onClick={() => handleNotificationClick(notif)} className={`flex items-start gap-3 sm:gap-4 p-4 border-b border-neutral-50 transition-colors cursor-pointer group ${!notif.isRead ? `${ui.bg}/40 hover:bg-neutral-50` : 'hover:bg-neutral-50 opacity-70'}`}>
                            <div className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 ${ui.bg} border ${ui.border} rounded-[12px] sm:rounded-2xl flex items-center justify-center ${ui.color} group-hover:scale-110 transition-transform`}><Icon className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                            <div className="flex-1">
                              <h4 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">{notif.title}</h4>
                              <p className="text-[10px] sm:text-xs text-neutral-500 mt-1 leading-relaxed line-clamp-2">{notif.message}</p>
                              <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400 mt-2 block">{getTimeAgo(notif.createdAt)}</span>
                            </div>
                            {!notif.isRead && <div className={`w-2 h-2 rounded-full ${ui.color.replace('text-', 'bg-')} mt-1.5 shrink-0`}></div>}
                          </div>
                        );
                      })
                    ) : <div className="p-8 text-center flex flex-col items-center justify-center"><Bell className="w-8 h-8 text-neutral-300 mb-3" /><span className="text-xs text-neutral-500 font-medium">You're all caught up!</span></div>}
                  </div>
                  <div className="p-3 bg-neutral-50 border-t border-neutral-100 text-center"><button onClick={() => setIsNotifOpen(false)} className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-[#5B7B5B] transition-colors">Close</button></div>
                </div>
              )}
            </div>

            <div className="relative">
               <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-0 md:gap-2 p-1 md:p-1.5 sm:pr-3 bg-white rounded-full shadow-sm border border-neutral-200 hover:border-[#5B7B5B]/50 transition-all focus:outline-none">
                 <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#7C9A7B] to-[#5B7B5B] flex items-center justify-center text-white font-bold text-xs shadow-inner uppercase">{user?.fullName ? user.fullName.charAt(0) : "O"}</div>
                <ChevronDown className={`hidden md:block w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180 text-[#5B7B5B]' : ''}`} />
               </button>

               {isProfileOpen && (
                 <div className="absolute right-0 mt-2 w-40 bg-white border border-mist-green/40 rounded-2xl shadow-lg z-[100] py-2 animate-in fade-in slide-in-from-top-2">
                   <button onClick={() => { navigate('/MyProfile'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">My Profile</button>
                   <div className="w-full h-px bg-neutral-100 my-1"></div>

                                        {/* <button onClick={() => { navigate('/parent/dashboard'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Parent Dash</button> */}
                   {/* <div className="w-full h-px bg-neutral-100 my-1"></div> */}
                                 {/* <button onClick={() => { navigate('/teacher/dashboard'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Teacher Dash</button> */}
                   {/* <div className="w-full h-px bg-neutral-100 my-1"></div> */}
                     <button onClick={() => { navigate('/PrivacyPolicy'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Privacy Policy</button>
                   <div className="w-full h-px bg-neutral-100 my-1"></div>
                    <button onClick={() => { navigate('/TermsOfService'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Terms Service</button>
                   <div className="w-full h-px bg-neutral-100 my-1"></div>
                     <button onClick={() => { navigate('/DataDeletion'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Data Deletion</button>
                   <div className="w-full h-px bg-neutral-100 my-1"></div>
                  <button onClick={() => { appLogout(); localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login', { replace: true }); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">Logout</button>
                 </div>
               )}
            </div>
               <button className="md:hidden p-1 md:p-2 bg-white rounded-[12px] shadow-sm border border-neutral-200 text-neutral-600 hover:text-neutral-900" onClick={() => setIsMobileOpen(true)}>
              <Menu className="w-4 h-4" />
            </button>

          </div>
        </header>

        {/* --- PAGE INJECTION POINT --- */}
        <Outlet />

      </main>

  {/* --- MOBILE BOTTOM NAVIGATION (GLASS DOCK) --- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/90 backdrop-blur-xl border-t border-neutral-200/60 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
        
        {/* CHANGED: Used justify-around, max-w-[420px], and mx-auto to perfectly distribute icons on both narrow (iPhone SE) and wide (Pro Max) phones */}
        <div className="flex items-center justify-around w-full max-w-[420px] mx-auto px-1 py-1.5">
          {BNAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.type === 'scroll' 
              ? location.hash === `#${item.id}` 
              : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

            return (
              <button
                key={`dock-${item.id}`}
                onClick={() => {
                  if (item.type === 'scroll') {
                    const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    if (isCurrentlyOnDashboard) {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.history.pushState(null, '', `#${item.id}`);
                      }
                    } else {
                      navigate(`/dashboard#${item.id}`);
                    }
                  } else {
                    navigate(`/${item.id}`);
                  }
                }}
                // CHANGED: Added flex-1 and removed fixed min-w-[64px] so buttons share space equally without overlapping
                className={`flex-1 flex flex-col items-center justify-center py-1 px-0.5 rounded-[16px] transition-all duration-300 tap-highlight-transparent ${
                  isActive ? 'text-[#5B7B5B]' : 'text-neutral-400 hover:text-neutral-900'
                }`}
              >
                <div className={`p-1.5 sm:p-2 rounded-xl mb-1 transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-[#F0F5F0] to-[#E2EBE2] shadow-inner border border-[#5B7B5B]/20 scale-110' : 'bg-transparent'}`}>
                  <Icon className={`w-[18px] h-[18px] sm:w-5 sm:h-5 ${isActive ? 'fill-[#5B7B5B]/10' : ''}`} />
                </div>
                {/* CHANGED: Added truncate and w-full to prevent long text from breaking onto a second line and ruining the layout */}
                <span className={`text-[9px] sm:text-[10px] w-full text-center truncate px-0.5 transition-all duration-300 ${isActive ? 'font-black tracking-wide' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}