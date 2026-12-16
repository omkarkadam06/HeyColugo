// import React, { useState } from 'react';
// import { ChevronLeft, User, Mail, Gift, ArrowRight, Leaf, Lock, Eye, EyeOff, Check, X } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';


// export default function Register() {
//   const navigate = useNavigate();

//   // 1. Local state tracking for input fields
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     referenceCode: ''
//   });

//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   // 1. Add state for toggling visibility
//   const [showPassword, setShowPassword] = useState(false);

//   // 2. Real-time validation checks based on the user's input
//   const password = formData.password || '';
//   const validations = {
//     length: password.length >= 8,
//     uppercase: /[A-Z]/.test(password),
//     lowercase: /[a-z]/.test(password),
//     number: /[0-9]/.test(password),
//     special: /[^A-Za-z0-9]/.test(password)
//   };

//   // 👇 ADD THIS LINE: Checks if every single validation above is true
//   const isPasswordValid = Object.values(validations).every(Boolean);

//   // 2. Handle input text updates dynamically
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   // 3. Submit data to Node.js backend
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     // 👇 NEW: Block submission if the password doesn't meet all rules
//     if (!isPasswordValid) {
//       setError('Please ensure your password meets all the security requirements.');
//       return; // This stops the function from hitting your API!
//     }

//     setLoading(true);

//     try {
//       // Hits your registration endpoint to create the unverified account and trigger the email OTP
//       const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || 'Something went wrong');
//       }

//       // Success: Route to OTP verification page and pass the email down as route state
//       navigate('/verify-otp', { state: { email: formData.email } });

//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-base-100 relative overflow-hidden flex flex-col font-sans">

//       {/* --- TOP SECTION: Scenery & Character --- */}
//       <div
//         className="h-[45vh] w-full relative bg-cover bg-bottom"
//         style={{ backgroundImage: "url('/assets/Backgrounds/background1.webp')" }}
//       >
//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/20 transition-colors z-20"
//         >
//           <ChevronLeft className="w-6 h-6 text-neutral" />
//         </button>

//         {/* Logo Area */}
//         <div className="absolute top-8 w-full flex flex-col items-center justify-center z-10">
//           <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm mb-2 p-2 shadow-lg transition-all duration-300">
//             <img
//               src="/assets/Logos/HeyColugoLogo.webp"
//               alt="HeyColugo Logo"
//               className="w-full h-full object-contain rounded-full drop-shadow-sm"
//             />
//           </div>
//           <h1 className="text-3xl font-serif text-primary tracking-wide mt-2">HeyColugo</h1>
//           <p className="text-sm text-neutral/70 mt-1">Study the HeyColugo Way</p>
//         </div>

//         {/* Animated Baby Seed Character */}
//         <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 z-10 animate-float">
//           <img
//             src="/assets/Caracters/ReadingSeed.webp"
//             alt="HeyColugo Mascot"
//             className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-xl transition-all duration-300"
//           />
//         </div>
//       </div>

//       {/* --- BOTTOM SECTION: Form Card --- */}
//       <div className="flex-1 bg-base-200 rounded-t-[2.5rem] -mt-12 z-20 px-8 pt-10 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] animate-slide-up flex flex-col items-center">

//         {/* Header */}
//         <div className="text-center mb-8 w-full">
//           <h2 className="text-2xl font-semibold text-neutral flex items-center justify-center gap-2">
//             Welcome to HeyColugo <Leaf className="w-5 h-5 text-secondary" />
//           </h2>
//           <p className="text-sm text-neutral/60 mt-2">Your calm companion for consistent growth.</p>
//         </div>

//         {/* Dynamic Error Message Display */}
//         {error && (
//           <div className="w-full max-w-md p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-200 text-center font-medium">
//             {error}
//           </div>
//         )}

//         {/* Form Inputs */}
//         <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">

//           {/* Full Name */}
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//               <User className="h-5 w-5 text-neutral/40" />
//             </div>
//             <input
//               type="text"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//               placeholder="Full Name"
//               className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
//             />
//           </div>

//           {/* Email ID */}
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//               <Mail className="h-5 w-5 text-neutral/40" />
//             </div>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               placeholder="Email ID"
//               className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
//             />
//           </div>

//           {/* Password Field */}
//           {/* <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//               <Lock className="h-5 w-5 text-neutral/40" />
//             </div>
//             <input 
//               type="password" 
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               placeholder="Password" 
//               className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
//             />
//           </div> */}

//           <div className="space-y-3">
//             {/* Password Input Wrapper */}
//             <div className="relative">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <Lock className="h-5 w-5 text-neutral/40" />
//               </div>

//               <input
//                 // Toggle between password and text dynamically
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//                 placeholder="Password"
//                 // Added pr-12 here so the text doesn't hide behind the eye icon
//                 className="w-full pl-11 pr-12 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
//               />

//               {/* Show/Hide Toggle Button */}
//               <button
//                 type="button" // CRITICAL: Prevents this button from submitting the form!
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral/50 hover:text-neutral/80 transition-colors"
//               >
//                 {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//               </button>
//             </div>

//             {/* Real-time Validation Checklist */}
//             {/* Only show this block if they have started typing a password */}
//             {/* Real-time Validation Checklist */}
//             {formData.password && (
//               <div className="mt-2 p-1">
//                 {isPasswordValid ? (
//                   // SHOW THIS WHEN PERFECT: A clean, single success message
//                   <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 animate-in fade-in slide-in-from-top-1">
//                     <Check className="w-4 h-4" />
//                     <span>Strong password ready!</span>
//                   </div>
//                 ) : (
//                   // SHOW THIS WHILE TYPING: The 4-grid checklist
//                   <div className="grid grid-cols-2 gap-2 text-xs">
//                     <div className={`flex items-center gap-1.5 transition-colors ${validations.length ? 'text-emerald-600' : 'text-neutral/50'}`}>
//                       {validations.length ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
//                       <span>8+ Characters</span>
//                     </div>
//                     <div className={`flex items-center gap-1.5 transition-colors ${validations.uppercase ? 'text-emerald-600' : 'text-neutral/50'}`}>
//                       {validations.uppercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
//                       <span>1 Uppercase</span>
//                     </div>
//                     <div className={`flex items-center gap-1.5 transition-colors ${validations.lowercase ? 'text-emerald-600' : 'text-neutral/50'}`}>
//                       {validations.lowercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
//                       <span>1 Lowercase</span>
//                     </div>
//                     <div className={`flex items-center gap-1.5 transition-colors ${validations.number ? 'text-emerald-600' : 'text-neutral/50'}`}>
//                       {validations.number ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
//                       <span>1 Number</span>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Reference Code */}
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//               <Gift className="h-5 w-5 text-neutral/40" />
//             </div>
//             <input
//               type="text"
//               name="referenceCode"
//               value={formData.referenceCode}
//               onChange={handleChange}
//               placeholder="Reference Code (if any)"
//               className="w-full pl-11 pr-20 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
//             />
//             <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-xs text-neutral/40">
//               Optional
//             </div>
//           </div>

//           {/* Form Submit Action Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full mt-6 bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss hover:scale-[1.02] transition-all duration-300 shadow-md disabled:opacity-50"
//           >
//             {loading ? 'Sending OTP...' : 'Continue'}
//           </button>

//           {/* Login Switch Redirect Section */}
//           <div className="mt-6 text-center text-sm text-neutral/80">
//             Already registered?{' '}
//             <button
//               type="button"
//               onClick={() => navigate('/login')}
//               className="font-bold text-primary hover:text-soft-moss transition-colors underline-offset-4 hover:underline"
//             >
//               Login now
//             </button>
//           </div>
//         </form>

//         {/* Social Login Divider */}
//         <div className="w-full max-w-md flex items-center my-8">
//           <div className="flex-grow border-t border-mist-green"></div>
//           <span className="px-4 text-xs text-neutral/40">or continue with</span>
//           <div className="flex-grow border-t border-mist-green"></div>
//         </div>

//         {/* Social Buttons */}
//         <div className="w-full max-w-md flex justify-between gap-4">
//           {/* Google */}
//           <button type="button" className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors">
//             <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
//               <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
//               <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
//               <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
//             </svg>
//             <span className="text-[10px] text-neutral/80 font-medium">Google</span>
//           </button>

//           {/* Facebook */}
//           <button type="button" className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors">
//             <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
//               <path d="M16.671 15.542l.532-3.469h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.514V5.006s-1.375-.235-2.686-.235c-2.74 0-4.533 1.662-4.533 4.669v2.633H7.078v3.469h3.047v8.385a12.09 12.09 0 003.75 0v-8.385h2.796z" fill="#ffffff" />
//             </svg>
//             <span className="text-[10px] text-neutral/80 font-medium">Facebook</span>
//           </button>

//           {/* Instagram */}
//           <button type="button" className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors">
//             <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <rect width="24" height="24" rx="5.33" fill="url(#ig-grad)" />
//               <path fillRule="evenodd" clipRule="evenodd" d="M12 7.73c-2.36 0-4.27 1.91-4.27 4.27S9.64 16.27 12 16.27 16.27 14.36 16.27 12 14.36 7.73 12 7.73zm0 7.01c-1.51 0-2.74-1.23-2.74-2.74S10.49 9.26 12 9.26s2.74 1.23 2.74 2.74-1.23 2.74-2.74 2.74zM16.53 7.47c0-.56.45-1.02 1.01-1.02.56 0 1.02.45 1.02 1.02s-.46 1.02-1.02 1.02c-.56 0-1.01-.46-1.01-1.02z" fill="#ffffff" />
//               <path fillRule="evenodd" clipRule="evenodd" d="M7.74 3.01C9.17 2.94 9.61 2.93 12 2.93s2.83.02 4.26.08c1.32.06 2.05.28 2.53.46.63.25 1.09.54 1.55 1.01.47.46.76.92 1.01 1.55.18.48.4 1.21.46 2.53.06 1.43.08 1.87.08 4.26 0 2.4-.02 2.83-.08 4.26-.06 1.32-.28 2.05-.46 2.53-.25.63-.54 1.09-1.01 1.55-.46.47-.92.76-1.55 1.01-.48.18-1.21.4-2.53.46-1.43.06-1.87.08-4.26.08s-2.83-.02-4.26-.08c-1.32-.06-2.05-.28-2.53-.46-.63-.25-1.09-.54-1.55-1.01-.47-.46-.76-.92-1.01-1.55-.18-.48-.4-1.21-.46-2.53-.06-1.43-.08-1.87-.08-4.26 0-2.4.02-2.83.08-4.26.06-1.32.28-2.05.46-2.53.25-.63.54-1.09 1.01-1.55.46-.47.92-.76 1.55-1.01.48-.18 1.21-.4 2.53-.46zM12 4.46c-2.36 0-2.65.01-3.58.05-1.12.05-1.72.23-2.12.38-.54.21-.92.46-1.3.84-.38.38-.63.76-.84 1.3-.15.4-.33 1-.38 2.12-.04.93-.05 1.22-.05 3.58s.01 2.65.05 3.58c.05 1.12.23 1.72.38 2.12.21.54.46.92.84 1.3.38.38.76.63 1.3.84.4.15 1 .33 2.12.38.93.04 1.22.05 3.58.05s2.65-.01 3.58-.05c1.12-.05 1.72-.23 2.12-.38.54-.21.92-.46 1.3-.84.38-.38.63-.76.84-1.3.15-.4.33-1 .38-2.12.04-.93.05-1.22.05-3.58s-.01-2.65-.05-3.58c-.05-1.12-.23-1.72-.38-2.12-.21-.54-.46-.92-.84-1.3-.38-.38-.76-.63-1.3-.84-.4-.15-1-.33-2.12-.38-.93-.04-1.22-.05-3.58-.05z" fill="#ffffff" />
//               <defs>
//                 <linearGradient id="ig-grad" x1="4.08" y1="21.5" x2="20.89" y2="4.1" gradientUnits="userSpaceOnUse">
//                   <stop stopColor="#FEE411" />
//                   <stop offset="0.05" stopColor="#FEDB16" />
//                   <stop offset="0.14" stopColor="#FEC125" />
//                   <stop offset="0.25" stopColor="#FE983D" />
//                   <stop offset="0.36" stopColor="#FE5F5E" />
//                   <stop offset="0.4" stopColor="#FE4A6D" />
//                   <stop offset="0.6" stopColor="#CB2770" />
//                   <stop offset="0.84" stopColor="#5B4FE9" />
//                   <stop offset="1" stopColor="#4A65EC" />
//                 </linearGradient>
//               </defs>
//             </svg>
//             <span className="text-[10px] text-neutral/80 font-medium">Instagram</span>
//           </button>

//           {/* Apple */}
//           <button type="button" className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors text-neutral">
//             <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path d="M16.5 10.97c-.02-3.13 2.56-4.66 2.68-4.73-1.46-2.13-3.71-2.42-4.52-2.46-1.92-.19-3.75 1.13-4.72 1.13-.98 0-2.48-1.1-4.07-1.07-2.07.03-3.98 1.2-5.04 3.05-2.15 3.73-.55 9.24 1.54 12.27 1.02 1.48 2.22 3.12 3.82 3.06 1.54-.06 2.13-1.01 4-1.01 1.86 0 2.39 1.01 3.98.98 1.63-.03 2.65-1.48 3.65-2.95 1.16-1.69 1.64-3.32 1.67-3.41-.03-.01-3.21-1.23-3.21-4.86zM13.62 3.26c.85-1.03 1.41-2.46 1.26-3.89-1.22.05-2.73.81-3.6 1.85-.7.88-1.36 2.34-1.18 3.74 1.36.1 2.67-.67 3.52-1.7z" fill="currentColor" />
//             </svg>
//             <span className="text-[10px] text-neutral/80 font-medium">Apple</span>
//           </button>
//         </div>

//         {/* Explore First Banner */}
//         <div
//           onClick={() => navigate('/explore')}
//           className="w-full max-w-md mt-8 p-4 border border-accent/30 rounded-2xl flex items-center justify-between hover:bg-accent/5 transition-colors group cursor-pointer"
//         >
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-accent/10 rounded-lg text-accent">
//               <Leaf className="w-5 h-5" />
//             </div>
//             <div>
//               <h3 className="text-sm font-semibold text-neutral">Explore HeyColugo First</h3>
//               <p className="text-xs text-neutral/60">Take a quick tour of the app</p>
//             </div>
//           </div>
//           <ArrowRight className="w-5 h-5 text-neutral/40 group-hover:text-primary transition-colors group-hover:translate-x-1" />
//         </div>

//         {/* Footer Terms */}
//         <p className="mt-auto pt-6 text-xs text-neutral/50 text-center">
//           By continuing, you agree to our <br />
//           <a href="#" className="underline hover:text-primary">Terms of Use</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>
//         </p>

//       </div>
//     </div>
//   );
// }







// new design start




import React, { useState } from 'react';
import { ChevronLeft, User, Mail, Gift, ArrowRight, Leaf, Lock, Eye, EyeOff, Check, X } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Register() {
  const navigate = useNavigate();

  // 1. Local state tracking for input fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    referenceCode: ''
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // 2. Real-time validation checks based on the user's input
  const password = formData.password || '';
  const validations = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };

  const isPasswordValid = Object.values(validations).every(Boolean);

  // 3. Handle input text updates dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 4. Submit data to Node.js backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🌟 SweetAlert for Validation Failure
    if (!isPasswordValid) {
      Swal.fire({
        title: 'Weak Password',
        text: 'Please ensure your password meets all the security requirements shown below.',
        icon: 'warning',
        confirmButtonColor: '#5B7B5B'
      });
      return; 
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // Success: Route to OTP verification page and pass the email down as route state
      navigate('/verify-otp', { state: { email: formData.email } });

    } catch (err) {
      // 🌟 SweetAlert for API Error
      Swal.fire({
        title: 'Registration Failed',
        text: err.message,
        icon: 'error',
        confirmButtonColor: '#5B7B5B'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative flex flex-col font-sans overflow-hidden">
      
      {/* 🌟 HIDE SCROLLBAR CSS 🌟 */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {/* --- TOP SECTION: Scenery & Character --- */}
      <div
        className="h-[35vh] sm:h-[45vh] w-full relative bg-cover bg-bottom shrink-0"
        style={{ backgroundImage: "url('/assets/Backgrounds/background1.webp')" }}
      >
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 p-2 bg-white/20 backdrop-blur-sm border border-white/40 rounded-full hover:bg-white/40 transition-colors z-20 shadow-sm"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-800" />
        </button>

      
        {/* Logo Area */}
        <div className="absolute top-8 w-full flex flex-col items-center justify-center z-10">
          <div className="w-28 h-28 sm:w-40 sm:h-40  rounded-full border-2 border-white flex items-center justify-center bg-white/80 backdrop-blur-md mb-2 p-1.5 shadow-lg transition-all duration-300">
            <img
              src="/assets/Logos/HeyColugoLogo.webp"
              alt="HeyColugo Logo"
              className="w-full h-full object-contain rounded-full drop-shadow-sm"
            />
          </div>
          {/* <h1 className="hidden md:block text-2xl sm:text-3xl font-serif text-neutral-900 font-bold tracking-tight mt-1 drop-shadow-md">HeyColugo</h1> */}
          {/* <p className="hidden md:block text-xs sm:text-sm text-neutral-800 font-medium mt-0.5 drop-shadow-md">Study the HeyColugo Way</p> */}
        </div>

        {/* Animated Baby Seed Character */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-10 z-30 animate-float pointer-events-none">
          <img
            src="/assets/Caracters/ReadingSeed.webp"
            alt="HeyColugo Mascot"
            className="w-20 sm:w-20 md:w-40 h-auto drop-shadow-2xl transition-all duration-300"
          />
        </div>
      </div>

      {/* --- BOTTOM SECTION: Form Card --- */}
      <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-t-[32px] sm:rounded-t-[40px] -mt-8 sm:-mt-10 z-20 px-6 sm:px-8 pt-8 sm:pt-10 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex flex-col items-center overflow-y-auto hide-scroll border-t border-white">

        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 w-full max-w-md">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 flex items-center justify-center gap-2 tracking-tight">
            Welcome to HeyColugo <Leaf className="w-5 h-5 text-[#7C9A7B]" />
          </h2>
          <p className="text-[11px] sm:text-xs text-neutral-500 mt-1.5 font-medium">Your calm companion for consistent growth.</p>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3.5 sm:space-y-4">

          {/* Full Name */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-neutral-400 group-focus-within:text-[#5B7B5B] transition-colors" />
            </div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Full Name"
              className="w-full pl-11 pr-4 py-3.5 sm:py-4 bg-neutral-50 border border-neutral-200 rounded-[16px] text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#5B7B5B] focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
            />
          </div>

          {/* Email ID */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-neutral-400 group-focus-within:text-[#5B7B5B] transition-colors" />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email ID"
              className="w-full pl-11 pr-4 py-3.5 sm:py-4 bg-neutral-50 border border-neutral-200 rounded-[16px] text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#5B7B5B] focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
            />
          </div>

          {/* Password Section */}
          <div className="space-y-2.5">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-neutral-400 group-focus-within:text-[#5B7B5B] transition-colors" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Password"
                className="w-full pl-11 pr-12 py-3.5 sm:py-4 bg-neutral-50 border border-neutral-200 rounded-[16px] text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#5B7B5B] focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-[#5B7B5B] transition-colors"
              >
                {showPassword ? <Eye className="h-4.5 w-4.5 sm:h-5 sm:w-5" /> : <EyeOff className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
              </button>
            </div>

            {/* Real-time Validation Checklist */}
            {/* {formData.password && (
              <div className="p-1 animate-in fade-in slide-in-from-top-1">
                {isPasswordValid ? (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl w-fit">
                    <Check className="w-4 h-4" />
                    <span>Strong password ready!</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 text-[10px] sm:text-xs">
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.length ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.length ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      <span>8+ Characters</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.uppercase ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.uppercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      <span>1 Uppercase</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.lowercase ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.lowercase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      <span>1 Lowercase</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.number ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.number ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      <span>1 Number</span>
                    </div>
                  </div>
                )}
              </div>
            )} */}


            {formData.password && (
              <div className="p-1 animate-in fade-in slide-in-from-top-1">
                {isPasswordValid ? (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl w-fit shadow-sm">
                    <Check className="w-4 h-4" />
                    <span>Strong password ready!</span>
                  </div>
                ) : (
                  /* 👇 Adjusted gap-y and col-span to keep it beautifully aligned on narrow mobile screens */
                  <div className="grid grid-cols-3 gap-x-1 gap-y-1 text-[9px] sm:text-xs">
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.length ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.length ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
                      <span>8+ Characters</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.uppercase ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.uppercase ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
                      <span>1 Uppercase</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.lowercase ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.lowercase ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
                      <span>1 Lowercase</span>
                    </div>
                    <div className={`flex items-center gap-1.5 transition-colors ${validations.number ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.number ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
                      <span>1 Number</span>
                    </div>
                    {/* 👇 Added Special Character Validation (Spans full width on very small screens, half on sm+) */}
                    <div className={`flex items-center gap-1.5 transition-colors col-span-2 sm:col-span-1 ${validations.special ? 'text-emerald-600 font-bold' : 'text-neutral-400 font-medium'}`}>
                      {validations.special ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
                      <span>1 Special Character</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Reference Code */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Gift className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-neutral-400 group-focus-within:text-[#5B7B5B] transition-colors" />
            </div>
            <input
              type="text"
              name="referenceCode"
              value={formData.referenceCode}
              onChange={handleChange}
              placeholder="Reference Code"
              className="w-full pl-11 pr-20 py-3.5 sm:py-4 bg-neutral-50 border border-neutral-200 rounded-[16px] text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#5B7B5B] focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-[10px] sm:text-xs text-neutral-400 font-medium uppercase tracking-wider">
              Optional
            </div>
          </div>

          {/* Form Submit Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 sm:mt-6 bg-[#5B7B5B] text-white py-3.5 sm:py-4 rounded-[16px] text-sm sm:text-base font-bold hover:bg-[#4A644A] hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {loading ? <span className="animate-pulse">Sending OTP...</span> : 'Continue'}
          </button>

          {/* Login Switch Redirect Section */}
          <div className="mt-4 sm:mt-6 text-center text-[11px] sm:text-xs text-neutral-500 font-medium">
            Already registered?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="font-bold text-[#5B7B5B] hover:text-[#4A644A] transition-colors underline-offset-4 hover:underline"
            >
              Login now
            </button>
          </div>
        </form>

        {/* Social Login Divider */}
        {/* <div className="w-full max-w-md flex items-center my-6 sm:my-8 opacity-70">
          <div className="flex-grow border-t border-neutral-200"></div>
          <span className="px-3 sm:px-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-400">or continue with</span>
          <div className="flex-grow border-t border-neutral-200"></div>
        </div> */}

        {/* 🌟 Social Buttons (Mobile Grid Layout) 🌟 */}
        {/* <div className="w-full max-w-md grid grid-cols-4 gap-2 sm:gap-4">
          
     
          <button type="button" className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white border border-neutral-200 rounded-[16px] hover:border-[#5B7B5B]/30 hover:bg-neutral-50 hover:-translate-y-0.5 shadow-sm transition-all disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 mb-1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="text-[9px] sm:text-[10px] text-neutral-600 font-bold">Google</span>
          </button> */}

          {/* Facebook */}
          {/* <button type="button" className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white border border-neutral-200 rounded-[16px] hover:border-[#5B7B5B]/30 hover:bg-neutral-50 hover:-translate-y-0.5 shadow-sm transition-all disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 mb-1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
              <path d="M16.671 15.542l.532-3.469h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.514V5.006s-1.375-.235-2.686-.235c-2.74 0-4.533 1.662-4.533 4.669v2.633H7.078v3.469h3.047v8.385a12.09 12.09 0 003.75 0v-8.385h2.796z" fill="#ffffff" />
            </svg>
            <span className="text-[9px] sm:text-[10px] text-neutral-600 font-bold">Facebook</span>
          </button> */}

          {/* Instagram */}
          {/* <button type="button" className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white border border-neutral-200 rounded-[16px] hover:border-[#5B7B5B]/30 hover:bg-neutral-50 hover:-translate-y-0.5 shadow-sm transition-all disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 mb-1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="5.33" fill="url(#ig-grad)" />
              <path fillRule="evenodd" clipRule="evenodd" d="M12 7.73c-2.36 0-4.27 1.91-4.27 4.27S9.64 16.27 12 16.27 16.27 14.36 16.27 12 14.36 7.73 12 7.73zm0 7.01c-1.51 0-2.74-1.23-2.74-2.74S10.49 9.26 12 9.26s2.74 1.23 2.74 2.74-1.23 2.74-2.74 2.74zM16.53 7.47c0-.56.45-1.02 1.01-1.02.56 0 1.02.45 1.02 1.02s-.46 1.02-1.02 1.02c-.56 0-1.01-.46-1.01-1.02z" fill="#ffffff" />
              <path fillRule="evenodd" clipRule="evenodd" d="M7.74 3.01C9.17 2.94 9.61 2.93 12 2.93s2.83.02 4.26.08c1.32.06 2.05.28 2.53.46.63.25 1.09.54 1.55 1.01.47.46.76.92 1.01 1.55.18.48.4 1.21.46 2.53.06 1.43.08 1.87.08 4.26 0 2.4-.02 2.83-.08 4.26-.06 1.32-.28 2.05-.46 2.53-.25.63-.54 1.09-1.01 1.55-.46.47-.92.76-1.55 1.01-.48.18-1.21.4-2.53.46-1.43.06-1.87.08-4.26.08s-2.83-.02-4.26-.08c-1.32-.06-2.05-.28-2.53-.46-.63-.25-1.09-.54-1.55-1.01-.47-.46-.76-.92-1.01-1.55-.18-.48-.4-1.21-.46-2.53-.06-1.43-.08-1.87-.08-4.26 0-2.4.02-2.83.08-4.26.06-1.32.28-2.05.46-2.53.25-.63.54-1.09 1.01-1.55.46-.47.92-.76 1.55-1.01.48-.18 1.21-.4 2.53-.46zM12 4.46c-2.36 0-2.65.01-3.58.05-1.12.05-1.72.23-2.12.38-.54.21-.92.46-1.3.84-.38.38-.63.76-.84 1.3-.15.4-.33 1-.38 2.12-.04.93-.05 1.22-.05 3.58s.01 2.65.05 3.58c.05 1.12.23 1.72.38 2.12.21.54.46.92.84 1.3.38.38.76.63 1.3.84.4.15 1 .33 2.12.38.93.04 1.22.05 3.58.05s2.65-.01 3.58-.05c1.12-.05 1.72-.23 2.12-.38.54-.21.92-.46 1.3-.84.38-.38-.63-.76.84-1.3.15-.4.33-1 .38-2.12.04-.93.05-1.22.05-3.58s-.01-2.65-.05-3.58c-.05-1.12-.23-1.72-.38-2.12-.21-.54-.46-.92-.84-1.3-.38-.38-.76-.63-1.3-.84-.4-.15-1-.33-2.12-.38-.93-.04-1.22-.05-3.58-.05z" fill="#ffffff" />
              <defs>
                <linearGradient id="ig-grad" x1="4.08" y1="21.5" x2="20.89" y2="4.1" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FEE411" />
                  <stop offset="0.05" stopColor="#FEDB16" />
                  <stop offset="0.14" stopColor="#FEC125" />
                  <stop offset="0.25" stopColor="#FE983D" />
                  <stop offset="0.36" stopColor="#FE5F5E" />
                  <stop offset="0.4" stopColor="#FE4A6D" />
                  <stop offset="0.6" stopColor="#CB2770" />
                  <stop offset="0.84" stopColor="#5B4FE9" />
                  <stop offset="1" stopColor="#4A65EC" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-[9px] sm:text-[10px] text-neutral-600 font-bold">Instagram</span>
          </button> */}

          {/* Apple */}
          {/* <button type="button" className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-white border border-neutral-200 rounded-[16px] hover:border-[#5B7B5B]/30 hover:bg-neutral-50 hover:-translate-y-0.5 shadow-sm transition-all text-neutral-900 disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 mb-1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.5 10.97c-.02-3.13 2.56-4.66 2.68-4.73-1.46-2.13-3.71-2.42-4.52-2.46-1.92-.19-3.75 1.13-4.72 1.13-.98 0-2.48-1.1-4.07-1.07-2.07.03-3.98 1.2-5.04 3.05-2.15 3.73-.55 9.24 1.54 12.27 1.02 1.48 2.22 3.12 3.82 3.06 1.54-.06 2.13-1.01 4-1.01 1.86 0 2.39 1.01 3.98.98 1.63-.03 2.65-1.48 3.65-2.95 1.16-1.69 1.64-3.32 1.67-3.41-.03-.01-3.21-1.23-3.21-4.86zM13.62 3.26c.85-1.03 1.41-2.46 1.26-3.89-1.22.05-2.73.81-3.6 1.85-.7.88-1.36 2.34-1.18 3.74 1.36.1 2.67-.67 3.52-1.7z" fill="currentColor" />
            </svg>
            <span className="text-[9px] sm:text-[10px] text-neutral-600 font-bold">Apple</span>
          </button>

        </div> */}

        {/* Explore First Banner */}
        <Link to="/explore" className="w-full max-w-md mt-6 sm:mt-8 p-3.5 sm:p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-[20px] flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all group cursor-pointer shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-[12px] text-emerald-600 shadow-sm group-hover:scale-110 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight mb-0.5">Explore HeyColugo First</h3>
              <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">Take a quick tour of the app</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-emerald-600 transition-colors group-hover:translate-x-1" />
        </Link>

       {/* Footer Terms */}
        <p className="mt-8 text-[10px] sm:text-xs text-neutral-400 text-center font-medium leading-relaxed">
          By continuing, you agree to our <br className="sm:hidden" />
          <a onClick={() => { navigate('/TermsOfService'); }} className="underline hover:text-[#5B7B5B] transition-colors cursor-pointer">Terms of Use</a> and <a onClick={() => { navigate('/PrivacyPolicy');  }} className="underline hover:text-[#5B7B5B] transition-colors cursor-pointer">Privacy Policy</a>
        </p>

      </div>
    </div>
  );
}