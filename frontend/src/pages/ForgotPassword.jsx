// import React, { useState } from 'react';
// import { Mail, Lock, Key, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
// import { useNavigate, Link } from 'react-router-dom';

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// export default function ForgotPassword() {
//   const navigate = useNavigate();

//   // --- STATE ---
//   const [step, setStep] = useState(1); // Step 1: Email, Step 2: OTP & New Password
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState('');
//   const [newPassword, setNewPassword] = useState('');
  
//   const [loading, setLoading] = useState(false);
//   const [notification, setNotification] = useState(null);

//   // --- HANDLERS ---
//   const showToast = (message, type = "success") => {
//     setNotification({ message, type });
//     setTimeout(() => setNotification(null), 4000);
//   };

//   // Step 1: Request OTP
//   const handleSendOtp = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setNotification(null);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         showToast("OTP sent! Please check your email.", "success");
//         setStep(2); // Move to the next screen
//       } else {
//         showToast(data.message || "Failed to send OTP.", "error");
//       }
//     } catch (error) {
//       showToast("Server error. Please try again later.", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Step 2: Verify OTP & Reset Password
//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setNotification(null);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, otp, newPassword })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         showToast("Password reset successful! Redirecting to login...", "success");
//         setTimeout(() => navigate('/login'), 2000);
//       } else {
//         showToast(data.message || "Invalid OTP.", "error");
//       }
//     } catch (error) {
//       showToast("Server error. Please try again later.", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] font-sans relative px-4">
//       {/* Ambient Background Glows */}
//       <div className="absolute top-1/4 left-1/4  h-80 bg-[#7C9A7B] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>

//       {/* Toast Notification */}
//       {notification && (
//         <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border animate-in fade-in slide-in-from-top-3 ${
//           notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
//         }`}>
//           {notification.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
//           <span className="text-sm font-bold">{notification.message}</span>
//         </div>
//       )}

//       {/* Main Glass Card */}
//       <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/60 shadow-2xl rounded-[32px] p-8 relative z-10">
        
//         <div className="text-center mb-8">
//           <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
//             <Lock className="w-6 h-6 text-[#5B7B5B]" />
//           </div>
//           <h2 className="text-2xl font-serif font-bold text-neutral-900 flex items-center justify-center gap-2">
//             Reset Password <Sparkles className="w-5 h-5 text-amber-500" />
//           </h2>
//           <p className="text-sm text-neutral-500 mt-2 font-medium">
//             {step === 1 ? "Enter your email to receive a secure OTP." : "Enter your OTP and set a new password."}
//           </p>
//         </div>

//         {/* STEP 1: ENTER EMAIL */}
//         {step === 1 && (
//           <form onSubmit={handleSendOtp} className="space-y-5 animate-in fade-in slide-in-from-bottom-4">
//             <div className="space-y-1.5">
//               <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Email Address</label>
//               <div className="relative">
//                 <input 
//                   type="email" 
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="hello@heycolugo.com"
//                   required
//                   className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors"
//                 />
//                 <Mail className="w-5 h-5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3.5 bg-neutral-900 hover:bg-[#5B7B5B] text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
//             >
//               {loading ? "Sending..." : "Send Reset OTP"} <ArrowRight className="w-4 h-4" />
//             </button>
//           </form>
//         )}

//         {/* STEP 2: ENTER OTP & NEW PASSWORD */}
//         {step === 2 && (
//           <form onSubmit={handleResetPassword} className="space-y-5 animate-in fade-in slide-in-from-right-4">
//             <div className="space-y-1.5">
//               <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">6-Digit OTP</label>
//               <div className="relative">
//                 <input 
//                   type="text" 
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                   placeholder="123456"
//                   required
//                   maxLength="6"
//                   className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-11 pr-4 py-3 text-sm font-medium tracking-widest text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors"
//                 />
//                 <Key className="w-5 h-5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               </div>
//             </div>

//             <div className="space-y-1.5">
//               <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">New Password</label>
//               <div className="relative">
//                 <input 
//                   type="password" 
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   placeholder="••••••••"
//                   required
//                   minLength="6"
//                   className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white transition-colors"
//                 />
//                 <Lock className="w-5 h-5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3.5 bg-[#5B7B5B] hover:bg-[#4a634a] text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
//             >
//               {loading ? "Updating..." : "Reset Password"} <CheckCircle2 className="w-4 h-4" />
//             </button>
//           </form>
//         )}

//         <div className="mt-8 text-center">
//           <Link to="/login" className="text-sm font-semibold text-neutral-500 hover:text-neutral-900 flex items-center justify-center gap-1.5 transition-colors">
//             <ArrowLeft className="w-4 h-4" /> Back to Login
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// }




// new desogn start



import React, { useState } from 'react';
import { Mail, Lock, Key, ArrowRight, ArrowLeft, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION

// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';


export default function ForgotPassword() {
  const navigate = useNavigate();

  // --- STATE ---
  const [step, setStep] = useState(1); // Step 1: Email, Step 2: OTP & New Password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 🌟 Added for better UX

  // --- HANDLERS ---

  // Step 1: Request OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (response.ok) {
        // 🌟 SweetAlert for Success
        Swal.fire({
          title: 'OTP Sent! ✉️',
          text: 'Please check your email for the secure OTP.',
          icon: 'success',
          confirmButtonColor: '#5B7B5B'
        });
        setStep(2); // Move to the next screen
      } else {
        Swal.fire('Error', data.message || "Failed to send OTP.", 'error');
      }
    } catch (error) {
      Swal.fire('Server Error', "Server error. Please try again later.", 'error');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP & Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword })
      });

      const data = await response.json();

      if (response.ok) {
        // 🌟 SweetAlert for Final Success
        Swal.fire({
          title: 'Success! 🎉',
          text: 'Password reset successful! Redirecting to login...',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        }).then(() => navigate('/login'));
      } else {
        Swal.fire('Error', data.message || "Invalid OTP.", 'error');
      }
    } catch (error) {
      Swal.fire('Server Error', "Server error. Please try again later.", 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7] font-sans relative p-4 sm:p-6 overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-[#7C9A7B] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>

      {/* Main Glass Card */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 relative z-10 animate-slide-up-fade">
        
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-50 rounded-[16px] sm:rounded-[20px] flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-emerald-100 shadow-inner">
            <Lock className="w-6 h-6 sm:w-7 sm:h-7 text-[#5B7B5B]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 flex items-center justify-center gap-2 tracking-tight">
            Reset Password <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 sm:mt-2 font-medium">
            {step === 1 ? "Enter your email to receive a secure OTP." : "Enter your OTP and set a new password."}
          </p>
        </div>

        {/* STEP 1: ENTER EMAIL */}
        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4 sm:space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-1.5">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-500 ml-1">Email Address</label>
              <div className="relative group">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@heycolugo.com"
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-[16px] pl-11 pr-4 py-3.5 sm:py-4 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
                />
                <Mail className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-[#5B7B5B] transition-colors" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 sm:py-4 mt-2 bg-neutral-900 hover:bg-[#5B7B5B] text-white font-bold rounded-[16px] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50"
            >
              {loading ? <span className="animate-pulse">Sending...</span> : <>Send Reset OTP <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" /></>}
            </button>
          </form>
        )}

        {/* STEP 2: ENTER OTP & NEW PASSWORD */}
        {step === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-4 sm:space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-1.5">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-500 ml-1">6-Digit OTP</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  required
                  maxLength="6"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-[16px] pl-11 pr-4 py-3.5 sm:py-4 text-sm font-bold tracking-widest text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
                />
                <Key className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-[#5B7B5B] transition-colors" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-500 ml-1">New Password</label>
              <div className="relative group">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength="6"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-[16px] pl-11 pr-12 py-3.5 sm:py-4 text-sm font-medium text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
                />
                <Lock className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-[#5B7B5B] transition-colors" />
                
                {/* Show/Hide Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-[#5B7B5B] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5 sm:w-5 sm:h-5" /> : <Eye className="w-4.5 h-4.5 sm:w-5 sm:h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 sm:py-4 mt-2 bg-[#5B7B5B] hover:bg-[#4a634a] text-white font-bold rounded-[16px] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm disabled:opacity-50"
            >
              {loading ? <span className="animate-pulse">Updating...</span> : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-neutral-100 text-center">
          <Link to="/login" className="text-xs sm:text-sm font-bold text-neutral-500 hover:text-[#5B7B5B] flex items-center justify-center gap-1.5 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}