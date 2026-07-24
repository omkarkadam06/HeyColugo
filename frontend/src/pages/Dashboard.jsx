import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import calmMusic from '../assets/calm-music.mp3'; 
// Make sure the path exactly matches where you put the file!
import {
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart,
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown,
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight,Shield,Link, Book,
  TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf, Brain, Star, Telescope, Compass, Rocket, Award, ArrowRight,
  Microscope, Pi, BookOpenText, Landmark, FlaskConical, Atom, Shapes, Globe
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';





// Helper to map subjects to their UI labels and icons
const SUBJECT_META = {
  science: { label: "Science", icon: Microscope },
  maths: { label: "Mathematics", icon: Pi },
  english: { label: "English", icon: BookOpenText },
  social: { label: "Social Science", icon: Globe },
  physics: { label: "Physics", icon: Atom },
  chemistry: { label: "Chemistry", icon: FlaskConical },
  biology: { label: "Biology", icon: Sprout },
  history: { label: "History", icon: Landmark },
  other_sub: { label: "Other", icon: Shapes }
};

export default function Dashboard() {
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
// Add this with your other state declarations
const [stats, setStats] = useState({ 
  testsTaken: 0, 
  daysConsistent: 0, 
  topicsImproving: 0, 
  mindfulBreaks: 0 
});

  const navigate = useNavigate();
  const location = useLocation();

  // --- DYNAMIC TREE DATA ---
  const [activeSeedId] = useState(() => localStorage.getItem('userTreeType') || 'mango');
  const [customTreeName] = useState(() => localStorage.getItem('userTreeName') || 'My Wisdom Tree');

  // 1. Put this OUTSIDE / ABOVE your Dashboard component
  const PLANT_STATES = {
    thriving: { label: "Thriving", img: "/src/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100" },
    growing_steady: { label: "Growing Steady", img: "/src/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100" },
    needs_care: { label: "Needs Care", img: "/src/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-80" },
    revision_needed: { label: "Revision Needed", img: "/src/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-60 grayscale-[30%]" }
  };

  // --- DASHBOARD BADGE DICTIONARY (With rich gradients!) ---
  const getDashboardBadgeUI = (badgeName) => {
    const dict = {
      "Growing Mind": { icon: Sprout, color: "text-green-700", bg: "from-[#E8F5E9] to-[#C8E6C9]" },
      "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-[#E0F2FE] to-[#BAE6FD]" },
      "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-[#F3E8FF] to-[#E9D5FF]" },
      "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-[#FFEDD5] to-[#FED7AA]" },
      "Strong Roots": { icon: Leaf, color: "text-emerald-700", bg: "from-[#D1FAE5] to-[#A7F3D0]" },
      "Purposeful Learner": { icon: Target, color: "text-teal-700", bg: "from-[#CCFBF1] to-[#99F6E4]" },
      "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-[#E0E7FF] to-[#C7D2FE]" },
      "Connection Maker": { icon: Link, color: "text-pink-600", bg: "from-[#FCE7F3] to-[#FBCFE8]" },
      "Lifelong Learner": { icon: Book, color: "text-cyan-700", bg: "from-[#CFFAFE] to-[#A5F3FC]" },
      "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-[#FEF3C7] to-[#FDE68A]" }
    };
    return dict[badgeName] || dict["Consistency Champion"];
  };

  const POSITIVE_NOTES = [
    "You've got this—one step at a time.",
    "Your dedication to learning is inspiring.",
    "Mistakes are just proof that you are trying.",
    "Be proud of how far you've come.",
    "Take a deep breath; you're doing better than you think.",
    "Believe in your potential—you are capable of anything.",
    "Progress is progress, no matter how small.",
    "Your hard work today is building a better tomorrow.",
    "Stay focused, stay consistent, and stay positive.",
    "You are stronger than any challenge in front of you."
  ];

  const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
    // 1. If they haven't taken a test yet, give them a fresh start!
    if (!hasTakenTest) return 'growing_steady';

    // 2. Punish for ignoring the subject (Time decays the plant)
    if (daysSinceLast > 14) return 'revision_needed';
    if (daysSinceLast > 7) return 'needs_care';

    // 3. Adjust based on their actual grades
    if (avgScore < 35) return 'revision_needed';
    if (avgScore < 50) return 'needs_care';
    if (avgScore >= 80) return 'thriving';

    // 4. Default healthy state
    return 'growing_steady';
  };

  const treeTypes = {
    mango: { species: "Mango Tree", emoji: "🥭", personality: "Steady & Reliable", message: "Great things take time.", themeColor: "text-amber-500", borderColor: "border-amber-500/20", imagePath: "/src/assets/TreeType/MangoTree.webp" },
    cherry: { species: "Cherry Blossom Tree", emoji: "🌸", personality: "Creative & Curious", message: "Growth can be beautiful too.", themeColor: "text-pink-500", borderColor: "border-pink-500/20", imagePath: "/src/assets/TreeType/CherryBlossom.webp" },
    apple: { species: "Apple Tree", emoji: "🍎", personality: "Explorer & Achiever", message: "Every effort bears fruit.", themeColor: "text-red-500", borderColor: "border-red-500/20", imagePath: "/src/assets/TreeType/AppleTree.webp" },
    orange: { species: "Orange Tree", emoji: "🍊", personality: "Energetic & Optimistic", message: "Keep growing, keep shining.", themeColor: "text-orange-500", borderColor: "border-orange-500/20", imagePath: "/src/assets/TreeType/OrangeTree.webp" },
    gulmohar: { species: "Gulmohar Tree", emoji: "🌺", personality: "Bold & Confident", message: "Stand out by growing.", themeColor: "text-red-600", borderColor: "border-red-600/20", imagePath: "/src/assets/TreeType/GulmoharTree.webp" }
  };

  // Helper to apply cute colors based on species name
const getTreeStyles = (species = "") => {
  const name = species.toLowerCase();
  if (name.includes('apple')) return { emoji: "🍎", text: "text-red-500", border: "border-red-500/20" };
  if (name.includes('mango')) return { emoji: "🥭", text: "text-amber-500", border: "border-amber-500/20" };
  if (name.includes('cherry')) return { emoji: "🌸", text: "text-pink-500", border: "border-pink-500/20" };
  if (name.includes('orange')) return { emoji: "🍊", text: "text-orange-500", border: "border-orange-500/20" };
  return { emoji: "🌱", text: "text-[#7C9A7B]", border: "border-mist-green/30" }; // Default Green
};

  const currentTree = treeTypes[activeSeedId] || treeTypes.mango;

  // --- REQUIREMENT 1: MOOD & WELLBEING TRACKING (NOW DB INTEGRATED) ---
  const todayStr = new Date().toISOString().split('T')[0];
  const [moodHistory, setMoodHistory] = useState({});
  const [activeMood, setActiveMood] = useState(null);
  const [needsWellbeingBreak, setNeedsWellbeingBreak] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const [topicStats, setTopicStats] = useState([]);
  const [rhythmData, setRhythmData] = useState(null);
  const [isLoadingGarden, setIsLoadingGarden] = useState(true);
  const [companionTree, setCompanionTree] = useState(null); // 👈 Add this

  const [selectedReport, setSelectedReport] = useState(null);

  const [earnedBadges, setEarnedBadges] = useState([]);

  // --- WELLBEING TIMER STATES ---
  const [activeBreak, setActiveBreak] = useState(null); // 'Breather' or 'Mindful Break'
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const audioRef = useRef(null);

  // Add a new state to track if we've already scrolled
  const [hasScrolledToWellbeing, setHasScrolledToWellbeing] = useState(false);
  const wellbeingRef = useRef(null);

  // 👈 2. Add this auto-scroll effect
  // 👈 Use this useEffect instead
  useEffect(() => {
    const lastScrolledDate = sessionStorage.getItem('scrolledDate');
    if (lastScrolledDate !== todayStr) {
      sessionStorage.removeItem('hasScrolledToWellbeing');
      sessionStorage.setItem('scrolledDate', todayStr);
    }
    // Check if we already scrolled during this browser session
    const alreadyScrolled = sessionStorage.getItem('hasScrolledToWellbeing');

    if (needsWellbeingBreak && wellbeingRef.current && !alreadyScrolled) {
      setTimeout(() => {
        wellbeingRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
        // Set the flag in the browser's session storage
        sessionStorage.setItem('hasScrolledToWellbeing', 'true');
      }, 500);
    }
  }, [needsWellbeingBreak]); // We don't need hasScrolledToWellbeing in dependencies now


  // --- TIMER LOGIC ---
  useEffect(() => {
    let interval = null;
    if (activeBreak && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (activeBreak && timeLeft === 0) {
      handleBreakComplete();
    }
    return () => clearInterval(interval);
  }, [activeBreak, timeLeft]);

  const startBreak = (type) => {
    setActiveBreak(type);
    setTimeLeft(120); // Start 2 minute timer
    
    // Play music only for "Mindful Break"
    if (type === 'Mindful Break' && audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio autoplay blocked by browser:", err));
    }
  };

  const handleBreakComplete = async () => {
    const typeToLog = activeBreak;
    cancelBreak(); // Reset UI
    await logWellbeingActivity(typeToLog); // Hit your backend to log it!
    alert(`Great job completing your ${typeToLog}!`);
  };

  const cancelBreak = () => {
    setActiveBreak(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };


  // 3. Add this useEffect to fetch the data when the page loads
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

        const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();
          setTopicStats(data.garden);     // 👈 Set Garden Data
          setRhythmData(data.rhythm);     // 👈 Set Rhythm Data
          setStats(data.weeklyStats);
          setCompanionTree(data.companionTree);
          setEarnedBadges(data.earnedBadges || []);
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoadingGarden(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Fetch Mood History from DB on Mount
  useEffect(() => {
    const fetchMoodHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`${API_BASE_URL}/api/students/mood`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json(); // Example: { "2026-07-05": "Stressed", "2026-07-06": "Great" }
          setMoodHistory(data);
          if (data[todayStr]) {
            setActiveMood(data[todayStr]);
            setIsCheckedIn(true);
          }
          checkWellbeingStatus(data);
        }
      } catch (error) {
        console.error("Failed to load mood history", error);
      }
    };
    fetchMoodHistory();
  }, []);

  const checkWellbeingStatus = (history) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const negativeMoods = ['Tired', 'Stressed'];
    const todayMood = history[todayStr];
    const yesterdayMood = history[yesterdayStr];

    if (negativeMoods.includes(todayMood) && negativeMoods.includes(yesterdayMood)) {
      setNeedsWellbeingBreak(true);
    } else {
      setNeedsWellbeingBreak(false);
    }
  };

  const handleMoodSelect = (mood) => {
    if (isCheckedIn) return;
    setActiveMood(mood);
  };

const logWellbeingActivity = async (type) => {
    try {
      let feedbackMessage = "Break logged! You're doing great.";

      if (type === 'Breather') {
        feedbackMessage = "Take a deep breath... you're doing amazing!";
      } else if (type === 'Mindful Break') {
        feedbackMessage = "Mindfulness is a superpower. You've got this!";
      } else if (type === 'Positive Note') {
        // Pick a random note from the array!
        const randomIndex = Math.floor(Math.random() * POSITIVE_NOTES.length);
        feedbackMessage = POSITIVE_NOTES[randomIndex];
      }

      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/students/wellbeing-log`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ activityType: type })
      });

      // 1. Parse the JSON so we can read the backend messages
      const data = await response.json();

      // 2. Intercept the 429 status code (Daily Limit Reached)
      if (response.status === 429) {
        alert(data.message); // Shows: "Daily limit reached! You have already taken 3 breaks today."
        return; // Stop right here so XP and UI stats don't update!
      }

      // 3. Handle successful logging
      if (response.ok) {
        // You can optionally show them how many breaks they have left
        alert(`${feedbackMessage}\n\n(Daily breaks remaining: ${data.breaksRemaining})`);

        // Update the stats state immediately!
        setStats(prevStats => ({
          ...prevStats,
          mindfulBreaks: prevStats.mindfulBreaks + 1
        }));

        // Update the XP Bar instantly (+2 XP)
        setCompanionTree(prevTree => {
          if (!prevTree) return prevTree;
          
          const newXP = prevTree.totalXP + 2;
          
          // Check if they leveled up instantly!
          if (newXP >= prevTree.nextLevelXP && prevTree.nextLevelXP !== "Max") {
            fetchDashboardData(); 
            return prevTree; 
          }

          return {
            ...prevTree,
            totalXP: newXP
          };
        });
      } else {
        // Fallback for any other backend errors
        alert(data.message || "Failed to log activity. Please try again.");
      }
    } catch (error) {
      console.error("Failed to log activity", error);
    }
  };

  const handleCheckIn = async () => {
    if (!activeMood || isCheckedIn) return;

    // 1. Optimistic UI Update
    const newHistory = { ...moodHistory, [todayStr]: activeMood };
    setMoodHistory(newHistory);
    setIsCheckedIn(true);
    checkWellbeingStatus(newHistory);

    // 2. Save to Database
    try {
      const token = localStorage.getItem('token');
      await fetch(`${API_BASE_URL}/api/students/mood`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ date: todayStr, mood: activeMood })
      });
    } catch (error) {
      console.error("Failed to save mood to DB", error);
    }
  };

  // --- REQUIREMENT 2: DYNAMIC UPCOMING TESTS ---
  const [upcomingTests, setUpcomingTests] = useState([]);
  const [loadingTests, setLoadingTests] = useState(true);
  const [completedSubjects, setCompletedSubjects] = useState([]);

  // useEffect(() => {
  //   const fetchSchedule = async () => {
  //     try {
  //       const token = localStorage.getItem('token');
  //       if (!token) return;

  //       const res = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
  //         headers: { 'Authorization': `Bearer ${token}` }
  //       });

  //       if (res.ok) {
  //         const data = await res.json();

  //         // 1. SAVE THE COMPLETED SUBJECTS FROM BACKEND
  //         if (data.completedSubjects) {
  //           setCompletedSubjects(data.completedSubjects);
  //         }

  //         // 2. PROCESS THE SCHEDULE
  //         calculateUpcomingTests(data);
  //       } else {
  //         setLoadingTests(false);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching schedule:", error);
  //       setLoadingTests(false);
  //     }
  //   };
  //   fetchSchedule();
  // }, []);

 // Replace your existing schedule useEffect with this version
 useEffect(() => {
  let isMounted = true;
  let intervalId;

  const fetchSchedule = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/api/tests/schedule`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok && isMounted) {
        const data = await res.json();

        if (data.completedSubjects) {
          setCompletedSubjects(data.completedSubjects);
        }

        // This updates the upcomingTests state, which forces React to re-render the buttons
        calculateUpcomingTests(data);
      }
    } catch (error) {
      console.error("Error fetching schedule:", error);
    } finally {
      if (isMounted) {
        setLoadingTests(false);
      }
    }
  };

  // Initial fetch on mount
  fetchSchedule();

  // Poll the backend every 4 seconds to catch when AI finishes grading
  intervalId = setInterval(fetchSchedule, 4000);

  return () => {
    isMounted = false;
    clearInterval(intervalId);
  };
}, []);

  const calculateUpcomingTests = (schedule) => {
    if (!schedule) {
      setLoadingTests(false);
      return;
    }

    // --- THE SMART FALLBACK ---
    // If dayAssignments is empty but they selected days and subjects, auto-assign it!
    let assignments = schedule.dayAssignments || {};

    if (Object.keys(assignments).length === 0 && schedule.days?.length > 0 && schedule.subjects?.length > 0) {
      schedule.days.forEach(day => {
        assignments[day] = schedule.subjects[0]; // Auto-assign the first subject to all days
      });
    }

    // If it's STILL empty after trying the fallback, show "No upcoming tests"
    if (Object.keys(assignments).length === 0) {
      setLoadingTests(false);
      return;
    }

    const dayMap = { 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6 };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const currentDayIdx = today.getDay();

    const tests = Object.entries(assignments).map(([dayStr, subId]) => {
      const targetDayIdx = dayMap[dayStr];
      let daysUntil = targetDayIdx - currentDayIdx;
      if (daysUntil < 0) daysUntil += 7;

      let dateLabel = '';
      if (daysUntil === 0) dateLabel = 'Today';
      else if (daysUntil === 1) dateLabel = 'Tomorrow';
      else dateLabel = `Next ${dayStr}`;

      const config = schedule.subjectConfigs?.[subId] || {};
      const meta = SUBJECT_META[subId] || { label: subId, icon: Target }; // Assuming Target is imported

      return {
        id: dayStr,
        subjectId: subId,
        meta,
        config,
        daysUntil,
        dateLabel,
        isToday: daysUntil === 0,
        completedAttemptData: schedule.completedAttemptsMap?.[subId.toLowerCase()] || null
      };
    });

    tests.sort((a, b) => a.daysUntil - b.daysUntil);
    setUpcomingTests(tests);
    setLoadingTests(false);
  };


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
        <div className="flex-1 overflow-y-auto px-6 pb-24 lg:px-10 scrollbar-hide pt-8">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Top Row: Mood & Upcoming Tests */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Mood Tracker */}
              <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-2">How are you feeling today?</h3>
                  <p className="text-sm text-neutral/60 mb-6">
                    {isCheckedIn ? "Thanks for checking in! Your mood is logged." : "Your mood helps us personalize your learning experience."}
                  </p>

                  <div className="flex justify-between items-center mb-8">
                    {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
                      const icons = [Smile, Smile, Meh, Frown, Frown];
                      const Icon = icons[i];
                      const colors = ['text-green-600', 'text-lime-600', 'text-yellow-500', 'text-orange-400', 'text-red-500'];
                      const bgColors = ['bg-green-50', 'bg-lime-50', 'bg-yellow-50', 'bg-orange-50', 'bg-red-50'];

                      const isSelected = activeMood === mood;
                      const opacityClass = isCheckedIn && !isSelected ? 'opacity-30' : 'opacity-100';

                      return (
                        <div
                          key={mood}
                          onClick={() => handleMoodSelect(mood)}
                          className={`flex flex-col items-center gap-2 ${!isCheckedIn ? 'cursor-pointer group' : 'cursor-default'} ${opacityClass} transition-all`}
                        >
                          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${bgColors[i]} flex items-center justify-center transition-transform ${isSelected ? 'scale-110 ring-2 ring-offset-2 ring-mist-green' : (!isCheckedIn && 'group-hover:scale-110')}`}>
                            <Icon className={`w-6 h-6 md:w-7 md:h-7 ${colors[i]}`} />
                          </div>
                          <span className={`text-[10px] md:text-xs font-medium ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral/60'}`}>{mood}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={handleCheckIn}
                  disabled={!activeMood || isCheckedIn}
                  className={`w-full py-3.5 rounded-2xl font-medium transition-all shadow-sm ${isCheckedIn
                    ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    : activeMood
                      ? 'bg-[#7C9A7B] text-white hover:bg-[#6A8569]'
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    }`}
                >
                  {isCheckedIn ? "Checked In ✅" : "Check-in Now"}
                </button>
              </div>

              {/* Upcoming Tests */}
              <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-serif text-neutral-900">Upcoming Tests</h3>
                  {upcomingTests.length > 0 && <button onClick={() => navigate('/tests')} className="text-sm font-medium text-[#7C9A7B] hover:text-[#5B7B5B]">Edit Schedule</button>}
                </div>

                <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {loadingTests ? (
                    <div className="flex flex-col items-center justify-center h-full text-neutral-400 gap-2">
                      <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-sm">Loading your schedule...</p>
                    </div>
                  ) : upcomingTests.length > 0 ? (
                    upcomingTests.map((test, idx) => {
                      const SubjectIcon = test.meta.icon;
                      const bgColors = ['bg-[#F2F5F2]', 'bg-[#FFF4ED]', 'bg-[#F4F0F9]', 'bg-[#F0F8FF]'];
                      const iconColors = ['text-[#7C9A7B]', 'text-orange-500', 'text-purple-500', 'text-blue-500'];
                      const iconBg = bgColors[idx % bgColors.length];
                      const iconColor = iconColors[idx % iconColors.length];

                      // 1. Identify the subject safely
                      const subjectKey = (test.subject || test.subjectId || 'maths').toLowerCase();

                      // 2. Check if it's completed (Requires the 'completedSubjects' state from your API!)
                      // const isCompleted = completedSubjects?.includes(subjectKey);
                      const isCompleted = test.isToday && completedSubjects?.includes(test.subjectId);

                      return (
                        <div key={test.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-mist-green/30 hover:border-mist-green/60 transition-colors gap-4 bg-[#FDFBF7]">
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center ${iconColor}`}>
                              <SubjectIcon className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-neutral-900 text-sm md:text-base">{test.meta.label} - {test.config.format}</h4>
                              <p className="text-xs text-neutral/60 mt-0.5 max-w-[200px] truncate">{test.config.chapter}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto">
                            <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-600">
                              <BarChart2 className="w-4 h-4 opacity-50" /> {test.config.difficulty}
                            </span>
                            <span className={`flex items-center gap-1.5 text-xs font-medium ${test.isToday ? 'text-green-600 font-bold' : 'text-neutral/60'}`}>
                              <Calendar className="w-4 h-4 opacity-50" /> {test.dateLabel}
                            </span>

                            {/* --- 3. UPDATED BUTTON LOGIC --- */}
                            {/* {isCompleted ? (
                              (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
                                <button 
                                  onClick={() => setSelectedReport(test.completedAttemptData)} 
                                  className="bg-[#5B7B5B]/10 text-[#5B7B5B] px-4 py-2 rounded-xl text-xs font-bold border border-[#5B7B5B]/30 hover:bg-[#5B7B5B]/20 transition-colors shadow-sm"
                                >
                                  View AI Report 📊
                                </button>
                              ) : (
                                <button disabled className="bg-neutral-100 text-[#5B7B5B] px-4 py-2 rounded-xl text-xs font-bold border border-[#5B7B5B]/30 cursor-not-allowed">
                                  Completed ✅
                                </button>
                              )
                            ): test.isToday ? (
                              <button
                              className="bg-[#7C9A7B] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#6A8569] transition-colors shadow-sm"
                              onClick={() => navigate('/testspaper', {
                                state: {
                                  subject: test.subject || test.subjectId || 'maths',
                                  testType: test.config.testType,
                                  format: test.config.format,
                                  difficulty: test.config.difficulty,
                                  chapters: test.config.chapters || test.config.chapter, // 👈 THE FIX! Pass the array
                                  focusType: test.config.focusType,
                                  topics: test.config.topics,
                                  board: test.board || "cbse",
                                  grade: test.grade || "10th"
                                }
                              })}
                            >
                              Start Test
                            </button>
                            ) : (
                              <button disabled className="bg-neutral-100 text-neutral-400 px-4 py-2 rounded-xl text-xs font-medium cursor-not-allowed">
                                Waiting
                              </button>
                            )} */}
                            {/* --- 3. UPDATED BUTTON LOGIC --- */}
                            {isCompleted ? (
                              // Is it a Subjective test where the user selected AI Check?
                              (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
                                
                                // STATE 1: AI successfully finished grading
                                test.completedAttemptData?.status === 'evaluated' ? (
                                  <button 
                                    onClick={() => setSelectedReport(test.completedAttemptData)} 
                                    className="bg-[#5B7B5B]/10 text-[#5B7B5B] px-4 py-2 rounded-xl text-xs font-bold border border-[#5B7B5B]/30 hover:bg-[#5B7B5B]/20 transition-colors shadow-sm"
                                  >
                                    View AI Report 📊
                                  </button>
                                
                                // STATE 2: AI hit an error or failed
                                ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
                                  <button disabled className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold border border-red-200 cursor-not-allowed">
                                    Evaluation Failed ❌
                                  </button>
                                
                                // STATE 3: AI is currently processing (Default fallback)
                                ) : (
                                  <button disabled className="bg-amber-50 text-amber-600 px-4 py-2 rounded-xl text-xs font-bold border border-amber-200 flex items-center gap-2 cursor-wait">
                                    <span className="relative flex h-2 w-2">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                                    </span>
                                    AI Grading...
                                  </button>
                                )

                              // For MCQ or Subjective (Self/Expert Check)
                              ) : (
                                <button disabled className="bg-neutral-100 text-[#5B7B5B] px-4 py-2 rounded-xl text-xs font-bold border border-[#5B7B5B]/30 cursor-not-allowed">
                                  Completed ✅
                                </button>
                              )
                            ) : test.isToday ? (
                              <button
                                className="bg-[#7C9A7B] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#6A8569] transition-colors shadow-sm"
                                onClick={() => navigate('/testspaper', {
                                  state: {
                                    subject: test.subject || test.subjectId || 'maths',
                                    testType: test.config.testType,
                                    format: test.config.format,
                                    difficulty: test.config.difficulty,
                                    chapters: test.config.chapters || test.config.chapter, 
                                    focusType: test.config.focusType,
                                    topics: test.config.topics,
                                    board: test.board || "cbse",
                                    grade: test.grade || "10th"
                                  }
                                })}
                              >
                                Start Test
                              </button>
                            ) : (
                              <button disabled className="bg-neutral-100 text-neutral-400 px-4 py-2 rounded-xl text-xs font-medium cursor-not-allowed">
                                Waiting
                              </button>
                            )}

                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center bg-[#F9FBF9] rounded-2xl border border-dashed border-mist-green/50 p-6">
                      <CalendarCheck className="w-10 h-10 text-mist-green mb-3" />
                      <h4 className="font-serif text-neutral-800 font-medium mb-1">No upcoming tests</h4>
                      <p className="text-xs text-neutral-500 mb-4">Set up a routine to start growing your wisdom tree.</p>
                      <button onClick={() => navigate('/scheduletest')} className="bg-[#7C9A7B] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[#6A8569] transition-colors">
                        Schedule a Test Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* --- Insights for You (Restored) --- */}
            {/* <div>
              <h3 className="text-xl font-serif text-neutral-900 mb-4 flex items-center gap-2">
                Insights for You <Leaf className="w-5 h-5 text-[#7C9A7B]" />
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F0F5F0] text-[#7C9A7B] flex items-center justify-center mb-4"><TrendingUp className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">Biology accuracy is improving steadily.</p>
                </div>
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF9E6] text-amber-600 flex items-center justify-center mb-4"><CalendarCheck className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">You were consistent 4 days this week. Keep it up!</p>
                </div>
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F0F9] text-purple-500 flex items-center justify-center mb-4"><Target className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">Short tests seem to improve your confidence.</p>
                </div>
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF4ED] text-orange-500 flex items-center justify-center mb-4"><Cloud className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">Long tests can be tiring. Take mindful breaks.</p>
                  <div className="absolute top-4 right-4 opacity-20"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6C22 6 20 5 18 6C16.92 6.54 15 8 15 8C15 8 13 8 12 9C10.74 10.26 11 13 11 13C11 13 10 14 8 14C5 14 3 13 3 13C3 13 4 15 7 16C9 16.67 12 16 12 16C12 16 15 17 18 15C20.67 13.22 22 10 22 10C22 10 21 11 20 11C19 11 18 10 18 10C18 10 20 8 22 6Z" /></svg></div>
                </div>
              </div>
            </div> */}

{/* --- Insights for You (Now Fully Dynamic!) --- */}
<div id="insights">
              <h3 className="text-xl font-serif text-neutral-900 mb-4 flex items-center gap-2">
                Insights for You <Leaf className="w-5 h-5 text-[#7C9A7B]" />
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                
                {/* 1. Dynamic Top Subject Insight */}
              {/* 1. Dynamic Top Subject Insight */}
              <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F0F5F0] text-[#7C9A7B] flex items-center justify-center mb-4"><TrendingUp className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    <span className="capitalize font-bold">
                      {/* 👇 THE FIX: We filter(t => t.hasTakenTest) BEFORE finding the highest score! */}
                      {topicStats.filter(t => t.hasTakenTest).length > 0 
                        ? topicStats.filter(t => t.hasTakenTest).reduce((prev, current) => (prev.avgScore > current.avgScore) ? prev : current).subject 
                        : "Your overall"}
                    </span> accuracy is looking strong and steady.
                  </p>
                </div>

                {/* 2. Dynamic Consistency Insight */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF9E6] text-amber-600 flex items-center justify-center mb-4"><CalendarCheck className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    {stats.daysConsistent > 0 
                      ? <>You were consistent <span className="font-bold">{stats.daysConsistent} day{stats.daysConsistent !== 1 ? 's' : ''}</span> this week. Keep it up!</> 
                      : "Take a quick test today to start building your consistency streak!"}
                  </p>
                </div>

                {/* 3. Dynamic Test Preference Insight */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F0F9] text-purple-500 flex items-center justify-center mb-4"><Target className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    {rhythmData?.testPreference === 'MCQs' 
                      ? "Short, quick format tests seem to really improve your confidence." 
                      : rhythmData?.testPreference === 'Long Form' 
                        ? "Deep-dive subjective tests are showcasing your deep knowledge." 
                        : "A balanced mix of test formats is keeping your mind sharp."}
                  </p>
                </div>

                {/* 4. Dynamic Wellbeing Insight */}
                <div className="bg-white border border-mist-green/30 p-6 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF4ED] text-orange-500 flex items-center justify-center mb-4"><Cloud className="w-6 h-6" /></div>
                  <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                    {stats.mindfulBreaks > 0 
                      ? <>You logged <span className="font-bold">{stats.mindfulBreaks} mindful break{stats.mindfulBreaks !== 1 ? 's' : ''}</span> recently. Great work-rest balance!</>
                      : "Long study sessions can be tiring. Don't forget to take mindful breaks."}
                  </p>
                  <div className="absolute top-4 right-4 opacity-20"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6C22 6 20 5 18 6C16.92 6.54 15 8 15 8C15 8 13 8 12 9C10.74 10.26 11 13 11 13C11 13 10 14 8 14C5 14 3 13 3 13C3 13 4 15 7 16C9 16.67 12 16 12 16C12 16 15 17 18 15C20.67 13.22 22 10 22 10C22 10 21 11 20 11C19 11 18 10 18 10C18 10 20 8 22 6Z" /></svg></div>
                </div>
              </div>
            </div>

            {/* --- Achievements & Explore Section (Restored) --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8 mt-8">

            
             {/* --- DYNAMIC ACHIEVEMENTS / BADGES --- */}
             <div className="xl:col-span-4 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col hover:shadow-md transition-shadow" id="achievements">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-serif text-neutral-900">Achievements</h3>
                  <button className="text-xs font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors">View All</button>
                </div>
                
                <div className="flex items-center justify-around gap-2 flex-1">
                  {earnedBadges.length > 0 ? (
                    [...earnedBadges]
                      .sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned))
                      .slice(0, 3)
                      .map((badge, idx) => {
                        const ui = getDashboardBadgeUI(badge.badgeName);
                        const Icon = ui.icon;
                        
                        const nameParts = badge.badgeName.split(' ');
                        const firstName = nameParts[0];
                        const secondName = nameParts.slice(1).join(' ');

                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative">
                            <div className="relative">
                              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[40%] bg-gradient-to-br ${ui.bg} border-[5px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] flex items-center justify-center mb-3 group-hover:-translate-y-1 transition-transform`}>
                                <Icon className={`w-7 h-7 md:w-8 md:h-8 ${ui.color} ${badge.badgeName === 'Reflection Star' ? 'fill-amber-500' : ''}`} />
                              </div>
                              
                              {badge.count > 1 && (
                                <div className="absolute -top-1 -right-1 bg-[#5B7B5B] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm border-2 border-white z-10">
                                  x{badge.count}
                                </div>
                              )}
                            </div>
                            
                            <p className="font-semibold text-neutral-800 text-xs md:text-sm leading-tight">
                              {firstName}<br />{secondName}
                            </p>
                          </div>
                        );
                      })
                  ) : (
                    <div className="text-sm text-neutral-500 italic w-full text-center">
                      Take your first test to unlock achievements!
                    </div>
                  )}
                </div>
              </div>

              {/* Explore & Excel Card */}
              <div className="xl:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-6">
                  <h3 className="text-lg font-serif text-neutral-900">Explore & Excel</h3>
                  <p className="text-sm text-neutral/60 font-medium">Shine brighter. Go deeper. Become your best.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                  <div className="bg-gradient-to-b from-[#F9F5FF] to-[#FAF5FF] border border-purple-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple-500 mb-3 shadow-sm group-hover:scale-110 transition-transform"><Lightbulb className="w-6 h-6" /></div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Curiosity<br />Labs</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Explore intriguing questions and real world connections.</p>
                    <button className="w-full bg-purple-100 text-purple-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-purple-200 transition-colors">Explore</button>
                  </div>
                  <div className="bg-gradient-to-b from-[#FFFBEB] to-[#FEF3C7] border border-amber-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-500 mb-3 shadow-sm group-hover:scale-110 transition-transform"><Trophy className="w-6 h-6" /></div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Mastery<br />Challenges</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Challenge yourself with advanced problems.</p>
                    <button className="w-full bg-amber-100 text-amber-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-amber-200 transition-colors">Start Challenge</button>
                  </div>
                  <div className="bg-gradient-to-b from-[#F0FDF4] to-[#ECFDF5] border border-green-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-600 mb-3 shadow-sm group-hover:scale-110 transition-transform"><Telescope className="w-6 h-6" /></div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Explore<br />Beyond</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Go beyond the syllabus and discover amazing topics.</p>
                    <button className="w-full bg-green-100 text-green-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-green-200 transition-colors">Discover</button>
                  </div>
                  <div className="bg-gradient-to-b from-[#EFF6FF] to-[#EFF6FF] border border-blue-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-500 mb-3 shadow-sm group-hover:scale-110 transition-transform"><Compass className="w-6 h-6" /></div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Deep Dive<br />Mode</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Understand concepts deeply and master them with clarity.</p>
                    <button className="w-full bg-blue-100 text-blue-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-blue-200 transition-colors">Dive Deep</button>
                  </div>
                  <div className="relative bg-gradient-to-b from-[#FFF5F1] to-[#FFF5F1] border border-orange-100 rounded-2xl p-4 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1 transition-transform shadow-sm hover:shadow md:col-span-1 col-span-2">
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">New</span>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-orange-500 mb-3 shadow-sm group-hover:scale-110 transition-transform"><Rocket className="w-6 h-6" /></div>
                    <h4 className="text-xs font-bold text-neutral-900 mb-2">Innovation<br />Projects</h4>
                    <p className="text-[9px] text-neutral-500 leading-relaxed mb-4 flex-1">Work on exciting projects and build your portfolio.</p>
                    <button className="w-full bg-orange-100 text-orange-700 py-1.5 rounded-lg text-[10px] font-bold hover:bg-orange-200 transition-colors">Create</button>
                  </div>
                </div>
                <div className="bg-[#FDFBF7] border border-mist-green/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center shrink-0"><Award className="w-7 h-7 text-amber-500" /></div>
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

            {/* Middle Row: Growth Tree & Rhythm (Restored) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="resultpage">
              {companionTree && (
  <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] relative overflow-hidden flex flex-col hover:shadow-md transition-shadow">
    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-8 gap-4 relative z-10">
      <div>
        <div className="flex items-center gap-3 mb-1">
          {/* Custom Name (e.g., "pika") */}
          <h3 className="text-xl md:text-2xl font-serif text-neutral-900 font-bold capitalize">
            {companionTree.customName}
          </h3>
          
          {/* Dynamic Species and Colors */}
          <span className={`bg-neutral-50 ${getTreeStyles(companionTree.species).text} text-[10px] font-bold px-2.5 py-1 rounded-lg border ${getTreeStyles(companionTree.species).border} shadow-sm flex items-center gap-1`}>
            {companionTree.species} {getTreeStyles(companionTree.species).emoji}
          </span>
        </div>
        
        {/* Dynamic Subtitle */}
        <p className="text-sm font-medium text-neutral-600 italic">
          "{companionTree.subtitle}"
        </p>
      </div>
    </div>

    <div className="flex-1 flex flex-col-reverse lg:flex-row relative z-10 gap-8 items-center">
      <div className="w-full lg:w-1/3 space-y-4">
        <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
          <p className="text-[10px] font-bold text-neutral-400 uppercase">Personality</p>
          <p className="text-sm font-bold text-neutral-800">Growing Strong</p>
        </div>
        
        <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
          <div className="flex justify-between items-end mb-1">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Evolution Status</p>
            {/* Show XP if they haven't reached max level */}
            {companionTree.nextLevelXP !== "Max" && (
              <p className="text-[10px] font-bold text-[#7C9A7B]">
                {companionTree.totalXP} / {companionTree.nextLevelXP} XP
              </p>
            )}
          </div>
          
          {/* Dynamic Stage Label & Level Number! */}
          <p className="text-sm font-bold text-neutral-800">
            Level {companionTree.currentLevel}:  {getTreeStyles(companionTree.species).emoji}
          </p>

          {/* XP Progress Bar */}
          {companionTree.nextLevelXP !== "Max" && (
            <div className="w-full bg-neutral-200 rounded-full h-1.5 mt-2 overflow-hidden">
              <div 
                className="h-1.5 rounded-full bg-[#7C9A7B] transition-all duration-1000" 
                style={{ width: `${Math.min((companionTree.totalXP / companionTree.nextLevelXP) * 100, 100)}%` }}
              ></div>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex-1 flex items-end justify-center relative min-h-[200px]">
        {/* Dynamic Image! */}
        <img 
          src={companionTree.stageImage} 
          alt={companionTree.species} 
          className="h-48 md:h-56 object-contain animate-float drop-shadow-2xl z-10 hover:scale-105 transition-transform" 
        />
        <div className="absolute bottom-2 w-40 h-8 bg-black/10 rounded-[100%] blur-xl"></div>
      </div>
    </div>
    
    <button onClick={() => navigate('/resultpage')} className="mt-6 w-full bg-white border-2 border-mist-green/30 text-neutral-800 py-3 rounded-2xl text-sm font-bold hover:bg-mist-green/10 transition-colors flex items-center justify-center gap-2">
      View Growth Timeline <ArrowRight className="w-4 h-4" />
    </button>
  </div>
)}

              <div className="bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Your Learning Rhythm</h3>
                  <p className="text-sm text-neutral/60 mb-6">Understand your learning pattern.</p>

                  <div className="w-full h-32 mb-6 relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7E9B7E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient)" opacity="0.2" />
                      <defs><linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7E9B7E" /><stop offset="100%" stopColor="#7E9B7E" stopOpacity="0" /></linearGradient></defs>
                      <circle cx="100" cy="50" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                      <circle cx="200" cy="60" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                      <circle cx="300" cy="20" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                      <circle cx="400" cy="70" r="4" fill="#fff" stroke="#7E9B7E" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="text-center flex flex-col items-center">
                      <Sun className="w-5 h-5 text-amber-500 mb-2 opacity-80" />
                      <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Best Focus Time</p>
                      {/* 👇 DYNAMIC FOCUS TIME */}
                      <p className="font-serif text-neutral-900 font-medium text-sm capitalize">{rhythmData?.focusTime || 'Evenings'}</p>
                    </div>
                    <div className="text-center flex flex-col items-center border-l border-r border-mist-green/30 px-2">
                      <Calendar className="w-5 h-5 text-neutral-400 mb-2 opacity-80" />
                      <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Preferred Test</p>
                      {/* 👇 DYNAMIC PREFERRED TEST */}
                      <p className="font-serif text-neutral-900 font-medium text-sm capitalize">{rhythmData?.testPreference || 'Balanced'}</p>
                    </div>
                    <div className="text-center flex flex-col items-center">
                      <Leaf className="w-5 h-5 text-[#7C9A7B] mb-2 opacity-80" />
                      <p className="text-[10px] text-neutral/50 uppercase tracking-wider font-semibold mb-1">Focus Streak</p>
                      {/* 👇 DYNAMIC STREAK */}
                      <p className="font-serif text-neutral-900 font-medium text-sm">
                        {rhythmData?.streak || 0} {rhythmData?.streak === 1 ? 'Day' : 'Days'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F6F8F6] p-4 rounded-2xl flex items-center justify-between border border-[#7C9A7B]/20">
                    {/* 👇 DYNAMIC INSIGHT TEXT BASED ON THEIR ACTUAL PREFERENCES */}
                    <p className="text-xs font-medium text-neutral-700 leading-relaxed pr-4">
                      You show the best performance taking <span className="font-bold">{rhythmData?.testPreference || 'balanced'}</span> tests during the <span className="font-bold lowercase">{rhythmData?.focusTime || 'evening'}</span>.
                    </p>
                    <Leaf className="w-8 h-8 text-[#7C9A7B] opacity-40 shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* Topic Garden & Journey This Week (Restored) */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow flex flex-col justify-between min-h-[300px]">
                <div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-1">Topic Garden</h3>
                  <p className="text-sm text-neutral/60 mb-8">A quick look at how your focus subjects are growing based on your test scores and consistency.</p>
                </div>

                {/* CONDITIONAL RENDERING BASED ON FETCHED DATA */}
                {isLoadingGarden ? (
                  <div className="flex-1 flex items-center justify-center mb-8">
                    <div className="w-8 h-8 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : topicStats.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center mb-8">
                    <Leaf className="w-10 h-10 text-[#5B7B5B] mb-3 opacity-30" />
                    <p className="font-semibold text-neutral-700">Your garden is empty.</p>
                    <p className="text-xs text-neutral-500 mt-1">Add focus subjects or schedule tests to plant seeds!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {topicStats.map((stat, idx) => {
                      // 👇 CHANGED THIS LINE: Added stat.hasTakenTest here!
                      const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
                      const visual = PLANT_STATES[statusKey];

                      return (
                        <div key={idx} className="flex flex-col items-center text-center group cursor-pointer">
                          <div className="h-24 w-full flex items-end justify-center mb-3">
                            <img
                              src={visual.img}
                              alt={visual.label}
                              className={`${visual.imgClasses} object-contain group-hover:scale-110 transition-transform origin-bottom`}
                            />
                          </div>
                          <p className="font-semibold text-neutral-800 text-sm capitalize">{stat.subject}</p>
                          <p className={`text-[11px] font-medium ${visual.color}`}>
                            {visual.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-mist-green/30 pt-4 mt-auto">
                  <p className="text-xs text-neutral-600 font-medium">Nurture each topic with consistent practice and revision.</p>
                  <Leaf className="w-5 h-5 text-[#7C9A7B] opacity-50 shrink-0" />
                </div>
              </div>

              <div className="xl:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-mist-green/40 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow flex flex-col justify-between" id="journey">
                <div><h3 className="text-lg font-serif text-neutral-900 mb-1">Your Journey This Week</h3><p className="text-sm text-neutral/60 mb-8">Small steps. Real progress.</p></div>
                <div className="grid grid-cols-4 gap-2 mb-8 divide-x divide-mist-green/40">
                  <div className="flex flex-col items-center text-center px-1">
                    <BookOpen className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">{stats.testsTaken}</p>
                    <p className="text-[10px] text-neutral-500">Tests Taken</p>
                  </div>

                  <div className="flex flex-col items-center text-center px-1">
                    <CalendarCheck className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">{stats.daysConsistent}</p>
                    <p className="text-[10px] text-neutral-500">Days Consistent</p>
                  </div>

                  <div className="flex flex-col items-center text-center px-1">
                    <Target className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">{stats.topicsImproving}</p>
                    <p className="text-[10px] text-neutral-500">Topics Improving</p>
                  </div>

                  <div className="flex flex-col items-center text-center px-1">
                    <Leaf className="w-6 h-6 text-[#7C9A7B] mb-3" />
                    <p className="text-xl font-serif text-neutral-900 font-semibold mb-1">{stats.mindfulBreaks}</p>
                    <p className="text-[10px] text-neutral-500">Mindful Breaks</p>
                  </div>
                </div>
                <div className="bg-[#F0F5F0] p-4 rounded-2xl flex items-center justify-center gap-2 border border-[#7C9A7B]/20 text-center"><p className="text-xs font-medium text-[#5B7B5B]">You are building a strong learning habit. Keep going!</p><Sparkles className="w-4 h-4 text-[#7C9A7B]" /></div>
              </div>
            </div>

            {/* --- REQUIREMENT 1: SMART WELLBEING CORNER --- */}
            {/* WELLBEING CORNER WITH TIMER */}
            <div ref={wellbeingRef} className={`rounded-3xl p-6 md:p-8 border transition-all relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-6 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md ${needsWellbeingBreak ? 'bg-[#FFF9F5] border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-400/50' : 'bg-white border-mist-green/40'}`} id="wellbeing">
              
              {/* Hidden Audio Element for Background Music */}
{/* NEW LOCAL FILE */}

<audio ref={audioRef} src={calmMusic} loop preload="auto"></audio>              <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 relative flex items-center justify-center">
                <img src="/src/assets/Caracters/GirlMeditation.webp" alt="Wellbeing" className="w-full h-full object-contain relative z-10" />
                <Leaf className="w-12 h-12 text-[#7C9A7B] opacity-10 absolute left-0 bottom-4" />
                <Leaf className="w-8 h-8 text-[#7C9A7B] opacity-10 absolute right-0 top-4 scale-x-[-1]" />
              </div>

              <div className="flex-1 w-full text-center md:text-left relative z-10 min-h-[140px] flex flex-col justify-center">
                
                {/* --- DEFAULT VIEW --- */}
                {!activeBreak ? (
                  <>
                    <h3 className={`text-lg font-serif mb-1 flex items-center justify-center md:justify-start gap-2 ${needsWellbeingBreak ? 'text-amber-800' : 'text-neutral-900'}`}>
                      Wellbeing Corner <Heart className={`w-4 h-4 ${needsWellbeingBreak ? 'text-red-500 animate-pulse' : 'text-neutral-400'}`} />
                    </h3>
                    <p className={`text-sm mb-6 ${needsWellbeingBreak ? 'text-amber-700 font-medium' : 'text-neutral/60'}`}>
                      {needsWellbeingBreak ? "We noticed you've been feeling stressed or tired lately. Please take a mindful break before your next test." : "Your well-being matters as much as your studies."}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => startBreak('Breather')}
                        className={`flex-1 flex items-center justify-center md:justify-start gap-3 p-3 rounded-2xl transition-colors group ${needsWellbeingBreak ? 'bg-amber-100/50 hover:bg-amber-100 border border-amber-200' : 'bg-[#FDFBF7] border border-mist-green/50 hover:bg-[#F5F2EA]'}`}
                      >
                        <Wind className={`w-5 h-5 group-hover:-translate-y-0.5 transition-transform ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#7C9A7B]'}`} />
                        <div className="text-left"><p className={`text-xs font-semibold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-800'}`}>Take a Breather</p><p className="text-[10px] text-neutral-500">2 min breathing</p></div>
                      </button>

                      <button
                        onClick={() => startBreak('Mindful Break')}
                        className={`flex-1 flex items-center justify-center md:justify-start gap-3 p-3 rounded-2xl transition-colors group ${needsWellbeingBreak ? 'bg-amber-100/50 hover:bg-amber-100 border border-amber-200' : 'bg-[#FDFBF7] border border-mist-green/50 hover:bg-[#F5F2EA]'}`}
                      >
                        <Leaf className={`w-5 h-5 group-hover:-translate-y-0.5 transition-transform ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#7C9A7B]'}`} />
                        <div className="text-left"><p className={`text-xs font-semibold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-800'}`}>Mindful Break</p><p className="text-[10px] text-neutral-500">Music + Relax</p></div>
                      </button>

                      <button
                        onClick={() => logWellbeingActivity('Positive Note')}
                        className={`flex-1 flex items-center justify-center md:justify-start gap-3 p-3 rounded-2xl transition-colors group ${needsWellbeingBreak ? 'bg-amber-100/50 hover:bg-amber-100 border border-amber-200' : 'bg-[#FDFBF7] border border-mist-green/50 hover:bg-[#F5F2EA]'}`}
                      >
                        <Heart className="w-5 h-5 text-amber-500 group-hover:-translate-y-0.5 transition-transform" />
                        <div className="text-left"><p className={`text-xs font-semibold ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-800'}`}>Positive Note</p><p className="text-[10px] text-neutral-500">You've got this!</p></div>
                      </button>
                    </div>
                  </>
                ) : (
                  
                  /* --- ACTIVE TIMER VIEW --- */
                  <div className="flex flex-col items-center md:items-start animate-in fade-in duration-500">
                    <h3 className="text-lg font-serif mb-2 text-[#5B7B5B] flex items-center gap-2">
                      {activeBreak === 'Mindful Break' ? <Leaf className="w-5 h-5 animate-pulse" /> : <Wind className="w-5 h-5 animate-bounce" />}
                      {activeBreak} in progress...
                    </h3>
                    
                    <div className="flex items-center gap-4 my-2">
                      <div className="bg-[#F0F5F0] border-2 border-[#5B7B5B]/30 rounded-2xl px-6 py-3 shadow-inner">
                        <span className="text-4xl font-mono font-bold text-[#5B7B5B] tracking-wider">
                          {formatTime(timeLeft)}
                        </span>
                      </div>
                      <button 
                        onClick={cancelBreak}
                        className="text-xs font-semibold text-neutral-500 hover:text-red-500 underline underline-offset-2 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                    <p className="text-xs text-neutral-500 mt-2 italic">
                      {activeBreak === 'Mindful Break' ? "Close your eyes, listen to the music, and relax." : "Inhale deeply, exhale slowly."}
                    </p>
                  </div>
                )}
              </div>

              <div className={`w-full md:w-48 xl:w-64 rounded-2xl p-5 border relative shrink-0 ${needsWellbeingBreak ? 'bg-amber-50 border-amber-200' : 'bg-[#FFF9F5] border-amber-100'}`}>
                <Sparkles className="w-4 h-4 text-amber-400 absolute top-3 right-3" />
                <p className={`text-sm font-serif text-center leading-relaxed font-medium pt-2 pb-6 ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-800'}`}>"Be proud of how far you've come. Keep going."</p>
                <Leaf className={`w-8 h-8 absolute bottom-2 right-2 scale-x-[-1] ${needsWellbeingBreak ? 'text-amber-500/20' : 'text-amber-600/30'}`} />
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

        {/* 🌟 ADDED: THE AI REPORT MODAL 🌟 */}
        {/* Renders over the dashboard when a report is selected */}
        <AiReportModal 
          report={selectedReport} 
          onClose={() => setSelectedReport(null)} 
        />

      </main>
    </div>
  );
}

// 🌟 ADDED: MODAL COMPONENT DEFINITION 🌟
const AiReportModal = ({ report, onClose }) => {
  if (!report) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#FDFBF7] border border-[#5B7B5B]/30 rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5">
        
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <h3 className="font-serif text-lg font-bold text-neutral-900">AI Evaluation Report 🤖</h3>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-900 font-bold text-xl px-2 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
            <span className="text-sm font-semibold text-neutral-700">Total Score Secured:</span>
            <span className="px-3 py-1 bg-[#5B7B5B]/10 text-[#5B7B5B] font-bold rounded-lg text-sm border border-[#5B7B5B]/20">
              {report.scoreSecured || 0} Marks
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm space-y-2">
            <h4 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">Overall Feedback</h4>
            <p className="text-neutral-600 text-sm italic leading-relaxed">
              "{report.overallAiFeedback || "Your test has been successfully evaluated."}"
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="bg-[#7C9A7B] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#6A8569] transition-colors shadow-sm"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

// Needed for a quick icon fix inside the component since we didn't import Calculator & Sun globally
function Calculator(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16.01" y1="14" y2="14" /><line x1="16" x2="16.01" y1="18" y2="18" /><line x1="16" x2="16.01" y1="10" y2="10" /><line x1="12" x2="12.01" y1="14" y2="14" /><line x1="12" x2="12.01" y1="18" y2="18" /><line x1="12" x2="12.01" y1="10" y2="10" /><line x1="8" x2="8.01" y1="14" y2="14" /><line x1="8" x2="8.01" y1="18" y2="18" /><line x1="8" x2="8.01" y1="10" y2="10" />
    </svg>
  );
}

function Sun(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}