import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart, 
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown, 
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight,
  TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf, Brain, Star, Telescope, Compass, Rocket, Award, ArrowRight 
} from 'lucide-react';



export default function Dashboard() {
  // States for sidebar responsiveness
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

    const navigate = useNavigate();
  const location = useLocation(); // Gets the current URL
  


  // --- DYNAMIC TREE DATA FROM ONBOARDING ---
  const [activeSeedId] = useState(() => localStorage.getItem('userTreeType') || 'mango');
  const [customTreeName] = useState(() => localStorage.getItem('userTreeName') || 'My Wisdom Tree');

  const treeTypes = {
    mango: { species: "Mango Tree", emoji: "🥭", personality: "Steady & Reliable", message: "Great things take time.", themeColor: "text-amber-500", borderColor: "border-amber-500/20", imagePath: "/src/assets/TreeType/MangoTree.webp" },
    cherry: { species: "Cherry Blossom Tree", emoji: "🌸", personality: "Creative & Curious", message: "Growth can be beautiful too.", themeColor: "text-pink-500", borderColor: "border-pink-500/20", imagePath: "/src/assets/TreeType/CherryBlossom.webp" },
    apple: { species: "Apple Tree", emoji: "🍎", personality: "Explorer & Achiever", message: "Every effort bears fruit.", themeColor: "text-red-500", borderColor: "border-red-500/20", imagePath: "/src/assets/TreeType/AppleTree.webp" },
    orange: { species: "Orange Tree", emoji: "🍊", personality: "Energetic & Optimistic", message: "Keep growing, keep shining.", themeColor: "text-orange-500", borderColor: "border-orange-500/20", imagePath: "/src/assets/TreeType/OrangeTree.webp" },
    gulmohar: { species: "Gulmohar Tree", emoji: "🌺", personality: "Bold & Confident", message: "Stand out by growing.", themeColor: "text-red-600", borderColor: "border-red-600/20", imagePath: "/src/assets/TreeType/GulmoharTree.webp" }
  };

  const currentTree = treeTypes[activeSeedId] || treeTypes.mango;
  // ... your existing state ...

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">
      
      {/* --- MOBILE OVERLAY --- */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}



      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">
        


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
                      <button className="bg-[#7C9A7B] text-white px-3 py-2 rounded-xl text-xs font-medium hover:bg-[#6A8569] transition-colors" onClick={() => navigate('/testspaper')}>Start Test</button>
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
                      <button className="bg-[#7C9A7B] text-white px-3 py-2 rounded-xl text-xs font-medium hover:bg-[#6A8569] transition-colors" onClick={() => navigate('/testspaper')}>Start Test</button>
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

            {/* --- NEW: Achievements & Explore Section --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8 mt-8">
              
              {/* Achievements Card (Left) */}
              <div className="xl:col-span-4 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-serif text-neutral-900">Achievements</h3>
                  <button className="text-xs font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors">View All</button>
                </div>
                
                <div className="flex items-center justify-between gap-2 flex-1">
                  
                  {/* Badge 1 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-[40%] bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border-[5px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] flex items-center justify-center mb-3 group-hover:-translate-y-1 transition-transform">
                      <Leaf className="w-7 h-7 md:w-8 md:h-8 text-green-700" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-xs md:text-sm">Consistent<br/>Learner</p>
                  </div>
                  
                  {/* Badge 2 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-[40%] bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] border-[5px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] flex items-center justify-center mb-3 group-hover:-translate-y-1 transition-transform">
                      <Brain className="w-7 h-7 md:w-8 md:h-8 text-purple-600" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-xs md:text-sm">Problem<br/>Solver</p>
                  </div>
                  
                  {/* Badge 3 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-[40%] bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] border-[5px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] flex items-center justify-center mb-3 group-hover:-translate-y-1 transition-transform">
                      <Star className="w-7 h-7 md:w-8 md:h-8 text-amber-500 fill-amber-500" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-xs md:text-sm">Curious<br/>Explorer</p>
                  </div>

                </div>
              </div>

              {/* Explore & Excel Card (Right) */}
              <div className="xl:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-6">
                  <h3 className="text-lg font-serif text-neutral-900">Explore & Excel</h3>
                  <p className="text-sm text-neutral/60 font-medium">Shine brighter. Go deeper. Become your best.</p>
                </div>
                
                {/* 5 Vertical Columns */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                  
                  {/* Item 1 */}
                  <div className="bg-gradient-to-b from-[#F9F5FF] to-[#FAF5FF] border border-purple-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple-500 mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <Lightbulb className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Curiosity<br/>Labs</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Explore intriguing questions and real world connections.</p>
                    <button className="w-full bg-purple-100 text-purple-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-purple-200 transition-colors">Explore</button>
                  </div>

                  {/* Item 2 */}
                  <div className="bg-gradient-to-b from-[#FFFBEB] to-[#FEF3C7] border border-amber-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-500 mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Mastery<br/>Challenges</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Challenge yourself with advanced problems.</p>
                    <button className="w-full bg-amber-100 text-amber-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-amber-200 transition-colors">Start Challenge</button>
                  </div>

                  {/* Item 3 */}
                  <div className="bg-gradient-to-b from-[#F0FDF4] to-[#ECFDF5] border border-green-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-600 mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <Telescope className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Explore<br/>Beyond</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Go beyond the syllabus and discover amazing topics.</p>
                    <button className="w-full bg-green-100 text-green-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-green-200 transition-colors">Discover</button>
                  </div>

                  {/* Item 4 */}
                  <div className="bg-gradient-to-b from-[#EFF6FF] to-[#EFF6FF] border border-blue-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-500 mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <Compass className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Deep Dive<br/>Mode</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Understand concepts deeply and master them with clarity.</p>
                    <button className="w-full bg-blue-100 text-blue-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-blue-200 transition-colors">Dive Deep</button>
                  </div>

                  {/* Item 5 */}
                  <div className="relative bg-gradient-to-b from-[#FFF5F1] to-[#FFF5F1] border border-orange-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow md:col-span-1 col-span-2">
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">New</span>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-orange-500 mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Innovation<br/>Projects</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Work on exciting projects and build your portfolio.</p>
                    <button className="w-full bg-orange-100 text-orange-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-orange-200 transition-colors">Create</button>
                  </div>
                </div>

                {/* Bottom Banner */}
                <div className="bg-[#FDFBF7] border border-mist-green/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
                      <Award className="w-7 h-7 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-sm">You're in the Excellence Path!</h4>
                      <p className="text-xs text-neutral-600 mt-0.5">Level up your skills, earn badges and unlock new possibilities.</p>
                    </div>
                  </div>
                  <button className="w-full sm:w-auto bg-white border border-mist-green/40 hover:bg-mist-green/10 text-neutral-800 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 relative z-10">
                    View My Journey <ArrowRight className="w-4 h-4" />
                  </button>
                  <Leaf className="absolute -right-4 -bottom-4 w-16 h-16 text-[#7C9A7B] opacity-10 pointer-events-none" />
                </div>
              </div>

            </div>
            {/* --- END NEW SECTION --- */}

            {/* Middle Row: Growth Tree & Rhythm */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
         
        {/* --- DYNAMIC GROWTH TREE SECTION --- */}
<div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] relative overflow-hidden flex flex-col hover:shadow-md transition-shadow">
  
  {/* Header with Custom Name & Dynamic Badge */}
  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-8 gap-4 relative z-10">
    <div>
      <div className="flex items-center gap-3 mb-1">
        <h3 className="text-xl md:text-2xl font-serif text-neutral-900 font-bold capitalize">{customTreeName}</h3>
        <span className={`bg-neutral-50 ${currentTree.themeColor} text-[10px] font-bold px-2.5 py-1 rounded-lg border ${currentTree.borderColor} shadow-sm flex items-center gap-1`}>
          {currentTree.species} {currentTree.emoji}
        </span>
      </div>
      <p className="text-sm font-medium text-neutral-600 italic">"{currentTree.message}"</p>
    </div>
  </div>

  <div className="flex-1 flex flex-col-reverse lg:flex-row relative z-10 gap-8 items-center">
    
    {/* Tree Stats */}
    <div className="w-full lg:w-1/3 space-y-4">
      <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
        <p className="text-[10px] font-bold text-neutral-400 uppercase">Personality</p>
        <p className="text-sm font-bold text-neutral-800">{currentTree.personality}</p>
      </div>
      <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
        <p className="text-[10px] font-bold text-neutral-400 uppercase">Evolution Status</p>
        <p className="text-sm font-bold text-neutral-800">Level 4: {currentTree.emoji} Stage</p>
      </div>
    </div>

    {/* Visualization */}
    <div className="flex-1 flex items-end justify-center relative min-h-[200px]">
       <img 
          src={currentTree.imagePath} 
          alt={currentTree.species} 
          className="h-48 md:h-56 object-contain animate-float drop-shadow-2xl z-10 hover:scale-105 transition-transform" 
       />
       <div className="absolute bottom-2 w-40 h-8 bg-black/10 rounded-[100%] blur-xl"></div>
    </div>
  </div>

  <button className="mt-6 w-full bg-white border-2 border-mist-green/30 text-neutral-800 py-3 rounded-2xl text-sm font-bold hover:bg-mist-green/10 transition-colors flex items-center justify-center gap-2">
    View Growth Timeline <ArrowRight className="w-4 h-4" />
  </button>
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
                      <img src="/src/assets/PlantGrowth/Thriving.webp" alt="Thriving" className="h-[90%] object-contain group-hover:scale-110 transition-transform origin-bottom" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">Biology</p>
                    <p className="text-[11px] font-medium text-[#5B7B5B]">Thriving</p>
                  </div>
                  {/* Plant 2 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/GrowingSteady.webp" alt="Growing Steady" className="h-[80%] object-contain group-hover:scale-110 transition-transform origin-bottom" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">Algebra</p>
                    <p className="text-[11px] font-medium text-[#7C9A7B]">Growing Steady</p>
                  </div>
                  {/* Plant 3 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/NeedCares.webp" alt="Needs Care" className="h-[75%] object-contain group-hover:scale-110 transition-transform origin-bottom opacity-80" />
                    </div>
                    <p className="font-semibold text-neutral-800 text-sm">History</p>
                    <p className="text-[11px] font-medium text-amber-500">Needs Care</p>
                  </div>
                  {/* Plant 4 */}
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="h-24 w-full flex items-end justify-center mb-3">
                      <img src="/src/assets/PlantGrowth/RevisionNeeded.webp" alt="Revision Needed" className="h-[70%] object-contain group-hover:scale-110 transition-transform origin-bottom opacity-60 grayscale-[30%]" />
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
                <img src="/src/assets/Caracters/GirlMeditation.webp" alt="Wellbeing" className="w-full h-full object-contain relative z-10" />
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



