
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
//   { id: 'profile', label: 'Profile', icon: User, type: 'route' },
//   { id: 'settings', label: 'Settings', icon: Settings, type: 'route' },
// ];

// export default function UserLayout() {
//   const token = localStorage.getItem('token');
//   const rawUser = localStorage.getItem("user");

//   if (!token || !rawUser) {
//     return <Navigate to="/login" replace />;
//   }

//   const [user, setUser] = useState(() => JSON.parse(rawUser));
//   const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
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
//               <img src="/src/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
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

//         <nav className="flex-1 overflow-y-auto overflow-x-hidden px-4 space-y-1 scrollbar-hide">
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
            
//             // 👇 3. DYNAMIC ACTIVE STATE: Checks path for routes, and checks hash for scroll sections
//             const isActive = item.type === 'scroll' 
//               ? location.hash === `#${item.id}` 
//               : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

//             return (
//               <button
//                 key={item.id}
//                 title={isDesktopCollapsed ? item.label : ""}
//                 onClick={() => {
//                   setIsMobileOpen(false);
                  
//                   // 👇 4. NEW SCROLL LOGIC
//                   if (item.type === 'scroll') {
//                     // Check if we are already on the dashboard page
//                     const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    
//                     if (isCurrentlyOnDashboard) {
//                       // Just scroll down
//                       const element = document.getElementById(item.id);
//                       if (element) {
//                         element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                         // Update URL hash manually so the active state highlights
//                         window.history.pushState(null, '', `#${item.id}`);
//                       }
//                     } else {
//                       // Navigate back to dashboard with the hash attached
//                       navigate(`/dashboard#${item.id}`);
//                     }
//                   } else {
//                     // Standard Route Navigation
//                     navigate(`/${item.id}`);
//                   }
//                 }}
//                 className={`
//                   w-full flex items-center gap-0 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative
//                   ${isActive 
//                     ? 'bg-mist-green/30 text-primary font-semibold shadow-sm' 
//                     : 'text-neutral/70 hover:bg-mist-green/15 hover:text-primary'
//                   }
//                   ${isDesktopCollapsed ? 'justify-center' : 'justify-start'}
//                 `}
//               >
//                 <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
//                 <div className={`flex flex-col text-left whitespace-nowrap pl-0 transition-all duration-300 overflow-hidden ${
//                   isDesktopCollapsed ? 'w-0 opacity-0' : 'w-48 opacity-100'
//                 }`}>
//                   <span className="text-sm md:text-base pl-3">{item.label}</span>
//                   {item.subtitle && (
//                     <span className="text-[10px] text-neutral/50 font-normal mt-0.5 pl-3">{item.subtitle}</span>
//                   )}
//                 </div>
//               </button>
//             );
//           })}
//         </nav>

//         <div className={`p-6 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
//           <div className="bg-[#F5F2EA] border border-mist-green/50 rounded-3xl p-6 text-center relative overflow-hidden group">
//             <img src="/src/assets/Caracters/MiniPlant.webp" alt="Motivational Plant" className="w-16 h-16 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform opacity-70" />
//             <p className="text-sm text-neutral-800 font-medium leading-relaxed">Small steps every day lead to big growth.</p>
//             <Heart className="w-4 h-4 text-neutral/40 mx-auto mt-4" />
//           </div>
//         </div>
//       </aside>

//       {/* --- MAIN CONTENT AREA --- */}
//       <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent">
        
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
//                   <button onClick={() => { navigate('/profile'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">My Profile</button>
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
//     </div>
//   );
// }








//NEW UI MOBILE FRIENDLY  *************************************8



import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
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

export default function UserLayout() {
  const token = localStorage.getItem('token');
  const rawUser = localStorage.getItem("user");

  if (!token || !rawUser) {
    return <Navigate to="/login" replace />;
  }

  const [user, setUser] = useState(() => JSON.parse(rawUser));
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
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

  // 👇 2. ADDED THIS USEEFFECT: Handles scrolling when navigating from another page (e.g., Profile -> Dashboard#insights)
  useEffect(() => {
    if (location.hash) {
      // Small timeout ensures the Dashboard component has fully rendered before we try to scroll
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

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
    alert(`${notif.title}\n\n${notif.message}`);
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
      
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside 
        className={`
          fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.16)]
          transition-all duration-400 ease-in-out flex flex-col
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${isDesktopCollapsed ? 'md:w-24' : 'md:w-72'}
          w-72 shrink-0
        `}
      >
        <div className="flex items-center justify-between p-6 mb-4">
          <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-75' : 'scale-100'}`}>
            <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
              <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
            </div>
            {!isDesktopCollapsed && (
              <>
                <h2 className="text-2xl font-serif text-primary font-semibold">HeyColugo</h2>
                <p className="text-[10px] text-neutral/60 tracking-wider uppercase font-semibold mt-1">Study the natural way</p>
              </>
            )}
          </div>
          <button 
            className="md:hidden absolute top-6 right-4 text-neutral/60 hover:text-primary"
            onClick={() => setIsMobileOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-4 space-y-1 scrollbar-hide">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            
            // 👇 3. DYNAMIC ACTIVE STATE: Checks path for routes, and checks hash for scroll sections
            const isActive = item.type === 'scroll' 
              ? location.hash === `#${item.id}` 
              : location.pathname.includes(item.id) || (item.id === 'dashboard' && location.pathname === '/');

            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                onClick={() => {
                  setIsMobileOpen(false);
                  
                  // 👇 4. NEW SCROLL LOGIC
                  if (item.type === 'scroll') {
                    // Check if we are already on the dashboard page
                    const isCurrentlyOnDashboard = location.pathname === '/dashboard' || location.pathname === '/';
                    
                    if (isCurrentlyOnDashboard) {
                      // Just scroll down
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        // Update URL hash manually so the active state highlights
                        window.history.pushState(null, '', `#${item.id}`);
                      }
                    } else {
                      // Navigate back to dashboard with the hash attached
                      navigate(`/dashboard#${item.id}`);
                    }
                  } else {
                    // Standard Route Navigation
                    navigate(`/${item.id}`);
                  }
                }}
                className={`
                  w-full flex items-center gap-0 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-mist-green/30 text-primary font-semibold shadow-sm' 
                    : 'text-neutral/70 hover:bg-mist-green/15 hover:text-primary'
                  }
                  ${isDesktopCollapsed ? 'justify-center' : 'justify-start'}
                `}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <div className={`flex flex-col text-left whitespace-nowrap pl-0 transition-all duration-300 overflow-hidden ${
                  isDesktopCollapsed ? 'w-0 opacity-0' : 'w-48 opacity-100'
                }`}>
                  <span className="text-sm md:text-base pl-3">{item.label}</span>
                  {item.subtitle && (
                    <span className="text-[10px] text-neutral/50 font-normal mt-0.5 pl-3">{item.subtitle}</span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        <div className={`p-6 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
          <div className="bg-[#F5F2EA] border border-mist-green/50 rounded-3xl p-6 text-center relative overflow-hidden group">
            <img src="/assets/Caracters/MiniPlant.webp" alt="Motivational Plant" className="w-16 h-16 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform opacity-70" />
            <p className="text-sm text-neutral-800 font-medium leading-relaxed">Small steps every day lead to big growth.</p>
            <Heart className="w-4 h-4 text-neutral/40 mx-auto mt-4" />
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      {/* Added pb-[76px] md:pb-0 so bottom nav doesn't cover content on mobile */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent pb-[76px] md:pb-0">
        
        {/* --- GLOBAL HEADER --- */}
        <header className="flex items-center justify-between px-6 py-6 lg:px-10 bg-transparent shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral" onClick={() => setIsMobileOpen(true)}><Menu className="w-5 h-5" /></button>
            <button className="hidden md:flex p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral hover:bg-mist-green/10 transition-colors" onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}><Menu className="w-5 h-5" /></button>
            
            <div>
              <h1 className="text-xl lg:text-2xl font-serif text-neutral-900 flex items-center gap-2">
                Hi,  {user?.fullName?.split(' ')[0] || "User"}!<Leaf className="w-5 h-5 lg:w-6 lg:h-6 hidden lg:block text-success" />
              </h1>
              <p className="text-sm text-neutral/60 hidden sm:block mt-1">
                Every test is a step forward. You're on your learning journey, and that matters.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-5">
            <div className="hidden lg:flex items-center gap-2 bg-white border border-mist-green/40 px-4 py-2 rounded-full shadow-sm text-sm text-neutral/80 font-medium">
              <Calendar className="w-4 h-4 text-primary" /> {formattedDate}
            </div>

            {/* --- NOTIFICATION BELL --- */}
            <div className="relative">
              <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2.5 bg-white rounded-full shadow-sm border border-mist-green/40 text-neutral-600 hover:text-[#5B7B5B] transition-colors focus:outline-none">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-400 text-white text-[9px] font-bold flex items-center justify-center rounded-full border border-white shadow-sm">{unreadCount}</span>}
              </button>

              {isNotifOpen && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90vw] sm:absolute sm:top-full sm:left-auto sm:-translate-x-0 sm:right-0 sm:mt-2 sm:w-96 bg-white border border-mist-green/40 rounded-3xl shadow-2xl z-[100] overflow-hidden animate-in fade-in sm:slide-in-from-top-2 zoom-in-95 sm:zoom-in-100">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 bg-neutral-50/50">
                    <h3 className="font-bold text-neutral-900">Notifications <span className="text-xs text-neutral-500 font-normal ml-1">({unreadCount} unread)</span></h3>
                    {unreadCount > 0 && <button onClick={markAllAsRead} className="text-[10px] font-bold uppercase tracking-wider text-[#5B7B5B] hover:text-[#4A644A] transition-colors">Mark all as read</button>}
                  </div>

                  <div className="max-h-[60vh] sm:max-h-[350px] overflow-y-auto scrollbar-hide flex flex-col">
                    {notifications.length > 0 ? (
                      notifications.map((notif) => {
                        const ui = getNotificationUI(notif.type);
                        const Icon = ui.icon;
                        return (
                          <div key={notif._id} onClick={() => handleNotificationClick(notif)} className={`flex items-start gap-4 p-4 border-b border-neutral-50 transition-colors cursor-pointer group ${!notif.isRead ? `${ui.bg}/40 hover:bg-neutral-50` : 'hover:bg-neutral-50 opacity-70'}`}>
                            <div className={`w-10 h-10 shrink-0 ${ui.bg} border ${ui.border} rounded-full flex items-center justify-center ${ui.color} group-hover:scale-110 transition-transform`}><Icon className="w-5 h-5" /></div>
                            <div className="flex-1">
                              <h4 className="text-sm font-bold text-neutral-900">{notif.title}</h4>
                              <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{notif.message}</p>
                              <span className="text-[10px] font-bold text-neutral-400 mt-2 block">{getTimeAgo(notif.createdAt)}</span>
                            </div>
                            {!notif.isRead && <div className={`w-2 h-2 rounded-full ${ui.color.replace('text-', 'bg-')} mt-1.5 shrink-0`}></div>}
                          </div>
                        );
                      })
                    ) : <div className="p-8 text-center text-sm text-neutral-500 font-medium">You're all caught up!</div>}
                  </div>
                  <div className="p-3 bg-neutral-50 border-t border-neutral-100 text-center"><button onClick={() => setIsNotifOpen(false)} className="text-xs font-bold text-neutral-500 hover:text-[#5B7B5B] transition-colors">View all notifications</button></div>
                </div>
              )}
            </div>

            {/* --- PROFILE DROPDOWN --- */}
            <div className="relative">
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2 p-1.5 pr-3 bg-white rounded-full shadow-sm border border-mist-green/40 hover:bg-mist-green/10 transition-colors">
                <div className="w-8 h-8 rounded-full bg-mist-green/50 flex items-center justify-center text-primary font-bold uppercase">{user?.fullName ? user.fullName.charAt(0) : "O"}</div>
                <ChevronDown className={`w-4 h-4 text-neutral-600 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-mist-green/40 rounded-2xl shadow-lg z-50 py-2 animate-in fade-in slide-in-from-top-2">
                  <button onClick={() => { navigate('/MyProfile'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">My Profile</button>
                  <div className="w-full h-px bg-neutral-100 my-1"></div>
                    <button onClick={() => { navigate('/PrivacyPolicy'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Privacy Policy</button>
                  <div className="w-full h-px bg-neutral-100 my-1"></div>
                    <button onClick={() => { navigate('/TermsOfService'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Terms Service</button>
                  <div className="w-full h-px bg-neutral-100 my-1"></div>
                     <button onClick={() => { navigate('/DataDeletion'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-mist-green/10 transition-colors">Data Deletion</button>
                  <div className="w-full h-px bg-neutral-100 my-1"></div>
                  <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login', { replace: true }); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">Logout</button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* --- PAGE INJECTION POINT --- */}
        <Outlet />

      </main>

      {/* --- MOBILE BOTTOM NAVIGATION (DOCK) --- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-mist-green/40 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] pb-1">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide px-2 py-1.5">
          {NAV_ITEMS.map((item) => {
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
                className={`flex flex-col items-center justify-center shrink-0 min-w-[4.5rem] py-1.5 px-1 rounded-xl transition-all duration-200 ${
                  isActive ? 'text-primary' : 'text-neutral/50 hover:text-primary hover:bg-mist-green/10'
                }`}
              >
                <div className={`p-1.5 rounded-lg mb-1 transition-colors ${isActive ? 'bg-mist-green/20' : 'bg-transparent'}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                </div>
                <span className={`text-[9px] font-medium whitespace-nowrap ${isActive ? 'font-bold' : ''}`}>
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