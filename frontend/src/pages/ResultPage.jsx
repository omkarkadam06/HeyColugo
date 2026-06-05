import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, Calendar, Clock, CheckCircle2, XCircle, MinusCircle, 
  Trophy, Target, Sparkles, TrendingUp, AlertCircle, Lightbulb, 
  ArrowRight, Star, Leaf, Award, FileText, Zap, Brain, 
  BookOpen, Bot // <-- Added BookOpen and Bot here!
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResultPage() {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  // Trigger entrance animations on mount
  useEffect(() => {
    setAnimate(true);
  }, []);

  // --- MOCK DATA ---
  const score = 128;
  const totalScore = 180;
  const percentage = ((score / totalScore) * 100).toFixed(1);

  const performanceData = [
    { chapter: 'Laws of Motion', marks: '28 / 40', accuracy: 80, status: 'Strong', color: 'bg-[#5B7B5B]' },
    { chapter: 'Work, Power and Energy', marks: '22 / 30', accuracy: 73, status: 'Good', color: 'bg-[#7C9A7B]' },
    { chapter: 'Friction', marks: '16 / 25', accuracy: 64, status: 'Average', color: 'bg-amber-400' },
    { chapter: 'System of Particles', marks: '12 / 25', accuracy: 48, status: 'Needs Care', color: 'bg-orange-500' },
    { chapter: 'Motion in a Plane', marks: '10 / 20', accuracy: 50, status: 'Average', color: 'bg-amber-400' },
  ];

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans scrollbar-hide">
      
      <div className="max-w-[1400px] mx-auto w-full p-4 md:p-6 lg:p-8 space-y-6 lg:space-y-8 pb-32">
        
        {/* --- HEADER --- */}
        <header className={`flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-700 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-neutral-900 font-bold flex items-center gap-3">
              Great effort, Omkar! <Leaf className="w-6 h-6 lg:w-8 lg:h-8 text-[#7C9A7B]" />
            </h1>
            <p className="text-sm md:text-base text-neutral-500 mt-2 font-medium">
              You showed up, you tried, you grew. That's what matters.
            </p>
          </div>
          <button 
            onClick={() => navigate('/tests')}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm font-bold text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300 transition-colors shadow-sm self-start md:self-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Tests
          </button>
        </header>

        {/* --- TEST INFO CARD --- */}
        <div 
          className={`bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 relative overflow-hidden transition-all duration-700 delay-100 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div className="flex flex-wrap items-center gap-6 md:gap-10 relative z-10 w-full xl:w-auto">
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#F4F0F9] rounded-2xl flex items-center justify-center text-[#7E57C2] border border-[#7E57C2]/10 shrink-0">
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-serif text-neutral-900 font-bold flex items-center gap-2">
                  AI Generated Test <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded-md text-neutral-500 tracking-wider">AI Generated Paper</span>
                </h2>
                <p className="text-xs md:text-sm text-neutral-500 mt-1 font-medium">JEE Preparation &nbsp;•&nbsp; Class 11 &nbsp;•&nbsp; Physics</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-neutral-100"></div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 w-full md:w-auto">
              <div>
                <p className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1"><Calendar className="w-3.5 h-3.5"/> Test Date</p>
                <p className="text-sm font-bold text-neutral-900">24 May 2026</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1"><CheckCircle2 className="w-3.5 h-3.5"/> Completed On</p>
                <p className="text-sm font-bold text-neutral-900">24 May 2026,<br/><span className="text-neutral-500">07:45 PM</span></p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-1"><Clock className="w-3.5 h-3.5"/> Time Taken</p>
                <p className="text-sm font-bold text-neutral-900">01:48:32 <br/><span className="text-neutral-400 font-medium">/ 03:00:00</span></p>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-48 opacity-30 md:opacity-100 md:w-64 flex items-end justify-end pointer-events-none">
             <img src="/src/assets/Caracters/ResultSeed1.webp" alt="Mascot" className="w-32 h-32 object-contain mr-6 mb-0" />
          </div>
        </div>

        {/* --- GROWTH TREE --- */}
        <div className={`bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm transition-all duration-700 delay-200 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h3 className="font-serif text-[#5B7B5B] font-bold text-xl mb-1 flex items-center gap-2">Your Growth Tree <Leaf className="w-5 h-5"/></h3>
          <p className="text-sm text-neutral-500 mb-8 font-medium">Every test adds a new leaf to your journey.</p>
          
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12">
            {/* Before Tree */}
            <div className="flex flex-col items-center p-6 bg-[#F9FBF9] border border-mist-green/30 rounded-3xl w-full lg:w-72 relative">
               <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4">Before this test</p>
               <img src="/src/assets/PlantGrowth/NeedCares.webp" alt="Level 3" className="w-32 h-32 object-contain mb-4" />
               <div className="flex items-center justify-between w-full mt-2">
                 <span className="text-sm font-bold text-[#5B7B5B]">Level 3</span>
                 <span className="text-xs font-semibold text-neutral-500">Young Sapling</span>
               </div>
            </div>

            <ArrowRight className="w-8 h-8 text-[#7C9A7B] hidden lg:block" />
            <ArrowRight className="w-8 h-8 text-[#7C9A7B] lg:hidden rotate-90" />

            {/* After Tree */}
            <div className="flex flex-col items-center p-6 bg-[#F0F5F0] border-2 border-[#5B7B5B]/20 rounded-3xl w-full lg:w-72 relative shadow-md shadow-[#5B7B5B]/5">
               <Sparkles className="absolute top-4 right-4 w-5 h-5 text-amber-500 animate-pulse" />
               <p className="text-xs font-bold text-[#5B7B5B] uppercase tracking-wider mb-4">After this test</p>
               <img src="/src/assets/PlantGrowth/GrowingSteady.webp" alt="Level 4" className="w-32 h-32 object-contain mb-4 scale-110 drop-shadow-md" />
               <div className="flex items-center justify-between w-full mt-2">
                 <span className="text-sm font-bold text-[#5B7B5B]">Level 4</span>
                 <span className="text-xs font-semibold text-[#5B7B5B]">Growing Steady</span>
               </div>
            </div>

            {/* Unlock Badge */}
            <div className="w-full lg:w-64 bg-[#FFF9E6] border border-amber-200 rounded-3xl p-5 flex flex-col items-start shadow-sm">
               <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mb-3">
                 <Leaf className="w-5 h-5 text-amber-600" />
               </div>
               <h4 className="font-bold text-neutral-900 mb-2">New leaf unlocked!</h4>
               <p className="text-xs text-neutral-600 font-medium leading-relaxed">Your consistency is helping your tree grow stronger. Keep it up!</p>
            </div>
          </div>
        </div>

        {/* --- SCORE DASHBOARD --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Circular Score */}
          <div className={`lg:col-span-4 xl:col-span-3 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm flex flex-col items-center justify-center transition-all duration-700 delay-300 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-sm font-bold text-neutral-600 w-full text-left mb-6">Overall Score</p>
            
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#F0F5F0" strokeWidth="8" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" stroke="#5B7B5B" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`} 
                  strokeDashoffset={animate ? `${2 * Math.PI * 45 * (1 - score/totalScore)}` : `${2 * Math.PI * 45}`}
                  className="transition-all duration-1500 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-serif font-bold text-neutral-900">{score}</span>
                <span className="text-sm font-bold text-neutral-400 border-t border-neutral-200 pt-1 mt-1">/ {totalScore}</span>
              </div>
            </div>

            <div className="text-center w-full">
              <h3 className="text-2xl font-bold text-[#5B7B5B] mb-1">{percentage}% Good job!</h3>
              <p className="text-xs text-neutral-500 font-medium">You scored better than 78% of students who took this test.</p>
              
              <div className="mt-4 bg-[#F0F5F0] border border-[#5B7B5B]/20 rounded-xl p-3 flex items-center justify-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#5B7B5B]" />
                <span className="text-xs font-bold text-[#5B7B5B]">↑ 12% Improvement from last test</span>
              </div>
            </div>
          </div>

          {/* Meaning & Stats */}
          <div className={`lg:col-span-8 xl:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 delay-400 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            
            {/* Mascot Meaning */}
            <div className="bg-[#FFF9F5] rounded-3xl p-6 border border-orange-100 flex flex-col items-center text-center relative shadow-sm">
              <Sparkles className="absolute top-4 right-4 w-4 h-4 text-amber-400" />
              <h4 className="font-bold text-neutral-900 mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-amber-500"/> What this score means</h4>
              <p className="text-xs text-neutral-600 font-medium leading-relaxed mb-4">You're understanding the concepts well. With a little more practice, you can reach the next level!</p>
              <img src="/src/assets/Caracters/ResultSeed2.webp" alt="Happy Mascot" className="w-32 h-32 object-contain mt-auto" />
            </div>

            {/* Quick Stats Grid */}
            <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-50 pb-3">
                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-500 uppercase"><FileText className="w-4 h-4"/> Total Questions</span>
                  <span className="text-sm font-bold text-neutral-900">60</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-50 pb-3">
                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-500 uppercase"><Target className="w-4 h-4"/> Attempted</span>
                  <span className="text-sm font-bold text-neutral-900">56</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-50 pb-3">
                  <span className="flex items-center gap-2 text-xs font-bold text-green-600 uppercase"><CheckCircle2 className="w-4 h-4"/> Correct</span>
                  <span className="text-sm font-bold text-neutral-900">41</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-50 pb-3">
                  <span className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase"><XCircle className="w-4 h-4"/> Incorrect</span>
                  <span className="text-sm font-bold text-neutral-900">15</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase"><MinusCircle className="w-4 h-4"/> Unattempted</span>
                  <span className="text-sm font-bold text-neutral-900">4</span>
                </div>
              </div>
            </div>

            {/* Percentile Graph */}
            <div className="bg-white rounded-3xl p-6 border border-mist-green/40 shadow-sm flex flex-col">
              <p className="text-sm font-bold text-neutral-600 mb-1 text-center">Your Percentile</p>
              <div className="text-center mb-6">
                 <span className="text-3xl font-serif font-bold text-[#5B7B5B]">78<span className="text-lg">th</span></span>
              </div>
              
              <div className="flex-1 flex items-end justify-center gap-1.5 mb-4 px-2">
                {[30, 45, 50, 65, 80, 95, 100, 85, 60, 40].map((h, i) => (
                  <div key={i} className="w-full relative flex flex-col items-center justify-end h-24 group cursor-pointer">
                    {i === 7 && <Star className="w-4 h-4 text-amber-500 mb-1 absolute -top-5 animate-bounce" fill="currentColor" />}
                    <div 
                      className={`w-full rounded-t-sm transition-all duration-1000 ${i === 7 ? 'bg-[#5B7B5B]' : 'bg-[#E2EBE2] group-hover:bg-[#C5D5C5]'}`}
                      style={{ height: animate ? `${h}%` : '0%' }}
                    ></div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-neutral-500 font-medium text-center bg-neutral-50 p-2 rounded-lg">
                You are doing better than 78% of students who attempted this test.
              </p>
            </div>

          </div>
        </div>

        {/* --- PERFORMANCE & BADGES --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Performance Table */}
          <div className={`lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm transition-all duration-700 delay-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-neutral-900 font-bold text-lg">Performance by Chapter</h3>
              <button className="text-xs font-bold text-[#5B7B5B] bg-[#F0F5F0] px-3 py-1.5 rounded-lg hover:bg-[#E2EBE2] transition-colors">View All</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[500px]">
                <thead>
                  <tr className="border-b border-neutral-100 text-[10px] text-neutral-400 uppercase tracking-wider">
                    <th className="pb-3 font-semibold w-1/2">Chapter</th>
                    <th className="pb-3 font-semibold text-center">Marks</th>
                    <th className="pb-3 font-semibold text-center">Accuracy</th>
                    <th className="pb-3 font-semibold">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {performanceData.map((item, index) => (
                    <tr key={index} className="group hover:bg-neutral-50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                          <span className="text-sm font-semibold text-neutral-800">{item.chapter}</span>
                        </div>
                      </td>
                      <td className="py-4 text-center text-sm font-bold text-neutral-600">{item.marks}</td>
                      <td className="py-4 text-center text-sm font-bold text-neutral-600">{item.accuracy}%</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-20 bg-neutral-100 rounded-full h-1.5 overflow-hidden">
                            <div className={`${item.color} h-full rounded-full transition-all duration-1000 delay-700`} style={{ width: animate ? `${item.accuracy}%` : '0%' }}></div>
                          </div>
                          <span className={`text-[10px] font-bold uppercase ${item.color.replace('bg-', 'text-')}`}>{item.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Badges & Tiny Wins */}
          <div className={`lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-sm flex flex-col transition-all duration-700 delay-500 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-neutral-900 font-bold text-lg">Badges Earned</h3>
              <button className="text-xs font-bold text-[#5B7B5B] bg-[#F0F5F0] px-3 py-1.5 rounded-lg hover:bg-[#E2EBE2] transition-colors">See All</button>
            </div>
            
            <div className="grid grid-cols-3 gap-3 mb-8">
              <div className="bg-[#F9FBF9] border border-mist-green/30 rounded-2xl p-4 flex flex-col items-center text-center hover:-translate-y-1 transition-transform cursor-default shadow-sm">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-full flex items-center justify-center text-green-600 mb-2"><Leaf className="w-5 h-5"/></div>
                <h4 className="text-[10px] font-bold text-neutral-900 mb-1">Steady Learner</h4>
                <p className="text-[8px] text-neutral-500">Completed test with focus.</p>
              </div>
              <div className="bg-[#FFF9F5] border border-orange-100 rounded-2xl p-4 flex flex-col items-center text-center hover:-translate-y-1 transition-transform cursor-default shadow-sm">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mb-2"><Target className="w-5 h-5"/></div>
                <h4 className="text-[10px] font-bold text-neutral-900 mb-1">Challenge Accepted</h4>
                <p className="text-[8px] text-neutral-500">Attempted higher difficulty.</p>
              </div>
              <div className="bg-[#FFF9E6] border border-amber-100 rounded-2xl p-4 flex flex-col items-center text-center hover:-translate-y-1 transition-transform cursor-default shadow-sm">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-500 mb-2"><TrendingUp className="w-5 h-5"/></div>
                <h4 className="text-[10px] font-bold text-neutral-900 mb-1">Consistent Effort</h4>
                <p className="text-[8px] text-neutral-500">Keep showing up and growing!</p>
              </div>
            </div>

            <div className="bg-[#F0F5F0] rounded-2xl p-5 border border-[#5B7B5B]/10 relative flex-1">
              <h4 className="font-bold text-[#5B7B5B] flex items-center gap-2 mb-4 text-sm"><Sparkles className="w-4 h-4"/> Tiny Wins Today!</h4>
              <ul className="space-y-3 z-10 relative">
                <li className="flex items-start gap-2 text-xs font-semibold text-neutral-700"><CheckCircle2 className="w-4 h-4 text-[#5B7B5B] shrink-0"/> Attempted 93% of the questions</li>
                <li className="flex items-start gap-2 text-xs font-semibold text-neutral-700"><CheckCircle2 className="w-4 h-4 text-[#5B7B5B] shrink-0"/> Managed your time effectively</li>
                <li className="flex items-start gap-2 text-xs font-semibold text-neutral-700"><CheckCircle2 className="w-4 h-4 text-[#5B7B5B] shrink-0"/> Improved accuracy in 2 topics</li>
                <li className="flex items-start gap-2 text-xs font-semibold text-neutral-700"><CheckCircle2 className="w-4 h-4 text-[#5B7B5B] shrink-0"/> Staying consistent — keep it up!</li>
              </ul>
              <img src="/src/assets/Caracters/ResultSeed3.webp" alt="Mascot" className="absolute bottom-2 right-2 w-28 h-28 object-contain opacity-80 mix-blend-multiply" />
            </div>
          </div>
        </div>

        {/* --- STRENGTHS & GUIDANCE --- */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 transition-all duration-700 delay-700 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          
          {/* Strengths */}
          <div className="bg-white border border-mist-green/40 rounded-3xl p-6 md:p-8 flex flex-col shadow-sm relative overflow-hidden">
            <h3 className="font-serif text-neutral-900 font-bold text-lg mb-6 flex items-center gap-2">Your Strengths <Award className="w-5 h-5 text-green-600"/></h3>
            <ul className="space-y-4 relative z-10 flex-1">
              <li className="flex items-start gap-3"><div className="bg-green-100 p-1 rounded-full text-green-600 shrink-0"><CheckCircle2 className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Good conceptual clarity in <span className="font-bold text-neutral-900">Laws of Motion</span>.</p></li>
              <li className="flex items-start gap-3"><div className="bg-green-100 p-1 rounded-full text-green-600 shrink-0"><CheckCircle2 className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Strong accuracy in numerical questions.</p></li>
              <li className="flex items-start gap-3"><div className="bg-green-100 p-1 rounded-full text-green-600 shrink-0"><CheckCircle2 className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Time management is improving!</p></li>
            </ul>
            <img src="/src/assets/Caracters/ResultSeed4.webp" alt="Strong Mascot" className="w-28 h-28 object-contain self-center mt-6" />
          </div>

          {/* Areas to Care For */}
          <div className="bg-white border border-mist-green/40 rounded-3xl p-6 md:p-8 flex flex-col shadow-sm relative overflow-hidden">
            <h3 className="font-serif text-neutral-900 font-bold text-lg mb-6 flex items-center gap-2">Areas to Care For <AlertCircle className="w-5 h-5 text-orange-500"/></h3>
            <ul className="space-y-4 relative z-10 flex-1">
              <li className="flex items-start gap-3"><div className="bg-orange-100 p-1 rounded-full text-orange-500 shrink-0"><MinusCircle className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Work on <span className="font-bold text-neutral-900">Friction</span> concepts and related numericals.</p></li>
              <li className="flex items-start gap-3"><div className="bg-orange-100 p-1 rounded-full text-orange-500 shrink-0"><MinusCircle className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Improve accuracy in high difficulty questions.</p></li>
              <li className="flex items-start gap-3"><div className="bg-orange-100 p-1 rounded-full text-orange-500 shrink-0"><MinusCircle className="w-4 h-4"/></div><p className="text-sm font-medium text-neutral-700">Allocate more time to complex questions.</p></li>
            </ul>
            <img src="/src/assets/Caracters/ResultSeed5.webp" alt="Study Mascot" className="w-28 h-28 object-contain self-center mt-6" />
          </div>

          {/* Guidance */}
          <div className="bg-[#F4F0F9] border border-[#7E57C2]/20 rounded-3xl p-6 md:p-8 flex flex-col shadow-sm relative">
            <h3 className="font-serif text-[#7E57C2] font-bold text-lg mb-6 flex items-center gap-2">HeyColugo Guidance <Lightbulb className="w-5 h-5"/></h3>
            <ul className="space-y-4 relative z-10 flex-1">
              <li className="flex items-start gap-3"><Zap className="w-5 h-5 text-[#7E57C2] shrink-0 mt-0.5"/><p className="text-sm font-medium text-neutral-700">Revise Friction and related topics using notes & videos.</p></li>
              <li className="flex items-start gap-3"><Brain className="w-5 h-5 text-[#7E57C2] shrink-0 mt-0.5"/><p className="text-sm font-medium text-neutral-700">Solve more assertion-reason and application-based questions.</p></li>
              <li className="flex items-start gap-3"><TrendingUp className="w-5 h-5 text-[#7E57C2] shrink-0 mt-0.5"/><p className="text-sm font-medium text-neutral-700">Take another test in 2-3 days to track your improvement.</p></li>
            </ul>
            <div className="mt-6 bg-white/60 rounded-2xl p-4 border border-white">
              <p className="text-xs font-bold text-[#7E57C2] mb-1">Remember:</p>
              <p className="text-xs text-neutral-700 font-medium">Small consistent steps today lead to big results tomorrow. 🪴</p>
            </div>
          </div>

        </div>

        {/* --- WHAT'S NEXT FOR YOU? --- */}
        <div className={`transition-all duration-700 delay-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h3 className="font-serif text-neutral-900 font-bold text-2xl mb-1 flex items-center gap-2">What's Next for You? 🚀</h3>
          <p className="text-sm text-neutral-500 mb-6 font-medium">Personalized next steps to help you grow further.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            
            {/* Card 1 */}
            <button className="bg-white border border-mist-green/40 hover:border-[#5B7B5B] rounded-2xl p-5 text-left flex flex-col group transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-500"><BookOpen className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-md">Priority</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1">Revise Weak Topics</h4>
              <p className="text-[10px] font-bold text-neutral-400 mb-2">Focus: Friction</p>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed flex-1">Quick revision with notes, key formulas & concept videos.</p>
              <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-400"><Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5"/> 15-20 min</span>
                <ArrowRight className="w-4 h-4 text-[#5B7B5B] group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Card 2 */}
            <button className="bg-white border border-mist-green/40 hover:border-[#5B7B5B] rounded-2xl p-5 text-left flex flex-col group transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-[#F0F5F0] rounded-full flex items-center justify-center text-[#5B7B5B]"><Target className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-[#5B7B5B] bg-[#E2EBE2] px-2 py-1 rounded-md"><Leaf className="w-3 h-3 inline"/></span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1">Practice More</h4>
              <p className="text-[10px] font-bold text-neutral-400 mb-2">Work on long & tricky questions</p>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed flex-1">Solve long answer questions & numericals to build confidence.</p>
              <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-400"><Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5"/> 25-30 min</span>
                <ArrowRight className="w-4 h-4 text-[#5B7B5B] group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Card 3 */}
            <button 
              onClick={() => navigate('/tests')}
              className="bg-white border border-mist-green/40 hover:border-[#7E57C2] rounded-2xl p-5 text-left flex flex-col group transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-[#F4F0F9] rounded-full flex items-center justify-center text-[#7E57C2]"><FileText className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-[#7E57C2] bg-[#EDE7F6] px-2 py-1 rounded-md">Smart Step</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1">Take Improvement Test</h4>
              <p className="text-[10px] font-bold text-neutral-400 mb-2">Test your understanding again</p>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed flex-1">AI generated test focused on your weak areas.</p>
              <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-400"><Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5"/> 45-60 min</span>
                <ArrowRight className="w-4 h-4 text-[#7E57C2] group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Card 4 */}
            <button className="bg-white border border-mist-green/40 hover:border-blue-500 rounded-2xl p-5 text-left flex flex-col group transition-all shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between w-full mb-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500"><Bot className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-md">Always Here</span>
              </div>
              <h4 className="font-bold text-neutral-900 mb-1">Ask HeyColugo AI</h4>
              <p className="text-[10px] font-bold text-neutral-400 mb-2">Clear your doubts instantly</p>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed flex-1">Ask any question and get simple, step-by-step explanations.</p>
              <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-400"><Clock className="w-3.5 h-3.5 inline mr-1 -mt-0.5"/> 5-10 min</span>
                <ArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

          </div>
        </div>

        {/* --- BOTTOM BANNER --- */}
        <div className={`w-full bg-[#F0F5F0] border border-[#5B7B5B]/20 rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left relative overflow-hidden transition-all duration-700 delay-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="w-20 h-20 shrink-0 z-10">
            <img src="/src/assets/Caracters/ColugoBadge.webp" alt="Mascot" className="w-full h-full object-contain animate-float" />
          </div>
          <div className="z-10">
            <h3 className="font-serif text-[#5B7B5B] font-bold text-xl md:text-2xl mb-1 flex items-center justify-center sm:justify-start gap-2">
              You are growing every day, Omkar! <Leaf className="w-5 h-5" />
            </h3>
            <p className="text-sm text-neutral-600 font-medium">We're proud of your effort. Let's keep going — your best is yet to come!</p>
          </div>
          {/* <Leaf className="absolute -right-10 -bottom-10 w-48 h-48 text-[#5B7B5B] opacity-5 pointer-events-none scale-x-[-1] rotate-12" /> */}
          <img 
  src="/src/assets/Caracters/Plantss.webp" 
  alt="Decorative leaf" 
  className="absolute -right-10 -bottom-10 w-48 h-48 opacity-1 pointer-events-none scale-x-[-1] rotate-12 object-contain" 
/>
        </div>

      </div>
    </div>
  );
}