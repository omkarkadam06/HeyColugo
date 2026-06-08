import React, { useState } from 'react';
import { 
  CheckCircle2, User, Users, BookOpen, GraduationCap, 
  Building, Globe, Target, Trophy, Smile, Meh, Frown, 
  Sun, Moon, Brain, PenTool, Eye, Layout, ChevronRight, ChevronLeft, Backpack, PencilRuler, Calculator, Microscope, Atom, Sparkles, Landmark, Library, Map, Compass, Shapes, Stethoscope, Cpu, Briefcase, ClipboardList, Medal, Star, CloudRain, TrendingUp, Wind, FlaskConical, Sprout, Pi, BookOpenText, MoreHorizontal, Timer, Scale, Hourglass,Heart, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- CONFIGURATION DATA ---
// Added 'mascotImage' and 'plantImage' to each step to make them dynamic!
const QUESTIONS = [
  {
    id: 1,
    title: "Who are you?",
    subtitle: "This helps us personalize your experience.",
    type: 'single',
    options: [
      { id: 'student', label: "I'm a Student", image: '/src/assets/Caracters/Student.webp' },
      { id: 'parent', label: "I'm a Parent", image: '/src/assets/Caracters/Parent.webp' },
      { id: 'teacher', label: "I'm a Teacher", image: '/src/assets/Caracters/Teacher.webp' },
    ],
    mascotText: "Great! You're taking the first step.",
    mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant1.webp'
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
      { id: 'other_class', label: "Other", icon: Sparkles },
    ],
    mascotText: "Nice! Every class is a new chapter of growth.",
    mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant2.webp'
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
      { id: 'other_board', label: "Other", icon: Shapes },
    ],
    mascotText: "Got it! We'll customize things just for you.",
   mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant3.webp'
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
    mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant4.webp'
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
      { id: 'overwhelming', label: "Overwhelming Sometimes", icon: Wind },
    ],
    mascotText: "Small steps make a big difference.",
   mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant5.webp'
  },
  {
    id: 6,
    title: "When does your mind feel freshest?",
    subtitle: "We'll schedule your tests around it.",
    type: 'single',
    options: [
      { id: 'morning', label: "Morning Person", bgImage: '/src/assets/Backgrounds/morning.webp' },
      { id: 'evening', label: "Evening Person", bgImage: '/src/assets/Backgrounds/evening.webp' },
    ],
    mascotText: "Morning energy is beautiful!",
    mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant6.webp'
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
      mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant7.webp'
  },
  {
    id: 8,
    title: "Which subjects do you want to focus on?",
    subtitle: "Select all that apply.",
    type: 'multi',
    options: [
      { id: 'physics', label: "Physics", icon: Atom },
      { id: 'chemistry', label: "Chemistry", icon: FlaskConical },
      { id: 'biology', label: "Biology", icon: Sprout },
      { id: 'maths', label: "Mathematics", icon: Pi },
      { id: 'english', label: "English", icon: BookOpenText },
      { id: 'other_sub', label: "Other", icon: MoreHorizontal },
    ],
    mascotText: "Great choices! Let's make them your strength.",
   mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant8.webp'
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
   mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant9.webp'
  },
  {
    id: 10,
    title: "Anything else we should know about you?",
    subtitle: "Share anything that matters.",
    type: 'text',
    mascotText: "Thanks! This will help us support you better.",
    mascotImage: '/src/assets/Caracters/HappySeed.webp',
    plantImage: '/src/assets/PlantGrowth/plant10.webp'
  }
];
// --- SEED OPTIONS ---
const SEED_OPTIONS = [
  { id: 'mango', name: 'Mango Tree', icon: '🥭', personality: 'Steady & Reliable', message: 'Great things take time.' },
  { id: 'cherry', name: 'Cherry Blossom', icon: '🌸', personality: 'Creative & Curious', message: 'Growth can be beautiful too.' },
  { id: 'apple', name: 'Apple Tree', icon: '🍎', personality: 'Explorer & Achiever', message: 'Every effort bears fruit.' },
  { id: 'orange', name: 'Orange Tree', icon: '🍊', personality: 'Energetic & Optimistic', message: 'Keep growing, keep shining.' },
  { id: 'gulmohar', name: 'Gulmohar Tree', icon: '🌺', personality: 'Bold & Confident', message: 'Stand out by growing.' },
];
export default function Onboarding() {
  const navigate = useNavigate();
  // step 0 is the welcome screen, 1-10 are questions, 11 is the final success screen
  const [step, setStep] = useState(0); 
  const [answers, setAnswers] = useState({});
const [selectedSeed, setSelectedSeed] = useState(null); // Added state for the seed!
const [treeName, setTreeName] = useState(""); // Add this line!
  const currentQuestion = QUESTIONS[step - 1];

  // --- HANDLERS ---
  const handleSelection = (optionId, type) => {
    if (type === 'single') {
      setAnswers(prev => ({ ...prev, [step]: optionId }));
      setTimeout(() => handleNext(), 400); 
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

const handleFinish = () => {
  // Save the user's selected tree ID and the name they typed to localStorage
  if (selectedSeed) {
    localStorage.setItem('userTreeType', selectedSeed);
  }
  if (treeName) {
    localStorage.setItem('userTreeName', treeName);
  }
  
  console.log("Final User Data saved:", { ...answers, treeType: selectedSeed, treeName });
  
  // Navigate to Dashboard
  navigate('/dashboard'); 
};

  // --- VIEW RENDERERS ---

  // 1. Welcome Intro View
  // if (step === 0) {
  //   return (
  //     <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center bg-cover bg-bottom animate-slide-up bg-[url('/src/assets/Backgrounds/background2.webp')] lg:bg-[url('/src/assets/Backgrounds/DeskBG1.webp')]">
  //       <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-md">
          
  //         <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm p-2 shadow-lg mb-6">
  //           <img 
  //             src="/src/assets/Logos/HeyColugoLogo.webp" 
  //             alt="HeyColugo Logo" 
  //             className="w-full h-full object-contain drop-shadow-sm rounded-full"
  //           />
  //         </div>

  //         <h1 className="text-3xl font-serif text-primary mb-2">Welcome to HeyColugo</h1>
  //         <p className="text-neutral-800 font-medium mb-10">Let's grow your learning journey.</p>
          
  //         <div className="relative w-64 h-64 mb-0">
  //            <img 
  //               src="/src/assets/Caracters/BowingSeed.webp" 
  //               alt="Welcome Mascot" 
  //               className="w-full h-full object-contain animate-float drop-shadow-xl"
  //             />
  //         </div>

  //         <div className="relative bg-base-200 p-5 rounded-3xl shadow-sm border border-mist-green mb-10 w-full max-w-sm text-center">
  //           <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-base-200 border-l border-t border-mist-green transform rotate-45 rounded-tl-sm z-0"></div>
  //           <p className="text-sm text-neutral font-medium relative z-10">
  //             This is your seed of growth. Together, we'll help it become a strong tree. 🌱
  //           </p>
  //         </div>
 
  //         <button 
  //           onClick={() => setStep(1)}
  //           className="w-full sm:w-auto bg-primary text-pale-cream px-10 py-4 rounded-full font-medium hover:bg-soft-moss transition-all duration-300 shadow-md flex items-center justify-center gap-2 group"
  //         >
  //           Let's Begin <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }






// 1. Welcome Intro View (MODIFIED)
  if (step === 0) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center bg-cover bg-bottom animate-slide-up bg-[url('/src/assets/Backgrounds/background2.webp')] lg:bg-[url('/src/assets/Backgrounds/DeskBG1.webp')]">
        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-md">
          
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm p-2 shadow-lg mb-6">
            <img 
              src="/src/assets/Logos/HeyColugoLogo.webp" 
              alt="HeyColugo Logo" 
              className="w-full h-full object-contain drop-shadow-sm rounded-full"
            />
          </div>

          <h1 className="text-3xl font-serif text-primary mb-2">Welcome to HeyColugo</h1>
          <p className="text-neutral-800 font-medium mb-6">Let's grow your learning journey.</p>
          
          {/* Shrunk the mascot slightly so the seed options fit perfectly on screen */}
{/* Mascot & Chat Bubble Wrapper */}
          <div className="relative flex items-center justify-center gap-2 sm:gap-4 mb-8 w-full max-w-sm mx-auto">
            
            {/* Welcome Mascot */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0 z-10">
               <img 
                  src="/src/assets/Caracters/BowingSeed.webp" 
                  alt="Welcome Mascot" 
                  className="w-full h-full object-contain animate-float drop-shadow-xl"
                />
            </div>

            {/* Attractive Chat Bubble Beside Mascot */}
            <div className="chat chat-start -ml-4 sm:-ml-6 max-w-[180px] sm:max-w-[220px] relative z-20">
              <div className="chat-bubble bg-base-100/95 backdrop-blur-sm text-neutral text-xs sm:text-sm font-medium shadow-lg shadow-mist-green/10 border border-mist-green/40 px-4 py-3 leading-relaxed ">
                This is your seed of growth. Together, we'll help it become a strong tree. 
                <span className="inline-block animate-pulse ml-1 text-base">🌱</span>
              </div>
            </div>

          </div>

          {/* --- NEW SEED SELECTION UI --- */}
       {/* --- NEW SEED SELECTION UI --- */}
          <div className="relative w-full mb-6">

            {/* Container for the choices */}
            <div className="relative bgggg-gradient-to-b from-base-200/90 to-base-100/90 backdrop-blur-sm p-4 sm:p-6 rounded-3xl shadow-lg border border-mist-green/60 text-center overflow-hidden flex flex-col items-center gap-4">
              
              {/* Decorative background blurs */}
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-green-400/10 rounded-full blur-2xl z-0 pointer-events-none"></div>
              <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl z-0 pointer-events-none"></div>

              <div className="relative z-10 w-full">
                <h2 className="text-lg sm:text-xl font-bold text-neutral mb-1">Select Your Seed</h2>
                <p className="text-[11px] sm:text-xs text-neutral/70">Pick a tree that matches your personality.</p>
              </div>

              {/* Flex Layout for 5 options (centers the odd one nicely) */}
              <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3 w-full">
                {SEED_OPTIONS.map((seed) => {
                  const isSelected = selectedSeed === seed.id;
                  return (
                    <button
                      key={seed.id}
                      onClick={() => setSelectedSeed(seed.id)}
                      className={`flex flex-col items-center justify-center p-2 sm:p-3 w-[30%] sm:w-[28%] min-w-[90px] rounded-2xl border-2 transition-all duration-300 group ${
                        isSelected 
                          ? 'border-primary bg-white shadow-sm scale-105' 
                          : 'border-mist-green/30 bg-base-100/60 hover:border-mist-green/80 hover:bg-base-200'
                      }`}
                    >
                      <span className={`text-3xl mb-1 transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110 group-hover:-rotate-6'}`}>
                        {seed.icon}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold text-neutral leading-tight mb-0.5">
                        {seed.name}
                      </span>
                      <span className="text-[9px] text-neutral/60 leading-tight">
                        {seed.personality}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Name Your Tree Reveal */}
              {selectedSeed && (
                <div className="relative z-10 w-full mt-2 animate-slide-up bg-base-100/80 p-4 rounded-2xl border border-mist-green/50 shadow-inner">
                  <p className="text-[11px] sm:text-xs font-medium text-primary italic mb-3">
                    "{SEED_OPTIONS.find(s => s.id === selectedSeed)?.message}"
                  </p>
                  
                  <div className="flex flex-col items-start w-full gap-1">
                    <label className="text-[11px] sm:text-xs font-bold text-neutral pl-1">
                      Give your tree a name:
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={treeName}
                      onChange={(e) => setTreeName(e.target.value)}
                      placeholder="e.g. Buddy, Growy, The Big Oak..."
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-mist-green focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none bg-base-100 text-sm font-medium transition-all text-neutral"
                    />
                  </div>
                </div>
              )}

            </div>
          </div>
          {/* --- END OF SEED SELECTION UI --- */}
          {/* --- END OF SEED SELECTION UI --- */}
 
          {/* Button is now dynamically disabled until a seed is selected */}
       {/* Button is dynamically disabled until a seed is selected AND a name is given */}
          <button 
            disabled={!selectedSeed || treeName.trim().length === 0}
            onClick={() => setStep(1)}
            className={`w-full sm:w-auto px-10 py-3.5 sm:py-4 rounded-full font-medium transition-all duration-300 shadow-md flex items-center justify-center gap-2 group ${
              selectedSeed && treeName.trim().length > 0
                ? 'bg-primary text-pale-cream hover:bg-soft-moss cursor-pointer hover:-translate-y-0.5 active:translate-y-0' 
                : 'bg-neutral/20 text-neutral/50 cursor-not-allowed'
            }`}
          >
            {selectedSeed && treeName.trim().length > 0 ? "Let's Begin" : "Select seed & enter a name"} 
            <ChevronRight className={`w-5 h-5 ${selectedSeed && treeName.trim().length > 0 ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
          </button>
        </div>
      </div>
    );
  }





// 2. Sneak Peek / How it Works View (The new transitional screen)
  if (step === 11) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-6 animate-slide-up text-center bg-cover bg-bottom animate-slide-up bg-[url('/src/assets/Backgrounds/background2.webp')] lg:bg-[url('/src/assets/Backgrounds/DeskBG1.webp')]">
        
        <h1 className="text-3xl md:text-4xl font-serif text-primary mb-2 flex items-center justify-center gap-2">
          Your seed is growing! <Sprout className="w-8 h-8 text-success" />
        </h1>
        <p className="text-neutral/70 mb-8">Here's a sneak peek of your HeyColugo space.</p>

        {/* Main Glowing Tree / Desk Image Placeholder */}
  
        <div className="relative w-full max-w-2xl h-64 md:h-96 mb-12  rounded-3xl overflow-hidden  flex items-center justify-center ">
             <img 
            src="/src/assets/Caracters/HappySeed.webp" 
            alt="HeyColugo Mascot" 
            className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-xl transition-all duration-300 absolute left-0"
          />
           <img 
              src="/src/assets/Caracters/FullTree.webp" 
              alt="Sneak Peek Space" 
              className="w-full h-full object-contain animate-float"
           />
        </div>

        {/* How it works section */}
        <div className="w-full max-w-4xl mb-12">
          <h3 className="text-xl font-serif text-neutral mb-8 flex items-center justify-center gap-2">
            How it works <Sprout className="w-5 h-5 text-success" />
          </h3>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
            
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center text-center px-2 ">
              <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-neutral text-sm mb-1 text-white">1. You answer gently</h4>
              <p className="text-xs text-neutral/60 leading-relaxed ">Each answer nurtures your seed.</p>
            </div>

            <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center text-center px-2 ">
              <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
                <Eye className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-neutral text-sm mb-1 text-white">2. We watch it grow</h4>
              <p className="text-xs text-neutral/60 leading-relaxed">Your preferences help your plant become stronger.</p>
            </div>

            <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center text-center px-2 ">
              <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-neutral text-sm mb-1 text-white">3. We personalize everything</h4>
              <p className="text-xs text-neutral/60 leading-relaxed">Tests, plans & insights made just for you.</p>
            </div>

            <ArrowRight className="hidden md:block w-6 h-6 text-mist-green self-center shrink-0" />

            {/* Step 4 */}
            <div className="flex-1 flex flex-col items-center text-center px-2 ">
              <div className="w-12 h-12 bg-mist-green/30 text-primary rounded-2xl flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-neutral text-sm mb-1 text-white">4. You grow with confidence</h4>
              <p className="text-xs text-neutral/60 leading-relaxed">Consistency today, excellence tomorrow.</p>
            </div>

          </div>
        </div>

        <button 
          onClick={() => setStep(12)}
          className="w-full sm:w-auto bg-primary text-pale-cream px-10 py-4 rounded-full font-medium hover:bg-soft-moss transition-all duration-300 shadow-md flex items-center justify-center gap-2 group"
        >
          See My Space <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  // 3. Final Success View (Moved to step 12)
  if (step === 12) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-6 animate-slide-up text-center bg-cover bg-bottom animate-slide-up bg-[url('/src/assets/Backgrounds/background2.webp')] lg:bg-[url('/src/assets/Backgrounds/DeskBG1.webp')]">
        <h2 className="text-3xl font-serif text-primary mb-2 flex justify-center gap-2">All set! <Sparkles className="w-6 h-6 text-accent"/></h2>
        <h1 className="text-4xl font-serif text-neutral mb-8">Your HeyColugo space is ready!</h1>
                <h5 className="text-2xl font-serif text-neutral mb-8">We cant't wait to be a part of your journey.</h5>
        <div className="bg-base-200 p-8 rounded-3xl border border-mist-green shadow-sm w-full max-w-md text-left mb-10">
          <p className="text-neutral/70 mb-6 text-center">We'll help you with:</p>
          <ul className="space-y-4">
            {['Personalized Tests', 'Smart Insights', 'Balanced Growth', 'Emotional Support'].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-neutral font-medium">
                <CheckCircle2 className="text-success w-6 h-6" /> {item}
              </li>
            ))}
          </ul>
        </div>

       <button 
  // Ensure this points to the new handleFinish function
  onClick={handleFinish} 
  className="w-full max-w-md bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss transition-all shadow-md flex items-center justify-center gap-2 group"
>
  Enter My Space <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</button>
      </div>
    );
  }

  // 3. Main Questionnaire View (Steps 1-10)
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-start p-4 md:p-6 pb-36 md:pb-44 text-center bg-cover bg-bottom animate-slide-up bg-[url('/src/assets/Backgrounds/background3.webp')] lg:bg-[url('/src/assets/Backgrounds/DeskBG3.webp')]">
      <div className="w-full max-w-2xl flex-1 flex flex-col pt-4 sm:pt-8">
        
        {/* Progress Bar */}
        <div className="w-full mb-6 md:mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-primary">Step {step} of 10</span>
          </div>
          <div className="flex gap-1">
            {[...Array(10)].map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  idx < step ? 'bg-primary' : 'bg-mist-green'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question Header */}
        <div className="mb-6 md:mb-8 animate-slide-up" key={`header-${step}`}>
          <h2 className="text-2xl md:text-3xl font-semibold text-neutral text-left sm:text-center">{currentQuestion.title}</h2>
          <p className="text-sm text-neutral/60 mt-2 text-left sm:text-center">{currentQuestion.subtitle}</p>
        </div>

        {/* Options Grid / Input */}
        <div className="flex-1 animate-slide-up" key={`content-${step}`}>
          {currentQuestion.type === 'text' ? (
            <textarea
              className="w-full h-40 p-4 rounded-2xl border-2 border-mist-green bg-transparent focus:border-primary focus:outline-none focus:ring-4 focus:ring-mist-green/30 transition-all resize-none text-neutral"
              placeholder="E.g., I get nervous before exams..."
              value={answers[step] || ''}
              onChange={handleTextChange}
            />
          ) : (
            <div className={`grid gap-4 w-full max-w-lg mx-auto ${
              currentQuestion.options[0]?.bgImage ? 'grid-cols-2' : 
              (currentQuestion.options[0]?.image || currentQuestion.options[0]?.desc) ? 'grid-cols-1' : 
              (currentQuestion.options.length > 4 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 sm:grid-cols-2')
            }`}>
              {currentQuestion.options.map((opt) => {
                const Icon = opt.icon;
                const isSelected = currentQuestion.type === 'multi' 
                  ? (answers[step] || []).includes(opt.id)
                  : answers[step] === opt.id;

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelection(opt.id, currentQuestion.type)}
                    style={opt.bgImage ? { backgroundImage: `url(${opt.bgImage})` } : {}}
                    className={`relative rounded-2xl md:rounded-3xl border-2 flex transition-all duration-200 group overflow-hidden
                      ${opt.bgImage
                        ? 'flex-col items-center justify-end p-4 h-48 sm:h-64 bg-cover bg-center border-transparent hover:scale-[1.02]' 
                        : opt.image 
                          ? 'flex-row items-center p-0 pr-6 h-24 sm:h-28' 
                          : opt.desc 
                            ? 'flex-row items-center p-4 md:px-6 md:py-5 text-left' 
                            : 'flex-col items-center justify-center p-4 md:p-6 gap-3' 
                      }
                      ${isSelected 
                        ? (opt.bgImage ? 'border-primary shadow-lg ring-4 ring-primary/20' : 'border-primary bg-mist-green/20 shadow-sm')
                        : (!opt.bgImage ? 'border-mist-green bg-base-200 hover:border-soft-moss hover:bg-mist-green/10' : 'shadow-sm')
                      }
                    `}
                  >
                    
                    {/* The Check Badge */}
                    {isSelected && (
                      <div className={`absolute z-30 ${
                        opt.bgImage ? 'top-3 right-3' : 
                        (opt.image || opt.desc) ? 'top-1/2 -translate-y-1/2 right-4 md:right-6' : 'top-3 right-3'
                      }`}>
                        <CheckCircle2 className={`w-7 h-7 ${opt.bgImage ? 'text-white fill-success' : 'fill-success/20 text-success'}`} />
                      </div>
                    )}

                    {opt.bgImage ? (
                      <>
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none"></div>
                        <span className="relative z-20 font-bold text-lg sm:text-xl text-white text-center mb-2 leading-tight">
                          {opt.label.split(' ').map((word, i) => (
                            <React.Fragment key={i}>{word}<br /></React.Fragment>
                          ))}
                        </span>
                      </>
                    ) : opt.image ? (
                      <>
                        <div className="h-full w-24 sm:w-32 shrink-0 flex items-end justify-center bg-base-100/50 rounded-l-xl">
                          <img src={opt.image} alt={opt.label} className="h-[90%] object-contain object-bottom" />
                        </div>
                        <span className={`font-semibold text-base sm:text-lg flex-1 text-center pr-4 ${isSelected ? 'text-primary' : 'text-neutral/80'}`}>
                          {opt.label}
                        </span>
                      </>
                    ) : opt.desc ? (
                      <>
                        <div className={`p-3 rounded-2xl mr-4 shrink-0 transition-colors ${isSelected ? 'bg-mist-green/30' : 'bg-base-100 group-hover:bg-mist-green/20'}`}>
                          <Icon className={`w-7 h-7 ${isSelected ? 'text-primary' : 'text-neutral/60 group-hover:text-primary'}`} />
                        </div>
                        <div className="flex flex-col flex-1 pr-6">
                          <span className={`font-semibold text-base ${isSelected ? 'text-primary' : 'text-neutral'}`}>
                            {opt.label}
                          </span>
                          <span className={`text-sm mt-0.5 ${isSelected ? 'text-primary/80' : 'text-neutral/60'}`}>
                            {opt.desc}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Icon className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-neutral/60 group-hover:text-primary'}`} />
                        <span className={`font-medium text-sm md:text-base text-center ${isSelected ? 'text-primary' : 'text-neutral/80'}`}>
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

      {/* --- FIXED BOTTOM BAR WRAPPER --- */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-base-100/90 via-base-100/80 to-transparent pt-8 pb-4 px-4 sm:px-6 z-40 backdrop-blur-[1px]">
        <div className="max-w-3xl mx-auto flex flex-row items-end justify-between gap-1 sm:gap-4" key={`footer-${step}`}>
          
          {/* --- LEFT SIDE: Mascot & Speech Bubble --- */}
          <div className="flex items-end shrink-0">
            {/* Dynamic Mascot Image from QUESTIONS array */}
            <div className="w-16 h-16 sm:w-28 sm:h-28 relative z-10 shrink-0 mb-1">
               <img 
                  src={currentQuestion.mascotImage || '/src/assets/Caracters/ReadingSeed.webp'} 
                  alt="HeyColugo Mascot" 
                  className="w-full h-full object-contain drop-shadow-sm"
                />
            </div>
            
            <div className="chat chat-start -ml-3 sm:-ml-5 mb-3 sm:mb-6 max-w-[130px] sm:max-w-[220px]">
              <div className="chat-bubble bg-base-200 text-neutral text-[11px] sm:text-sm font-medium shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] border border-mist-green/50 px-3 py-2 sm:px-4 sm:py-2.5 leading-snug sm:leading-relaxed">
                {currentQuestion.mascotText}
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: Plant, Back Button & Next Button --- */}
          <div className="flex items-end gap-1 sm:gap-3 shrink-0">
            {/* Dynamic Plant Image from QUESTIONS array */}
            <div className="w-16 h-16 sm:w-28 sm:h-28 relative shrink-0 mb-1">
               <img 
                  src={currentQuestion.plantImage || '/src/assets/Caracters/plant1.webp'} 
                  alt="Plant Growth" 
                  className="w-full h-full object-contain animate-float drop-shadow-md"
                />
            </div>

            {/* Back Button */}
            <button 
              type="button"
              onClick={handlePrevious}
              className="border-2 border-mist-green text-neutral bg-base-100/80 hover:bg-mist-green/20 px-3 py-2.5 sm:px-5 sm:py-3 rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-1 sm:gap-2 mb-3 sm:mb-6 text-xs sm:text-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              {/* <span className="hidden sm:block">Back</span> */}
            </button>

            {/* Next Button */}
            {(answers[step] || currentQuestion.type === 'text') && (
              <button 
                type="button"
                onClick={handleNext}
                className="bg-primary text-pale-cream px-3 py-2.5 sm:px-5 sm:py-3 rounded-full font-medium hover:bg-soft-moss transition-all shadow-md flex items-center justify-center gap-1 sm:gap-2 mb-3 sm:mb-6 text-xs sm:text-sm"
              >
                {/* <span className="hidden sm:block">Continue</span> */}
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}