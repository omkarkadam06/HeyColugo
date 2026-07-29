import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Mail, Phone, BookOpen, Award, Sparkles, Camera, 
  Save, CheckCircle2, AlertCircle, Shield, Calendar, 
  TrendingUp, Leaf, ArrowRight, Edit3
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function MyProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // --- STATE MANAGEMENT ---
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  
  // Profile Form State
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentClass: '10th',
    educationBoard: 'cbse',
    focusSubjects: [],
    avatarUrl: ''
  });

  // Gamified & Activity Stats
  const [userStats, setUserStats] = useState({
    totalXP: 0,
    testsTaken: 0,
    streak: 0,
    currentLevel: 1,
    treeSpecies: 'Mango Tree'
  });

  const AVAILABLE_SUBJECTS = [
    { id: 'science', label: 'Science' },
    { id: 'maths', label: 'Mathematics' },
    { id: 'english', label: 'English' },
    { id: 'social', label: 'Social Science' },
    { id: 'physics', label: 'Physics' },
    { id: 'chemistry', label: 'Chemistry' },
    { id: 'biology', label: 'Biology' }
  ];

  // --- 1. LOAD PROFILE & ACTIVITY DATA ---
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Fetch User Identity & Preferences
        const profileRes = await fetch(`${API_BASE_URL}/api/students/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        // Fetch Gamified Dashboard Stats
        const statsRes = await fetch(`${API_BASE_URL}/api/dashboard/topic-stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (profileRes.ok) {
          const data = await profileRes.json();
          setProfile({
            fullName: data.fullName || '',
            email: data.email || '',
            phone: data.phone || '',
            currentClass: data.currentClass || '10th',
            educationBoard: data.educationBoard || 'cbse',
            focusSubjects: data.focusSubjects || ['maths', 'science'],
            avatarUrl: data.avatarUrl || ''
          });
        }

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setUserStats({
            totalXP: statsData.companionTree?.totalXP || 0,
            testsTaken: statsData.weeklyStats?.testsTaken || 0,
            streak: statsData.rhythm?.streak || 0,
            currentLevel: statsData.companionTree?.currentLevel || 1,
            treeSpecies: statsData.companionTree?.species || 'Mango Tree'
          });
        }
      } catch (error) {
        console.error("Failed to fetch profile details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [navigate]);

  // --- 2. HANDLERS ---
  const handleInputChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleSubject = (subjectId) => {
    setProfile(prev => {
      const exists = prev.focusSubjects.includes(subjectId);
      const updated = exists
        ? prev.focusSubjects.filter(id => id !== subjectId)
        : [...prev.focusSubjects, subjectId];
      return { ...prev, focusSubjects: updated };
    });
  };

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Create temporary local preview URL
    const previewUrl = URL.createObjectURL(file);
    setProfile(prev => ({ ...prev, avatarUrl: previewUrl }));
    showToast("Profile image updated! Don't forget to save changes.", "success");
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotification(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/students/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profile)
      });

      if (response.ok) {
        const updatedUser = await response.json();
        // Update locally stored user data for seamless header updates
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        localStorage.setItem('user', JSON.stringify({ ...currentUser, fullName: profile.fullName }));

        showToast("Profile details updated successfully!", "success");
      } else {
        showToast("Failed to save changes. Please try again.", "error");
      }
    } catch (error) {
      console.error("Save error:", error);
      showToast("An unexpected error occurred while saving.", "error");
    } finally {
      setSaving(false);
    }
  };

  const showToast = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  if (loading) {
    return (
      <div className="flex-1 h-screen flex flex-col items-center justify-center bg-[#FDFBF7] p-6 text-center">
        <div className="w-12 h-12 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-semibold text-neutral-500">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-[#FDFBF7] font-sans relative">
      {/* --- CSS ANIMATIONS & GLASS CARDS --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
          animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          box-shadow: 0 16px 30px -5px rgba(0, 0, 0, 0.05);
          border-color: rgba(124, 154, 123, 0.35);
        }
      `}} />

      {/* Ambient Background Glows */}
      <div className="absolute top-12 left-1/3 w-80 h-80 bg-[#7C9A7B] rounded-full mix-blend-multiply filter blur-[110px] opacity-[0.08] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-[110px] opacity-[0.08] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 pb-28 relative z-10">
        
        {/* --- TOAST NOTIFICATION --- */}
        {notification && (
          <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border animate-in fade-in slide-in-from-top-3 ${
            notification.type === 'success' 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}>
            {notification.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
            <span className="text-sm font-bold">{notification.message}</span>
          </div>
        )}

        {/* --- PAGE HEADER --- */}
        <div className="animate-slide-up-fade" style={{ animationDelay: '0.1s' }}>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-neutral-900 font-bold flex items-center gap-2.5 tracking-tight">
            My Profile <Sparkles className="w-6 h-6 text-amber-500" />
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 font-medium">
            Manage your personal identity, learning preferences, and classroom goals.
          </p>
        </div>

        {/* --- HERO BANNER & AVATAR CARD --- */}
        <div className="animate-slide-up-fade glass-card rounded-[32px] p-6 sm:p-8 relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10 text-center sm:text-left">
            
            {/* Clickable Profile Avatar */}
            <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#7C9A7B] to-[#5B7B5B] p-1 shadow-lg">
                <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                  {profile.avatarUrl ? (
                    <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-bold text-[#5B7B5B] uppercase">
                      {profile.fullName ? profile.fullName.charAt(0) : 'O'}
                    </span>
                  )}
                </div>
              </div>

              {/* Camera Upload Badge */}
              <div className="absolute bottom-1 right-1 bg-neutral-900 text-white p-2 rounded-full shadow-md group-hover:scale-110 transition-transform">
                <Camera className="w-4 h-4" />
              </div>

              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            {/* Profile Header Details */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                  {profile.fullName || 'Student Name'}
                </h2>
                <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full">
                  Active Learner
                </span>
              </div>
              
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-4">
                {profile.email} • {userStats.treeSpecies}
              </p>

              {/* Mini Activity Stats Bar */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-md bg-neutral-50/80 p-3 sm:p-4 rounded-2xl border border-neutral-100">
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase text-neutral-400 tracking-wider">Level</p>
                  <p className="text-sm sm:text-base font-bold text-[#5B7B5B]">Lvl {userStats.currentLevel}</p>
                </div>
                <div className="text-center border-l border-r border-neutral-200/60">
                  <p className="text-[10px] font-black uppercase text-neutral-400 tracking-wider">Streak</p>
                  <p className="text-sm sm:text-base font-bold text-amber-600">{userStats.streak} Days</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase text-neutral-400 tracking-wider">Tests</p>
                  <p className="text-sm sm:text-base font-bold text-neutral-800">{userStats.testsTaken}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- MAIN EDITABLE FORM --- */}
        <form onSubmit={handleSaveChanges} className="space-y-6">
          
          {/* SECTION 1: PERSONAL DETAILS */}
          <div className="animate-slide-up-fade glass-card rounded-[32px] p-6 sm:p-8 space-y-5" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-900 flex items-center gap-2">
              <User className="w-5 h-5 text-[#5B7B5B]" /> Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Full Name</label>
                <input 
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Email Address</label>
                <div className="relative">
                  <input 
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full bg-neutral-100 border border-neutral-200 rounded-xl px-4 py-3 text-sm font-medium text-neutral-500 cursor-not-allowed"
                  />
                  <Shield className="w-4 h-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
                <p className="text-[10px] text-neutral-400">Email cannot be modified directly.</p>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Phone Number</label>
                <input 
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors"
                />
              </div>

            </div>
          </div>

          {/* SECTION 2: CLASSROOM & LEARNING PREFERENCES */}
          <div className="animate-slide-up-fade glass-card rounded-[32px] p-6 sm:p-8 space-y-6" style={{ animationDelay: '0.4s' }}>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#5B7B5B]" /> Learning Preferences
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Education Board Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Education Board</label>
                <select
                  value={profile.educationBoard}
                  onChange={(e) => handleInputChange('educationBoard', e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm font-bold text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors cursor-pointer capitalize"
                >
                  <option value="cbse">CBSE Board</option>
                  <option value="icse">ICSE Board</option>
                  <option value="state">State Board</option>
                </select>
              </div>

              {/* Classroom Grade Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Current Grade</label>
                <select
                  value={profile.currentClass}
                  onChange={(e) => handleInputChange('currentClass', e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm font-bold text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors cursor-pointer"
                >
                  <option value="6th">6th Grade</option>
                  <option value="7th">7th Grade</option>
                  <option value="8th">8th Grade</option>
                  <option value="9th">9th Grade</option>
                  <option value="10th">10th Grade</option>
                  <option value="11th">11th Grade</option>
                  <option value="12th">12th Grade</option>
                </select>
              </div>

            </div>

            {/* Priority Focus Subjects */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 block">
                Primary Focus Subjects
              </label>
              
              <div className="flex flex-wrap gap-2.5">
                {AVAILABLE_SUBJECTS.map((subject) => {
                  const isSelected = profile.focusSubjects.includes(subject.id);
                  return (
                    <button
                      type="button"
                      key={subject.id}
                      onClick={() => toggleSubject(subject.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                        isSelected 
                          ? 'bg-[#5B7B5B] text-white shadow-sm' 
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/80'
                      }`}
                    >
                      <span>{subject.label}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* --- SAVE ACTION BUTTON --- */}
          <div className="animate-slide-up-fade flex justify-end pt-2" style={{ animationDelay: '0.5s' }}>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-8 py-4 bg-neutral-900 hover:bg-[#5B7B5B] text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2.5 text-sm disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Profile...' : 'Save Profile Changes'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}