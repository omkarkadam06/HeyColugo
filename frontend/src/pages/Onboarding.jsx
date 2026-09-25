// import React, { useState, useEffect } from 'react';
// import { 
//   CheckCircle2, User, Users, BookOpen, GraduationCap, 
//   Building, Globe, Target, Trophy, Smile, Meh, Frown, 
//   Sun, Moon, Brain, PenTool, Eye, Layout, ChevronRight, ChevronLeft, Backpack, PencilRuler, Calculator, Microscope, Atom, Sparkles, Landmark, Library, Map, Compass, Shapes, Stethoscope, Cpu, Briefcase, ClipboardList, Medal, Star, CloudRain, TrendingUp, Wind, FlaskConical, Sprout, Pi, BookOpenText, MoreHorizontal, Timer, Scale, Hourglass, Heart, ArrowRight
// } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';

// // --- API CONFIGURATION ---
// // Automatically uses production URL if deployed, otherwise falls back to local development
// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// // --- CONFIGURATION DATA ---
// const SUBJECT_MAP_COMBINED = {
//   // --- Middle School (6th - 8th) ---
//   '6th': [
//     { id: 'science', label: "Science", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'english', label: "English", icon: BookOpenText },
//     { id: 'social', label: "Social Science", icon: Globe },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '7th': [
//     { id: 'science', label: "Science", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'english', label: "English", icon: BookOpenText },
//     { id: 'social', label: "Social Science", icon: Globe },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '8th': [
//     { id: 'science', label: "Science", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'english', label: "English", icon: BookOpenText },
//     { id: 'social', label: "Social Science", icon: Globe },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],

//   // --- 🔬 Secondary School (9th & 10th) - Mapped by Boards ---
//   '9th_cbse': [
//     { id: 'science', label: "Science (PCB)", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Science", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '10th_cbse': [
//     { id: 'science', label: "Science (PCB)", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Science", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '9th_icse': [
//     { id: 'science', label: "Science (PCB)", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "HCG (Social)", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//   ],
//   '10th_icse': [
//     { id: 'science', label: "Science (PCB)", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "HCG (Social)", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//   ],
//   '9th_state': [
//     { id: 'science', label: "Science & Tech", icon: Atom },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Sciences", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//   ],
//   '10th_state': [
//     { id: 'science', label: "Science & Tech", icon: Atom },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Sciences", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//   ],

//   // --- Grade-Level Fallbacks (For IB, IGCSE, or Other Boards) ---
//   '9th': [
//     { id: 'science', label: "Science", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Science", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '10th': [
//     { id: 'science', label: "Science", icon: Microscope },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'social', label: "Social Science", icon: Globe },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '11th': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],
//   '12th': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'english', label: "English", icon: BookOpenText },
//     // { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//   ],

//   // --- 🚀 Higher Secondary (11th & 12th) - Split Streams ---
//   '11th_cbse': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'english', label: "English", icon: BookOpenText },
//     { id: 'cs', label: "Computer Science", icon: Cpu },
//   ],
//   '12th_cbse': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'english', label: "English", icon: BookOpenText },
//     { id: 'cs', label: "Computer Science", icon: Cpu },
//   ],
//   '11th_state': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'accounts', label: "Accountancy", icon: Calculator },
//     { id: 'economics', label: "Economics", icon: TrendingUp },
//   ],
//   '12th_state': [
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'maths', label: "Mathematics", icon: Pi },
//     { id: 'biology', label: "Biology", icon: Sprout },
//     { id: 'accounts', label: "Accountancy", icon: Calculator },
//     { id: 'economics', label: "Economics", icon: TrendingUp },
//   ],
//   '11th_ib': [
//     { id: 'hl_maths', label: "Mathematics HL", icon: Pi },
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'ess', label: "Env. Systems", icon: Sprout },
//     { id: 'business', label: "Business Mgmt", icon: Briefcase },
//   ],
//   '12th_ib': [
//     { id: 'hl_maths', label: "Mathematics HL", icon: Pi },
//     { id: 'physics', label: "Physics", icon: Atom },
//     { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//     { id: 'ess', label: "Env. Systems", icon: Sprout },
//     { id: 'business', label: "Business Mgmt", icon: Briefcase },
//   ]
// };

// export default function Onboarding() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [dbTrees, setDbTrees] = useState([]);
//   const [loadingTrees, setLoadingTrees] = useState(true);

//   // --- AUTHENTICATION & IDENTITY STATES ---
//   const [userEmail, setUserEmail] = useState('');
//   const [userName, setUserName] = useState('');

//   // --- LAYOUT STATES ---
//   const [step, setStep] = useState(0); 
//   const [answers, setAnswers] = useState({});
//   const [selectedSeed, setSelectedSeed] = useState(null); 
//   const [treeName, setTreeName] = useState(""); 

//   useEffect(() => {
//     const loadDynamicSeeds = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/trees/list`);
//         const data = await response.json();
//         if (response.ok && data.length > 0) {
//           setDbTrees(data);
//           setSelectedSeed(data[0]._id); 
//         }
//       } catch (error) {
//         console.error("Error loading trees from database:", error);
//       } finally {
//         setLoadingTrees(false);
//       }
//     };
//     loadDynamicSeeds();
//   }, []);
 

//   const QUESTIONS = [
//     {
//       id: 1,
//       title: "Who are you?",
//       subtitle: "This helps us personalize your experience.",
//       type: 'single',
//       options: [
//         { id: 'student', label: "I'm a Student", image: '/assets/Caracters/Student.webp' },
//         // { id: 'parent', label: "I'm a Parent", image: '/assets/Caracters/Parent.webp' },
//         // { id: 'teacher', label: "I'm a Teacher", image: '/assets/Caracters/Teacher.webp' },
//       ],
//       mascotText: "Great! You're taking the first step.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant1.webp'
//     },
//     {
//       id: 2,
//       title: "Which class are you in?",
//       subtitle: "Let's find the right level for you.",
//       type: 'single',
//       options: [
//         { id: '6th', label: "6th", icon: Backpack },
//         { id: '7th', label: "7th", icon: PencilRuler },
//         { id: '8th', label: "8th", icon: Calculator },
//         { id: '9th', label: "9th", icon: Microscope },
//         { id: '10th', label: "10th", icon: Target },
//         { id: '11th', label: "11th", icon: Atom },
//         { id: '12th', label: "12th", icon: GraduationCap },
//         // { id: 'other_class', label: "Other", icon: Sparkles },
//       ],
//       mascotText: "Nice! Every class is a new chapter of growth.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant2.webp'
//     },
//     {
//       id: 3,
//       title: "What is your board?",
//       subtitle: "Choose your board / stream.",
//       type: 'single',
//       options: [
//         { id: 'cbse', label: "CBSE", icon: Landmark },
//         { id: 'icse', label: "ICSE", icon: Library },
//         { id: 'state', label: "State Board", icon: Map },
//         { id: 'ib', label: "IB", icon: Globe },
//         { id: 'igcse', label: "IGCSE", icon: Compass },
//         // { id: 'other_board', label: "Other", icon: Shapes },
//       ],
//       mascotText: "Got it! We'll customize things just for you.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant3.webp'
//     },
//     {
//       id: 4,
//       title: "What are you preparing for?",
//       subtitle: "You can pick more than one.",
//       type: 'multi',
//       options: [
//         { id: 'neet', label: "NEET", icon: Stethoscope },
//         { id: 'jee', label: "JEE", icon: Cpu },
//         { id: 'upsc', label: "UPSC", icon: Briefcase },
//         { id: 'school', label: "School Exams", icon: ClipboardList },
//         { id: 'olympiads', label: "Olympiads", icon: Medal },
//         { id: 'other_goal', label: "Other", icon: Star },
//       ],
//       mascotText: "Amazing goals! We'll help you get there.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant4.webp'
//     },
//     {
//       id: 5,
//       title: "How has studying been feeling lately?",
//       subtitle: "This helps us support you better.",
//       type: 'single',
//       options: [
//         { id: 'comfortable', label: "Comfortable", icon: Smile },
//         { id: 'stressed', label: "Stressed", icon: CloudRain },
//         { id: 'improving', label: "Slowly Improving", icon: TrendingUp },
//         { id: 'overwhelming', label: "Overwhelming Sometimes", icon: Wind },
//       ],
//       mascotText: "Small steps make a big difference.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant5.webp'
//     },
//     {
//       id: 6,
//       title: "When does your mind feel freshest?",
//       subtitle: "We'll schedule your tests around it.",
//       type: 'single',
//       options: [
//         { id: 'morning', label: "Morning Person", bgImage: '/assets/Backgrounds/morning.webp' },
//         { id: 'evening', label: "Evening Person", bgImage: '/assets/Backgrounds/evening.webp' },
//       ],
//       mascotText: "Morning energy is beautiful!",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant6.webp'
//     },
//     {
//       id: 7,
//       title: "What helps you learn best?",
//       subtitle: "Pick what works for you.",
//       type: 'single',
//       options: [
//         { id: 'concepts', label: "Understand Concepts", icon: Brain },
//         { id: 'practice', label: "Practice & Solve", icon: PenTool },
//         { id: 'visual', label: "Visual Learning", icon: Eye },
//         { id: 'mixed', label: "Mixed Approach", icon: Layout },
//       ],
//       mascotText: "Perfect blend! We'll design tests that fit you.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant7.webp'
//     },
//     {
//       id: 8,
//       title: "Which subjects do you want to focus on?",
//       subtitle: "Select all that apply.",
//       type: 'multi',
//       options: SUBJECT_MAP_COMBINED[`${answers[2]}_${answers[3]}`] || 
//                SUBJECT_MAP_COMBINED[answers[2]] || [
//                  { id: 'physics', label: "Physics", icon: Atom },
//                  { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
//                  { id: 'biology', label: "Biology", icon: Sprout },
//                  { id: 'maths', label: "Mathematics", icon: Pi },
//                  { id: 'english', label: "English", icon: BookOpenText },
//                 //  { id: 'other_sub', label: "Other", icon: MoreHorizontal },
//                ],
//       mascotText: "Great choices! Let's make them your strength.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant8.webp'
//     },
//     {
//       id: 9,
//       title: "How would you like your tests to feel?",
//       subtitle: "This helps us design the right tests.",
//       type: 'single',
//       options: [
//         { id: 'short', label: "Short & Frequent", desc: "Little by little, we grow.", icon: Timer },
//         { id: 'balanced', label: "Balanced", desc: "A good mix works best.", icon: Scale },
//         { id: 'long', label: "Long & Deep", desc: "I like to go deep.", icon: Hourglass },
//       ],
//       mascotText: "Short & frequent keeps growth steady! 🌱",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant9.webp'
//     },
//     {
//       id: 10,
//       title: "Anything else we should know about you?",
//       subtitle: "Share anything that matters.",
//       type: 'text',
//       mascotText: "Thanks! This will help us support you better.",
//       mascotImage: '/assets/Caracters/HappySeed.webp',
//       plantImage: '/assets/PlantGrowth/plant10.webp'
//     }
//   ];

//   const currentQuestion = QUESTIONS[step - 1] || QUESTIONS[0];

//   // --- SECURITY GUARD & USER EXTRACTION ---
//   useEffect(() => {
//     const stateEmail = location.state?.email;
//     const storedUserString = localStorage.getItem('user');
//     const token = localStorage.getItem('token');

//     if (!token) {
//       navigate('/login');
//       return;
//     }

//     if (storedUserString) {
//       const userObj = JSON.parse(storedUserString);
//       setUserName(userObj.fullName || 'Explorer');
//       setUserEmail(userObj.email || stateEmail || '');
//     } else if (stateEmail) {
//       setUserEmail(stateEmail);
//       setUserName('Explorer');
//     }
//   }, [location.state, navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   // --- UPDATED HANDLERS WITH RACE CONDITION & STATE RESET SAFETY ---
//   const handleSelection = (optionId, type) => {
//     if (type === 'single') {
//       const currentStep = step;
//       setAnswers(prev => {
//         const updatedState = { ...prev, [step]: optionId };
        
//         // SAFETY CHECK: If Class (Step 2) OR Board (Step 3) changes, clear Step 8 subjects!
//         if (step === 2 || step === 3) {
//           updatedState[8] = []; 
//         }
        
//         return updatedState;
//       });
      
//       // Prevents skipping two steps if user rapidly clicks multiple options
//       setTimeout(() => {
//         setStep(prevStep => (prevStep === currentStep && prevStep < 12 ? prevStep + 1 : prevStep));
//       }, 400); 
//     } else if (type === 'multi') {
//       setAnswers(prev => {
//         const currentSelected = prev[step] || [];
//         if (currentSelected.includes(optionId)) {
//           return { ...prev, [step]: currentSelected.filter(id => id !== optionId) };
//         } else {
//           return { ...prev, [step]: [...currentSelected, optionId] };
//         }
//       });
//     }
//   };

//   const handleTextChange = (e) => {
//     setAnswers(prev => ({ ...prev, [step]: e.target.value }));
//   };

//   const handleNext = () => {
//     if (step < 12) setStep(step + 1);
//   };

//   const handlePrevious = () => {
//     if (step > 0) setStep(step - 1);
//   };

//   const handleFinish = async () => {
//     if (!selectedSeed) {
//       alert("Please select a seed variant before completing onboarding layout.");
//       return;
//     }
  
//     try {
//       const onboardingPayload = {
//         treeLibraryId: selectedSeed, 
//         seedName: treeName || "My Tree", 
//         role: answers[1] || "student",                // Step 1: Role Selection
//         currentClass: answers[2] || "Not Specified",  // Step 2: Class Grade
//         educationBoard: answers[3] || "Not Specified",// Step 3: Board Curriculum
//         preparingFor: answers[4] || [],               // Step 4: Exam Targets Array
//         studyFeeling: answers[5] || "Neutral",        // Step 5: Study Feelings
//         freshestTime: answers[6] || "morning",        // Step 6: Mind Freshest Time
//         bestLearningMethod: answers[7] || "Mixed",    // Step 7: Learning Method
//         focusSubjects: answers[8] || [],              // Step 8: Core Subjects Array
//         testPreference: answers[9] || "balanced",     // Step 9: Test Length Format
//         additionalNotes: answers[10] || ""            // Step 10: Additional Text Notes
//       };
  
//       const response = await fetch(`${API_BASE_URL}/api/trees/complete-onboarding`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify(onboardingPayload)
//       });
  
//       const result = await response.json();
  
//       if (response.ok) {
//         alert("🎉 Onboarding complete! Your live companion tree is officially planted.");
//         navigate('/dashboard'); 
//       } else {
//         alert(result.message || "Failed to save profile answers setup configurations.");
//       }
  
//     } catch (error) {
//       console.error("Database sync link connection breakdown error:", error);
//       alert("Could not reach backend server.");
//     }
//   };

//   // 1. Welcome Intro View
//   if (step === 0) {
//     return (
//       <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]">
//         <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-md">
          
//           <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm p-2 shadow-lg mb-6">
//             <img 
//               src="/assets/Logos/HeyColugoLogo.webp" 
//               alt="HeyColugo Logo" 
//               className="w-full h-full object-contain drop-shadow-sm rounded-full"
//             />
//           </div>

//           <h1 className="text-3xl font-serif text-primary mb-2">Welcome to HeyColugo</h1>
//           <p className="text-neutral-800 font-medium mb-6">Let's grow your learning journey.</p>
          
//           <div className="relative flex items-center justify-center gap-2 sm:gap-4 mb-8 w-full max-w-sm mx-auto">
//             <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0 z-10">
//                <img 
//                   src="/assets/Caracters/BowingSeed.webp" 
//                   alt="Welcome Mascot" 
//                   className="w-full h-full object-contain animate-float drop-shadow-xl"
//                 />
//             </div>

//             <div className="chat chat-start -ml-4 sm:-ml-6 max-w-[180px] sm:max-w-[220px] relative z-20">
//               <div className="chat-bubble bg-base-100/95 backdrop-blur-sm text-neutral text-xs sm:text-sm font-medium shadow-lg shadow-mist-green/10 border border-mist-green/40 px-4 py-3 leading-relaxed ">
//                 This is your seed of growth. Together, we'll help it become a strong tree. 
//                 <span className="inline-block animate-pulse ml-1 text-base">🌱</span>
//               </div>
//             </div>
//           </div>

//           {/* --- SEED SELECTION UI --- */}
//           <div className="relative w-full mb-6">
//             <div className="relative bg-gradient-to-b from-base-200/90 to-base-100/90 backdrop-blur-sm p-4 sm:p-6 rounded-3xl shadow-lg border border-mist-green/60 text-center overflow-hidden flex flex-col items-center gap-4">
              
//               <div className="absolute -right-8 -top-8 w-32 h-32 bg-green-400/10 rounded-full blur-2xl z-0 pointer-events-none"></div>
//               <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl z-0 pointer-events-none"></div>
            
//               <div className="relative z-10 w-full">
//                 <h2 className="text-lg sm:text-xl font-bold text-neutral mb-1">Select Your Seed</h2>
//                 <p className="text-[11px] sm:text-xs text-neutral/70">Pick a tree that matches your personality.</p>
//               </div>
            
//               <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3 w-full">
//                 {loadingTrees ? (
//                   <div className="py-6 flex flex-col items-center justify-center gap-2 text-neutral/60 w-full">
//                     <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
//                     <p className="text-[11px] font-semibold">Syncing ecosystem configurations...</p>
//                   </div>
//                 ) : (
//                   dbTrees.map((seed) => {
//                     const isSelected = selectedSeed === seed._id;
//                     return (
//                       <button
//                         key={seed._id}
//                         type="button"
//                         onClick={() => setSelectedSeed(seed._id)}
//                         className={`flex flex-col items-center justify-center p-2 sm:p-3 w-[30%] sm:w-[28%] min-w-[90px] rounded-2xl border-2 transition-all duration-300 group ${
//                           isSelected 
//                             ? 'border-primary bg-white shadow-sm scale-105' 
//                             : 'border-mist-green/30 bg-base-100/60 hover:border-mist-green/80 hover:bg-base-200'
//                         }`}
//                       >
//                         <span className={`text-3xl mb-1 transition-transform duration-300 flex items-center justify-center w-12 h-12 overflow-hidden ${isSelected ? 'scale-110' : 'group-hover:scale-110 group-hover:-rotate-6'}`}>
//                           {seed.logo ? (
//                             <img src={seed.logo} loading="lazy" className="w-full h-full object-contain rounded-xl" alt="" />
//                           ) : (
//                             "🌱"
//                           )}
//                         </span>
//                         <span className="text-[11px] sm:text-xs font-bold text-neutral leading-tight mb-0.5 truncate w-full px-1 text-center">
//                           {seed.name}
//                         </span>
//                         <span className="text-[9px] text-neutral/60 leading-tight truncate w-full px-1 text-center">
//                           {seed.subtitle || "Companion Plant"}
//                         </span>
//                       </button>
//                     );
//                   })
//                 )}
//               </div>
            
//               {selectedSeed && !loadingTrees && (
//                 <div className="relative z-10 w-full mt-2 animate-slide-up bg-base-100/80 p-4 rounded-2xl border border-mist-green/50 shadow-inner">
//                   <p className="text-[11px] sm:text-xs font-medium text-primary italic mb-3">
//                     "{dbTrees.find(s => s._id === selectedSeed)?.subtitle || "Ready to sow and grow your potential."}"
//                   </p>
                  
//                   <div className="flex flex-col items-start w-full gap-1">
//                     <label className="text-[11px] sm:text-xs font-bold text-neutral pl-1">
//                       Give your tree a name <span className="text-neutral/50 font-normal">(Optional)</span>:
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={treeName}
//                       onChange={(e) => setTreeName(e.target.value)}
//                       placeholder="e.g. Buddy, Growy, The Big Oak..."
//                       className="w-full px-4 py-2.5 rounded-xl border-2 border-mist-green focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none bg-base-100 text-sm font-medium transition-all text-neutral"
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//           {/* --- END OF SEED SELECTION UI --- */}

//           <button 
//             disabled={!selectedSeed} // Now only checks if a seed is clicked
//             onClick={() => setStep(1)}
//             className={`w-full sm:w-auto px-10 py-3.5 sm:py-4 rounded-full font-medium transition-all duration-300 shadow-md flex items-center justify-center gap-2 group ${
//               selectedSeed
//                 ? 'bg-primary text-pale-cream hover:bg-soft-moss cursor-pointer hover:-translate-y-0.5 active:translate-y-0' 
//                 : 'bg-neutral/20 text-neutral/50 cursor-not-allowed'
//             }`}
//           >
//             {selectedSeed ? "Let's Begin" : "Select a seed to begin"} 
//             <ChevronRight className={`w-5 h-5 ${selectedSeed ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // 2. Sneak Peek / How it Works View (Transitional screen)
//   // if (step === 11) {
//   //   return (
//   //     <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-6 animate-slide-up text-center bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]">
        
//   //       <h1 className="text-3xl md:text-4xl font-serif text-primary mb-2 flex items-center justify-center gap-2">
//   //         Your seed is growing! <Sprout className="w-8 h-8 text-success" />
//   //       </h1>
//   //       <p className="text-neutral/70 mb-8">Here's a sneak peek of your HeyColugo space.</p>

//   //       <div className="relative w-full max-w-2xl h-64 md:h-96 mb-12 rounded-3xl overflow-hidden flex items-center justify-center">
//   //         <img 
//   //           src="/assets/Caracters/HappySeed.webp" 
//   //           alt="HeyColugo Mascot" 
//   //           className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-xl transition-all duration-300 absolute left-0"
//   //         />
//   //         <img 
//   //           src="/assets/Caracters/FullTree.webp" 
//   //           alt="Sneak Peek Space" 
//   //           className="w-full h-full object-contain animate-float"
//   //         />
//   //       </div>

//   //       <div className="w-full max-w-4xl mb-12">
//   //         <h3 className="text-xl font-serif text-neutral mb-8 flex items-center justify-center gap-2">
//   //           How it works <Sprout className="w-5 h-5 text-success" />
//   //         </h3>
          
//   //         <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
//   //           <div className="flex-1 flex flex-col items-center text-center px-2">
//   //             <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
//   //               <Heart className="w-6 h-6" />
//   //             </div>
//   //             <h4 className="font-semibold text-neutral text-sm mb-1 text-white">1. You answer gently</h4>
//   //             <p className="text-xs text-neutral/60 leading-relaxed ">Each answer nurtures your seed.</p>
//   //           </div>

//   //           <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

//   //           <div className="flex-1 flex flex-col items-center text-center px-2">
//   //             <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
//   //               <Eye className="w-6 h-6" />
//   //             </div>
//   //             <h4 className="font-semibold text-neutral text-sm mb-1 text-white">2. We watch it grow</h4>
//   //             <p className="text-xs text-neutral/60 leading-relaxed">Your preferences help your plant become stronger.</p>
//   //           </div>

//   //           <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

//   //           <div className="flex-1 flex flex-col items-center text-center px-2">
//   //             <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
//   //               <ClipboardList className="w-6 h-6" />
//   //             </div>
//   //             <h4 className="font-semibold text-neutral text-sm mb-1 text-white">3. We personalize everything</h4>
//   //             <p className="text-xs text-neutral/60 leading-relaxed">Tests, plans & insights made just for you.</p>
//   //           </div>

//   //           <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

//   //           <div className="flex-1 flex flex-col items-center text-center px-2">
//   //             <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
//   //               <TrendingUp className="w-6 h-6" />
//   //             </div>
//   //             <h4 className="font-semibold text-neutral text-sm mb-1 text-white">4. You grow with confidence</h4>
//   //             <p className="text-xs text-neutral/60 leading-relaxed">Consistency today, excellence tomorrow.</p>
//   //           </div>
//   //         </div>
//   //       </div>

//   //       <button 
//   //         onClick={() => setStep(12)}
//   //         className="w-full sm:w-auto bg-primary text-pale-cream px-10 py-4 rounded-full font-medium hover:bg-soft-moss transition-all duration-300 shadow-md flex items-center justify-center gap-2 group"
//   //       >
//   //         See My Space <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//   //       </button>
//   //     </div>
//   //   );
//   // }

//   // 3. Final Success View
//   if (step === 11) {
//     return (
//       <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-6 animate-slide-up text-center bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]">
//         <h2 className="text-3xl font-serif text-primary mb-2 flex justify-center gap-2">All set! <Sparkles className="w-6 h-6 text-accent"/></h2>
//         <h1 className="text-4xl font-serif text-neutral mb-8">Your HeyColugo space is ready!</h1>
//         <h5 className="text-2xl font-serif text-neutral mb-8">We cant't wait to be a part of your journey.</h5>
//         <div className="bg-base-200 p-8 rounded-3xl border border-mist-green shadow-sm w-full max-w-md text-left mb-10">
//           <p className="text-neutral/70 mb-6 text-center">We'll help you with:</p>
//           <ul className="space-y-4">
//             {['Personalized Tests', 'Smart Insights', 'Balanced Growth', 'Emotional Support'].map((item, idx) => (
//               <li key={idx} className="flex items-center gap-3 text-neutral font-medium">
//                 <CheckCircle2 className="text-success w-6 h-6" /> {item}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <button 
//           onClick={handleFinish} 
//           className="w-full max-w-md bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss transition-all shadow-md flex items-center justify-center gap-2 group"
//         >
//           Enter My Space <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//         </button>
//       </div>
//     );
//   }

//   // 4. Main Questionnaire View (Steps 1-10)
//   return (
//     <div className="min-h-screen relative flex flex-col items-center justify-start p-4 md:p-6 pb-36 md:pb-44 text-center bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background3.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG3.webp')]">
//       <div className="w-full max-w-2xl flex-1 flex flex-col pt-4 sm:pt-8">
        
//         {/* Progress Bar */}
//         <div className="w-full mb-6 md:mb-8">
//           <div className="flex justify-between items-center mb-2">
//             <span className="text-xs font-semibold text-primary">Step {step} of 10</span>
//           </div>
//           <div className="flex gap-1">
//             {[...Array(10)].map((_, idx) => (
//               <div 
//                 key={idx} 
//                 className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
//                   idx < step ? 'bg-primary' : 'bg-mist-green'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Question Header */}
//         <div className="mb-6 md:mb-8 animate-slide-up" key={`header-${step}`}>
//           <h2 className="text-2xl md:text-3xl font-semibold text-neutral text-left sm:text-center">{currentQuestion.title}</h2>
//           <p className="text-sm text-neutral/60 mt-2 text-left sm:text-center">{currentQuestion.subtitle}</p>
//         </div>

//         {/* Options Grid / Input */}
//         <div className="flex-1 animate-slide-up" key={`content-${step}`}>
//           {currentQuestion.type === 'text' ? (
//             <textarea
//               className="w-full h-40 p-4 rounded-2xl border-2 border-mist-green bg-transparent focus:border-primary focus:outline-none focus:ring-4 focus:ring-mist-green/30 transition-all resize-none text-neutral"
//               placeholder="E.g., I get nervous before exams..."
//               value={answers[step] || ''}
//               onChange={handleTextChange}
//             />
//           ) : (
//             <div className={`grid gap-4 w-full max-w-lg mx-auto ${
//               currentQuestion.options[0]?.bgImage ? 'grid-cols-2' : 
//               (currentQuestion.options[0]?.image || currentQuestion.options[0]?.desc) ? 'grid-cols-1' : 
//               (currentQuestion.options.length > 4 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 sm:grid-cols-2')
//             }`}>
//               {currentQuestion.options.map((opt) => {
//                 const Icon = opt.icon;
//                 const isSelected = currentQuestion.type === 'multi' 
//                   ? (answers[step] || []).includes(opt.id)
//                   : answers[step] === opt.id;

//                 return (
//                   <button
//                     key={opt.id}
//                     onClick={() => handleSelection(opt.id, currentQuestion.type)}
//                     style={opt.bgImage ? { backgroundImage: `url(${opt.bgImage})` } : {}}
//                     className={`relative rounded-2xl md:rounded-3xl border-2 flex transition-all duration-200 group overflow-hidden
//                       ${opt.bgImage
//                         ? 'flex-col items-center justify-end p-4 h-48 sm:h-64 bg-cover bg-center border-transparent hover:scale-[1.02]' 
//                         : opt.image 
//                           ? 'flex-row items-center p-0 pr-6 h-24 sm:h-28' 
//                           : opt.desc 
//                             ? 'flex-row items-center p-4 md:px-6 md:py-5 text-left' 
//                             : 'flex-col items-center justify-center p-4 md:p-6 gap-3' 
//                       }
//                       ${isSelected 
//                         ? (opt.bgImage ? 'border-primary shadow-lg ring-4 ring-primary/20' : 'border-primary bg-mist-green/20 shadow-sm')
//                         : (!opt.bgImage ? 'border-mist-green bg-base-200 hover:border-soft-moss hover:bg-mist-green/10' : 'shadow-sm')
//                       }
//                     `}
//                   >
//                     {isSelected && (
//                       <div className={`absolute z-30 ${
//                         opt.bgImage ? 'top-3 right-3' : 
//                         (opt.image || opt.desc) ? 'top-1/2 -translate-y-1/2 right-4 md:right-6' : 'top-3 right-3'
//                       }`}>
//                         <CheckCircle2 className={`w-7 h-7 ${opt.bgImage ? 'text-white fill-success' : 'fill-success/20 text-success'}`} />
//                       </div>
//                     )}

//                     {opt.bgImage ? (
//                       <>
//                         <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none"></div>
//                         <span className="relative z-20 font-bold text-lg sm:text-xl text-white text-center mb-2 leading-tight">
//                           {opt.label.split(' ').map((word, i) => (
//                             <React.Fragment key={i}>{word}<br /></React.Fragment>
//                           ))}
//                         </span>
//                       </>
//                     ) : opt.image ? (
//                       <>
//                         <div className="h-full w-24 sm:w-32 shrink-0 flex items-end justify-center bg-base-100/50 rounded-l-xl">
//                           <img src={opt.image} alt={opt.label} className="h-[90%] object-contain object-bottom" />
//                         </div>
//                         <span className={`font-semibold text-base sm:text-lg flex-1 text-center pr-4 ${isSelected ? 'text-primary' : 'text-neutral/80'}`}>
//                           {opt.label}
//                         </span>
//                       </>
//                     ) : opt.desc ? (
//                       <>
//                         <div className={`p-3 rounded-2xl mr-4 shrink-0 transition-colors ${isSelected ? 'bg-mist-green/30' : 'bg-base-100 group-hover:bg-mist-green/20'}`}>
//                           <Icon className={`w-7 h-7 ${isSelected ? 'text-primary' : 'text-neutral/60 group-hover:text-primary'}`} />
//                         </div>
//                         <div className="flex flex-col flex-1 pr-6">
//                           <span className={`font-semibold text-base ${isSelected ? 'text-primary' : 'text-neutral'}`}>
//                             {opt.label}
//                           </span>
//                           <span className={`text-sm mt-0.5 ${isSelected ? 'text-primary/80' : 'text-neutral/60'}`}>
//                             {opt.desc}
//                           </span>
//                         </div>
//                       </>
//                     ) : (
//                       <>
//                         <Icon className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-neutral/60 group-hover:text-primary'}`} />
//                         <span className={`font-medium text-sm md:text-base text-center ${isSelected ? 'text-primary' : 'text-neutral/80'}`}>
//                           {opt.label}
//                         </span>
//                       </>
//                     )}
//                   </button>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* --- FIXED BOTTOM BAR WRAPPER --- */}
//       <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-base-100/90 via-base-100/80 to-transparent pt-8 pb-4 px-4 sm:px-6 z-40 backdrop-blur-[1px]">
//         <div className="max-w-3xl mx-auto flex flex-row items-end justify-between gap-1 sm:gap-4" key={`footer-${step}`}>
          
//           {/* --- LEFT SIDE: Mascot & Speech Bubble --- */}
//           <div className="flex items-end shrink-0">
//             <div className="w-16 h-16 sm:w-28 sm:h-28 relative z-10 shrink-0 mb-1">
//                <img 
//                   src={currentQuestion.mascotImage || '/assets/Caracters/ReadingSeed.webp'} 
//                   alt="HeyColugo Mascot" 
//                   className="w-full h-full object-contain drop-shadow-sm"
//                 />
//             </div>
            
//             <div className="chat chat-start -ml-3 sm:-ml-5 mb-3 sm:mb-6 max-w-[130px] sm:max-w-[220px]">
//               <div className="chat-bubble bg-base-200 text-neutral text-[11px] sm:text-sm font-medium shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] border border-mist-green/50 px-3 py-2 sm:px-4 sm:py-2.5 leading-snug sm:leading-relaxed">
//                 {currentQuestion.mascotText}
//               </div>
//             </div>
//           </div>

//           {/* --- RIGHT SIDE: Plant, Back Button & Next Button --- */}
//           <div className="flex items-end gap-1 sm:gap-3 shrink-0">
//             <div className="w-16 h-16 sm:w-28 sm:h-28 relative shrink-0 mb-1">
//                <img 
//                   src={currentQuestion.plantImage || '/assets/Caracters/plant1.webp'} 
//                   alt="Plant Growth" 
//                   className="w-full h-full object-contain animate-float drop-shadow-md"
//                 />
//             </div>

//             {/* Back Button */}
//             <button 
//               type="button"
//               onClick={handlePrevious}
//               className="border-2 border-mist-green text-neutral bg-base-100/80 hover:bg-mist-green/20 px-3 py-2.5 sm:px-5 sm:py-3 rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-1 sm:gap-2 mb-3 sm:mb-6 text-xs sm:text-sm"
//             >
//               <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
//             </button>

//             {/* Next Button - Validates Array Length for Multi-Selects */}
//             {((Array.isArray(answers[step]) ? answers[step].length > 0 : answers[step]) || currentQuestion.type === 'text') && (
//               <button 
//                 type="button"
//                 onClick={handleNext}
//                 className="bg-primary text-pale-cream px-3 py-2.5 sm:px-5 sm:py-3 rounded-full font-medium hover:bg-soft-moss transition-all shadow-md flex items-center justify-center gap-1 sm:gap-2 mb-3 sm:mb-6 text-xs sm:text-sm"
//               >
//                 <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
//               </button>
//             )}
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// }




// new design start




import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, User, Users, BookOpen, GraduationCap, 
  Building, Globe, Target, Trophy, Smile, Meh, Frown, 
  Sun, Moon, Brain, PenTool, Eye, Layout, ChevronRight, ChevronLeft, Backpack, PencilRuler, Calculator, Microscope, Atom, Sparkles, Landmark, Library, Map, Compass, Shapes, Stethoscope, Cpu, Briefcase, ClipboardList, Medal, Star, CloudRain, TrendingUp, Wind, FlaskConical, Sprout, Pi, BookOpenText, MoreHorizontal, Timer, Scale, Hourglass, Heart, ArrowRight, X
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION

// --- API CONFIGURATION ---
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// --- CONFIGURATION DATA ---
const SUBJECT_MAP_COMBINED = {
  '6th': [
    { id: 'science', label: "Science", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'english', label: "English", icon: BookOpenText },
    { id: 'social', label: "Social Science", icon: Globe },
  ],
  '7th': [
    { id: 'science', label: "Science", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'english', label: "English", icon: BookOpenText },
    { id: 'social', label: "Social Science", icon: Globe },
  ],
  '8th': [
    { id: 'science', label: "Science", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'english', label: "English", icon: BookOpenText },
    { id: 'social', label: "Social Science", icon: Globe },
  ],
  '9th_cbse': [
    { id: 'science', label: "Science (PCB)", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Science", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '10th_cbse': [
    { id: 'science', label: "Science (PCB)", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Science", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '9th_icse': [
    { id: 'science', label: "Science (PCB)", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "HCG (Social)", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '10th_icse': [
    { id: 'science', label: "Science (PCB)", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "HCG (Social)", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '9th_state': [
    { id: 'science', label: "Science & Tech", icon: Atom },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Sciences", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '10th_state': [
    { id: 'science', label: "Science & Tech", icon: Atom },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Sciences", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '9th': [
    { id: 'science', label: "Science", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Science", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '10th': [
    { id: 'science', label: "Science", icon: Microscope },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'social', label: "Social Science", icon: Globe },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '11th': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '12th': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'english', label: "English", icon: BookOpenText },
  ],
  '11th_cbse': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'english', label: "English", icon: BookOpenText },
    { id: 'cs', label: "Computer Science", icon: Cpu },
  ],
  '12th_cbse': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'english', label: "English", icon: BookOpenText },
    { id: 'cs', label: "Computer Science", icon: Cpu },
  ],
  '11th_state': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'accounts', label: "Accountancy", icon: Calculator },
    { id: 'economics', label: "Economics", icon: TrendingUp },
  ],
  '12th_state': [
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'maths', label: "Mathematics", icon: Pi },
    { id: 'biology', label: "Biology", icon: Sprout },
    { id: 'accounts', label: "Accountancy", icon: Calculator },
    { id: 'economics', label: "Economics", icon: TrendingUp },
  ],
  '11th_ib': [
    { id: 'hl_maths', label: "Mathematics HL", icon: Pi },
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'ess', label: "Env. Systems", icon: Sprout },
    { id: 'business', label: "Business Mgmt", icon: Briefcase },
  ],
  '12th_ib': [
    { id: 'hl_maths', label: "Mathematics HL", icon: Pi },
    { id: 'physics', label: "Physics", icon: Atom },
    { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
    { id: 'ess', label: "Env. Systems", icon: Sprout },
    { id: 'business', label: "Business Mgmt", icon: Briefcase },
  ]
};

export default function Onboarding() {
  const navigate = useNavigate();
  const location = useLocation();

  const [dbTrees, setDbTrees] = useState([]);
  const [loadingTrees, setLoadingTrees] = useState(true);

  // --- AUTHENTICATION & IDENTITY STATES ---
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');

  // --- LAYOUT STATES ---
  const [step, setStep] = useState(0); 
  const [answers, setAnswers] = useState({});
  const [selectedSeed, setSelectedSeed] = useState(null); 
  const [treeName, setTreeName] = useState(""); 
  
  // 🌟 Modal State for Tree Naming
  const [showTreeModal, setShowTreeModal] = useState(false);

  useEffect(() => {
    const loadDynamicSeeds = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/trees/list`);
        const data = await response.json();
        if (response.ok && data.length > 0) {
          setDbTrees(data);
        }
      } catch (error) {
        console.error("Error loading trees from database:", error);
      } finally {
        setLoadingTrees(false);
      }
    };
    loadDynamicSeeds();
  }, []);
  
  const QUESTIONS = [
{
      id: 1,
      title: "Who are you?",
      subtitle: "This helps us personalize your experience.",
      type: 'single',
      options: [
        { id: 'student', label: "I'm a Student", image: '/assets/Caracters/Student.webp' },
        { id: 'parent', label: "I'm a Parent", image: '/assets/Caracters/Parent.webp' },
          //  { id: 'parent', label: "I'm a Parent", image: '/assets/Caracters/Parent.webp', disabled: true },
        { id: 'teacher', label: "I'm a Teacher", image: '/assets/Caracters/Teacher.webp', disabled: true },
      ],
      mascotText: "Great! You're taking the first step.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant1.webp'
    },
    {
      id: 2,
      title: "Which class are you in?",
      subtitle: "Let's find the right level for you.",
      type: 'single',
      options: [
        { id: '6th', label: "6th", icon: Backpack },
        { id: '7th', label: "7th", icon: PencilRuler },
        { id: '8th', label: "8th", icon: Calculator },
        { id: '9th', label: "9th", icon: Microscope },
        { id: '10th', label: "10th", icon: Target },
        { id: '11th', label: "11th", icon: Atom },
        { id: '12th', label: "12th", icon: GraduationCap },
      ],
      mascotText: "Nice! Every class is a new chapter of growth.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant2.webp'
    },
    {
      id: 3,
      title: "What is your board?",
      subtitle: "Choose your board / stream.",
      type: 'single',
      options: [
        { id: 'cbse', label: "CBSE", icon: Landmark },
        { id: 'icse', label: "ICSE", icon: Library },
        { id: 'state', label: "State Board", icon: Map },
        { id: 'ib', label: "IB", icon: Globe },
        { id: 'igcse', label: "IGCSE", icon: Compass },
      ],
      mascotText: "Got it! We'll customize things just for you.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant3.webp'
    },
    {
      id: 4,
      title: "What are you preparing for?",
      subtitle: "You can pick more than one.",
      type: 'multi',
      options: [
        { id: 'neet', label: "NEET", icon: Stethoscope },
        { id: 'jee', label: "JEE", icon: Cpu },
        { id: 'upsc', label: "UPSC", icon: Briefcase },
        { id: 'school', label: "School Exams", icon: ClipboardList },
        { id: 'olympiads', label: "Olympiads", icon: Medal },
        { id: 'other_goal', label: "Other", icon: Star },
      ],
      mascotText: "Amazing goals! We'll help you get there.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant4.webp'
    },
    {
      id: 5,
      title: "How has studying been feeling lately?",
      subtitle: "This helps us support you better.",
      type: 'single',
      options: [
        { id: 'comfortable', label: "Comfortable", icon: Smile },
        { id: 'stressed', label: "Stressed", icon: CloudRain },
        { id: 'improving', label: "Slowly Improving", icon: TrendingUp },
        { id: 'overwhelming', label: "Overwhelming", icon: Wind },
      ],
      mascotText: "Small steps make a big difference.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant5.webp'
    },
    {
      id: 6,
      title: "When does your mind feel freshest?",
      subtitle: "We'll schedule your tests around it.",
      type: 'single',
      options: [
        { id: 'morning', label: "Morning Person", bgImage: '/assets/Backgrounds/morning.webp' },
        { id: 'evening', label: "Evening Person", bgImage: '/assets/Backgrounds/evening.webp' },
      ],
      mascotText: "Morning energy is beautiful!",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant6.webp'
    },
    {
      id: 7,
      title: "What helps you learn best?",
      subtitle: "Pick what works for you.",
      type: 'single',
      options: [
        { id: 'concepts', label: "Understand Concepts", icon: Brain },
        { id: 'practice', label: "Practice & Solve", icon: PenTool },
        { id: 'visual', label: "Visual Learning", icon: Eye },
        { id: 'mixed', label: "Mixed Approach", icon: Layout },
      ],
      mascotText: "Perfect blend! We'll design tests that fit you.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant7.webp'
    },
    {
      id: 8,
      title: "Which subjects to focus on?",
      subtitle: "Select all that apply.",
      type: 'multi',
      options: SUBJECT_MAP_COMBINED[`${answers[2]}_${answers[3]}`] || 
               SUBJECT_MAP_COMBINED[answers[2]] || [
                 { id: 'physics', label: "Physics", icon: Atom },
                 { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
                 { id: 'biology', label: "Biology", icon: Sprout },
                 { id: 'maths', label: "Mathematics", icon: Pi },
                 { id: 'english', label: "English", icon: BookOpenText },
               ],
      mascotText: "Great choices! Let's make them your strength.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant8.webp'
    },
    {
      id: 9,
      title: "How would you like your tests to feel?",
      subtitle: "This helps us design the right tests.",
      type: 'single',
      options: [
        { id: 'short', label: "Short & Frequent", desc: "Little by little, we grow.", icon: Timer },
        { id: 'balanced', label: "Balanced", desc: "A good mix works best.", icon: Scale },
        { id: 'long', label: "Long & Deep", desc: "I like to go deep.", icon: Hourglass },
      ],
      mascotText: "Short & frequent keeps growth steady! 🌱",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant9.webp'
    },
    {
      id: 10,
      title: "Anything else we should know?",
      subtitle: "Share anything that matters.",
      type: 'text',
      mascotText: "Thanks! This will help us support you.",
      mascotImage: '/assets/Caracters/HappySeed.webp',
      plantImage: '/assets/PlantGrowth/plant10.webp'
    }
  ];

  const currentQuestion = QUESTIONS[step - 1] || QUESTIONS[0];

  // --- SECURITY GUARD & USER EXTRACTION ---
  useEffect(() => {
    const stateEmail = location.state?.email;
    const storedUserString = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    if (storedUserString) {
      const userObj = JSON.parse(storedUserString);
      setUserName(userObj.fullName || 'Explorer');
      setUserEmail(userObj.email || stateEmail || '');
    } else if (stateEmail) {
      setUserEmail(stateEmail);
      setUserName('Explorer');
    }
  }, [location.state, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleSelection = (optionId, type) => {
    if (type === 'single') {
      const currentStep = step;
      setAnswers(prev => {
        const updatedState = { ...prev, [step]: optionId };
        
        // Clear Step 8 subjects if Class or Board changes
        if (step === 2 || step === 3) {
          updatedState[8] = []; 
        }
        return updatedState;
      });
      
      setTimeout(() => {
        setStep(prevStep => (prevStep === currentStep && prevStep < 12 ? prevStep + 1 : prevStep));
      }, 400); 
    } else if (type === 'multi') {
      setAnswers(prev => {
        const currentSelected = prev[step] || [];
        if (currentSelected.includes(optionId)) {
          return { ...prev, [step]: currentSelected.filter(id => id !== optionId) };
        } else {
          return { ...prev, [step]: [...currentSelected, optionId] };
        }
      });
    }
  };

  const handleTextChange = (e) => {
    setAnswers(prev => ({ ...prev, [step]: e.target.value }));
  };

  const handleNext = () => {
    if (step < 12) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleFinish = async () => {
    if (!selectedSeed) {
      Swal.fire('Oops!', 'Please select a seed variant before completing onboarding layout.', 'warning');
      return;
    }
  
    try {
      const onboardingPayload = {
        treeLibraryId: selectedSeed, 
        seedName: treeName || "My Tree", 
        role: answers[1] || "student", 
        currentClass: answers[2] || "Not Specified", 
        educationBoard: answers[3] || "Not Specified",
        preparingFor: answers[4] || [], 
        studyFeeling: answers[5] || "Neutral", 
        freshestTime: answers[6] || "morning", 
        bestLearningMethod: answers[7] || "Mixed", 
        focusSubjects: answers[8] || [], 
        testPreference: answers[9] || "balanced", 
        additionalNotes: answers[10] || "" 
      };
  
      const response = await fetch(`${API_BASE_URL}/api/trees/complete-onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(onboardingPayload)
      });
  
      const result = await response.json();
  
      if (response.ok) {
        Swal.fire({
          title: 'Onboarding Complete! 🎉',
          text: 'Your live companion tree is officially planted.',
          icon: 'success',
          confirmButtonColor: '#5B7B5B'
        }).then(() => navigate('/dashboard'));
      } else {
        Swal.fire('Error', result.message || "Failed to save profile answers setup configurations.", 'error');
      }
  
    } catch (error) {
      console.error("Database sync error:", error);
      Swal.fire('Connection Error', 'Could not reach backend server.', 'error');
    }
  };

  // =====================================
  // 1. Welcome Intro View (Tree Selection)
  // =====================================
  if (step === 0) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-6 text-center bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]">
        
        {/* 🌟 Popup Modal for Naming Tree 🌟 */}
        {showTreeModal && selectedSeed && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-[#FDFBF7] rounded-[24px] p-6 w-full max-w-sm shadow-2xl relative animate-in zoom-in-95 flex flex-col items-center text-center border border-white/20">
              <button onClick={() => setShowTreeModal(false)} className="absolute z-50 top-4 right-4 p-1.5 bg-neutral-100 rounded-full text-neutral-500 hover:bg-neutral-200 hover:text-neutral-900 transition-colors">
                <X className="w-4 h-4" />
              </button>
              
              {(() => {
                const seed = dbTrees.find(s => s._id === selectedSeed);
                return (
                  <>
                    <div className=" mb-3 mt-2">
                      <img src={seed.logo || '/assets/Caracters/HappySeed.webp'} className="w-full h-full object-contain drop-shadow-lg animate-float" alt={seed.name} />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#5B7B5B] mb-1">{seed.name}</h3>
                    <p className="text-xs sm:text-sm text-[#7C9A7B] italic font-medium mb-6">"{seed.subtitle || 'Companion Plant'}"</p>
                    
                    <div className="w-full text-left mb-6">
                      <label className="text-xs font-bold text-neutral-700 mb-2 block ml-1 uppercase tracking-wider">
                        Give your tree a name <span className="text-neutral-400 font-normal normal-case tracking-normal">(Optional)</span>:
                      </label>
                      <input 
                        type="text" 
                        maxLength={20} 
                        value={treeName} 
                        onChange={e => setTreeName(e.target.value)} 
                        placeholder="e.g. Buddy, Growy..." 
                        className="w-full px-4 py-3.5 rounded-[14px] border-2 border-mist-green focus:border-[#5B7B5B] focus:ring-4 focus:ring-[#5B7B5B]/10 outline-none text-sm font-medium transition-all shadow-inner bg-white" 
                      />
                    </div>

                    <button onClick={() => setShowTreeModal(false)} className="w-full py-3.5 bg-[#5B7B5B] text-white rounded-[16px] font-bold text-sm hover:bg-[#4A644A] transition-all shadow-md hover:-translate-y-0.5">
                      Confirm Selection
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-lg mt-8 mb-6">
          
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-mist-green/50 flex items-center justify-center bg-white/90 backdrop-blur-sm p-1.5 shadow-sm mb-4">
            <img src="/assets/Logos/HeyColugoLogo.webp" alt="HeyColugo Logo" className="w-full h-full object-contain rounded-full drop-shadow-sm" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif text-[#5B7B5B] font-bold mb-1 tracking-tight">Welcome to HeyColugo</h1>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium mb-8">Let's grow your learning journey.</p>
          
          {/* --- BIG SEED SELECTION UI --- */}
          <div className="relative w-full mb-8">
            <div className="relative  backdrop-blur-lg p-5 sm:p-8 rounded-[32px] shadow-sm border border-mist-green/40 flex flex-col items-center gap-5">
              
              <div className="relative z-10 w-full">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-1">Select Your Seed</h2>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Pick a tree that matches your personality.</p>
              </div>
            
              {/* <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                {loadingTrees ? (
                  <div className="col-span-full py-10 flex flex-col items-center justify-center gap-3 text-neutral-400 w-full">
                    <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Syncing ecosystem...</p>
                  </div>
                ) : (
                  dbTrees.map((seed) => {
                    const isSelected = selectedSeed === seed._id;
                    return (
                      <button
                        key={seed._id}
                        type="button"
                        onClick={() => {
                          setSelectedSeed(seed._id);
                          setShowTreeModal(true); // Open Modal immediately!
                        }}
                        className={`flex flex-col items-center justify-center pb-2 sm:pb-2 rounded-[20px] border-2 transition-all duration-300 group ${
                          isSelected 
                            ? 'border-[#5B7B5B] bg-[#F0F5F0] shadow-sm' 
                            : 'border-mist-green/30 bg-white hover:border-[#7C9A7B]/60 hover:shadow-sm'
                        }`}
                      >
                        <span className={`transition-transform duration-300 flex items-center justify-center  mb-2 ${isSelected ? 'scale-105' : 'group-hover:scale-105 group-hover:-rotate-3'}`}>
                          {seed.logo ? (
                            <img src={seed.logo} loading="lazy" className="w-full h-full object-contain drop-shadow-md" alt="" />
                          ) : (
                            <span className="text-4xl">🌱</span>
                          )}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-neutral-800 leading-tight w-full text-center">
                          {seed.name}
                        </span>
                      </button>
                    );
                  })
                )}
              </div> */}
           
           <div className="relative z-10 flex flex-wrap justify-center gap-3 w-full">
                {loadingTrees ? (
                  <div className="w-full py-10 flex flex-col items-center justify-center gap-3 text-neutral-400">
                    <div className="w-6 h-6 border-2 border-[#5B7B5B] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Syncing ecosystem...</p>
                  </div>
                ) : (
                  dbTrees.map((seed) => {
                    const isSelected = selectedSeed === seed._id;
                    return (
                      <button
                        key={seed._id}
                        type="button"
                        onClick={() => {
                          setSelectedSeed(seed._id);
                          setShowTreeModal(true); // Open Modal immediately!
                        }}
                        // 👇 UPDATED: Added precise width calculations to match grid columns
                        className={`w-[calc(50%-6px)] sm:w-[calc(33.333%-8px)] flex flex-col items-center justify-center pb-2 sm:pb-2 rounded-[20px] border-2 transition-all duration-300 group ${
                          isSelected 
                            ? 'border-[#5B7B5B] bg-[#F0F5F0] shadow-sm' 
                            : 'border-mist-green/30 bg-white hover:border-[#7C9A7B]/60 hover:shadow-sm'
                        }`}
                      >
                        <span className={`transition-transform duration-300 flex items-center justify-center  mb-2 ${isSelected ? 'scale-105' : 'group-hover:scale-105 group-hover:-rotate-3'}`}>
                          {seed.logo ? (
                            <img src={seed.logo} loading="lazy" className="w-full h-full object-contain drop-shadow-md" alt="" />
                          ) : (
                            <span className="text-4xl">🌱</span>
                          )}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-neutral-800 leading-tight w-full text-center">
                          {seed.name}
                        </span>
                      </button>
                    );
                  })
                )}   
              </div>
            </div>
          </div>

          <button 
            disabled={!selectedSeed} 
            onClick={() => setStep(1)}
            className={`w-full sm:max-w-xs px-8 py-3.5 sm:py-4 rounded-[16px] text-sm font-bold transition-all duration-300 shadow-md flex items-center justify-center gap-2 group mx-auto ${
              selectedSeed
                ? 'bg-[#5B7B5B] text-white hover:bg-[#4A644A] cursor-pointer hover:-translate-y-0.5' 
                : 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
            }`}
          >
            {selectedSeed ? "Let's Begin" : "Select a seed to begin"} 
            <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 ${selectedSeed ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
          </button>
        </div>
      </div>
    );
  }

  // 3. Final Success View
  if (step === 11) {
    return (
      <div className="min-h-screen  flex flex-col items-center justify-center p-6 animate-slide-up text-center relative overflow-hidden bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background2.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG1.webp')]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F0F5F0] rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center w-full max-w-md">
          <h2 className="text-xl sm:text-2xl font-serif text-[#7C9A7B] mb-1 flex items-center justify-center gap-2 font-bold tracking-tight">
            All set! <Sparkles className="w-5 h-5 text-amber-500"/>
          </h2>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#5B7B5B] font-bold mb-6 tracking-tight leading-tight">
            Your HeyColugo space is ready!
          </h1>
          <p className="text-sm text-neutral-500 font-medium mb-8">We can't wait to be a part of your journey.</p>
          
          <div className="bg-white p-6 sm:p-8 rounded-[32px] border border-neutral-100 shadow-sm w-full text-left mb-8">
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-5 text-center">We'll help you with:</p>
            <ul className="space-y-3.5">
              {['Personalized Tests', 'Smart Insights', 'Balanced Growth', 'Emotional Support'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-neutral-800 font-semibold text-sm">
                  <CheckCircle2 className="text-[#5B7B5B] w-5 h-5" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <button 
            onClick={handleFinish} 
            className="w-full bg-neutral-900 text-white py-4 rounded-[16px] text-sm font-bold hover:bg-[#5B7B5B] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
          >
            Enter My Space <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  // 🌟 COMMON "HOW IT WORKS" BANNER COMPONENT 🌟
  const HowItWorksBanner = () => (
    <div className="w-full bg-whiteee/95 backdrop-blur-xl border-t border-b border-neutral-200/50 py-2.5 px-3 flex gap-4 overflow-x-auto hide-scroll items-center shadow-[0_-4px_20px_rgba(0,0,0,0.03)] z-50">
      <div className="flex items-center gap-2 shrink-0 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-100">
        <Heart className="w-3.5 h-3.5 text-rose-500" />
        <div className="flex flex-col text-left"><span className="text-[9px] font-bold text-neutral-800">1. Answer gently</span><span className="text-[8px] text-neutral-500 font-medium">Each answer nurtures your seed.</span></div>
      </div>
      <ArrowRight className="w-3 h-3 text-neutral-300 shrink-0" />
      <div className="flex items-center gap-2 shrink-0 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-100">
        <Sprout className="w-3.5 h-3.5 text-[#5B7B5B]" />
        <div className="flex flex-col text-left"><span className="text-[9px] font-bold text-neutral-800">2. Watch it grow</span><span className="text-[8px] text-neutral-500 font-medium">Preferences build strength.</span></div>
      </div>
      <ArrowRight className="w-3 h-3 text-neutral-300 shrink-0" />
      <div className="flex items-center gap-2 shrink-0 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-100">
        <ClipboardList className="w-3.5 h-3.5 text-blue-500" />
        <div className="flex flex-col text-left"><span className="text-[9px] font-bold text-neutral-800">3. Personalized</span><span className="text-[8px] text-neutral-500 font-medium">Tests & insights for you.</span></div>
      </div>
      <ArrowRight className="w-3 h-3 text-neutral-300 shrink-0" />
      <div className="flex items-center gap-2 shrink-0 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-100">
        <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
        <div className="flex flex-col text-left"><span className="text-[9px] font-bold text-neutral-800">4. Grow confidence</span><span className="text-[8px] text-neutral-500 font-medium">Excellence tomorrow.</span></div>
      </div>
      <div className="shrink-0 bg-[#F0F5F0] border border-[#5B7B5B]/20 px-3 py-2 rounded-xl ml-2">
        <span className="text-[8px] text-[#5B7B5B] font-bold">You can update preferences later.</span>
      </div>
    </div>
  );

  // 4. Main Questionnaire View (Steps 1-10)
  return (
    <div className="h-screen w-full relative flex flex-col items-center justify-start bg-cover bg-bottom animate-slide-up bg-[url('/assets/Backgrounds/background3.webp')] lg:bg-[url('/assets/Backgrounds/DeskBG3.webp')] font-sans overflow-hidden">
      
      <style>{`
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Main Scrollable Content Area */}
      <div className="w-full flex-1 overflow-y-auto hide-scroll flex flex-col items-center px-4 sm:px-6 pt-6 sm:pt-8 pb-[240px] sm:pb-[260px]">
        <div className="w-full max-w-2xl flex flex-col">
          
          {/* Progress Bar */}
          <div className="w-full mb-6 sm:mb-8">
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest">Step {step} of 10</span>
            </div>
            <div className="flex gap-1.5">
              {[...Array(10)].map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 sm:h-2 flex-1 rounded-full transition-all duration-500 ${
                    idx < step ? 'bg-[#5B7B5B]' : 'bg-neutral-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Header */}
          <div className="mb-6 sm:mb-8 animate-slide-up-fade" key={`header-${step}`}>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-neutral-900 text-left sm:text-center tracking-tight leading-tight">{currentQuestion.title}</h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1.5 text-left sm:text-center">{currentQuestion.subtitle}</p>
          </div>

       {/* Options Grid / Input */}
          <div className="flex-1 animate-slide-up-fade w-full" key={`content-${step}`}>
            {currentQuestion.type === 'text' ? (
              <textarea
                className="w-full h-32 sm:h-40 p-4 rounded-[20px] border-2 border-neutral-200 bg-white focus:border-[#5B7B5B] focus:outline-none focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all resize-none text-sm font-medium text-neutral-800 shadow-sm"
                placeholder="E.g., I get nervous before exams..."
                value={answers[step] || ''}
                onChange={handleTextChange}
              />
            ) : (
              <div className={`grid gap-3 sm:gap-4 w-full max-w-lg mx-auto ${
                currentQuestion.options[0]?.bgImage ? 'grid-cols-2' : 
                (currentQuestion.options[0]?.image || currentQuestion.options[0]?.desc) ? 'grid-cols-1' : 
                (currentQuestion.options.length > 4 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2')
              }`}>
                {currentQuestion.options.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = currentQuestion.type === 'multi' 
                    ? (answers[step] || []).includes(opt.id)
                    : answers[step] === opt.id;

                  return (
                    <button
                      key={opt.id}
                      disabled={opt.disabled} // 👈 1. Stops native click events
                      onClick={() => !opt.disabled && handleSelection(opt.id, currentQuestion.type)}
                      style={opt.bgImage ? { backgroundImage: `url(${opt.bgImage})` } : {}}
                      className={`relative rounded-[20px] border-2 flex transition-all duration-200 group overflow-hidden shadow-sm
                        ${opt.bgImage
                          ? 'flex-col items-center justify-end p-3 sm:p-4 h-32 sm:h-40 bg-cover bg-center border-transparent' 
                          : opt.image 
                            ? 'flex-row items-center p-0 pr-4 sm:pr-6 h-20 sm:h-24' 
                            : opt.desc 
                              ? 'flex-row items-center p-3 sm:p-4 text-left' 
                              : 'flex-col items-center justify-center p-3 sm:p-5 gap-2 sm:gap-3' 
                        }
                        
                        /* 👇 2. Conditional Styling for Disabled vs Active vs Inactive */
                        ${opt.disabled 
                          ? 'opacity-60 cursor-not-allowed grayscale-[60%] bg-neutral-50 border-neutral-200' // Disabled styles
                          : isSelected 
                            ? (opt.bgImage ? 'shadow-lg ring-4 ring-[#5B7B5B]/30 hover:scale-[1.02]' : 'border-[#5B7B5B] bg-[#F0F5F0]')
                            : (!opt.bgImage ? 'border-neutral-200 bg-white hover:border-[#7C9A7B]/50 hover:bg-neutral-50' : 'hover:scale-[1.02]')
                        }
                      `}
                    >
                      {/* 👇 3. "Coming Soon" Badge for Disabled Options */}
                      {opt.disabled && (
                        <div className="absolute top-2 right-2 z-40 bg-neutral-200/90 backdrop-blur-sm text-neutral-500 text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Coming Soon
                        </div>
                      )}

                      {isSelected && (
                        <div className={`absolute z-30 ${
                          opt.bgImage ? 'top-2 right-2' : 
                          (opt.image || opt.desc) ? 'top-1/2 -translate-y-1/2 right-3 md:right-4' : 'top-2 right-2'
                        }`}>
                          <CheckCircle2 className={`w-5 h-5 sm:w-6 sm:h-6 ${opt.bgImage ? 'text-white fill-[#5B7B5B]' : 'fill-white text-[#5B7B5B]'}`} />
                        </div>
                      )}

                      {opt.bgImage ? (
                        <>
                          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none"></div>
                          <span className="relative z-20 font-bold text-sm sm:text-base text-white text-center mb-1 leading-tight">
                            {opt.label.split(' ').map((word, i) => (
                              <React.Fragment key={i}>{word}<br /></React.Fragment>
                            ))}
                          </span>
                        </>
                      ) : opt.image ? (
                        <>
                          <div className="h-full w-20 sm:w-28 shrink-0 flex items-end justify-center bg-neutral-50 border-r border-neutral-100 rounded-l-[18px]">
                            <img src={opt.image} alt={opt.label} className="h-[90%] object-contain object-bottom drop-shadow-sm" />
                          </div>
                          <span className={`font-bold text-xs sm:text-sm flex-1 text-center px-3 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-700'}`}>
                            {opt.label}
                          </span>
                        </>
                      ) : opt.desc ? (
                        <>
                          <div className={`p-2 sm:p-2.5 rounded-[12px] mr-3 sm:mr-4 shrink-0 transition-colors ${isSelected ? 'bg-white shadow-sm' : 'bg-neutral-50 group-hover:bg-white group-hover:shadow-sm'}`}>
                            {Icon && <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-500 group-hover:text-[#5B7B5B]'}`} />}
                          </div>
                          <div className="flex flex-col flex-1 pr-5 sm:pr-8">
                            <span className={`font-bold text-xs sm:text-sm mb-0.5 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-800'}`}>
                              {opt.label}
                            </span>
                            <span className={`text-[9px] sm:text-[10px] font-medium leading-relaxed ${isSelected ? 'text-[#5B7B5B]/80' : 'text-neutral-500'}`}>
                              {opt.desc}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className={`p-1.5 sm:p-2 rounded-[10px] ${isSelected ? 'bg-white shadow-sm' : 'bg-neutral-50 group-hover:bg-white group-hover:shadow-sm'}`}>
                            {Icon && <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-500 group-hover:text-[#5B7B5B]'}`} />}
                          </div>
                          <span className={`font-bold text-[10px] sm:text-xs text-center leading-tight px-1 ${isSelected ? 'text-[#5B7B5B]' : 'text-neutral-700'}`}>
                            {opt.label}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- FIXED BOTTOM BAR WRAPPER --- */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex flex-col">
        <HowItWorksBanner />
        
        <div className=" backdrop-blur-xl border-t border-neutral-200/60 pt-3 sm:pt-4 pb-4 sm:pb-5 px-4 sm:px-6 shadow-[0_-10px_30px_rgba(0,0,0,0.04)]">
          <div className="max-w-[1200px] mx-auto flex flex-row items-end justify-between gap-2 sm:gap-4" key={`footer-${step}`}>
            
            {/* --- LEFT SIDE: Mascot & Speech Bubble --- */}
            <div className="flex items-end shrink-0">
              <div className="w-14 h-14 sm:w-20 sm:h-20 relative z-10 shrink-0 mb-1">
                 <img 
                    src={currentQuestion.mascotImage || '/assets/Caracters/ReadingSeed.webp'} 
                    alt="HeyColugo Mascot" 
                    className="w-full h-full object-contain drop-shadow-md animate-float"
                  />
              </div>
              
              <div className="chat chat-start -ml-2 sm:-ml-4 mb-2 sm:mb-4 max-w-[140px] sm:max-w-[240px]">
                <div className="chat-bubble bg-neutral-50 text-neutral-800 text-[10px] sm:text-xs font-bold shadow-sm border border-neutral-200 px-3 py-2 sm:px-4 sm:py-2.5 leading-snug">
                  {currentQuestion.mascotText}
                </div>
              </div>
            </div>

            {/* --- RIGHT SIDE: Navigation & Plant --- */}
            <div className="flex items-end gap-2 sm:gap-4 shrink-0">
              <div className="w-14 h-14 sm:w-20 sm:h-20 relative shrink-0 mb-1 hidden xs:block">
                 <img 
                    src={currentQuestion.plantImage || '/assets/Caracters/plant1.webp'} 
                    alt="Plant Growth" 
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-4">
                {/* Back Button */}
                <button 
                  type="button"
                  onClick={handlePrevious}
                  className="bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 p-2 sm:p-3 rounded-[12px] sm:rounded-[14px] transition-colors shadow-sm flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Next Button - Validates Array Length for Multi-Selects */}
                {((Array.isArray(answers[step]) ? answers[step].length > 0 : answers[step]) || currentQuestion.type === 'text') && (
                  <button 
                    type="button"
                    onClick={handleNext}
                    className="bg-[#5B7B5B] text-white p-2 sm:p-3 rounded-[12px] sm:rounded-[14px] hover:bg-[#4A644A] transition-colors shadow-md flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}