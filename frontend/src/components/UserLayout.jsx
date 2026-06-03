import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
  Trophy, User, Settings, X, Menu, Calendar, Bell, ChevronDown, Leaf 
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tests', label: 'Tests', icon: FileText, subtitle: 'Topic / Chapter / Full' },
  { id: 'journey', label: 'My Journey', icon: Map },
  { id: 'tree', label: 'Growth Tree', icon: Sprout },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'wellbeing', label: 'Wellbeing', icon: Heart },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function UserLayout() {
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
      
      {/* --- MOBILE OVERLAY --- */}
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
        {/* Logo Area */}
        <div className="flex items-center justify-between p-6 mb-4">
          <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-75' : 'scale-100'}`}>
            <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
              <img 
                src="/src/assets/Logos/HeyColugoLogo.png" 
                alt="HeyColugo Logo" 
                className="w-full h-full object-contain rounded-full drop-shadow-sm"
              />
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

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-4 space-y-1 scrollbar-hide">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.includes(item.id);
            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                onClick={() => {
                  navigate(`/${item.id}`);
                  setIsMobileOpen(false);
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
                <div className={`flex flex-col text-left whitespace-nowrap pl-0  transition-all duration-300 overflow-hidden ${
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

        {/* Bottom Motivational Card */}
        <div className={`p-6 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
          <div className="bg-[#F5F2EA] border border-mist-green/50 rounded-3xl p-6 text-center relative overflow-hidden group">
            {/* <Sprout className="w-8 h-8 text-primary/40 mx-auto mb-3 group-hover:scale-110 transition-transform" /> */}
            <img 
  src="/src/assets/Caracters/MiniPlant.png" 
  alt="Motivational Plant" 
  className="w-16 h-16 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform opacity-70" 
/>
            <p className="text-sm text-neutral-800 font-medium leading-relaxed">
              Small steps every day lead to big growth.
            </p>
            <Heart className="w-4 h-4 text-neutral/40 mx-auto mt-4" />
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300 bg-transparent">
        
        {/* --- GLOBAL HEADER --- */}
        <header className="flex items-center justify-between px-6 py-6 lg:px-10 bg-transparent shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <button 
              className="hidden md:flex p-2 bg-white rounded-xl shadow-sm border border-mist-green/30 text-neutral hover:bg-mist-green/10 transition-colors"
              onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div>
              <h1 className="text-xl lg:text-2xl font-serif text-neutral-900 flex items-center gap-2">
                Hi, Omkar! <Leaf className="w-5 h-5 lg:w-6 lg:h-6 text-success" />
              </h1>
              <p className="text-sm text-neutral/60 hidden sm:block mt-1">
                Every test is a step forward. You're on your learning journey, and that matters.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-5">
            <div className="hidden lg:flex items-center gap-2 bg-white border border-mist-green/40 px-4 py-2 rounded-full shadow-sm text-sm text-neutral/80 font-medium">
              <Calendar className="w-4 h-4 text-primary" /> May 24, 2026
            </div>
            <button className="relative p-2.5 bg-white rounded-full shadow-sm border border-mist-green/40 text-neutral hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center gap-2 p-1.5 pr-3 bg-white rounded-full shadow-sm border border-mist-green/40 hover:bg-mist-green/10 transition-colors">
              <div className="w-8 h-8 rounded-full bg-mist-green/50 flex items-center justify-center text-primary font-bold">O</div>
              <ChevronDown className="w-4 h-4 text-neutral/60" />
            </button>
          </div>
        </header>

        {/* --- PAGE INJECTION POINT --- */}
        {/* Whatever page you are on (Dashboard, Journey, etc.) will render exactly here */}
        <Outlet />

      </main>
    </div>
  );
}