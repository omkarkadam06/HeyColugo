import React, { useState } from 'react';
import { 
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown, 
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight,
} from 'lucide-react';

// --- SIDEBAR NAVIGATION DATA ---
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, active: true },
  { id: 'tests', label: 'Tests', icon: FileText, subtitle: 'Topic / Chapter / Full' },
  { id: 'journey', label: 'My Journey', icon: Map },
  { id: 'tree', label: 'Growth Tree', icon: Sprout },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'wellbeing', label: 'Wellbeing', icon: Heart },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Dashboard() {
  // States for sidebar responsiveness
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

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
          fixed md:relative z-50 h-full bg-[#FAF8F3] border-r border-mist-green/40 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]
          transition-all duration-400 ease-in-out flex flex-col
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${isDesktopCollapsed ? 'md:w-24' : 'md:w-72'}
          w-72
        `}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-between p-6 mb-4">
          <div className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${isDesktopCollapsed ? 'scale-75' : 'scale-100'}`}>
            <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-full flex items-center justify-center mb-2 shadow-sm border border-mist-green/50">
              <Sprout className="w-7 h-7" />
            </div>
            {!isDesktopCollapsed && (
              <>
                <h2 className="text-2xl font-serif text-primary font-semibold">HeyColugo</h2>
                <p className="text-[10px] text-neutral/60 tracking-wider uppercase font-semibold mt-1">Study the natural way</p>
              </>
            )}
          </div>
          
          {/* Mobile Close Button */}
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
            return (
              <button
                key={item.id}
                title={isDesktopCollapsed ? item.label : ""}
                className={`
                  w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative
                  ${item.active 
                    ? 'bg-mist-green/30 text-primary font-semibold shadow-sm' 
                    : 'text-neutral/70 hover:bg-mist-green/15 hover:text-primary'
                  }
                  ${isDesktopCollapsed ? 'justify-center' : 'justify-start'}
                `}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${item.active ? 'scale-110' : 'group-hover:scale-110'}`} />
                
                {/* Text smoothly hides when collapsed */}
                <div className={`flex flex-col text-left whitespace-nowrap transition-all duration-300 overflow-hidden ${
                  isDesktopCollapsed ? 'w-0 opacity-0' : 'w-48 opacity-100'
                }`}>
                  <span className="text-sm md:text-base">{item.label}</span>
                  {item.subtitle && (
                    <span className="text-[10px] text-neutral/50 font-normal mt-0.5">{item.subtitle}</span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom Motivational Card (Hides when collapsed) */}
        <div className={`p-6 transition-all duration-300 ${isDesktopCollapsed ? 'opacity-0 h-0 p-0 overflow-hidden' : 'opacity-100 h-auto'}`}>
          <div className="bg-[#F5F2EA] border border-mist-green/50 rounded-3xl p-6 text-center relative overflow-hidden group">
            <Sprout className="w-8 h-8 text-primary/40 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-sm text-neutral-800 font-medium leading-relaxed">
              Small steps every day lead to big growth.
            </p>
            <Heart className="w-4 h-4 text-neutral/40 mx-auto mt-4" />
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">
        
        {/* Header */}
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
              <h1 className="text-2xl lg:text-3xl font-serif text-neutral-900 flex items-center gap-2">
                Hi, Omkar! <Sprout className="w-5 h-5 lg:w-6 lg:h-6 text-success" />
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

        {/* Dashboard Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-24 lg:px-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Top Row: Mood & Upcoming Tests */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Mood Tracker */}
              <div className="lg:col-span-4 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-2">How are you feeling today?</h3>
                  <p className="text-sm text-neutral/60 mb-6">Your mood helps us personalize your learning experience.</p>
                  
                  <div className="flex justify-between items-center mb-8">
                    {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
                      const icons = [Smile, Smile, Meh, Frown, Frown];
                      const Icon = icons[i];
                      const colors = ['text-green-500', 'text-lime-500', 'text-yellow-500', 'text-orange-400', 'text-red-400'];
                      return (
                        <div key={mood} className="flex flex-col items-center gap-2 cursor-pointer group">
                          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full bg-base-200 flex items-center justify-center group-hover:bg-mist-green/30 transition-colors`}>
                             <Icon className={`w-6 h-6 md:w-7 md:h-7 ${colors[i]}`} />
                          </div>
                          <span className="text-[10px] md:text-xs font-medium text-neutral/60">{mood}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button className="w-full bg-primary/90 text-white py-3.5 rounded-full font-medium hover:bg-primary transition-colors shadow-sm">
                  Check-in Now
                </button>
              </div>

              {/* Upcoming Tests */}
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-serif text-neutral-900">Upcoming Tests</h3>
                  <button className="text-sm font-medium text-neutral/50 hover:text-primary">View All</button>
                </div>
                
                <div className="space-y-4">
                  {/* Test Item 1 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-mist-green/30 hover:shadow-md transition-shadow gap-4 bg-[#FAF8F3]/50">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-mist-green/40 flex items-center justify-center text-primary">
                         <Sprout className="w-6 h-6" />
                       </div>
                       <div>
                         <h4 className="font-semibold text-neutral-900 text-sm md:text-base">Biology - Chapter 5</h4>
                         <p className="text-xs text-neutral/60 mt-0.5">Cell: Structure & Functions</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-orange-500 bg-orange-50 px-2.5 py-1 rounded-md"><BarChart2 className="w-3.5 h-3.5"/> Medium</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-neutral/60"><Calendar className="w-3.5 h-3.5"/> Today</span>
                      <button className="bg-primary/90 text-white px-5 py-2 rounded-full text-xs font-medium hover:bg-primary transition-colors">Start Test</button>
                    </div>
                  </div>
                  
                  {/* Test Item 2 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-mist-green/30 hover:shadow-md transition-shadow gap-4 bg-[#FAF8F3]/50">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-mist-green/40 flex items-center justify-center text-orange-500">
                         <Calculator className="w-6 h-6" />
                       </div>
                       <div>
                         <h4 className="font-semibold text-neutral-900 text-sm md:text-base">Algebra - Quadratic Equations</h4>
                         <p className="text-xs text-neutral/60 mt-0.5">Practice Test</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-500 bg-red-50 px-2.5 py-1 rounded-md"><BarChart2 className="w-3.5 h-3.5"/> Hard</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-neutral/60"><Calendar className="w-3.5 h-3.5"/> Tomorrow</span>
                      <button className="bg-primary/90 text-white px-5 py-2 rounded-full text-xs font-medium hover:bg-primary transition-colors">Start Test</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Row: Growth Tree & Rhythm */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Growth Tree */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm relative overflow-hidden flex flex-col">
                <h3 className="text-lg font-serif text-neutral-900 mb-1 flex items-center gap-2">Your Growth Tree <Sprout className="w-4 h-4 text-success" /></h3>
                <p className="text-sm text-neutral/60 mb-6">Every test helps your tree grow.</p>
                
                <div className="flex-1 min-h-[250px] relative flex items-end justify-center pb-12">
                   {/* Placeholder for the big tree image */}
                   <img src="/src/assets/Caracters/plant1.png" alt="Growth Tree" className="w-48 h-48 md:w-64 md:h-64 object-contain animate-float drop-shadow-xl z-10" />
                   
                   {/* Tree ground/shadow effect */}
                   <div className="absolute bottom-6 w-3/4 h-12 bg-green-900/10 rounded-[100%] blur-xl"></div>
                </div>
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                  <button className="bg-white border-2 border-mist-green/50 text-neutral-800 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-mist-green/10 transition-colors shadow-sm whitespace-nowrap">
                    Explore Your Tree
                  </button>
                </div>
              </div>

              {/* Learning Rhythm */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Your Learning Rhythm</h3>
                  <p className="text-sm text-neutral/60 mb-8">Understand your learning pattern.</p>
                  
                  {/* Chart Placeholder */}
                  <div className="w-full h-32 mb-8 relative">
                     <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                        <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7E9B7E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient)" opacity="0.3" />
                        <defs>
                          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7E9B7E" />
                            <stop offset="100%" stopColor="#7E9B7E" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Data points */}
                        <circle cx="100" cy="50" r="5" fill="#fff" stroke="#7E9B7E" strokeWidth="3" />
                        <circle cx="200" cy="60" r="5" fill="#fff" stroke="#7E9B7E" strokeWidth="3" />
                        <circle cx="300" cy="20" r="5" fill="#fff" stroke="#7E9B7E" strokeWidth="3" />
                     </svg>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-mist-green/30 pt-6">
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs text-neutral/50 uppercase tracking-wider font-semibold mb-1">Best Focus Time</p>
                    <p className="font-serif text-neutral-900 font-medium">Evenings</p>
                  </div>
                  <div className="text-center border-l border-r border-mist-green/30">
                    <p className="text-[10px] md:text-xs text-neutral/50 uppercase tracking-wider font-semibold mb-1">Preferred Test</p>
                    <p className="font-serif text-neutral-900 font-medium">Short</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs text-neutral/50 uppercase tracking-wider font-semibold mb-1">Focus Streak</p>
                    <p className="font-serif text-neutral-900 font-medium">4 Days</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>

    </div>
  );
}

// Needed for a quick icon fix inside the component since we didn't import Calculator globally
function Calculator(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16.01" y1="14" y2="14"/><line x1="16" x2="16.01" y1="18" y2="18"/><line x1="16" x2="16.01" y1="10" y2="10"/><line x1="12" x2="12.01" y1="14" y2="14"/><line x1="12" x2="12.01" y1="18" y2="18"/><line x1="12" x2="12.01" y1="10" y2="10"/><line x1="8" x2="8.01" y1="14" y2="14"/><line x1="8" x2="8.01" y1="18" y2="18"/><line x1="8" x2="8.01" y1="10" y2="10"/>
    </svg>
  );
}