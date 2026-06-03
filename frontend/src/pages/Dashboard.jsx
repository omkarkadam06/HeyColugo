import React, { useState } from 'react';
import { 
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown, 
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight,
  TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf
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

        {/* Bottom Motivational Card */}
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

        {/* Dashboard Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-24 lg:px-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Top Row: Mood & Upcoming Tests */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Mood Tracker */}
              <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-2">How are you feeling today?</h3>
                  <p className="text-sm text-neutral/60 mb-6">Your mood helps us personalize your learning experience.</p>
                  
                  <div className="flex justify-between items-center mb-8">
                    {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
                      const icons = [Smile, Smile, Meh, Frown, Frown];
                      const Icon = icons[i];
                      const colors = ['text-green-600', 'text-lime-600', 'text-yellow-500', 'text-orange-400', 'text-red-400'];
                      const bgColors = ['bg-green-50', 'bg-lime-50', 'bg-yellow-50', 'bg-orange-50', 'bg-red-50'];
                      return (
                        <div key={mood} className="flex flex-col items-center gap-2 cursor-pointer group">
                          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${bgColors[i]} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                             <Icon className={`w-6 h-6 md:w-7 md:h-7 ${colors[i]}`} />
                          </div>
                          <span className="text-[10px] md:text-xs font-medium text-neutral/60">{mood}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button className="w-full bg-[#7C9A7B] text-white py-3.5 rounded-2xl font-medium hover:bg-[#6A8569] transition-colors shadow-sm">
                  Check-in Now
                </button>
              </div>

              {/* Upcoming Tests */}
              <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-serif text-neutral-900">Upcoming Tests</h3>
                  <button className="text-sm font-medium text-neutral/50 hover:text-primary">View All</button>
                </div>
                
                <div className="space-y-4">
                  {/* Test Item 1 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-mist-green/30 hover:border-mist-green/60 transition-colors gap-4 bg-[#FDFBF7]">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-[#F2F5F2] rounded-xl flex items-center justify-center text-[#7C9A7B]">
                         <Sprout className="w-6 h-6" />
                       </div>
                       <div>
                         <h4 className="font-semibold text-neutral-900 text-sm md:text-base">Biology - Chapter 5</h4>
                         <p className="text-xs text-neutral/60 mt-0.5">Cell: Structure & Functions</p>
                       </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600"><BarChart2 className="w-4 h-4"/> Medium</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-neutral/60"><Calendar className="w-4 h-4"/> Today</span>
                      <button className="bg-[#7C9A7B] text-white px-5 py-2 rounded-xl text-xs font-medium hover:bg-[#6A8569] transition-colors">Start Test</button>
                    </div>
                  </div>
                  
                  {/* Test Item 2 */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-mist-green/30 hover:border-mist-green/60 transition-colors gap-4 bg-[#FDFBF7]">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-[#FFF4ED] rounded-xl flex items-center justify-center text-orange-500">
                         <Calculator className="w-6 h-6" />
                       </div>
                       <div>
                         <h4 className="font-semibold text-neutral-900 text-sm md:text-base">Algebra - Quadratic Equations</h4>
                         <p className="text-xs text-neutral/60 mt-0.5">Practice Test</p>
                       </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-500"><BarChart2 className="w-4 h-4"/> Hard</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-neutral/60"><Calendar className="w-4 h-4"/> Tomorrow</span>
                      <button className="bg-[#7C9A7B] text-white px-5 py-2 rounded-xl text-xs font-medium hover:bg-[#6A8569] transition-colors">Start Test</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- NEW: Insights for You --- */}
            <div>
              <h3 className="text-xl font-serif text-neutral-900 mb-4 flex items-center gap-2">
                Insights for You <Leaf className="w-5 h-5 text-[#7C9A7B]" />
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                
                {/* Insight 1 */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F0F5F0] text-[#7C9A7B] flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    Biology accuracy is improving steadily.
                  </p>
                </div>

                {/* Insight 2 */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF9E6] text-amber-600 flex items-center justify-center mb-4">
                    <CalendarCheck className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    You were consistent 4 days this week. Keep it up!
                  </p>
                </div>

                {/* Insight 3 */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F0F9] text-purple-500 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    Short tests seem to improve your confidence.
                  </p>
                </div>

                {/* Insight 4 */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF4ED] text-orange-500 flex items-center justify-center mb-4">
                    <Cloud className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    Long tests can be tiring. Take mindful breaks.
                  </p>
                  {/* Decorative bird */}
                  <div className="absolute top-4 right-4 opacity-20"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M22 6C22 6 20 5 18 6C16.92 6.54 15 8 15 8C15 8 13 8 12 9C10.74 10.26 11 13 11 13C11 13 10 14 8 14C5 14 3 13 3 13C3 13 4 15 7 16C9 16.67 12 16 12 16C12 16 15 17 18 15C20.67 13.22 22 10 22 10C22 10 21 11 20 11C19 11 18 10 18 10C18 10 20 8 22 6Z"/></svg></div>
                </div>

              </div>
            </div>

            {/* Middle Row: Growth Tree & Rhythm */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Growth Tree */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] relative overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <h3 className="text-lg font-serif text-neutral-900 mb-1 flex items-center gap-2">Your Growth Tree <Leaf className="w-4 h-4 text-success" /></h3>
                <p className="text-sm text-neutral/60 mb-6">Every test helps your tree grow.</p>
                
                <div className="flex-1 flex flex-col sm:flex-row relative z-10 pb-10">
                  
                  {/* Legend */}
                  <div className="flex flex-col gap-4 sm:w-1/3 mb-6 sm:mb-0 justify-center">
                    <div className="flex items-start gap-3">
                      <Leaf className="w-5 h-5 text-[#5B7B5B] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-neutral-800 text-sm">Strong</p>
                        <p className="text-[11px] text-neutral/60">Well understood</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Leaf className="w-5 h-5 text-[#9CB99C] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-neutral-800 text-sm">Growing</p>
                        <p className="text-[11px] text-neutral/60">Making progress</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Leaf className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-neutral-800 text-sm">Needs Care</p>
                        <p className="text-[11px] text-neutral/60">Needs more attention</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Leaf className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-neutral-800 text-sm">Revision Needed</p>
                        <p className="text-[11px] text-neutral/60">Not revised recently</p>
                      </div>
                    </div>
                  </div>

                  {/* Tree Visualization */}
                  <div className="flex-1 flex items-end justify-center relative min-h-[200px]">
                     {/* Decorative glowing dots in tree */}
                     <div className="absolute top-10 left-1/3 w-2 h-2 bg-yellow-200 rounded-full shadow-[0_0_10px_4px_rgba(253,224,71,0.6)] animate-pulse"></div>
                     <div className="absolute top-20 right-1/3 w-2 h-2 bg-yellow-200 rounded-full shadow-[0_0_10px_4px_rgba(253,224,71,0.6)] animate-pulse delay-150"></div>
                     
                     <img src="/src/assets/Caracters/FullTree.png" alt="Growth Tree" className="w-48 h-48 md:w-56 md:h-56 object-contain animate-float drop-shadow-xl z-10" />
                     <div className="absolute bottom-4 w-48 h-8 bg-[#5B7B5B]/10 rounded-[100%] blur-xl"></div>
                  </div>
                </div>
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full flex justify-center z-20">
                  <button className="bg-white border border-mist-green/50 text-neutral-800 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-mist-green/10 transition-colors shadow-sm whitespace-nowrap flex items-center gap-2">
                    Explore Your Tree <Leaf className="w-4 h-4 text-[#7C9A7B]" />
                  </button>
                </div>
              </div>

              {/* Learning Rhythm */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Your Learning Rhythm</h3>
                  <p className="text-sm text-neutral/60 mb-6">Understand your learning pattern.</p>
                  
                  {/* Chart Placeholder */}
                  <div className="w-full h-32 mb-6 relative">
                     <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                        <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7E9B7E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient)" opacity="0.2" />
                        <defs>
                          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7E9B7E" />
                            <stop offset="100%" stopColor="#7E9B7E" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <circle cx="100" cy="50" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                        <circle cx="200" cy="60" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                        <circle cx="300" cy="20" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                        <circle cx="400" cy="70" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                     </svg>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  <div className="text-center flex flex-col items-center">
                    <Sun className="w-5 h-5 text-amber-500 mb-2 opacity-80" />
                    <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Best Focus Time</p>
                    <p className="font-serif text-neutral-900 font-medium text-sm">Evenings</p>
                  </div>
                  <div className="text-center flex flex-col items-center border-l border-r border-mist-green/30 px-2">
                    <Calendar className="w-5 h-5 text-neutral-400 mb-2 opacity-80" />
                    <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Preferred Test</p>
                    <p className="font-serif text-neutral-900 font-medium text-sm">Short Tests</p>
                  </div>
                  <div className="text-center flex flex-col items-center">
                    <Leaf className="w-5 h-5 text-[#7C9A7B] mb-2 opacity-80" />
                    <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Focus Streak</p>
                    <p className="font-serif text-neutral-900 font-medium text-sm">4 Days</p>
                  </div>
                </div>

                {/* Insight Box */}
                <div className="bg-[#F6F8F6] p-4 rounded-2xl flex items-center justify-between border border-[#7C9A7B]/20">
                  <p className="text-xs font-medium text-neutral-700 leading-relaxed pr-4">
                    You show the best performance in focused, short study sessions.
                  </p>
                  <Leaf className="w-8 h-8 text-[#7C9A7B] opacity-40 shrink-0" />
                </div>
              </div>

            </div>

            {/* --- NEW: Topic Garden & Journey This Week --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              
              {/* Topic Garden */}
              <div className="xl:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Topic Garden</h3>
                  <p className="text-sm text-neutral/60 mb-8">A quick look at how your topics are growing.</p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {/* Plant 1 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/Thriving.png" alt="Thriving" className="h-[90%] object-contain group-hover:scale-110 transition-transform origin-bottom" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">Biology</p>
                    <p className="text-[11px] font-medium text-[#5B7B5B]">Thriving</p>
                  </div>
                  {/* Plant 2 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/GrowingSteady.png" alt="Growing Steady" className="h-[80%] object-contain group-hover:scale-110 transition-transform origin-bottom" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">Algebra</p>
                    <p className="text-[11px] font-medium text-[#7C9A7B]">Growing Steady</p>
                  </div>
                  {/* Plant 3 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/NeedCares.png" alt="Needs Care" className="h-[75%] object-contain group-hover:scale-110 transition-transform origin-bottom opacity-80" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">History</p>
                    <p className="text-[11px] font-medium text-amber-500">Needs Care</p>
                  </div>
                  {/* Plant 4 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/RevisionNeeded.png" alt="Revision Needed" className="h-[70%] object-contain group-hover:scale-110 transition-transform origin-bottom opacity-60 grayscale-[30%]" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">Physics</p>
                    <p className="text-[11px] font-medium text-red-400">Revision Needed</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-mist-green/30 pt-4">
                  <p className="text-xs text-neutral-600 font-medium">Nurture each topic with consistent practice and revision.</p>
                  <Leaf className="w-5 h-5 text-[#7C9A7B] opacity-50 shrink-0" />
                </div>
              </div>

              {/* Your Journey This Week */}
              <div className="xl:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Your Journey This Week</h3>
                  <p className="text-sm text-neutral/60 mb-8">Small steps. Real progress.</p>
                </div>
                
                <div className="grid grid-cols-4 gap-2 mb-8 divide-x divide-mist-green/40">
                  <div className="flex flex-col items-center text-center px-1">
                    <BookOpen className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">5</p>
                    <p className="text-[10px] text-neutral-500">Tests Taken</p>
                  </div>
                  <div className="flex flex-col items-center text-center px-1">
                    <CalendarCheck className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">4</p>
                    <p className="text-[10px] text-neutral-500">Days Consistent</p>
                  </div>
                  <div className="flex flex-col items-center text-center px-1">
                    <Target className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">2</p>
                    <p className="text-[10px] text-neutral-500">Topics Improving</p>
                  </div>
                  <div className="flex flex-col items-center text-center px-1">
                    <Leaf className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">1</p>
                    <p className="text-[10px] text-neutral-500">Mindful Breaks</p>
                  </div>
                </div>

                <div className="bg-[#F0F5F0] p-4 rounded-2xl flex items-center justify-center gap-2 border border-[#7C9A7B]/20 text-center">
                  <p className="text-xs font-medium text-[#5B7B5B]">
                    You are building a strong learning habit. Keep going!
                  </p>
                  <Sparkles className="w-4 h-4 text-[#7C9A7B]" />
                </div>
              </div>
            </div>

            {/* --- NEW: Wellbeing Corner --- */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col md:flex-row items-center gap-8 md:gap-6 hover:shadow-md transition-shadow relative overflow-hidden">
              
              {/* Left Character */}
              <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 relative flex items-center justify-center">
                <img src="/src/assets/Caracters/GirlMeditation.png" alt="Wellbeing" className="w-full h-full object-contain relative z-10" />
                <Leaf className="w-12 h-12 text-[#7C9A7B] opacity-10 absolute left-0 bottom-4" />
                <Leaf className="w-8 h-8 text-[#7C9A7B] opacity-10 absolute right-0 top-4 scale-x-[-1]" />
              </div>

              {/* Middle Action Buttons */}
              <div className="flex-1 w-full text-center md:text-left">
                <h3 className="text-lg font-serif text-neutral-900 mb-1 flex items-center justify-center md:justify-start gap-2">
                  Wellbeing Corner <Heart className="w-4 h-4 text-neutral-400" />
                </h3>
                <p className="text-sm text-neutral/60 mb-6">Your well-being matters as much as your studies.</p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 flex items-center justify-center md:justify-start gap-3 bg-[#FDFBF7] border border-mist-green/50 p-3 rounded-2xl hover:bg-[#F5F2EA] transition-colors group">
                    <Wind className="w-5 h-5 text-[#7C9A7B] group-hover:-translate-y-0.5 transition-transform" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-neutral-800">Take a Breather</p>
                      <p className="text-[10px] text-neutral-500">2 min breathing</p>
                    </div>
                  </button>
                  <button className="flex-1 flex items-center justify-center md:justify-start gap-3 bg-[#FDFBF7] border border-mist-green/50 p-3 rounded-2xl hover:bg-[#F5F2EA] transition-colors group">
                    <Leaf className="w-5 h-5 text-[#7C9A7B] group-hover:-translate-y-0.5 transition-transform" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-neutral-800">Mindful Break</p>
                      <p className="text-[10px] text-neutral-500">Relax your mind</p>
                    </div>
                  </button>
                  <button className="flex-1 flex items-center justify-center md:justify-start gap-3 bg-[#FDFBF7] border border-mist-green/50 p-3 rounded-2xl hover:bg-[#F5F2EA] transition-colors group">
                    <Heart className="w-5 h-5 text-amber-500 group-hover:-translate-y-0.5 transition-transform" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-neutral-800">Positive Note</p>
                      <p className="text-[10px] text-neutral-500">You've got this!</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Right Quote Card */}
              <div className="w-full md:w-48 xl:w-64 bg-[#FFF9F5] rounded-2xl p-5 border border-amber-100 relative shrink-0">
                <Sparkles className="w-4 h-4 text-amber-400 absolute top-3 right-3" />
                <p className="text-sm font-serif text-neutral-800 text-center leading-relaxed font-medium pt-2 pb-6">
                  "Be proud of how far you've come. Keep going."
                </p>
                <Leaf className="w-8 h-8 text-amber-600/30 absolute bottom-2 right-2 scale-x-[-1]" />
              </div>
            </div>

            {/* Footer Branding */}
            <div className="pt-8 pb-4 flex items-center justify-center gap-2 text-neutral-500">
               <Sprout className="w-4 h-4 text-[#7C9A7B]" />
               <p className="text-xs font-medium">HeyColugo is with you, in every step of your journey.</p>
               <Heart className="w-4 h-4 text-[#7C9A7B]" />
            </div>

          </div>
        </div>
      </main>

    </div>
  );
}

// Needed for a quick icon fix inside the component since we didn't import Calculator & Sun globally
function Calculator(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16.01" y1="14" y2="14"/><line x1="16" x2="16.01" y1="18" y2="18"/><line x1="16" x2="16.01" y1="10" y2="10"/><line x1="12" x2="12.01" y1="14" y2="14"/><line x1="12" x2="12.01" y1="18" y2="18"/><line x1="12" x2="12.01" y1="10" y2="10"/><line x1="8" x2="8.01" y1="14" y2="14"/><line x1="8" x2="8.01" y1="18" y2="18"/><line x1="8" x2="8.01" y1="10" y2="10"/>
    </svg>
  );
}

function Sun(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
    </svg>
  );
}



