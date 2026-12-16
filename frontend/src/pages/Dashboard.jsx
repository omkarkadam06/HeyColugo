import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { reportTestStatusIfChanged } from '../utils/appBridge'; // 📱 NEW
import calmMusic from '/assets/calm-music.mp3';

// 🌟 Import your new dynamic tree component 🌟
import MyTree from './MyTree';

import {
  LayoutDashboard, FileText, Map, Sprout, Lightbulb, Heart,
  Trophy, User, Settings, Menu, X, Bell, Calendar, ChevronDown, Zap,
  Smile, Frown, Meh, BarChart2, MoreVertical, ArrowUpRight, Shield, Link, Book,
  TrendingUp, CalendarCheck, Target, Cloud, BookOpen, Wind, Sparkles, Leaf, Brain, Star, Telescope, Compass, Rocket, Award, ArrowRight,
  Microscope, Pi, BookOpenText, Landmark, FlaskConical, Atom, Shapes, Globe, ChevronLeft, ChevronRight
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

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
  const scrollContainerRef = useRef(null);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [pauseMarquee, setPauseMarquee] = useState(false);
  const [stats, setStats] = useState({
    testsTaken: 0,
    daysConsistent: 0,
    topicsImproving: 0,
    mindfulBreaks: 0
  });

  const navigate = useNavigate();
  const location = useLocation();

  const [activeSeedId] = useState(() => localStorage.getItem('userTreeType') || 'mango');
  const [customTreeName] = useState(() => localStorage.getItem('userTreeName') || 'My Wisdom Tree');

  // const PLANT_STATES = {
  //   thriving: { label: "Thriving", img: "/assets/PlantGrowth/Thriving.webp", color: "text-[#5B7B5B]", imgClasses: "h-[90%] opacity-100 drop-shadow-md" },
  //   growing_steady: { label: "Growing Steady", img: "/assets/PlantGrowth/GrowingSteady.webp", color: "text-[#7C9A7B]", imgClasses: "h-[80%] opacity-100 drop-shadow-sm" },
  //   needs_care: { label: "Needs Care", img: "/assets/PlantGrowth/NeedCares.webp", color: "text-amber-500", imgClasses: "h-[75%] opacity-90 drop-shadow-sm" },
  //   revision_needed: { label: "Revision Needed", img: "/assets/PlantGrowth/RevisionNeeded.webp", color: "text-red-400", imgClasses: "h-[70%] opacity-80 grayscale-[20%]" }
  // };

const PLANT_STATES = {
    thriving: {
      label: "Thriving",
      weatherLabel: "Sunny",
      img: "/assets/PlantGrowth/Thriving.webp",
      color: "text-emerald-900",
      cardBg:
        "bg-gradient-to-b from-amber-100/75 via-emerald-50/90 to-teal-100/65 border-emerald-300/80 shadow-[0_8px_22px_-4px_rgba(16,185,129,0.22)] hover:border-amber-300",
      soilBg: "bg-gradient-to-r from-emerald-500/35 via-amber-400/35 to-emerald-500/35",
      weatherPill: "bg-amber-100/90 text-amber-800 border-amber-300/70",
      pillClasses: "bg-emerald-500 text-white border-emerald-400 shadow-xs",
      dotClasses: "bg-amber-200",
      imgClasses: "h-[92%] opacity-100 drop-shadow-[0_6px_12px_rgba(16,185,129,0.28)] animate-plant-thrive"
    },
    growing_steady: {
      label: "Growing Steady",
      weatherLabel: "Breezy",
      img: "/assets/PlantGrowth/GrowingSteady.webp",
      color: "text-[#3E573E]",
      cardBg:
        "bg-gradient-to-b from-sky-100/75 via-[#EFF6EF] to-emerald-50/75 border-sky-200/80 shadow-[0_6px_18px_-4px_rgba(56,189,248,0.16)] hover:border-[#5B7B5B]/50",
      soilBg: "bg-[#5B7B5B]/35",
      weatherPill: "bg-sky-100/90 text-sky-800 border-sky-200/80",
      pillClasses: "bg-[#E4EFE4] text-[#3E573E] border-[#7C9A7B]/40",
      dotClasses: "bg-[#5B7B5B]",
      imgClasses: "h-[82%] opacity-100 drop-shadow-[0_4px_8px_rgba(91,123,91,0.22)] animate-plant-sway"
    },
    needs_care: {
      label: "Needs Care",
      weatherLabel: "Dry Heat",
      img: "/assets/PlantGrowth/NeedCares.webp",
      color: "text-amber-900",
      cardBg:
        "bg-gradient-to-b from-orange-100/90 via-amber-50/85 to-yellow-50/70 border-amber-300/85 shadow-[0_6px_18px_-4px_rgba(245,158,11,0.22)] hover:border-orange-400",
      soilBg: "bg-amber-600/30",
      weatherPill: "bg-orange-100/90 text-orange-800 border-orange-300/70",
      pillClasses: "bg-amber-100 text-amber-900 border-amber-300",
      dotClasses: "bg-orange-500 animate-ping",
      imgClasses: "h-[76%] opacity-95 drop-shadow-[0_4px_8px_rgba(245,158,11,0.24)] animate-plant-thirsty"
    },
    revision_needed: {
      label: "Revision Needed",
      weatherLabel: "Rainy",
      img: "/assets/PlantGrowth/RevisionNeeded.webp",
      color: "text-rose-800",
      cardBg:
        "bg-gradient-to-b from-slate-200/85 via-indigo-50/65 to-rose-100/75 border-slate-300/80 shadow-[0_6px_18px_-4px_rgba(100,116,139,0.2)] hover:border-rose-300",
      soilBg: "bg-slate-400/35",
      weatherPill: "bg-slate-200/90 text-slate-700 border-slate-300/80",
      pillClasses: "bg-rose-100 text-rose-800 border-rose-300/80",
      dotClasses: "bg-rose-500 animate-ping",
      imgClasses: "h-[72%] opacity-85 grayscale-[15%] drop-shadow-[0_4px_8px_rgba(100,116,139,0.22)] animate-plant-wilted"
    }
  };

  const getDashboardBadgeUI = (badgeName) => {
    const dict = {
      "Growing Mind": { icon: Sprout, color: "text-emerald-700", bg: "from-emerald-100 to-emerald-50" },
      "Curious Explorer": { icon: Compass, color: "text-blue-600", bg: "from-blue-100 to-sky-50" },
      "Deep Thinker": { icon: Brain, color: "text-purple-600", bg: "from-purple-100 to-fuchsia-50" },
      "Consistency Champion": { icon: CalendarCheck, color: "text-orange-600", bg: "from-orange-100 to-amber-50" },
      "Strong Roots": { icon: Leaf, color: "text-emerald-700", bg: "from-emerald-100 to-teal-50" },
      "Purposeful Learner": { icon: Target, color: "text-teal-700", bg: "from-teal-100 to-cyan-50" },
      "Resilient Learner": { icon: Shield, color: "text-indigo-600", bg: "from-indigo-100 to-blue-50" },
      "Connection Maker": { icon: Link, color: "text-pink-600", bg: "from-pink-100 to-rose-50" },
      "Lifelong Learner": { icon: Book, color: "text-cyan-700", bg: "from-cyan-100 to-sky-50" },
      "Reflection Star": { icon: Star, color: "text-amber-500", bg: "from-amber-100 to-yellow-50" }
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

  const DAILY_NOTES = [
    "Deep roots make strong trees. Let's grow a little more today! 🌳",
    "Small steps lead to beautiful growth. Welcome back! 🌿",
    "No rush, no stress. Just steady, beautiful progress. 🍃",
    "Watering your mind today? We're so glad you're here. 💧",
    "Your potential is ready to bloom. Let's get started! 🌸",
    "Bring the sunshine! Let's nurture your goals today. ☀️",
    "Every effort you make today blossoms tomorrow. 🌱",
    "Breathe in, focus out. Your study sanctuary is ready. 🧘",
    "A magnificent forest starts with a single seed. Keep going! 🌲",
    "Showing up is half the journey. Proud of you for being here! ✨"
  ];

  const getDailyNote = () => {
    const today = new Date();
    const daySeed = (today.getFullYear() * 10000) + ((today.getMonth() + 1) * 100) + today.getDate();
    const index = daySeed % DAILY_NOTES.length;
    return DAILY_NOTES[index];
  };

  const getPlantStatus = (avgScore, daysSinceLast, hasTakenTest) => {
    if (!hasTakenTest) return 'growing_steady';
    if (daysSinceLast > 14) return 'revision_needed';
    if (daysSinceLast > 7) return 'needs_care';
    if (avgScore < 35) return 'revision_needed';
    if (avgScore < 50) return 'needs_care';
    if (avgScore >= 80) return 'thriving';
    return 'growing_steady';
  };

  const treeTypes = {
    mango: { species: "Mango Tree", emoji: "🥭", personality: "Steady & Reliable", message: "Great things take time.", themeColor: "text-amber-500", borderColor: "border-amber-500/20", imagePath: "/assets/TreeType/MangoTree.webp" },
    cherry: { species: "Cherry Blossom Tree", emoji: "🌸", personality: "Creative & Curious", message: "Growth can be beautiful too.", themeColor: "text-pink-500", borderColor: "border-pink-500/20", imagePath: "/assets/TreeType/CherryBlossom.webp" },
    apple: { species: "Apple Tree", emoji: "🍎", personality: "Explorer & Achiever", message: "Every effort bears fruit.", themeColor: "text-red-500", borderColor: "border-red-500/20", imagePath: "/assets/TreeType/AppleTree.webp" },
    orange: { species: "Orange Tree", emoji: "🍊", personality: "Energetic & Optimistic", message: "Keep growing, keep shining.", themeColor: "text-orange-500", borderColor: "border-orange-500/20", imagePath: "/assets/TreeType/OrangeTree.webp" },
    gulmohar: { species: "Gulmohar Tree", emoji: "🌺", personality: "Bold & Confident", message: "Stand out by growing.", themeColor: "text-red-600", borderColor: "border-red-600/20", imagePath: "/assets/TreeType/GulmoharTree.webp" }
  };

  const getTreeStyles = (species = "") => {
    const name = species.toLowerCase();
    if (name.includes('apple')) return { emoji: "🍎", text: "text-red-500", border: "border-red-500/20" };
    if (name.includes('mango')) return { emoji: "🥭", text: "text-amber-500", border: "border-amber-500/20" };
    if (name.includes('cherry')) return { emoji: "🌸", text: "text-pink-500", border: "border-pink-500/20" };
    if (name.includes('orange')) return { emoji: "🍊", text: "text-orange-500", border: "border-orange-500/20" };
    return { emoji: "🌱", text: "text-[#7C9A7B]", border: "border-mist-green/30" };
  };

  const currentTree = treeTypes[activeSeedId] || treeTypes.mango;
  const todayStr = new Date().toISOString().split('T')[0];
  const [moodHistory, setMoodHistory] = useState({});
  const [activeMood, setActiveMood] = useState(null);
  const [needsWellbeingBreak, setNeedsWellbeingBreak] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [topicStats, setTopicStats] = useState([]);
  const [rhythmData, setRhythmData] = useState(null);
  const [isLoadingGarden, setIsLoadingGarden] = useState(true);
  const [companionTree, setCompanionTree] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [activeBreak, setActiveBreak] = useState(null);
  const [timeLeft, setTimeLeft] = useState(120);
  const audioRef = useRef(null);
  const wellbeingRef = useRef(null);

  const [parentBadges, setParentBadges] = useState([]);
  const [teacherBadges, setTeacherBadges] = useState([]);

  const [familyNotes, setFamilyNotes] = useState([]);

  // 🌟 TEMPORARY DEBUG CONTROLS (Testing ke baad hata dena)
  const [useDebug, setUseDebug] = useState(false);
  const [debugStage, setDebugStage] = useState(0);
  const [debugBadges, setDebugBadges] = useState(0);
  const [debugWeather, setDebugWeather] = useState('fresh');
  const [soundOn, setSoundOn] = useState(false);

  const AVAILABLE_LINK_BADGES = [
    { id: 'kept_going', title: 'Kept Going\nBadge', flatTitle: 'Kept Going Badge', desc: 'For never giving up this week.', icon: Award, bg: 'bg-orange-50', border: 'border-orange-100/80', text: 'text-orange-500', badgeBg: 'bg-orange-100 text-orange-600' },
    { id: 'consistency', title: 'Consistency\nStar', flatTitle: 'Consistency Star', desc: 'For studying consistently.', icon: Star, bg: 'bg-blue-50', border: 'border-blue-100/80', text: 'text-blue-500 fill-blue-100', badgeBg: 'bg-blue-100 text-blue-600' },
    { id: 'practice', title: 'Practice\nChampion', flatTitle: 'Practice Champion', desc: 'Great effort in solving questions!', icon: Trophy, bg: 'bg-purple-50', border: 'border-purple-100/80', text: 'text-purple-500', badgeBg: 'bg-purple-100 text-purple-600' },
    { id: 'curiosity', title: 'Curiosity\nBadge', flatTitle: 'Curiosity Badge', desc: 'For asking smart questions.', icon: Leaf, bg: 'bg-emerald-50', border: 'border-emerald-100/80', text: 'text-emerald-500', badgeBg: 'bg-emerald-100 text-emerald-600' },
    { id: 'focus', title: 'Super Focus\nHero', flatTitle: 'Super Focus Hero', desc: 'For distraction-free study sessions.', icon: Zap, bg: 'bg-amber-50', border: 'border-amber-100/80', text: 'text-amber-500 fill-amber-100', badgeBg: 'bg-amber-100 text-amber-600' },
    { id: 'positivity', title: 'Positive\nMindset', flatTitle: 'Positive Mindset', desc: 'For staying calm and cheerful!', icon: Smile, bg: 'bg-rose-50', border: 'border-rose-100/80', text: 'text-rose-500', badgeBg: 'bg-rose-100 text-rose-600' }
  ];

  const [activeBadgeTab, setActiveBadgeTab] = useState('platform');

  const hasAutoSelectedBadgeTab = React.useRef(false);

  const [seenBadgesAt, setSeenBadgesAt] = useState(() =>
    Number(localStorage.getItem('heycolugo_seen_badges_at') || 0)
  );

  const markBadgesAsSeen = () => {
    const now = Date.now();
    localStorage.setItem('heycolugo_seen_badges_at', String(now));
    setSeenBadgesAt(now);
  };

  // Safely extract timestamp (handles ISO dates & short strings like "15 Dec")
  const getBadgeTimestamp = (badge) => {
    const raw =
      badge?.lastEarned ||
      badge?.earnedAt ||
      badge?.createdAt ||
      badge?.timestamp ||
      badge?.date;
    if (!raw) return 0;

    let str = String(raw).trim();
    // If date string has no 4-digit year (e.g., "15 Dec"), append current year
    if (!/\d{4}/.test(str) && /[a-zA-Z]/.test(str)) {
      str = `${str} ${new Date().getFullYear()}`;
    }

    const parsed = new Date(str).getTime();
    return isNaN(parsed) ? 0 : parsed;
  };

  // Auto-open Parent tab if parent gave a badge more recently; otherwise open Growth tab
  useEffect(() => {
    if (hasAutoSelectedBadgeTab.current) return;
    if ((earnedBadges || []).length === 0 && (parentBadges || []).length === 0) return;

    const latestGrowthTime = Math.max(0, ...(earnedBadges || []).map(getBadgeTimestamp));
    const latestParentTime = Math.max(0, ...(parentBadges || []).map(getBadgeTimestamp));

    if ((parentBadges || []).length > 0 && latestParentTime > latestGrowthTime) {
      setActiveBadgeTab('parents');
    } else {
      setActiveBadgeTab('platform');
    }

    hasAutoSelectedBadgeTab.current = true;
  }, [earnedBadges, parentBadges]);

  const isBadgeRecent = (badge) => {
    const earnedTime = getBadgeTimestamp(badge);
    if (!earnedTime) return false;
    const within24Hours = Date.now() - earnedTime < 24 * 60 * 60 * 1000;
    return within24Hours && earnedTime > seenBadgesAt;
  };

  const hasRecentGrowthBadge = (earnedBadges || []).some(isBadgeRecent);
  const hasRecentParentBadge = (parentBadges || []).some(isBadgeRecent);
  const hasAnyRecentBadge = hasRecentGrowthBadge || hasRecentParentBadge;



  const [showAllBadgesModal, setShowAllBadgesModal] = useState(false);
  const [showBadgeGuideModal, setShowBadgeGuideModal] = useState(false);
  const [playBirdSound, setPlayBirdSound] = useState(false);

  const getBadgeMeaning = (badgeName) => {
    const meanings = {
      "Growing Mind": { meaning: "Steadily improving scores & mastering new concepts.", rim: "from-emerald-400 via-teal-200 to-emerald-600", shadow: "shadow-[0_5px_0_#047857,0_10px_18px_rgba(16,185,129,0.28)]", ribbon: "#059669" },
      "Curious Explorer": { meaning: "Diving deep into diverse subjects with curiosity.", rim: "from-sky-400 via-blue-200 to-blue-600", shadow: "shadow-[0_5px_0_#1D4ED8,0_10px_18px_rgba(59,130,246,0.28)]", ribbon: "#2563EB" },
      "Deep Thinker": { meaning: "Excelling in analytical & conceptual questions.", rim: "from-purple-400 via-fuchsia-200 to-purple-700", shadow: "shadow-[0_5px_0_#6D28D9,0_10px_18px_rgba(147,51,234,0.28)]", ribbon: "#7C3AED" },
      "Consistency Champion": { meaning: "Showing up daily to build unstoppable study habits.", rim: "from-amber-400 via-yellow-200 to-orange-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.3)]", ribbon: "#D97706" },
      "Strong Roots": { meaning: "Building rock-solid fundamentals across core topics.", rim: "from-emerald-500 via-green-200 to-teal-700", shadow: "shadow-[0_5px_0_#065F46,0_10px_18px_rgba(5,150,105,0.28)]", ribbon: "#047857" },
      "Purposeful Learner": { meaning: "Setting clear learning targets and hitting them.", rim: "from-teal-400 via-cyan-200 to-teal-600", shadow: "shadow-[0_5px_0_#0F766E,0_10px_18px_rgba(20,184,166,0.28)]", ribbon: "#0D9488" },
      "Resilient Learner": { meaning: "Bouncing back stronger after challenging tests.", rim: "from-indigo-400 via-blue-200 to-indigo-700", shadow: "shadow-[0_5px_0_#3730A3,0_10px_18px_rgba(99,102,241,0.28)]", ribbon: "#4F46E5" },
      "Connection Maker": { meaning: "Linking ideas across chapters like a pro.", rim: "from-pink-400 via-rose-200 to-rose-600", shadow: "shadow-[0_5px_0_#BE185D,0_10px_18px_rgba(244,63,94,0.28)]", ribbon: "#E11D48" },
      "Lifelong Learner": { meaning: "Dedicated to continuous reading and self-growth.", rim: "from-cyan-400 via-sky-200 to-cyan-700", shadow: "shadow-[0_5px_0_#0E7490,0_10px_18px_rgba(6,182,212,0.28)]", ribbon: "#0891B2" },
      "Reflection Star": { meaning: "Taking mindful breaks & reflecting on progress.", rim: "from-yellow-300 via-amber-100 to-amber-500", shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(234,179,8,0.35)]", ribbon: "#CA8A04" },
      "Kept Going": { meaning: "For never giving up this week and staying determined.", rim: "from-orange-400 via-amber-200 to-rose-500", shadow: "shadow-[0_5px_0_#C2410C,0_10px_18px_rgba(249,115,22,0.3)]", ribbon: "#EA580C" },
      "Consistency Star": { meaning: "For studying consistently with focus and dedication.", rim: "from-blue-400 via-sky-200 to-indigo-600", shadow: "shadow-[0_5px_0_#1E40AF,0_10px_18px_rgba(59,130,246,0.3)]", ribbon: "#2563EB" },
      "Practice Champion": { meaning: "Great effort and persistence in solving tough questions!", rim: "from-purple-400 via-fuchsia-200 to-indigo-600", shadow: "shadow-[0_5px_0_#5B21B6,0_10px_18px_rgba(168,85,247,0.3)]", ribbon: "#9333EA" },
      "Curiosity Badge": { meaning: "For asking smart, insightful questions in class.", rim: "from-emerald-400 via-teal-200 to-green-600", shadow: "shadow-[0_5px_0_#15803D,0_10px_18px_rgba(16,185,129,0.3)]", ribbon: "#16A34A" }
    };
    return meanings[badgeName] || {
      meaning: "Earned through dedication, effort, and consistent learning.",
      rim: "from-amber-400 via-yellow-200 to-amber-600",
      shadow: "shadow-[0_5px_0_#B45309,0_10px_18px_rgba(245,158,11,0.28)]",
      ribbon: "#D97706"
    };
  };

  useEffect(() => {
    const lastScrolledDate = sessionStorage.getItem('scrolledDate');
    if (lastScrolledDate !== todayStr) {
      sessionStorage.removeItem('hasScrolledToWellbeing');
      sessionStorage.setItem('scrolledDate', todayStr);
    }
    const alreadyScrolled = sessionStorage.getItem('hasScrolledToWellbeing');

    if (needsWellbeingBreak && wellbeingRef.current && !alreadyScrolled) {
      setTimeout(() => {
        wellbeingRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        sessionStorage.setItem('hasScrolledToWellbeing', 'true');
      }, 500);
    }
  }, [needsWellbeingBreak]);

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
    setTimeLeft(120);
    if (type === 'Mindful Break' && audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio autoplay blocked by browser:", err));
    }
  };

  const handleBreakComplete = async () => {
    const typeToLog = activeBreak;
    cancelBreak();
    await logWellbeingActivity(typeToLog);
    Swal.fire({
      title: 'Great Job!',
      text: `You've successfully completed your ${typeToLog}!`,
      icon: 'success',
      confirmButtonColor: '#5B7B5B',
      confirmButtonText: 'Awesome!'
    });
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

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setTopicStats(data.garden);
        setRhythmData(data.rhythm);
        setStats(data.weeklyStats);
        setCompanionTree(data.companionTree);
        setFamilyNotes(data.familyNotes || []);

        const allBadges = data.earnedBadges || [];

        setEarnedBadges(allBadges.filter(b => b.senderType === 'platform' || !b.senderType));

        const formatBadge = (b) => {
          const visual = AVAILABLE_LINK_BADGES.find(v => v.id === b.badgeId) || AVAILABLE_LINK_BADGES[0];
          return {
            ...b,
            sender: b.senderName || 'HeyColugo',
            initial: (b.senderName || 'H').charAt(0).toUpperCase(),
            date: new Date(b.lastEarned).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            icon: visual.icon, color: visual.text, bg: visual.bg, pill: `${visual.badgeBg} ${visual.border}`
          };
        };

        setParentBadges(allBadges.filter(b => b.senderType === 'parent').map(formatBadge));
        setTeacherBadges(allBadges.filter(b => b.senderType === 'teacher').map(formatBadge));
      }
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setIsLoadingGarden(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    const fetchMoodHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`${API_BASE_URL}/api/students/mood`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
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
        const randomIndex = Math.floor(Math.random() * POSITIVE_NOTES.length);
        feedbackMessage = POSITIVE_NOTES[randomIndex];
      }

      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/students/wellbeing-log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ activityType: type })
      });

      const data = await response.json();

      if (response.status === 429) {
        Swal.fire({
          title: 'Limit Reached',
          text: data.message,
          icon: 'info',
          confirmButtonColor: '#5B7B5B'
        });
        return;
      }

      if (response.ok) {
        Swal.fire({
          title: 'Activity Logged! 🌱',
          text: `${feedbackMessage}\n\n(Daily breaks remaining: ${data.breaksRemaining})`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B'
        });
        setStats(prevStats => ({ ...prevStats, mindfulBreaks: prevStats.mindfulBreaks + 1 }));

        setCompanionTree(prevTree => {
          if (!prevTree) return prevTree;
          const newXP = prevTree.totalXP + 2;
          if (newXP >= prevTree.nextLevelXP && prevTree.nextLevelXP !== "Max") {
            fetchDashboardData();
            return prevTree;
          }
          return { ...prevTree, totalXP: newXP };
        });
      } else {
        Swal.fire({
          title: 'Oops!',
          text: data.message || "Failed to log activity. Please try again.",
          icon: 'error',
          confirmButtonColor: '#d33'
        });
      }
    } catch (error) {
      console.error("Failed to log activity", error);
    }
  };

  const formatScheduleDateLabel = (test) => {
    const label = test.dateLabel || "";
    if (/\d/.test(label)) return label; // Already contains a date

    let targetDate = test.date ? new Date(test.date) : null;

    if (!targetDate || isNaN(targetDate.getTime())) {
      const today = new Date();
      targetDate = new Date(today);
      const lower = label.toLowerCase();

      if (lower.includes("today")) {
        // Keeps today's date
      } else if (lower.includes("tomorrow")) {
        targetDate.setDate(today.getDate() + 1);
      } else {
        const dayNames = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
        const matchedDay = dayNames.findIndex(
          (d) => lower.includes(d) || (test.day || "").toLowerCase().startsWith(d)
        );
        if (matchedDay !== -1) {
          let diff = matchedDay - today.getDay();
          if (diff <= 0) diff += 7;
          targetDate.setDate(today.getDate() + diff);
        } else {
          return label;
        }
      }
    }

    const formattedDate = targetDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short", // e.g., "10 Dec"
    });

    return label ? `${label} • ${formattedDate}` : formattedDate;
  };

  const handleCheckIn = async () => {
    if (!activeMood || isCheckedIn) return;
    const newHistory = { ...moodHistory, [todayStr]: activeMood };
    setMoodHistory(newHistory);
    setIsCheckedIn(true);
    checkWellbeingStatus(newHistory);

    try {
      const token = localStorage.getItem('token');
      await fetch(`${API_BASE_URL}/api/students/mood`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ date: todayStr, mood: activeMood })
      });
    } catch (error) {
      console.error("Failed to save mood to DB", error);
    }
  };

  const [upcomingTests, setUpcomingTests] = useState([]);
  const [loadingTests, setLoadingTests] = useState(true);
  const [completedSubjects, setCompletedSubjects] = useState([]);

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
          calculateUpcomingTests(data);
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
      } finally {
        if (isMounted) setLoadingTests(false);
      }
    };

    fetchSchedule();
    intervalId = setInterval(fetchSchedule, 4000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  const calculateUpcomingTests = (schedule) => {
    if (!schedule) {
      reportTestStatusIfChanged(false); // 📱 NEW
      setLoadingTests(false);
      return;
    }
    let assignments = schedule.dayAssignments || {};
    if (Object.keys(assignments).length === 0 && schedule.days?.length > 0 && schedule.subjects?.length > 0) {
      schedule.days.forEach(day => {
        assignments[day] = schedule.subjects[0];
      });
    }
    if (Object.keys(assignments).length === 0) {
      reportTestStatusIfChanged(false); // 📱 NEW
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
      const meta = SUBJECT_META[subId] || { label: subId, icon: Target };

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
    // 📱 NEW: tell the Android app if today's test is still pending
    const DONE = ['submitted', 'evaluated', 'completed'];
    const todays = tests.filter((t) => t.isToday);
    reportTestStatusIfChanged(
      todays.some((t) => !DONE.includes(t.completedAttemptData?.status))
    );
    setUpcomingTests(tests);
    setLoadingTests(false);
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-sans overflow-hidden">

      {/* 🌟 PREMIUM CSS ANIMATIONS & RESPONSIVE TWEAKS 🌟 */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
          animation: slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0; 
        }
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 2px 8px -2px rgba(0, 0, 0, 0.03);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(124, 154, 123, 0.2);
        }
      `}} />

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-neutral-900/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">

        {/* 🌟 SINGLE-LINE SCROLLING NOTE BANNER 🌟 */}
        <div
          onClick={() => setPauseMarquee(!pauseMarquee)}
          className="animate-slide-up-fade backdrop-blur-md py-1.5 px-2.5 sm:py-2 sm:px-3 mb-3 sm:mb-4 flex items-center gap-2 shadow-sm relative overflow-hidden cursor-pointer group"
        >
          <style dangerouslySetInnerHTML={{
            __html: `
            @keyframes marqueeScroll {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-120%); }
            }
            .animate-marquee {
              display: inline-block;
              animation: marqueeScroll 15s linear infinite;
            }
            .fade-edges {
              -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
              mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
            }
          `}} />

          <div className="w-6 h-6 rounded-full bg-emerald-100/60 flex items-center justify-center shrink-0 relative z-20 border border-emerald-200/50">
            <Sparkles className="w-3 h-3 text-emerald-600" />
          </div>
          <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-emerald-600/80 shrink-0 z-20 hidden sm:block">
            Note:
          </span>
          <div className="flex-1 overflow-hidden relative flex items-center fade-edges">
            <div
              className="animate-marquee whitespace-nowrap text-[10px] sm:text-[11px] font-bold text-neutral-800 leading-none group-hover:[animation-play-state:paused]"
              style={{ animationPlayState: pauseMarquee ? 'paused' : '' }}
            >
              "{getDailyNote()}"
            </div>
          </div>
        </div>

        {/* Dashboard Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 pb-24 lg:px-8 hide-scroll pt-4 md:pt-6 relative">
          <div className="max-w-7xl mx-auto space-y-4 sm:space-y-5 relative z-10">

            {/* --- ROW 1: MOOD & UPCOMING TESTS --- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

              {/* Mood Tracker */}
              <div
                className="animate-slide-up-fade lg:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 flex flex-col justify-between"
                style={{ animationDelay: '0.1s' }}
              >
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-1 tracking-tight">How are you feeling?</h3>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mb-4 font-medium leading-tight">
                    {isCheckedIn ? "Thanks for checking in! Your mood is logged." : "Your mood helps personalize your learning experience."}
                  </p>

                  <div className="flex justify-between items-center mb-4 overflow-x-auto hide-scroll gap-1.5 pb-1">
                    {['Great', 'Good', 'Okay', 'Tired', 'Stressed'].map((mood, i) => {
                      const icons = [Smile, Smile, Meh, Frown, Frown];
                      const Icon = icons[i];
                      const bgGradients = [
                        'bg-gradient-to-br from-emerald-100 to-green-50',
                        'bg-gradient-to-br from-lime-100 to-lime-50',
                        'bg-gradient-to-br from-amber-100 to-yellow-50',
                        'bg-gradient-to-br from-orange-100 to-orange-50',
                        'bg-gradient-to-br from-red-100 to-rose-50'
                      ];
                      const textColors = ['text-emerald-600', 'text-lime-600', 'text-amber-500', 'text-orange-500', 'text-red-500'];
                      const isSelected = activeMood === mood;
                      const opacityClass = isCheckedIn && !isSelected ? 'opacity-30 grayscale-[50%]' : 'opacity-100';

                      return (
                        <div
                          key={mood}
                          onClick={() => handleMoodSelect(mood)}
                          className={`flex flex-col items-center gap-1.5 flex-shrink-0 min-w-[44px] sm:min-w-[48px] ${!isCheckedIn ? 'cursor-pointer group' : 'cursor-default'} ${opacityClass} transition-all duration-300`}
                        >
                          <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] ${bgGradients[i]} flex items-center justify-center transition-all duration-300 border border-white/50 ${isSelected ? 'scale-110 shadow-sm ring-2 ring-offset-1 ring-mist-green' : (!isCheckedIn && 'group-hover:scale-110 group-hover:shadow-sm')}`}>
                            <Icon className={`w-5 h-5 ${textColors[i]}`} />
                          </div>
                          <span className={`text-[9px] sm:text-[10px] tracking-wide ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-500 font-medium'}`}>{mood}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={handleCheckIn}
                  disabled={!activeMood || isCheckedIn}
                  className={`w-full py-2.5 sm:py-3 rounded-[14px] text-xs font-bold transition-all duration-300 ${isCheckedIn
                    ? 'bg-neutral-100/80 text-neutral-400 cursor-not-allowed shadow-inner'
                    : activeMood
                      ? 'bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                    }`}
                >
                  {isCheckedIn ? "Checked In ✅" : "Check-in Now"}
                </button>
              </div>

              {/* Upcoming Tests */}
              {/* <div
                className="animate-slide-up-fade lg:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 flex flex-col relative group"
                style={{ animationDelay: '0.2s' }}
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Upcoming Tests</h3>
                  {upcomingTests.length > 0 && (
                    <button onClick={() => navigate('/tests')} className="text-[9px] sm:text-[10px] font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors flex items-center gap-1 bg-[#5B7B5B]/5 px-2.5 py-1 rounded-full">
                      Edit Schedule <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="relative w-full flex items-center">
                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  <div
                    ref={scrollContainerRef}
                    className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full"
                  >
                    {loadingTests ? (
                      <div className="w-full flex flex-col items-center justify-center min-h-[120px] text-neutral-400 gap-2 py-6">
                        <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
                        <p className="text-[10px] sm:text-xs font-medium tracking-wide">Loading your schedule...</p>
                      </div>
                    ) : upcomingTests.length > 0 ? (
                      upcomingTests.map((test, idx) => {
                        const SubjectIcon = test.meta.icon;
                        const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
                        const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
                        const iconBg = bgColors[idx % bgColors.length];
                        const iconColor = iconColors[idx % iconColors.length];

                        return (
                          <div key={test.id} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 hover:border-[#7C9A7B]/30 hover:shadow-sm transition-all duration-300 gap-3 bg-white">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 ${iconBg} rounded-[12px] flex items-center justify-center ${iconColor} shrink-0 shadow-inner`}>
                                <SubjectIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">{test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span> <span className="font-medium text-neutral-600">{test.config.format}</span></h4>
                                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter}</p>
                              </div>
                            </div>

                            <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 border-t border-neutral-100">
                              <div className="flex flex-col gap-1">
                                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
                                  <BarChart2 className="w-3 h-3" /> {test.config.difficulty}
                                </span>
                                <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
                                  <Calendar className="w-3 h-3" /> {test.dateLabel}
                                </span>
                              </div>

                              {test.isToday ? (
                                test.completedAttemptData?.status === 'paused' ? (
                                  <button
                                    className="w-auto bg-amber-500 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-amber-600 shadow-sm transition-all whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: { isResume: true, testAttemptId: test.completedAttemptData._id }
                                    })}
                                  >
                                    Resume ⏯️
                                  </button>
                                ) : ['submitted', 'evaluated', 'evaluation_failed', 'completed'].includes(test.completedAttemptData?.status) ? (
                                  (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
                                    test.completedAttemptData?.status === 'evaluated' ? (
                                      <button
                                        onClick={() => navigate('/resultpage', { state: { attemptId: test.completedAttemptData._id } })}
                                        className="w-auto bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-emerald-200/50 hover:bg-emerald-100 transition-colors whitespace-nowrap"
                                      >
                                        View Report
                                      </button>
                                    ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
                                      <div className="flex flex-col items-end gap-0.5 w-auto">
                                        <button
                                          onClick={() => Swal.fire({
                                            title: 'Evaluation Failed ⚠️',
                                            text: `Reason: ${test.completedAttemptData?.failureReason || 'Your uploaded document could not be read.'}\n\nPlease try taking this test again.`,
                                            icon: 'error',
                                            confirmButtonColor: '#d33'
                                          })}
                                          className="w-auto bg-red-50 text-red-600 px-3 py-1.5 rounded-[10px] text-[9px] font-bold border border-red-200 hover:bg-red-100 whitespace-nowrap flex justify-center items-center gap-1"
                                        >
                                          Failed ❌
                                        </button>
                                      </div>
                                    ) : (
                                      <button disabled className="w-auto bg-amber-50 text-amber-600 px-4 py-1.5 rounded-[10px] text-[9px] font-bold border border-amber-100 flex justify-center items-center gap-1 whitespace-nowrap">
                                        <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span></span> Grading...
                                      </button>
                                    )
                                  ) : (
                                    <button disabled className="w-auto bg-neutral-50 text-neutral-500 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-neutral-200 cursor-not-allowed whitespace-nowrap">
                                      Done ✅
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className="w-auto bg-neutral-900 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-[#5B7B5B] transition-all shadow-sm whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: {
                                        subject: test.subject || test.subjectId || 'Mathematics',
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
                                )
                              ) : (
                                <button disabled className="w-auto bg-neutral-100 text-neutral-400 px-4 py-1.5 rounded-[10px] text-[10px] font-bold cursor-not-allowed whitespace-nowrap">
                                  Waiting
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full flex flex-col items-center justify-center min-h-[140px] text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mb-3">
                          <CalendarCheck className="w-5 h-5 text-[#7C9A7B]" />
                        </div>
                        <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mb-3">Set up a routine to start growing.</p>
                        <button onClick={() => navigate('/scheduletest')} className="bg-neutral-900 text-white px-4 py-2 rounded-[10px] text-[9px] sm:text-[10px] font-bold hover:bg-[#5B7B5B] transition-colors">
                          Schedule a Test
                        </button>
                      </div>
                    )}
                  </div>

                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div> */}
              <div
                className="animate-slide-up-fade lg:col-span-8 glass-card rounded-[20px] sm:rounded-[24px] p-4 flex flex-col relative group"
                style={{ animationDelay: '0.2s' }}
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Upcoming Tests</h3>
                  {upcomingTests.length > 0 && (
                    <button onClick={() => navigate('/tests')} className="text-[9px] sm:text-[10px] font-bold text-[#7C9A7B] hover:text-[#5B7B5B] transition-colors flex items-center gap-1 bg-[#5B7B5B]/5 px-2.5 py-1 rounded-full">
                      Edit Schedule <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="relative w-full flex items-center">
                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -left-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  <div
                    ref={scrollContainerRef}
                    className="flex flex-row gap-3 sm:gap-4 overflow-x-auto pb-2 hide-scroll snap-x snap-mandatory w-full"
                  >
                    {loadingTests ? (
                      <div className="w-full flex flex-col items-center justify-center min-h-[120px] text-neutral-400 gap-2 py-6">
                        <div className="w-6 h-6 border-2 border-[#5B7B5B]/20 border-t-[#5B7B5B] rounded-full animate-spin"></div>
                        <p className="text-[10px] sm:text-xs font-medium tracking-wide">Loading your schedule...</p>
                      </div>
                    ) : upcomingTests.length > 0 ? (
                      upcomingTests.map((test, idx) => {
                        const SubjectIcon = test.meta.icon;
                        const bgColors = ['bg-emerald-50', 'bg-orange-50', 'bg-purple-50', 'bg-blue-50'];
                        const iconColors = ['text-emerald-600', 'text-orange-500', 'text-purple-600', 'text-blue-600'];
                        const iconBg = bgColors[idx % bgColors.length];
                        const iconColor = iconColors[idx % iconColors.length];
                        const cleanFormat = (test.config.format || "Test").replace(/\\n|\n/g, " ");

                        return (
                          <div key={test.id} className="shrink-0 w-[85%] sm:w-[280px] snap-start flex flex-col justify-between p-3 sm:p-4 rounded-[16px] border border-neutral-100 hover:border-[#7C9A7B]/30 hover:shadow-sm transition-all duration-300 gap-3 bg-white">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 ${iconBg} rounded-[12px] flex items-center justify-center ${iconColor} shrink-0 shadow-inner`}>
                                <SubjectIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-neutral-900 text-xs sm:text-sm leading-tight mb-0.5">
                                  {test.meta.label} <span className="text-neutral-300 font-normal mx-1">|</span>{' '}
                                  <span className="font-medium text-neutral-600">{cleanFormat}</span>
                                </h4>
                                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium max-w-[180px] truncate">{test.config.chapter}</p>
                              </div>
                            </div>

                            <div className="flex flex-row items-center justify-between gap-3 w-full pt-3 border-t border-neutral-100">
                              <div className="flex flex-col gap-1">
                                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500">
                                  <BarChart2 className="w-3 h-3" /> {test.config.difficulty}
                                </span>
                                <span className={`flex items-center gap-1.5 text-[9px] font-bold ${test.isToday ? 'text-emerald-600' : 'text-neutral-400'}`}>
                                  <Calendar className="w-3 h-3 shrink-0" /> {formatScheduleDateLabel(test)}
                                </span>
                              </div>

                              {test.isToday ? (
                                test.completedAttemptData?.status === 'paused' ? (
                                  <button
                                    className="w-auto bg-amber-500 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-amber-600 shadow-sm transition-all whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: { isResume: true, testAttemptId: test.completedAttemptData._id }
                                    })}
                                  >
                                    Resume ⏯️
                                  </button>
                                ) : ['submitted', 'evaluated', 'evaluation_failed', 'completed'].includes(test.completedAttemptData?.status) ? (
                                  (test.config.format !== 'MCQ' && test.completedAttemptData?.checkMode === 'ai') ? (
                                    test.completedAttemptData?.status === 'evaluated' ? (
                                      <button
                                        onClick={() => navigate('/resultpage', { state: { attemptId: test.completedAttemptData._id } })}
                                        className="w-auto bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-emerald-200/50 hover:bg-emerald-100 transition-colors whitespace-nowrap"
                                      >
                                        View Report
                                      </button>
                                    ) : test.completedAttemptData?.status === 'evaluation_failed' ? (
                                      <div className="flex flex-col items-end gap-0.5 w-auto">
                                        <button
                                          onClick={() => Swal.fire({
                                            title: 'Evaluation Failed ⚠️',
                                            text: `Reason: ${test.completedAttemptData?.failureReason || 'Your uploaded document could not be read.'}\n\nPlease try taking this test again.`,
                                            icon: 'error',
                                            confirmButtonColor: '#d33'
                                          })}
                                          className="w-auto bg-red-50 text-red-600 px-3 py-1.5 rounded-[10px] text-[9px] font-bold border border-red-200 hover:bg-red-100 whitespace-nowrap flex justify-center items-center gap-1"
                                        >
                                          Failed ❌
                                        </button>
                                      </div>
                                    ) : (
                                      <button disabled className="w-auto bg-amber-50 text-amber-600 px-4 py-1.5 rounded-[10px] text-[9px] font-bold border border-amber-100 flex justify-center items-center gap-1 whitespace-nowrap">
                                        <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span></span> Grading...
                                      </button>
                                    )
                                  ) : (
                                    <button disabled className="w-auto bg-neutral-50 text-neutral-500 px-4 py-1.5 rounded-[10px] text-[10px] font-bold border border-neutral-200 cursor-not-allowed whitespace-nowrap">
                                      Done ✅
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className="w-auto bg-neutral-900 text-white px-4 py-1.5 rounded-[10px] text-[10px] font-bold hover:bg-[#5B7B5B] transition-all shadow-sm whitespace-nowrap"
                                    onClick={() => navigate('/testspaper', {
                                      state: {
                                        subject: test.subject || test.subjectId || 'Mathematics',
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
                                )
                              ) : (
                                <button disabled className="w-auto bg-neutral-100 text-neutral-400 px-4 py-1.5 rounded-[10px] text-[10px] font-bold cursor-not-allowed whitespace-nowrap">
                                  Waiting
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full flex flex-col items-center justify-center min-h-[140px] text-center bg-neutral-50/50 rounded-[16px] border border-dashed border-neutral-200 p-6">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mb-3">
                          <CalendarCheck className="w-5 h-5 text-[#7C9A7B]" />
                        </div>
                        <h4 className="font-serif text-neutral-900 text-sm font-bold mb-1">No upcoming tests</h4>
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mb-3">Set up a routine to start growing.</p>
                        <button onClick={() => navigate('/scheduletest')} className="bg-neutral-900 text-white px-4 py-2 rounded-[10px] text-[9px] sm:text-[10px] font-bold hover:bg-[#5B7B5B] transition-colors">
                          Schedule a Test
                        </button>
                      </div>
                    )}
                  </div>

                  {upcomingTests.length > 0 && (
                    <button
                      onClick={() => scrollContainerRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
                      className="hidden sm:flex absolute -right-2 z-10 bg-white/90 backdrop-blur-sm shadow-md border border-neutral-200/50 rounded-full p-1.5 text-neutral-600 hover:text-[#5B7B5B] hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* --- ROW 2: GROWTH TREE & JOURNEY THIS WEEK --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 mt-2" id="resultpage">

              {/* 🌟 Growth Tree */}

              {companionTree && (
                <div
                  // 👇 FIX 1: Changed 'overflow-hidden' to 'overflow-visible' and added hover:z-50 so tree pops OUT of the box
                  className="animate-slide-up-fade xl:col-span-7 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 relative overflow-visible flex flex-col hover:z-50 transition-all duration-300"
                  style={{ animationDelay: '0.3s' }}
                >
                  <div className="flex flex-row items-center justify-between mb-3 sm:mb-4 relative z-10">
                    <div>
                      <div className="flex items-center gap-2 sm:gap-3 mb-1">
                        <h3 className="text-base sm:text-lg md:text-xl font-serif text-neutral-900 font-bold capitalize tracking-tight">
                          {companionTree.customName}
                        </h3>
                        <span className={`bg-white ${getTreeStyles(companionTree.species).text} text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full border border-neutral-200 shadow-sm flex items-center gap-1 uppercase tracking-wide`}>
                          {companionTree.species} {getTreeStyles(companionTree.species).emoji}
                        </span>
                      </div>
                      <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 italic">
                        "{companionTree.subtitle}"
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-row items-center justify-between relative z-10 gap-3 sm:gap-6">
                    {/* Left: Compact Stats & Button */}
                    <div className="w-1/2 flex flex-col gap-2 sm:gap-3">
                      <div className="bg-neutral-50/80 backdrop-blur-sm p-2.5 sm:p-3 rounded-[12px] border border-neutral-200/50 shadow-sm">
                        <div className="flex justify-between items-end mb-1">
                          <p className="text-[7px] sm:text-[8px] font-black text-neutral-400 uppercase tracking-widest">Evolution</p>
                          {companionTree.nextLevelXP !== "Max" && (
                            <p className="text-[8px] sm:text-[9px] font-black text-[#5B7B5B]">
                              {useDebug ? debugStage : companionTree.totalXP}/{companionTree.nextLevelXP} XP
                            </p>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">
                          Level {companionTree.currentLevel}  {getTreeStyles(companionTree.species).emoji}
                        </p>
                        {companionTree.nextLevelXP !== "Max" && (
                          <div className="w-full bg-neutral-200/60 rounded-full h-1.5 overflow-hidden shadow-inner">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#7C9A7B] to-[#5B7B5B] transition-all duration-1000"
                              style={{ width: `${Math.min(((useDebug ? debugStage : companionTree.totalXP) / companionTree.nextLevelXP) * 100, 100)}%` }}
                            ></div>
                          </div>
                        )}
                      </div>

                      {/* <button onClick={() => navigate('/resultpage')} className="w-full bg-neutral-900 text-white py-2 sm:py-2.5 rounded-[10px] text-[9px] sm:text-[10px] font-bold shadow-sm hover:bg-[#5B7B5B] transition-colors flex items-center justify-center gap-1 group">
                        Timeline <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button> */}
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 w-full">
  <button
    onClick={() => navigate('/resultpage')}
    className="w-full bg-neutral-900 text-white py-2 sm:py-2.5 px-2 rounded-[10px] text-[9px] sm:text-[10px] font-bold shadow-sm hover:bg-[#5B7B5B] transition-colors flex items-center justify-center gap-1 group"
  >
    <span>Timeline</span>
    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform shrink-0" />
  </button>

  <button
    type="button"
    onClick={() => setShowBadgeGuideModal(true)}
    className="w-full bg-[#F0F5F0] text-[#4A644A] border border-[#5B7B5B]/25 py-2 sm:py-2.5 px-2 rounded-[10px] text-[9px] sm:text-[10px] font-bold shadow-2xs hover:bg-[#5B7B5B] hover:text-white transition-all flex items-center justify-center gap-1 group cursor-pointer"
  >
    <Award className="w-3 h-3 text-amber-500 group-hover:text-amber-300 transition-colors shrink-0" />
    <span className="">Badge Rules</span>
  </button>
</div>
                    </div>

                    {/* Right: SVG MyTree Component */}
                    <div className="w-1/2 flex items-end justify-center relative h-28 sm:h-36 md:h-48 group cursor-pointer">

                      <div className="relative w-full h-full animate-float z-10 flex items-end justify-center pointer-events-none">

                        {/* 👇 FIX 2: Added group-hover:scale-[1.5] (150% bigger) and ease-out for smooth pop effect! */}
                        <div className="w-[160%] h-[160%] sm:w-[170%] sm:h-[170%] relative bottom-[-5%] flex items-end justify-center origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.5] group-hover:-translate-y-2">
                          {/* <MyTree
                            xp={useDebug ? debugStage : (companionTree.totalXP || 0)}
                            type={companionTree.svgTreeType || "apple"}
                            badgeCount={useDebug ? debugBadges : (earnedBadges.length + parentBadges.length + teacherBadges.length)}
                          /> */}


                          {/* <MyTree
                            xp={useDebug ? debugStage : (companionTree.totalXP || 0)}
                            type={companionTree.svgTreeType || "apple"}
                            weather={useDebug ? debugWeather : "fresh"}
                            badgeCount={useDebug ? debugBadges : (earnedBadges.length + parentBadges.length + teacherBadges.length)}
                            playBirdSound={soundOn}
                          /> */}

                          <MyTree
                            xp={useDebug ? debugStage : (companionTree?.totalXP || 0)}
                            type={companionTree?.svgTreeType || "apple"}
                            flowers={companionTree?.treeRewards?.flowers || 0}
                            fruits={companionTree?.treeRewards?.fruits || 0}
                            butterflies={companionTree?.treeRewards?.butterflies || 0}
                            birds={companionTree?.treeRewards?.birds || 0}
                            playBirdSound={playBirdSound}
                          />
                        </div>

                      </div>

                      {/* Floor Shadow: Spreads wider when tree scales up */}
                      <div className="absolute bottom-1 w-24 sm:w-32 h-4 bg-black/10 rounded-[100%] blur-[8px] transition-all duration-700 group-hover:scale-x-125 group-hover:opacity-30"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Journey This Week */}
              <div
                className="animate-slide-up-fade xl:col-span-5 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between"
                id="journey"
                style={{ animationDelay: '0.4s' }}
              >
                <div className="mb-3">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Journey This Week</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Small steps. Real progress.</p>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1">
                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.testsTaken}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Tests</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.daysConsistent}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Consistent</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.topicsImproving}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Improving</p>
                  </div>

                  <div className="bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 rounded-[12px] p-2.5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-lg shadow-sm flex items-center justify-center mb-1"><Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" /></div>
                    <p className="text-lg sm:text-xl font-serif text-neutral-900 font-bold mb-0.5">{stats.mindfulBreaks}</p>
                    <p className="text-[7px] sm:text-[8px] text-neutral-400 font-black uppercase tracking-widest">Breaks</p>
                  </div>
                </div>

                <div className=" text-green p-3 rounded-[12px] flex items-center justify-center gap-2 mt-3   transition-all duration-300 hover:border-[#7C9A7B] hover:shadow-[0_0_20px_rgba(124,154,123,0.5)]">
                  <p className="text-[9px] sm:text-[10px] font-bold tracking-wide text-[#5B7B5B]">
                    Building a strong habit. Keep going!
                  </p>
                  <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* --- ROW 3: TOPIC GARDEN & RHYTHM --- */}
        {/* --- ROW 3: TOPIC GARDEN & RHYTHM --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 pt-2">
              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes plantThrive {
                  0%, 100% { transform: translateY(0px) scale(1) rotate(0deg); }
                  50% { transform: translateY(-4px) scale(1.05) rotate(1.5deg); }
                }
                @keyframes plantSway {
                  0%, 100% { transform: rotate(-2deg); }
                  50% { transform: rotate(2.5deg); }
                }
                @keyframes plantThirsty {
                  0%, 100% { transform: translateY(0px) rotate(0deg); }
                  35% { transform: translateY(1.5px) rotate(-2.5deg); }
                  70% { transform: translateY(1px) rotate(1.5deg); }
                }
                @keyframes plantWilted {
                  0%, 100% { transform: rotate(-3.5deg) translateX(-1px); }
                  50% { transform: rotate(1deg) translateX(1px); }
                }
                @keyframes sunRotate {
                  0% { transform: rotate(0deg) scale(1); }
                  50% { transform: rotate(180deg) scale(1.08); }
                  100% { transform: rotate(360deg) scale(1); }
                }
                @keyframes cloudDrift {
                  0%, 100% { transform: translateX(-4px); }
                  50% { transform: translateX(6px); }
                }
                @keyframes breezeSweep {
                  0% { opacity: 0; transform: translateX(-18px); }
                  45% { opacity: 0.75; }
                  100% { opacity: 0; transform: translateX(22px); }
                }
                @keyframes rainFall {
                  0% { opacity: 0; transform: translate(2px, -8px); }
                  35% { opacity: 0.85; }
                  100% { opacity: 0; transform: translate(-4px, 18px); }
                }
                @keyframes heatShimmer {
                  0%, 100% { opacity: 0.25; transform: translateY(2px) scaleX(0.95); }
                  50% { opacity: 0.75; transform: translateY(-5px) scaleX(1.05); }
                }
                @keyframes waterBob {
                  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.85; }
                  50% { transform: translateY(4px) scale(1.12); opacity: 1; }
                }
                @keyframes butterflyFlutter {
                  0%, 100% { transform: translate(0px, 0px) rotate(-8deg) scaleX(1); }
                  25% { transform: translate(-4px, -5px) rotate(6deg) scaleX(0.75); }
                  50% { transform: translate(-8px, -2px) rotate(-6deg) scaleX(1); }
                  75% { transform: translate(-3px, -6px) rotate(8deg) scaleX(0.75); }
                }
                @keyframes pollenRise {
                  0% { opacity: 0; transform: translateY(6px) scale(0.7); }
                  50% { opacity: 0.95; }
                  100% { opacity: 0; transform: translateY(-14px) scale(1.15); }
                }
                @keyframes leafFall {
                  0% { opacity: 0; transform: translate(0px, -4px) rotate(0deg); }
                  35% { opacity: 0.9; }
                  100% { opacity: 0; transform: translate(10px, 16px) rotate(65deg); }
                }
                .animate-plant-thrive { animation: plantThrive 3s ease-in-out infinite; transform-origin: bottom center; }
                .animate-plant-sway { animation: plantSway 3.6s ease-in-out infinite; transform-origin: bottom center; }
                .animate-plant-thirsty { animation: plantThirsty 3.4s ease-in-out infinite; transform-origin: bottom center; }
                .animate-plant-wilted { animation: plantWilted 2.8s ease-in-out infinite; transform-origin: bottom center; }
                .animate-sun-rotate { animation: sunRotate 16s linear infinite; }
                .animate-cloud-drift { animation: cloudDrift 5s ease-in-out infinite; }
                .animate-breeze-sweep { animation: breezeSweep 3.2s ease-in-out infinite; }
                .animate-rain-fall { animation: rainFall 1.35s linear infinite; }
                .animate-heat-shimmer { animation: heatShimmer 2.4s ease-in-out infinite; }
                .animate-water-bob { animation: waterBob 2s ease-in-out infinite; }
                .animate-butterfly { animation: butterflyFlutter 3.8s ease-in-out infinite; }
                .animate-pollen-rise { animation: pollenRise 2.8s ease-out infinite; }
                .animate-leaf-fall { animation: leafFall 3s ease-in-out infinite; }
              `}} />

              {/* Topic Garden */}
              <div
                className="animate-slide-up-fade xl:col-span-7 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight flex items-center gap-1.5">
                      Topic Garden <Sprout className="w-4 h-4 text-[#5B7B5B]" />
                    </h3>
                    <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">
                      Live weather & growth across your focus subjects.
                    </p>
                  </div>

                  {/* Weather Legend Pills */}
                  <div className="hidden sm:flex items-center gap-1.5 text-[8px] font-bold">
                    <span className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200/70">
                      ☀️ Thriving
                    </span>
                    <span className="bg-sky-50 text-sky-800 px-2 py-0.5 rounded-full border border-sky-200/70">
                      🌤️ Steady
                    </span>
                    <span className="bg-orange-50 text-orange-800 px-2 py-0.5 rounded-full border border-orange-200/70">
                      🌡️ Needs Care
                    </span>
                  </div>
                </div>

                {isLoadingGarden ? (
                  <div className="flex-1 flex items-center justify-center py-6">
                    <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : topicStats.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center bg-neutral-50/50 rounded-[12px] border border-dashed border-neutral-200 p-6">
                    <Leaf className="w-5 h-5 text-[#5B7B5B] opacity-50 mb-2" />
                    <p className="text-[9px] sm:text-[10px] font-bold text-neutral-900 mb-0.5">Your garden is empty.</p>
                  </div>
                ) : (
                  <div className="flex overflow-x-auto hide-scroll sm:grid sm:grid-cols-4 gap-2.5 pb-1">
                    {topicStats.map((stat, idx) => {
                      const statusKey = getPlantStatus(stat.avgScore, stat.daysSinceLast, stat.hasTakenTest);
                      const visual = PLANT_STATES[statusKey] || PLANT_STATES.growing_steady;

                      return (
                        <div
                          key={idx}
                          className={`min-w-[114px] sm:min-w-0 flex flex-col items-center text-center border p-2.5 sm:p-3 rounded-[18px] hover:-translate-y-1 transition-all duration-300 shrink-0 relative overflow-hidden group ${visual.cardBg}`}
                        >
                          {/* TOP-LEFT MINI WEATHER BADGE */}
                          <div className="w-full flex items-center justify-between relative z-20 mb-0.5">
                            <span className={`text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full border backdrop-blur-xs ${visual.weatherPill}`}>
                              {visual.weatherLabel}
                            </span>
                          </div>

                          {/* =================================================== */}
                          {/* WEATHER LAYER 1: THRIVING (Sunbeams + Butterfly)    */}
                          {/* =================================================== */}
                          {statusKey === 'thriving' && (
                            <>
                              {/* Radiant Sun Halo */}
                              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-amber-300/40 blur-xl pointer-events-none" />
                              {/* Spinning Sun SVG */}
                              <svg className="w-7 h-7 text-amber-400 absolute top-1.5 right-1.5 animate-sun-rotate pointer-events-none opacity-90" viewBox="0 0 24 24" fill="currentColor">
                                <circle cx="12" cy="12" r="5" />
                                <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                  <line x1="12" y1="1" x2="12" y2="3.5" />
                                  <line x1="12" y1="20.5" x2="12" y2="23" />
                                  <line x1="4.22" y1="4.22" x2="5.98" y2="5.98" />
                                  <line x1="18.02" y1="18.02" x2="19.78" y2="19.78" />
                                  <line x1="1" y1="12" x2="3.5" y2="12" />
                                  <line x1="20.5" y1="12" x2="23" y2="12" />
                                  <line x1="4.22" y1="19.78" x2="5.98" y2="18.02" />
                                  <line x1="18.02" y1="5.98" x2="19.78" y2="4.22" />
                                </g>
                              </svg>
                              {/* Fluttering Butterfly */}
                              <svg className="w-4 h-4 text-pink-500 absolute top-9 left-2.5 animate-butterfly pointer-events-none z-20 drop-shadow-2xs" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 12c-2.5-4.5-7-6-8.5-3.5S4 15 8.5 15c-2.5 1-3.5 4-1.5 5.5S11 18 12 15c1 3 3 7 5 5.5s1-4.5-1.5-5.5c4.5 0 6.5-4 5-6.5S14.5 7.5 12 12z" />
                              </svg>
                              {/* Rising Golden Pollen */}
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute bottom-14 left-4 animate-pollen-rise pointer-events-none" />
                              <span className="w-1 h-1 rounded-full bg-emerald-400 absolute bottom-16 right-4 animate-pollen-rise pointer-events-none" style={{ animationDelay: '1.1s' }} />
                            </>
                          )}

                          {/* =================================================== */}
                          {/* WEATHER LAYER 2: GROWING STEADY (Cloud + Breeze)    */}
                          {/* =================================================== */}
                          {statusKey === 'growing_steady' && (
                            <>
                              {/* Drifting Fluffy Cloud */}
                              <svg className="w-9 h-6 text-white/95 absolute top-1.5 right-1.5 animate-cloud-drift pointer-events-none drop-shadow-xs" viewBox="0 0 36 24" fill="currentColor">
                                <path d="M9 20h18a6 6 0 0 0 .8-11.95A8 8 0 0 0 12.2 6.5 6.5 6.5 0 0 0 9 20z" />
                              </svg>
                              {/* Gentle Wind Breeze Lines */}
                              <svg className="w-8 h-4 text-sky-400/70 absolute top-11 left-2 animate-breeze-sweep pointer-events-none" viewBox="0 0 32 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                                <path d="M2 5h18c2 0 3-1.2 3-2.5S22 0 20.5 0" />
                                <path d="M5 10h22c1.8 0 2.8 1 2.8 2.2" />
                              </svg>
                              {/* Morning Dew Sparkle */}
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-300 absolute bottom-14 right-3.5 animate-pollen-rise pointer-events-none" />
                            </>
                          )}

                          {/* =================================================== */}
                          {/* WEATHER LAYER 3: NEEDS CARE (Heatwave + Water Drop) */}
                          {/* =================================================== */}
                          {statusKey === 'needs_care' && (
                            <>
                              {/* Warm Sun Glow */}
                              <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full bg-orange-400/35 blur-lg animate-pulse pointer-events-none" />
                              {/* Pleading Water Droplet (Needs Watering) */}
                              <svg className="w-4 h-5 text-sky-500 absolute top-2 right-2 animate-water-bob pointer-events-none z-20 drop-shadow-xs" viewBox="0 0 20 26" fill="currentColor">
                                <path d="M10 1C10 1 2 10.5 2 16.5C2 21.2 5.6 25 10 25C14.4 25 18 21.2 18 16.5C18 10.5 10 1 10 1Z" />
                                <ellipse cx="7" cy="16" rx="1.5" ry="3" fill="white" opacity="0.55" />
                              </svg>
                              {/* Rising Heat Shimmer Waves */}
                              <svg className="w-12 h-5 text-orange-400/60 absolute bottom-12 left-1/2 -translate-x-1/2 animate-heat-shimmer pointer-events-none" viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                <path d="M8 14c-2-3 2-5 0-8M24 14c-2-3 2-5 0-8M40 14c-2-3 2-5 0-8" />
                              </svg>
                            </>
                          )}

                          {/* =================================================== */}
                          {/* WEATHER LAYER 4: REVISION NEEDED (Storm + Rain)     */}
                          {/* =================================================== */}
                          {statusKey === 'revision_needed' && (
                            <>
                              {/* Overcast Storm Cloud */}
                              <svg className="w-10 h-6 text-slate-400/80 absolute top-1.5 right-1.5 animate-cloud-drift pointer-events-none" viewBox="0 0 36 24" fill="currentColor">
                                <path d="M9 20h18a6 6 0 0 0 .8-11.95A8 8 0 0 0 12.2 6.5 6.5 6.5 0 0 0 9 20z" />
                              </svg>
                              {/* Animated Rain Streaks */}
                              <span className="w-[1.5px] h-3 rounded-full bg-sky-500/75 absolute top-8 right-7 animate-rain-fall pointer-events-none" />
                              <span className="w-[1.5px] h-3 rounded-full bg-sky-500/75 absolute top-9 right-4 animate-rain-fall pointer-events-none" style={{ animationDelay: '0.45s' }} />
                              <span className="w-[1.5px] h-2.5 rounded-full bg-indigo-400/75 absolute top-8 left-4 animate-rain-fall pointer-events-none" style={{ animationDelay: '0.8s' }} />
                              {/* Falling Leaf in Wind */}
                              <Leaf className="w-3 h-3 text-rose-400/85 absolute top-10 left-3 animate-leaf-fall pointer-events-none" />
                            </>
                          )}

                          {/* PLANT STAGE & SOIL MOUND */}
                          <div className="h-24 sm:h-28 w-full flex items-end justify-center mb-2 relative z-10">
                            <div className={`absolute bottom-0 w-14 h-2.5 rounded-full blur-[3px] transition-all group-hover:scale-110 ${visual.soilBg}`} />
                            <img
                              src={visual.img}
                              alt={visual.label}
                              className={`${visual.imgClasses} w-auto object-contain relative z-10 transition-transform duration-300 group-hover:scale-105`}
                            />
                          </div>

                          {/* SUBJECT NAME */}
                          <p className="font-bold text-neutral-900 text-[10px] sm:text-[11px] capitalize leading-tight mb-1.5 truncate w-full relative z-10">
                            {stat.subject}
                          </p>

                          {/* STATUS PILL */}
                          <span
                            className={`inline-flex items-center justify-center gap-1 px-2 py-0.5 rounded-full border text-[7px] sm:text-[8px] font-black uppercase tracking-wider relative z-10 max-w-full ${visual.pillClasses}`}
                          >
                            <span className="relative flex h-1.5 w-1.5 shrink-0">
                              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${visual.dotClasses}`} />
                            </span>
                            <span className="truncate">{visual.label}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Rhythm Card */}
              <div
                className="animate-slide-up-fade xl:col-span-5 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
                style={{ animationDelay: '0.6s' }}
              >
                <div>
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-0.5 tracking-tight">Your Rhythm</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mb-3">Understand your learning pattern.</p>

                  <div className="w-full h-16 sm:h-20 mb-3 relative">
                    <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70" fill="none" stroke="#7C9A7B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M0,80 Q40,20 100,50 T200,60 T300,20 T400,70 L400,120 L0,120 Z" fill="url(#gradient-rhythm)" opacity="0.15" />
                      <defs><linearGradient id="gradient-rhythm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7C9A7B" /><stop offset="100%" stopColor="#7C9A7B" stopOpacity="0" /></linearGradient></defs>
                      <circle cx="100" cy="50" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="200" cy="60" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="300" cy="20" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                      <circle cx="400" cy="70" r="3" fill="#fff" stroke="#7C9A7B" strokeWidth="2" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-gradient-to-b from-amber-50/60 to-white rounded-[12px] p-2 text-center border border-amber-100/80 shadow-2xs">
                      <Sun className="w-3.5 h-3.5 text-amber-500 mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Focus</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px] capitalize">{rhythmData?.focusTime || 'Evenings'}</p>
                    </div>
                    <div className="bg-gradient-to-b from-neutral-50 to-white rounded-[12px] p-2 text-center border border-neutral-100 shadow-2xs">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500 mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Type</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px] capitalize">{rhythmData?.testPreference || 'Balanced'}</p>
                    </div>
                    <div className="bg-gradient-to-b from-[#F0F5F0] to-white rounded-[12px] p-2 text-center border border-[#7C9A7B]/25 shadow-2xs">
                      <Leaf className="w-3.5 h-3.5 text-[#5B7B5B] mx-auto mb-1" />
                      <p className="text-[7px] text-neutral-400 font-black uppercase tracking-widest mb-0.5">Streak</p>
                      <p className="font-serif text-neutral-900 font-bold text-[9px]">
                        {rhythmData?.streak || 0} Day
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- ROW 4: INSIGHTS & ACHIEVEMENTS --- */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 pt-2">
              <div className="animate-slide-up-fade xl:col-span-8" id="insights"
                style={{ animationDelay: '0.7s' }}>
                <h3 className="text-base sm:text-lg font-serif text-neutral-900 mb-3 flex items-center gap-2 tracking-tight">
                  Insights for You <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                </h3>
                <div className="flex sm:grid sm:grid-cols-2 gap-3 overflow-x-auto hide-scroll pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-emerald-100 to-green-50 text-emerald-600 flex items-center justify-center shadow-inner"><TrendingUp className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      <span className="capitalize font-bold text-neutral-900">
                        {topicStats.filter(t => t.hasTakenTest).length > 0 ? topicStats.filter(t => t.hasTakenTest).reduce((prev, current) => (prev.avgScore > current.avgScore) ? prev : current).subject : "Your overall"}
                      </span> accuracy is strong.
                    </p>
                  </div>
                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-amber-100 to-yellow-50 text-amber-500 flex items-center justify-center shadow-inner"><CalendarCheck className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {stats.daysConsistent > 0 ? <>Consistent <span className="font-bold text-neutral-900">{stats.daysConsistent} days</span> this week. Keep it up!</> : "Take a test today to start a streak!"}
                    </p>
                  </div>
                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-purple-100 to-fuchsia-50 text-purple-600 flex items-center justify-center shadow-inner"><Target className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {rhythmData?.testPreference === 'MCQs' ? "Short tests improve your confidence." : rhythmData?.testPreference === 'Long Form' ? "Deep-dive tests show your knowledge." : "A balanced mix keeps your mind sharp."}
                    </p>
                  </div>
                  <div className="glass-card min-w-[220px] sm:min-w-0 p-3.5 sm:p-4 rounded-[16px] flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 shrink-0 rounded-[12px] bg-gradient-to-br from-orange-100 to-rose-50 text-orange-500 flex items-center justify-center shadow-inner"><Cloud className="w-5 h-5" /></div>
                    <p className="text-[9px] sm:text-[10px] font-medium text-neutral-600 leading-tight">
                      {stats.mindfulBreaks > 0 ? <>Logged <span className="font-bold text-neutral-900">{stats.mindfulBreaks} breaks</span>. Great balance!</> : "Don't forget to take mindful breaks."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              {/* <div
                className="animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible"
                id="achievements"
                style={{ animationDelay: '0.8s' }}
              >
                <style dangerouslySetInnerHTML={{
                  __html: `
                  @keyframes auroraFloat {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    50% { transform: translate(12px, -10px) scale(1.12); }
                  }
                  @keyframes badge3DFloat {
                    0%, 100% { transform: translateY(0px) rotateX(8deg) rotateY(-6deg); }
                    50% { transform: translateY(-4px) rotateX(12deg) rotateY(6deg); }
                  }
                  @keyframes medalShine {
                    0% { transform: translateX(-140%) rotate(25deg); }
                    35%, 100% { transform: translateX(180%) rotate(25deg); }
                  }
                  .animate-aurora-1 { animation: auroraFloat 6s ease-in-out infinite; }
                  .animate-aurora-2 { animation: auroraFloat 8s ease-in-out infinite reverse; }
                  .animate-badge-3d { animation: badge3DFloat 3.6s ease-in-out infinite; transform-style: preserve-3d; }
                  .group:hover .animate-badge-3d { animation-play-state: paused; transform: scale(1.32) translateY(-6px) rotateX(0deg) rotateY(0deg); }
                  .medal-shine-bar { animation: medalShine 4.5s ease-in-out infinite; }
                `}} />

                <div className="absolute inset-0 rounded-[20px] sm:rounded-[24px] overflow-hidden pointer-events-none z-0">
                  <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-40 transition-colors duration-700 animate-aurora-1 ${activeBadgeTab === 'platform' ? 'bg-emerald-300' : activeBadgeTab === 'parents' ? 'bg-orange-300' : 'bg-purple-300'}`} />
                  <div className={`absolute -bottom-12 -right-8 w-40 h-40 rounded-full blur-2xl opacity-35 transition-colors duration-700 animate-aurora-2 ${activeBadgeTab === 'platform' ? 'bg-amber-200' : activeBadgeTab === 'parents' ? 'bg-rose-200' : 'bg-indigo-200'}`} />
                  <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(#5B7B5B 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-sm">
                        <Trophy className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight font-bold">Achievements</h3>
                      <span className="text-[9px] font-black bg-white/90 text-[#5B7B5B] border border-[#5B7B5B]/20 px-2 py-0.5 rounded-full shadow-sm">
                        {earnedBadges.length + parentBadges.length + teacherBadges.length}
                      </span>
                    </div>
                    <button
                      onClick={() => setShowAllBadgesModal(true)}
                      className="text-[8px] sm:text-[9px] font-bold text-[#5B7B5B] hover:text-white bg-white/90 hover:bg-[#5B7B5B] border border-[#5B7B5B]/20 px-2.5 py-1 rounded-full transition-all shadow-sm"
                    >
                      View All
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-1 bg-white/70 backdrop-blur-md p-1 rounded-[12px] mb-3 border border-white/80 shadow-inner">
                    <button
                      onClick={() => setActiveBadgeTab('platform')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'platform'
                        ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Sparkles className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Growth ({earnedBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('parents')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'parents'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Heart className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Parent ({parentBadges.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('teachers')}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-[9px] text-[8px] sm:text-[9px] font-bold transition-all ${activeBadgeTab === 'teachers'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <BookOpen className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">Teacher ({teacherBadges.length})</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-around gap-1.5 flex-1 min-h-[115px] relative z-20 [perspective:800px] pt-1">
                  {activeBadgeTab === 'platform' && (
                    earnedBadges.length > 0 ? (
                      [...earnedBadges].sort((a, b) => new Date(b.lastEarned) - new Date(a.lastEarned)).slice(0, 3).map((badge, idx) => {
                        const ui = getDashboardBadgeUI(badge.badgeName);
                        const meta = getBadgeMeaning(badge.badgeName);
                        const Icon = ui.icon;
                        const nameParts = badge.badgeName.split(' ');
                        const firstName = nameParts[0];
                        const secondName = nameParts.slice(1).join(' ');

                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                            <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                              <p className="text-[8px] font-black text-amber-300 uppercase tracking-wider mb-0.5">{badge.badgeName}</p>
                              <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                              <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                            </div>

                            <div className="relative mb-2">
                              <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                  <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                  <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                </svg>
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                  <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                  <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${ui.bg} border border-white/90 shadow-inner flex flex-col items-center justify-center relative`}>
                                    <div className="w-9 h-9 rounded-full border border-dashed border-current opacity-15 absolute" />
                                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${ui.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                  </div>
                                </div>
                                {badge.count > 1 && (
                                  <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-neutral-900 to-neutral-700 text-amber-300 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-300/60 shadow-md z-30">
                                    x{badge.count}
                                  </div>
                                )}
                              </div>
                            </div>
                            <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide group-hover:text-[#5B7B5B] transition-colors">
                              {firstName}<br />{secondName}
                            </p>
                            <span className="mt-0.5 text-[6px] sm:text-[7px] font-extrabold text-[#5B7B5B] bg-white/90 border border-[#5B7B5B]/20 px-1.5 py-0.5 rounded-full shadow-2xs">
                              Growth
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Trophy className="w-6 h-6 mb-1 opacity-25" />
                        <p className="text-[9px] font-medium italic">Take tests to unlock growth medals!</p>
                      </div>
                    )
                  )}

                  {activeBadgeTab === 'parents' && (
                    parentBadges.length > 0 ? (
                      parentBadges.slice(0, 3).map((badge, idx) => {
                        const Icon = badge.icon;
                        const meta = getBadgeMeaning(badge.badgeName);
                        const nameParts = badge.badgeName.split(' ');

                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                            <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                              <p className="text-[8px] font-black text-orange-300 uppercase tracking-wider mb-0.5">From {badge.sender} • {badge.date}</p>
                              <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                              <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                            </div>

                            <div className="relative mb-2">
                              <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                  <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                  <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                </svg>
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                  <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                  <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
                                    <div className="w-9 h-9 rounded-full border border-dashed border-orange-400/30 absolute" />
                                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                              {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                            </p>
                            <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
                              {badge.sender}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Heart className="w-6 h-6 mb-1 opacity-25" />
                        <p className="text-[9px] font-medium italic">Parent appreciation medals appear here!</p>
                      </div>
                    )
                  )}

                  {activeBadgeTab === 'teachers' && (
                    teacherBadges.length > 0 ? (
                      teacherBadges.slice(0, 3).map((badge, idx) => {
                        const Icon = badge.icon;
                        const meta = getBadgeMeaning(badge.badgeName);
                        const nameParts = badge.badgeName.split(' ');

                        return (
                          <div key={idx} className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40">
                            <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                              <p className="text-[8px] font-black text-purple-300 uppercase tracking-wider mb-0.5">By {badge.sender} • {badge.date}</p>
                              <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                              <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                            </div>

                            <div className="relative mb-2">
                              <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                  <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                  <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                </svg>
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative z-10 overflow-hidden`}>
                                  <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                  <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
                                    <div className="w-9 h-9 rounded-full border border-dashed border-purple-400/30 absolute" />
                                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p className="font-extrabold text-neutral-800 text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide">
                              {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                            </p>
                            <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
                              {badge.sender}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <BookOpen className="w-6 h-6 mb-1 opacity-25" />
                        <p className="text-[9px] font-medium italic">Teacher appreciation medals appear here!</p>
                      </div>
                    )
                  )}
                </div>
              </div> */}

              <div
                className={`animate-slide-up-fade xl:col-span-4 glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible transition-all duration-500 ${hasAnyRecentBadge
                    ? 'ring-2 ring-amber-400/80 shadow-[0_8px_30px_rgba(251,191,36,0.22)]'
                    : ''
                  }`}
                id="achievements"
                style={{ animationDelay: '0.8s' }}
              >
                <style dangerouslySetInnerHTML={{
                  __html: `
    @keyframes auroraFloat {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(12px, -10px) scale(1.12); }
    }
    @keyframes badge3DFloat {
      0%, 100% { transform: translateY(0px) rotateX(8deg) rotateY(-6deg); }
      50% { transform: translateY(-4px) rotateX(12deg) rotateY(6deg); }
    }
    @keyframes medalShine {
      0% { transform: translateX(-140%) rotate(25deg); }
      35%, 100% { transform: translateX(180%) rotate(25deg); }
    }
    @keyframes newBadgeGlow {
      0%, 100% { box-shadow: 0 0 10px rgba(251, 191, 36, 0.45), 0 0 20px rgba(251, 191, 36, 0.25); }
      50% { box-shadow: 0 0 18px rgba(251, 191, 36, 0.85), 0 0 30px rgba(245, 158, 11, 0.45); }
    }
    .animate-aurora-1 { animation: auroraFloat 6s ease-in-out infinite; }
    .animate-aurora-2 { animation: auroraFloat 8s ease-in-out infinite reverse; }
    .animate-badge-3d { animation: badge3DFloat 3.6s ease-in-out infinite; transform-style: preserve-3d; }
    .group:hover .animate-badge-3d { animation-play-state: paused; transform: scale(1.32) translateY(-6px) rotateX(0deg) rotateY(0deg); }
    .medal-shine-bar { animation: medalShine 4.5s ease-in-out infinite; }
    .animate-new-glow { animation: newBadgeGlow 2.2s ease-in-out infinite; }
  `}} />

                <div className="absolute inset-0 rounded-[20px] sm:rounded-[24px] overflow-hidden pointer-events-none z-0">
                  <div className={`absolute -top-10 -left-10 w-36 h-36 rounded-full blur-2xl opacity-40 transition-colors duration-700 animate-aurora-1 ${activeBadgeTab === 'platform' ? 'bg-emerald-300' : 'bg-orange-300'}`} />
                  <div className={`absolute -bottom-12 -right-8 w-40 h-40 rounded-full blur-2xl opacity-35 transition-colors duration-700 animate-aurora-2 ${activeBadgeTab === 'platform' ? 'bg-amber-200' : 'bg-rose-200'}`} />
                  <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'radial-gradient(#5B7B5B 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-sm">
                        <Trophy className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight font-bold">Achievements</h3>
                      <span className="text-[9px] font-black bg-white/90 text-[#5B7B5B] border border-[#5B7B5B]/20 px-2 py-0.5 rounded-full shadow-sm">
                        {earnedBadges.length + parentBadges.length}
                      </span>
                      {hasAnyRecentBadge && (
                        <span className="text-[8px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-500 text-white px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                          New!
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        markBadgesAsSeen();
                        setShowAllBadgesModal(true);
                      }}
                      className="text-[8px] sm:text-[9px] font-bold text-[#5B7B5B] hover:text-white bg-white/90 hover:bg-[#5B7B5B] border border-[#5B7B5B]/20 px-2.5 py-1 rounded-full transition-all shadow-sm"
                    >
                      View All
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1 bg-white/70 backdrop-blur-md p-1 rounded-[12px] mb-3 border border-white/80 shadow-inner">
                    <button
                      onClick={() => setActiveBadgeTab('platform')}
                      className={`relative flex items-center justify-center gap-1.5 py-1.5 rounded-[9px] text-[9px] sm:text-[10px] font-bold transition-all ${activeBadgeTab === 'platform'
                        ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="truncate">Growth ({earnedBadges.length})</span>
                      {hasRecentGrowthBadge && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 ring-2 ring-white animate-ping shrink-0" />
                      )}
                    </button>

                    <button
                      onClick={() => setActiveBadgeTab('parents')}
                      className={`relative flex items-center justify-center gap-1.5 py-1.5 rounded-[9px] text-[9px] sm:text-[10px] font-bold transition-all ${activeBadgeTab === 'parents'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                        : 'text-neutral-600 hover:text-neutral-900'
                        }`}
                    >
                      <Heart className="w-3 h-3 shrink-0" />
                      <span className="truncate">Parent ({parentBadges.length})</span>
                      {hasRecentParentBadge && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 ring-2 ring-white animate-ping shrink-0" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-around gap-1.5 flex-1 min-h-[115px] relative z-20 [perspective:800px] pt-1">
                  {/* SYSTEM / GROWTH BADGES TAB */}
                  {activeBadgeTab === 'platform' && (
                    earnedBadges.length > 0 ? (
                      [...earnedBadges]
                        .sort((a, b) => getBadgeTimestamp(b) - getBadgeTimestamp(a))
                        .slice(0, 3)
                        .map((badge, idx) => {
                          const ui = getDashboardBadgeUI(badge.badgeName);
                          const meta = getBadgeMeaning(badge.badgeName);
                          const Icon = ui.icon;
                          const nameParts = badge.badgeName.split(' ');
                          const firstName = nameParts[0];
                          const secondName = nameParts.slice(1).join(' ');
                          const isRecent = isBadgeRecent(badge);

                          return (
                            <div
                              key={idx}
                              onClick={() => isRecent && markBadgesAsSeen()}
                              className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40"
                            >
                              <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                                <p className="text-[8px] font-black text-amber-300 uppercase tracking-wider mb-0.5">
                                  {badge.badgeName} {isRecent ? '• NEW' : ''}
                                </p>
                                <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                                <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                              </div>

                              <div className="relative mb-2">
                                <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                  <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                    <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                    <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                  </svg>
                                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${isRecent ? 'from-amber-400 via-yellow-300 to-orange-500 animate-new-glow ring-2 ring-amber-300/80' : `${meta.rim} ${meta.shadow}`} relative z-10 overflow-hidden`}>
                                    <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                    <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${ui.bg} border border-white/90 shadow-inner flex flex-col items-center justify-center relative`}>
                                      <div className="w-9 h-9 rounded-full border border-dashed border-current opacity-15 absolute" />
                                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${ui.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                    </div>
                                  </div>
                                  {isRecent && (
                                    <div className="absolute -top-2 -left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-white shadow-md z-30 animate-bounce">
                                      NEW
                                    </div>
                                  )}
                                  {badge.count > 1 && (
                                    <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-neutral-900 to-neutral-700 text-amber-300 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-amber-300/60 shadow-md z-30">
                                      x{badge.count}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <p className={`font-extrabold text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide transition-colors ${isRecent ? 'text-amber-700' : 'text-neutral-800 group-hover:text-[#5B7B5B]'}`}>
                                {firstName}<br />{secondName}
                              </p>
                              <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full shadow-2xs ${isRecent ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'text-[#5B7B5B] bg-white/90 border border-[#5B7B5B]/20'}`}>
                                {isRecent ? '✨ Just Earned' : 'Growth'}
                              </span>
                            </div>
                          );
                        })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Trophy className="w-6 h-6 mb-1 opacity-25" />
                        <p className="text-[9px] font-medium italic">Take tests to unlock growth medals!</p>
                      </div>
                    )
                  )}

                  {/* PARENT BADGES TAB */}
                  {activeBadgeTab === 'parents' && (
                    parentBadges.length > 0 ? (
                      [...parentBadges]
                        .sort((a, b) => getBadgeTimestamp(b) - getBadgeTimestamp(a))
                        .slice(0, 3)
                        .map((badge, idx) => {
                          const Icon = badge.icon;
                          const meta = getBadgeMeaning(badge.badgeName);
                          const nameParts = badge.badgeName.split(' ');
                          const isRecent = isBadgeRecent(badge);

                          return (
                            <div
                              key={idx}
                              onClick={() => isRecent && markBadgesAsSeen()}
                              className="flex flex-col items-center text-center group cursor-pointer relative hover:z-40"
                            >
                              <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 absolute -top-16 left-1/2 -translate-x-1/2 w-40 bg-neutral-900/95 backdrop-blur-md text-white p-2 rounded-[12px] shadow-xl z-50 border border-white/15">
                                <p className="text-[8px] font-black text-orange-300 uppercase tracking-wider mb-0.5">
                                  From {badge.sender} • {badge.date} {isRecent ? '• NEW' : ''}
                                </p>
                                <p className="text-[8px] text-neutral-200 leading-tight font-medium">{meta.meaning}</p>
                                <div className="w-2 h-2 bg-neutral-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                              </div>

                              <div className="relative mb-2">
                                <div className="animate-badge-3d transition-all duration-300 ease-out relative">
                                  <svg className="w-8 h-4 absolute -bottom-2 left-1/2 -translate-x-1/2 z-0 drop-shadow-sm" viewBox="0 0 40 20">
                                    <polygon points="6,0 18,0 14,18 6,13" fill={meta.ribbon} />
                                    <polygon points="22,0 34,0 34,13 26,18" fill={meta.ribbon} opacity="0.85" />
                                  </svg>
                                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${isRecent ? 'from-amber-400 via-yellow-300 to-orange-500 animate-new-glow ring-2 ring-amber-300/80' : `${meta.rim} ${meta.shadow}`} relative z-10 overflow-hidden`}>
                                    <div className="absolute inset-0 w-1/2 h-[200%] bg-white/45 blur-[2px] medal-shine-bar pointer-events-none z-20" />
                                    <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} border border-white/90 shadow-inner flex items-center justify-center relative`}>
                                      <div className="w-9 h-9 rounded-full border border-dashed border-orange-400/30 absolute" />
                                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color} drop-shadow-[0_2px_3px_rgba(0,0,0,0.15)] relative z-10 fill-current/15`} />
                                    </div>
                                  </div>
                                  {isRecent && (
                                    <div className="absolute -top-2 -left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-white shadow-md z-30 animate-bounce">
                                      NEW
                                    </div>
                                  )}
                                </div>
                              </div>
                              <p className={`font-extrabold text-[7px] sm:text-[8px] leading-tight uppercase tracking-wide ${isRecent ? 'text-orange-700' : 'text-neutral-800'}`}>
                                {nameParts[0]}<br />{nameParts.slice(1).join(' ')}
                              </p>
                              <span className={`mt-0.5 text-[6px] sm:text-[7px] font-extrabold px-1.5 py-0.5 rounded-full border truncate max-w-[68px] shadow-2xs ${badge.pill}`}>
                                {badge.sender}
                              </span>
                            </div>
                          );
                        })
                    ) : (
                      <div className="flex flex-col items-center text-neutral-400 py-2 w-full">
                        <Heart className="w-6 h-6 mb-1 opacity-25" />
                        <p className="text-[9px] font-medium italic">Parent appreciation medals appear here!</p>
                      </div>
                    )
                  )}
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* --- ROW 6: SMART WELLBEING CORNER --- */}
              <div
                ref={wellbeingRef}
                className={`animate-slide-up-fade rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 md:px-8 border transition-all duration-700 relative overflow-hidden flex flex-col md:flex-row items-center gap-4 sm:gap-6 shadow-sm mt-4 ${needsWellbeingBreak ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 ring-2 ring-amber-300/50' : 'glass-card'}`}
                style={{ animationDelay: '1s' }} id='wellbeing'
              >
                <audio ref={audioRef} src={calmMusic} loop preload="auto"></audio>

                <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 relative flex items-center justify-center">
                  <div className={`absolute inset-0 rounded-full blur-2xl ${needsWellbeingBreak ? 'bg-amber-400/20' : 'bg-[#7C9A7B]/20'}`}></div>
                  <img src="/assets/Caracters/GirlMeditation.webp" alt="Wellbeing" className="w-full h-full object-contain relative z-10 animate-float drop-shadow-lg" />
                </div>

                <div className="flex-1 w-full text-center md:text-left relative z-10 min-h-[120px] flex flex-col justify-center">
                  {!activeBreak ? (
                    <>
                      <h3 className={`text-base sm:text-lg font-serif mb-1 sm:mb-2 flex items-center justify-center md:justify-start gap-2 tracking-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>
                        Wellbeing Corner <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${needsWellbeingBreak ? 'text-red-500 animate-pulse drop-shadow-md' : 'text-neutral-300'}`} />
                      </h3>
                      <p className={`text-[9px] sm:text-[10px] md:text-xs mb-3 font-medium max-w-md mx-auto md:mx-0 leading-relaxed ${needsWellbeingBreak ? 'text-amber-800' : 'text-neutral-500'}`}>
                        {needsWellbeingBreak ? "We noticed you've been stressed. Take a quick mindful break." : "Your well-being matters just as much as your studies."}
                      </p>

                      <div className="flex flex-row gap-2 sm:gap-3 w-full justify-center md:justify-start">
                        <button
                          onClick={() => startBreak('Breather')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-blue-50 text-blue-500'}`}>
                            <Wind className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Breather</p>
                        </button>

                        <button
                          onClick={() => startBreak('Mindful Break')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${needsWellbeingBreak ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
                            <Leaf className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Mindful</p>
                        </button>

                        <button
                          onClick={() => logWellbeingActivity('Positive Note')}
                          className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 p-2 rounded-[12px] transition-all shadow-sm border ${needsWellbeingBreak ? 'bg-white border-amber-200 hover:border-amber-400' : 'bg-white border-neutral-200 hover:border-mist-green'}`}
                        >
                          <div className="w-6 h-6 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
                            <Heart className="w-3 h-3" />
                          </div>
                          <p className={`text-[9px] sm:text-[10px] font-bold leading-tight ${needsWellbeingBreak ? 'text-amber-900' : 'text-neutral-900'}`}>Positivity</p>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center md:items-start animate-in fade-in duration-500 w-full">
                      <h3 className={`text-sm sm:text-base font-serif mb-2 flex items-center justify-center md:justify-start w-full gap-2 ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
                        {activeBreak === 'Mindful Break' ? <Leaf className="w-4 h-4 animate-pulse" /> : <Wind className="w-4 h-4 animate-bounce" />}
                        {activeBreak} in progress...
                      </h3>

                      <div className="flex items-center gap-3 w-full justify-center md:justify-start">
                        <div className={`bg-white border rounded-[12px] px-4 py-1.5 shadow-sm ${needsWellbeingBreak ? 'border-amber-200' : 'border-[#5B7B5B]/20'}`}>
                          <span className={`text-xl sm:text-2xl font-mono font-black tracking-widest ${needsWellbeingBreak ? 'text-amber-600' : 'text-[#5B7B5B]'}`}>
                            {formatTime(timeLeft)}
                          </span>
                        </div>
                        <button onClick={cancelBreak} className="text-[9px] sm:text-[10px] font-bold text-neutral-400 hover:text-red-500 uppercase tracking-widest">
                          Cancel
                        </button>
                      </div>
                      <p className="text-[9px] sm:text-[10px] font-medium text-neutral-500 mt-2 italic w-full text-center md:text-left">
                        {activeBreak === 'Mindful Break' ? "Close your eyes, listen to the music, and relax." : "Inhale deeply, exhale slowly."}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* --- ROW 5: EXPLORE & EXCEL --- */}
              <div
                className="animate-slide-up-fade glass-card rounded-[24px] p-4 sm:p-5 flex flex-col mt-2"
                style={{ animationDelay: '0.9s' }}
              >
                <span className="absolute top-2 right-2 bg-[#5B7B5B] text-white text-[7px] font-black uppercase px-1.5 py-0.5 rounded-full z-10"> Coming Soon.</span>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-serif text-neutral-900 tracking-tight">Explore & Excel</h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">Shine brighter. Go deeper.</p>
                </div>

                <div className="flex sm:grid sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 mb-3 overflow-x-auto hide-scroll pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-purple-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-purple-50 rounded-xl flex items-center justify-center text-purple-500 mb-2"><Lightbulb className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Curiosity<br />Labs</h4>
                    <button className="mt-auto w-full bg-purple-50 text-purple-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-purple-500 hover:text-white transition-colors">Explore</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-amber-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 mb-2"><Trophy className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Mastery<br />Challenges</h4>
                    <button className="mt-auto w-full bg-amber-50 text-amber-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-amber-500 hover:text-white transition-colors">Start</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-emerald-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-2"><Telescope className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Explore<br />Beyond</h4>
                    <button className="mt-auto w-full bg-emerald-50 text-emerald-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-emerald-500 hover:text-white transition-colors">Discover</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-blue-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 hover:-translate-y-1 transition-transform">
                    <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-2"><Compass className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Deep Dive<br />Mode</h4>
                    <button className="mt-auto w-full bg-blue-50 text-blue-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-blue-600 hover:text-white transition-colors">Dive Deep</button>
                  </div>

                  <div className="min-w-[120px] sm:min-w-0 bg-white border border-rose-100 rounded-[16px] p-3 flex flex-col items-center text-center shadow-sm shrink-0 relative overflow-hidden md:col-span-1 col-span-2 hover:-translate-y-1 transition-transform">
                    <span className="absolute top-2 right-2 bg-rose-500 text-white text-[7px] font-black uppercase px-1.5 py-0.5 rounded-full z-10">New</span>
                    <div className="w-8 h-8 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 mb-2"><Rocket className="w-4 h-4" /></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-neutral-900 mb-1 leading-tight">Innovation<br />Projects</h4>
                    <button className="mt-auto w-full bg-rose-50 text-rose-600 py-1.5 rounded-[10px] text-[9px] font-bold hover:bg-rose-500 hover:text-white transition-colors">Create</button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/50 rounded-[16px] p-3 flex flex-row items-center justify-between gap-3 relative overflow-hidden mt-auto">
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm"><Award className="w-4 h-4 text-amber-500" /></div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-[11px] sm:text-xs tracking-tight">Excellence Path!</h4>
                      <p className="text-[8px] sm:text-[9px] text-neutral-600 font-medium">Level up and earn badges.</p>
                    </div>
                  </div>
                  <button className="bg-neutral-900 text-white text-[9px] sm:text-[10px] font-bold px-3 py-2 rounded-[10px] hover:bg-[#5B7B5B] transition-colors whitespace-nowrap z-10">
                    View Journey
                  </button>
                  <Sparkles className="absolute -right-2 -bottom-2 w-12 h-12 text-amber-400 opacity-10 pointer-events-none rotate-12" />
                </div>
              </div>
            </div>

            <div className="bg-[#FAF8F3] rounded-[24px] border border-neutral-200 p-4 sm:p-5 shadow-inner relative flex flex-col">
              <div className="mb-3">
                <h3 className="font-bold font-serif text-lg text-neutral-800 mb-0.5 flex items-center gap-2">
                  Notes from Family <Heart className="w-4 h-4 text-rose-400 fill-rose-100" />
                </h3>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium">
                  Little reminders that your family is cheering for you!
                </p>
              </div>

              <div className="flex overflow-x-auto hide-scroll gap-4 pb-2 items-center">
                {familyNotes.length > 0 ? (
                  familyNotes.map((note) => (
                    <div
                      key={note._id}
                      className={`shrink-0 w-28 h-28 sm:w-32 sm:h-32 ${note.bg || 'bg-yellow-100'} p-3 shadow-md transform ${note.rotation || 'rotate-1'} relative flex flex-col justify-center transition-transform hover:scale-105 hover:z-10`}
                    >
                      <div className="w-3 h-3 rounded-full bg-red-400/50 absolute top-2 left-1/2 -translate-x-1/2 shadow-inner"></div>
                      <p className="text-[10px] sm:text-xs font-bold text-neutral-800 text-center mt-3 leading-snug line-clamp-4">
                        {note.text}
                      </p>
                      <span className="absolute bottom-2 right-2 text-[8px] sm:text-[9px] font-black text-neutral-500 uppercase tracking-wide">
                        - {note.author}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-neutral-400 italic py-4">
                    Notes from your parents will appear here.
                  </p>
                )}
              </div>
            </div>

            {/* Footer Branding */}
            <div className="pt-4 pb-4 flex items-center justify-center gap-2 text-neutral-400">
              <Sprout className="w-3 h-3 text-[#7C9A7B] opacity-60" />
              <p className="text-[8px] font-bold uppercase tracking-widest">SMALL STEPS, BIG LEAPS.</p>
              <Heart className="w-3 h-3 text-[#7C9A7B] opacity-60" />
            </div>

          </div>
        </div>

        <br></br> <br></br>  <br></br>

        {/* 🌟 THE AI REPORT MODAL 🌟 */}
        <AiReportModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
        <BadgeDistributionModal
  isOpen={showBadgeGuideModal}
  onClose={() => setShowBadgeGuideModal(false)}
/>

        {/* 🌟 ALL ACHIEVEMENTS PARTITIONED MODAL 🌟 */}
        {showAllBadgesModal && (
          <div
            className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-2.5 sm:p-4 animate-in fade-in duration-200"
            onClick={() => setShowAllBadgesModal(false)}
          >
            <div
              className="bg-[#FDFBF7] border border-white/70 rounded-[22px] sm:rounded-[28px] max-w-xl w-full p-3.5 sm:p-5 shadow-2xl flex flex-col max-h-[85vh] relative overflow-hidden animate-in zoom-in-[0.98] duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Glow Accents */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3 mb-3 shrink-0 relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 leading-none">
                      Badge Collection Vault
                    </h3>
                    <p className="text-[9px] sm:text-[10px] text-neutral-500 font-medium mt-1">
                      Hover over any medal to inspect its details
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAllBadgesModal(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 font-bold text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Partitioned Badges */}
              <div className="overflow-y-auto hide-scroll space-y-4 pr-0.5 relative z-10">

                {/* SECTION 1: GROWTH MOMENTS */}
                <div className="bg-white/80 rounded-[18px] p-3 border border-emerald-100 shadow-xs">
                  <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#5B7B5B] mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Growth Moments & Test Activity ({earnedBadges.length})
                  </h4>
                  {earnedBadges.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {earnedBadges.map((b, i) => {
                        const ui = getDashboardBadgeUI(b.badgeName);
                        const meta = getBadgeMeaning(b.badgeName);
                        const Icon = ui.icon;

                        return (
                          <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                            <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                              <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow} relative overflow-hidden`}>
                                <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${ui.bg} flex items-center justify-center`}>
                                  <Icon className={`w-5 h-5 ${ui.color}`} />
                                </div>
                              </div>
                              {b.count > 1 && (
                                <span className="absolute -top-1 -right-1 bg-neutral-900 text-amber-300 text-[7px] font-black px-1.5 rounded-full border border-white">
                                  x{b.count}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                              <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-400 italic">No activity badges earned yet.</p>
                  )}
                </div>

                {/* SECTION 2: PARENT RECOGNITION */}
                <div className="bg-orange-50/40 rounded-[18px] p-3 border border-orange-100">
                  <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-orange-600 mb-3 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5" /> Parent Recognition ({parentBadges.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {parentBadges.map((b, i) => {
                      const Icon = b.icon;
                      const meta = getBadgeMeaning(b.badgeName);

                      return (
                        <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                          <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                            <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
                              <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${b.color}`} />
                              </div>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                              <span className="text-[8px] font-bold text-orange-600 shrink-0">By {b.sender}</span>
                            </div>
                            <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* SECTION 3: TEACHER RECOGNITION */}
                {/* <div className="bg-purple-50/40 rounded-[18px] p-3 border border-purple-100">
                  <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-purple-600 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Teacher Recognition ({teacherBadges.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {teacherBadges.map((b, i) => {
                      const Icon = b.icon;
                      const meta = getBadgeMeaning(b.badgeName);

                      return (
                        <div key={i} className="bg-white p-2.5 rounded-[16px] border border-neutral-100 flex items-center gap-3 shadow-xs hover:shadow-md transition-all group">
                          <div className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:z-20">
                            <div className={`w-11 h-11 rounded-[13px] p-[2px] bg-gradient-to-br ${meta.rim} ${meta.shadow}`}>
                              <div className={`w-full h-full rounded-[11px] bg-gradient-to-br ${b.bg} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${b.color}`} />
                              </div>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-xs font-bold text-neutral-900 truncate">{b.badgeName}</p>
                              <span className="text-[8px] font-bold text-purple-600 shrink-0">{b.sender}</span>
                            </div>
                            <p className="text-[9px] text-neutral-500 font-medium leading-snug line-clamp-2 mt-0.5">{meta.meaning}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div> */}

              </div>
            </div>
          </div>
        )}

        {/* 🌟 DEVELOPER TEST PANEL (Bottom Right) 🌟 */}
        {/* 🌟 DEVELOPER TEST PANEL (Bottom Right) 🌟 */}
        {/* 🌟 DEVELOPER TEST PANEL (Bottom Right) 🌟 */}
        {/* <div className="fixed bottom-4 right-4 bg-white border-2 border-purple-500 p-3 rounded-[16px] shadow-2xl z-[100] flex flex-col gap-3 w-[250px]">
          <label className="text-xs font-bold text-purple-700 flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 accent-purple-600"
              checked={useDebug}
              onChange={(e) => setUseDebug(e.target.checked)}
            />
            🧪 Test Tree Growth
          </label>

          {useDebug && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-800">
                <span>XP: {debugStage}</span>
                <div className="flex gap-1">
                  <button className="bg-neutral-100 hover:bg-neutral-200 px-2 py-1 rounded text-[10px]" onClick={() => setDebugStage(Math.max(0, debugStage - 10))}>-10 XP</button>
                  <button className="bg-neutral-100 hover:bg-neutral-200 px-2 py-1 rounded text-[10px]" onClick={() => setDebugStage(Math.min(1200, debugStage + 10))}>+10 XP</button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-bold text-neutral-800">
                <span>Badges: {debugBadges}</span>
                <div className="flex gap-1">
                  <button className="bg-neutral-100 hover:bg-neutral-200 px-3 py-1 rounded" onClick={() => setDebugBadges(Math.max(0, debugBadges - 1))}>-</button>
                  <button className="bg-neutral-100 hover:bg-neutral-200 px-3 py-1 rounded" onClick={() => setDebugBadges(debugBadges + 1)}>+</button>
                </div>
              </div>

              <p className="text-[9px] font-medium text-neutral-500 mt-1 leading-tight">
                Watch it grow every 10 XP! <br />
                Badges logic: 1=Flowers, 3=Fruits, 5=Butterflies, 7=Birds.
              </p>
            </div>
          )}
        </div> */}


      </main>
    </div>
  );
}

// 🌟 MODAL COMPONENT DEFINITION 🌟
const AiReportModal = ({ report, onClose }) => {
  if (!report) return null;

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-opacity duration-400">
      <div className="bg-[#FDFBF7] border border-white/50 rounded-[24px] max-w-lg w-full p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] space-y-4 sm:space-y-5 animate-in zoom-in-[0.98] fade-in duration-400">

        <div className="flex items-center justify-between border-b border-neutral-200/60 pb-3">
          <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 tracking-tight">AI Evaluation Report 🤖</h3>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 font-bold transition-all duration-300">✕</button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between bg-white p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm">
            <span className="text-xs sm:text-sm font-bold text-neutral-800">Total Score Secured:</span>
            <span className="px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 font-black rounded-lg text-xs sm:text-sm border border-emerald-200/50 shadow-inner">
              {report.scoreSecured || 0} Marks
            </span>
          </div>

          <div className="bg-white p-3 sm:p-4 rounded-[16px] border border-neutral-100 shadow-sm space-y-2">
            <h4 className="font-black text-neutral-400 text-[9px] sm:text-[10px] uppercase tracking-widest">Overall Feedback</h4>
            <div className="max-h-[35vh] sm:max-h-[40vh] overflow-y-auto pr-2 hide-scroll">
              <p className="text-neutral-700 text-xs sm:text-sm font-medium leading-relaxed">
                "{report.overallAiFeedback || "Your test has been successfully evaluated."}"
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button onClick={onClose} className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-2.5 rounded-[12px] text-[10px] sm:text-xs font-bold hover:bg-[#5B7B5B] transition-colors">
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};



const BadgeDistributionModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('pillars'); // 'pillars' | 'simulator' | 'journey'
  const [selectedScenario, setSelectedScenario] = useState(0);

  if (!isOpen) return null;

  const PILLARS = [
    {
      num: '01',
      title: 'Conceptual Understanding',
      subtitle: 'Based on Test Accuracy %',
      accent: 'from-purple-500 to-indigo-600',
      bgTint: 'bg-purple-50/60 border-purple-100',
      badges: [
        {
          name: 'Deep Thinker',
          rule: 'Accuracy ≥ 80%',
          quote: 'You did not just remember the answer—you understood it.',
          icon: Brain,
          color: 'text-purple-600',
          iconBg: 'from-purple-100 to-fuchsia-50',
          rim: 'from-purple-400 via-fuchsia-200 to-purple-700'
        },
        {
          name: 'Growing Mind',
          rule: 'Accuracy 51% – 79%',
          quote: 'You improved today. Every small step matters.',
          icon: Sprout,
          color: 'text-emerald-700',
          iconBg: 'from-emerald-100 to-green-50',
          rim: 'from-emerald-400 via-teal-200 to-emerald-600'
        },
        {
          name: 'Resilient Learner',
          rule: 'Accuracy ≤ 50%',
          quote: 'Every setback became your next step forward.',
          icon: Shield,
          color: 'text-indigo-600',
          iconBg: 'from-indigo-100 to-blue-50',
          rim: 'from-indigo-400 via-blue-200 to-indigo-700'
        }
      ]
    },
    {
      num: '02',
      title: 'Learning Habit',
      subtitle: 'Based on Paper Difficulty',
      accent: 'from-sky-500 to-blue-600',
      bgTint: 'bg-sky-50/60 border-sky-100',
      badges: [
        {
          name: 'Curious Explorer',
          rule: 'Moderate or High Difficulty',
          quote: 'Curiosity is where every great learner begins.',
          icon: Compass,
          color: 'text-blue-600',
          iconBg: 'from-blue-100 to-sky-50',
          rim: 'from-sky-400 via-blue-200 to-blue-600'
        },
        {
          name: 'Strong Roots',
          rule: 'Easy / Revision Paper',
          quote: 'Strong learners grow by strengthening their roots.',
          icon: Leaf,
          color: 'text-emerald-700',
          iconBg: 'from-emerald-100 to-teal-50',
          rim: 'from-emerald-500 via-green-200 to-teal-700'
        }
      ]
    },
    {
      num: '03',
      title: 'Discipline & Consistency',
      subtitle: 'Guaranteed on Every Test',
      accent: 'from-amber-500 to-orange-500',
      bgTint: 'bg-amber-50/60 border-amber-100',
      badges: [
        {
          name: 'Consistency Champion',
          rule: 'Any Completed Test',
          quote: 'Progress loves consistency, not perfection.',
          icon: CalendarCheck,
          color: 'text-orange-600',
          iconBg: 'from-orange-100 to-amber-50',
          rim: 'from-amber-400 via-yellow-200 to-orange-500'
        }
      ]
    }
  ];

  const SCENARIOS = [
    {
      label: 'High Mastery',
      example: '17/20 in Moderate Science',
      accuracy: '85% Accuracy',
      difficulty: 'Moderate',
      awarded: [
        { name: 'Deep Thinker', pillar: 'Understanding', icon: Brain, color: 'text-purple-600', bg: 'from-purple-100 to-fuchsia-50', rim: 'from-purple-400 to-purple-600' },
        { name: 'Curious Explorer', pillar: 'Habit', icon: Compass, color: 'text-blue-600', bg: 'from-blue-100 to-sky-50', rim: 'from-sky-400 to-blue-600' },
        { name: 'Consistency Champion', pillar: 'Consistency', icon: CalendarCheck, color: 'text-orange-600', bg: 'from-orange-100 to-amber-50', rim: 'from-amber-400 to-orange-500' }
      ]
    },
    {
      label: 'Steady Progress',
      example: '13/20 in Easy Mathematics',
      accuracy: '65% Accuracy',
      difficulty: 'Easy',
      awarded: [
        { name: 'Growing Mind', pillar: 'Understanding', icon: Sprout, color: 'text-emerald-700', bg: 'from-emerald-100 to-green-50', rim: 'from-emerald-400 to-emerald-600' },
        { name: 'Strong Roots', pillar: 'Habit', icon: Leaf, color: 'text-emerald-700', bg: 'from-emerald-100 to-teal-50', rim: 'from-emerald-500 to-teal-700' },
        { name: 'Consistency Champion', pillar: 'Consistency', icon: CalendarCheck, color: 'text-orange-600', bg: 'from-orange-100 to-amber-50', rim: 'from-amber-400 to-orange-500' }
      ]
    },
    {
      label: 'Tough Challenge',
      example: '15/40 in High Physics',
      accuracy: '37.5% Accuracy',
      difficulty: 'High / Hard',
      awarded: [
        { name: 'Resilient Learner', pillar: 'Understanding', icon: Shield, color: 'text-indigo-600', bg: 'from-indigo-100 to-blue-50', rim: 'from-indigo-400 to-indigo-700' },
        { name: 'Curious Explorer', pillar: 'Habit', icon: Compass, color: 'text-blue-600', bg: 'from-blue-100 to-sky-50', rim: 'from-sky-400 to-blue-600' },
        { name: 'Consistency Champion', pillar: 'Consistency', icon: CalendarCheck, color: 'text-orange-600', bg: 'from-orange-100 to-amber-50', rim: 'from-amber-400 to-orange-500' }
      ]
    }
  ];

  const WORKFLOW_STEPS = [
    {
      step: '1',
      title: 'Auto-Evaluated After Grading',
      desc: 'Runs right after MCQ submission or AI subjective grading, calculating (Score ÷ Total Marks) × 100.'
    },
    {
      step: '2',
      title: '3 Badges Per Test (1 Per Pillar)',
      desc: 'Every completed test awards 1 Understanding badge + 1 Habit badge + 1 Consistency badge.'
    },
    {
      step: '3',
      title: 'NEW Glow vs. x2 / x3 Multiplier',
      desc: 'First-time unlocks glow NEW with an alert; repeat wins stack multipliers (x2, x3) cleanly without spam.'
    },
    {
      step: '4',
      title: 'Grows Your Tree & Dashboards',
      desc: 'Syncs instantly to your Result Page (+10 Tree XP), Student Achievements, and Parent Dashboard.'
    }
  ];

  const UPCOMING_BADGES = [
    { name: 'Purposeful Learner', icon: Target, color: 'text-teal-600' },
    { name: 'Connection Maker', icon: Link, color: 'text-pink-600' },
    { name: 'Lifelong Learner', icon: Book, color: 'text-cyan-600' },
    { name: 'Reflection Star', icon: Star, color: 'text-amber-500' }
  ];

  const currentScenario = SCENARIOS[selectedScenario];

  return (
    <div
      className="fixed inset-0 bg-neutral-900/65 backdrop-blur-md flex items-center justify-center z-[110] p-2.5 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes guideFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes guidePop {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-guide-float { animation: guideFloat 3s ease-in-out infinite; }
        .animate-guide-pop { animation: guidePop 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />

      <div
        className="bg-[#FDFBF7] border border-white/80 rounded-[24px] sm:rounded-[30px] max-w-2xl w-full p-4 sm:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.22)] flex flex-col max-h-[88vh] relative overflow-hidden animate-guide-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Decorative Blurs */}
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-emerald-200/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-amber-200/35 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-neutral-200/70 pb-3.5 shrink-0 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] bg-gradient-to-br from-[#5B7B5B] to-[#3E573E] text-white flex items-center justify-center shadow-md shrink-0">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-base sm:text-xl font-bold text-neutral-900 leading-tight">
                  How Post-Test Badges Work
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider bg-[#F0F5F0] text-[#5B7B5B] border border-[#5B7B5B]/20 px-2 py-0.5 rounded-full">
                  3 Badges / Test
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-neutral-500 font-medium mt-0.5">
                Every test rewards understanding, habit, and consistency—not just marks.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 font-bold text-xs transition-colors shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 gap-1.5 bg-white/80 p-1 rounded-[14px] border border-neutral-200/70 shadow-inner my-3.5 shrink-0 relative z-10">
          {[
            { id: 'pillars', label: '3 Badge Pillars', icon: Trophy },
            { id: 'simulator', label: 'Live Examples', icon: Sparkles },
            { id: 'journey', label: 'How It Syncs', icon: Zap }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-[10px] text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#5B7B5B] to-[#7C9A7B] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto hide-scroll space-y-4 pr-0.5 flex-1 relative z-10">

          {/* TAB 1: 3-PILLAR EVALUATION MATRIX */}
          {activeTab === 'pillars' && (
            <div className="space-y-3.5 animate-in fade-in duration-300">
              <div className="bg-gradient-to-r from-[#F0F5F0] to-[#FAF8F3] border border-[#5B7B5B]/20 rounded-[16px] p-3 flex items-center gap-2.5">
                <Sprout className="w-5 h-5 text-[#5B7B5B] shrink-0" />
                <p className="text-[10px] sm:text-xs text-[#3E573E] font-medium leading-relaxed">
                  After every test, our engine picks <strong>1 badge from each pillar below</strong>—so you always earn <strong>3 badges</strong> celebrating effort, resilience, and discipline.
                </p>
              </div>

              {PILLARS.map((pillar) => (
                <div key={pillar.num} className={`rounded-[20px] border p-3.5 sm:p-4 ${pillar.bgTint} space-y-2.5`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black text-white px-2 py-0.5 rounded-full bg-gradient-to-r ${pillar.accent}`}>
                        Pillar {pillar.num}
                      </span>
                      <h4 className="font-serif font-bold text-neutral-900 text-xs sm:text-sm">
                        {pillar.title}
                      </h4>
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold text-neutral-500">
                      {pillar.subtitle}
                    </span>
                  </div>

                  <div className={`grid grid-cols-1 ${pillar.badges.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''} gap-2.5`}>
                    {pillar.badges.map((b) => {
                      const BadgeIcon = b.icon;
                      return (
                        <div
                          key={b.name}
                          className="bg-white/95 rounded-[16px] p-3 border border-white shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-10 h-10 rounded-[12px] p-[2px] bg-gradient-to-br ${b.rim} shrink-0 shadow-xs`}>
                              <div className={`w-full h-full rounded-[10px] bg-gradient-to-br ${b.iconBg} flex items-center justify-center`}>
                                <BadgeIcon className={`w-5 h-5 ${b.color}`} />
                              </div>
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-neutral-900 text-xs leading-tight">{b.name}</p>
                              <span className="inline-block mt-0.5 text-[9px] font-extrabold text-[#5B7B5B] bg-[#F0F5F0] px-2 py-0.5 rounded-full">
                                {b.rule}
                              </span>
                            </div>
                          </div>
                          <p className="text-[10px] text-neutral-500 italic leading-snug border-t border-neutral-100 pt-1.5">
                            "{b.quote}"
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: INTERACTIVE SCENARIO SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <p className="text-[10px] sm:text-xs text-neutral-500 font-medium text-center">
                Tap a test scenario below to see the exact <strong>3 badges</strong> unlocked:
              </p>

              {/* Scenario Selector Pills */}
              <div className="grid grid-cols-3 gap-2">
                {SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => setSelectedScenario(idx)}
                    className={`p-2.5 sm:p-3 rounded-[16px] border-2 text-left transition-all cursor-pointer ${
                      selectedScenario === idx
                        ? 'border-[#5B7B5B] bg-[#F0F5F0]/80 shadow-sm scale-[1.02]'
                        : 'border-neutral-200/80 bg-white hover:border-[#7C9A7B]/50'
                    }`}
                  >
                    <p className="font-bold text-neutral-900 text-[11px] sm:text-xs">{sc.label}</p>
                    <p className="text-[9px] text-neutral-500 font-medium mt-0.5 truncate">{sc.example}</p>
                  </button>
                ))}
              </div>

              {/* Live Result Preview Card */}
              <div
                key={selectedScenario}
                className="bg-gradient-to-br from-white via-[#F9FBF9] to-[#F0F5F0] border border-[#5B7B5B]/25 rounded-[22px] p-4 sm:p-5 shadow-sm space-y-4 animate-guide-pop"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200/60 pb-3">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#5B7B5B]">
                      Sample Test Result
                    </span>
                    <h4 className="font-serif font-bold text-neutral-900 text-sm sm:text-base">
                      {currentScenario.example}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold bg-white border border-neutral-200 text-neutral-700 px-2.5 py-1 rounded-full">
                      {currentScenario.accuracy}
                    </span>
                    <span className="text-[10px] font-bold bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1 rounded-full">
                      {currentScenario.difficulty}
                    </span>
                  </div>
                </div>

                {/* 3 Awarded Badges Showcase */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-1">
                  {currentScenario.awarded.map((badge, i) => {
                    const BIcon = badge.icon;
                    return (
                      <div
                        key={badge.name}
                        style={{ animationDelay: `${i * 90}ms` }}
                        className="bg-white rounded-[18px] p-3 border border-neutral-100 shadow-xs flex flex-col items-center text-center animate-guide-pop"
                      >
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] p-[2.5px] bg-gradient-to-br ${badge.rim} shadow-md mb-2 animate-guide-float`}>
                          <div className={`w-full h-full rounded-[13px] bg-gradient-to-br ${badge.bg} flex items-center justify-center`}>
                            <BIcon className={`w-6 h-6 ${badge.color}`} />
                          </div>
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-wider text-[#5B7B5B] bg-[#F0F5F0] px-2 py-0.5 rounded-full mb-1">
                          {badge.pillar}
                        </span>
                        <p className="font-extrabold text-neutral-900 text-[10px] sm:text-xs leading-tight">
                          {badge.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WORKFLOW & PHASE 2 MILESTONES */}
          {activeTab === 'journey' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {WORKFLOW_STEPS.map((w) => (
                  <div key={w.step} className="bg-white rounded-[18px] p-3.5 border border-neutral-100 shadow-xs flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#5B7B5B] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {w.step}
                    </div>
                    <div>
                      <h5 className="font-bold text-neutral-900 text-xs leading-snug">{w.title}</h5>
                      <p className="text-[10px] text-neutral-500 font-medium leading-relaxed mt-0.5">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upcoming Milestone Badges */}
              <div className="bg-amber-50/50 border border-amber-200/70 rounded-[18px] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Bonus Milestone Badges
                  </span>
                  <span className="text-[9px] font-bold text-amber-700 bg-white px-2 py-0.5 rounded-full border border-amber-200">
                    Streaks & Parent Awards
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {UPCOMING_BADGES.map((ub) => {
                    const UIcon = ub.icon;
                    return (
                      <div key={ub.name} className="bg-white rounded-[12px] p-2 border border-amber-100 flex items-center gap-2">
                        <UIcon className={`w-4 h-4 shrink-0 ${ub.color}`} />
                        <span className="text-[10px] font-bold text-neutral-800 leading-tight">{ub.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="pt-3 mt-3 border-t border-neutral-200/70 flex items-center justify-between gap-3 shrink-0 relative z-10">
          <p className="text-[10px] text-neutral-500 font-medium hidden sm:block">
            Every test earns <strong>+10 Tree XP</strong> + <strong>3 Growth Badges</strong>.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto bg-neutral-900 hover:bg-[#5B7B5B] text-white px-5 py-2 rounded-[12px] text-xs font-bold transition-colors cursor-pointer"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};
// Internal icon fallbacks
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