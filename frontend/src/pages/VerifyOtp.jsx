// import React, { useState, useRef, useEffect } from 'react';
// import { ChevronLeft, ArrowRight, ShieldCheck } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';
// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';


// export default function VerifyOtp() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Retrieve the email passed from the Register screen state, fallback if accessed directly
//   const email = location.state?.email || 'your email';

//   // State management for a 6-digit OTP code array (Matching our Node backend setup)
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [resendTimer, setResendTimer] = useState(30);

//   // Focus management refs for the individual input fields
//   const inputRefs = useRef([]);

//   // Countdown timer logic for the "Resend OTP" link
//   useEffect(() => {
//     if (resendTimer > 0) {
//       const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [resendTimer]);

//   // Cleaned up change handler to allow editing and auto-advance
//   const handleInputChange = (index, value) => {
//     // Take only the last character if a user types over an existing digit
//     const singleDigit = value.slice(-1);

//     // Only allow numbers or empty values (for backspacing)
//     if (singleDigit !== '' && !/^\d+$/.test(singleDigit)) return;

//     const newOtp = [...otp];
//     newOtp[index] = singleDigit;
//     setOtp(newOtp);

//     // Auto-focus the next input field if a character was added
//     if (singleDigit !== '' && index < 5) {
//       inputRefs.current[index + 1].focus();
//     }
//   };

//   // Fixed keyboard listener to shift focus backward cleanly
//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace') {
//       if (otp[index] === '' && index > 0) {
//         // If current box is already empty, jump back and clear the previous one
//         const newOtp = [...otp];
//         newOtp[index - 1] = '';
//         setOtp(newOtp);
//         inputRefs.current[index - 1].focus();
//       } else {
//         // Clear the current box
//         const newOtp = [...otp];
//         newOtp[index] = '';
//         setOtp(newOtp);
//       }
//     }
//   };

//   // Resend OTP handler matching your backend auth structure
//   const handleResend = () => {
//     if (resendTimer > 0) return;
//     setError('');
//     alert('A new verification code has been dispatched to your inbox.');
//     setResendTimer(30);
//   };

//   // Submit the 6-digit token to your backend service
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     const otpCode = otp.join('');
//     if (otpCode.length < 6) {
//       setError('Please fill in all 6 verification digits.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
//                 method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: email,
//           otp: otpCode
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || 'Verification failed. Please check the code.');
//       }

//       // Verification Success! Redirect into the UI team's Onboarding flow
//       alert('Account verified successfully!');
//      // 1. Save the security token
// localStorage.setItem('token', data.token);

// // 2. Convert the user object to a string and save it
// localStorage.setItem('user', JSON.stringify(data.user));
//       navigate('/onboarding', { state: { email: email } });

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
//           <p className="text-sm text-neutral/70 mt-1">Verify Your Identity</p>
//         </div>

//         {/* Mascot Asset */}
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

//         {/* Header Header */}
//         <div className="text-center mb-8 w-full">
//           <h2 className="text-2xl font-semibold text-neutral flex items-center justify-center gap-2">
//             Enter Verification Code <ShieldCheck className="w-6 h-6 text-primary" />
//           </h2>
//           <p className="text-sm text-neutral/60 mt-2 max-w-sm mx-auto">
//             We sent a 6-digit code to <span className="font-semibold text-neutral">{email}</span>.
//           </p>
//         </div>

//         {/* Dynamic Warning Alert banner */}
//         {error && (
//           <div className="w-full max-w-md p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-200 text-center font-medium">
//             {error}
//           </div>
//         )}

//         {/* Verification Core Form */}
//         <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">

//           {/* OTP Box Inputs */}
//           <div className="flex justify-center gap-2 sm:gap-3 my-4">
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 type="text"
//                 inputMode="numeric"
//                 maxLength="1"
//                 value={digit}
//                 ref={(el) => (inputRefs.current[index] = el)}
//                 onChange={(e) => handleInputChange(index, e.target.value)}
//                 onKeyDown={(e) => handleKeyDown(index, e)}
//                 className="w-10 h-14 sm:w-12 sm:h-16 text-center text-xl sm:text-2xl font-bold bg-transparent border-2 border-mist-green rounded-xl sm:rounded-2xl text-neutral focus:outline-none focus:border-primary focus:bg-base-100/40 transition-all shadow-sm"
//               />
//             ))}
//           </div>

//           {/* Action Trigger Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss hover:scale-[1.02] transition-all duration-300 shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
//           >
//             {loading ? 'Verifying...' : 'Verify & Continue'}
//             {!loading && <ArrowRight className="w-5 h-5" />}
//           </button>

//           {/* Counter Resend Actions */}
//           <div className="text-center text-sm text-neutral/80 mt-4">
//             Didn't receive the email?{' '}
//             <button
//               type="button"
//               onClick={handleResend}
//               disabled={resendTimer > 0}
//               className={`font-bold transition-colors ${resendTimer > 0
//                   ? 'text-neutral/40 cursor-not-allowed'
//                   : 'text-primary hover:text-soft-moss underline-offset-4 hover:underline'
//                 }`}
//             >
//               {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
//             </button>
//           </div>

//         </form>

//         {/* Quick Back-to-Safety Banner Footer */}
//         <p className="mt-auto pt-6 text-xs text-neutral/50 text-center">
//           Need assistance? Contact our support team at <br />
//           <a href="mailto:support@heycolugo.com" className="underline hover:text-primary">support@heycolugo.com</a>
//         </p>

//       </div>
//     </div>
//   );
// }



// New design start




import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // 🌟 SWEETALERT INTEGRATION

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve the email passed from the Register screen state, fallback if accessed directly
  const email = location.state?.email || 'your email';

  // State management for a 6-digit OTP code array (Matching our Node backend setup)
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  // Focus management refs for the individual input fields
  const inputRefs = useRef([]);

  // Countdown timer logic for the "Resend OTP" link
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Cleaned up change handler to allow editing and auto-advance
  const handleInputChange = (index, value) => {
    // Take only the last character if a user types over an existing digit
    const singleDigit = value.slice(-1);

    // Only allow numbers or empty values (for backspacing)
    if (singleDigit !== '' && !/^\d+$/.test(singleDigit)) return;

    const newOtp = [...otp];
    newOtp[index] = singleDigit;
    setOtp(newOtp);

    // Auto-focus the next input field if a character was added
    if (singleDigit !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Fixed keyboard listener to shift focus backward cleanly
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        // If current box is already empty, jump back and clear the previous one
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1].focus();
      } else {
        // Clear the current box
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  // Resend OTP handler matching your backend auth structure
  const handleResend = () => {
    if (resendTimer > 0) return;
    
    // 🌟 SweetAlert instead of native alert
    Swal.fire({
      title: 'OTP Resent! ✉️',
      text: 'A new verification code has been dispatched to your inbox.',
      icon: 'success',
      confirmButtonColor: '#5B7B5B'
    });
    setResendTimer(30);
  };

  // Submit the 6-digit token to your backend service
  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      Swal.fire({
        title: 'Incomplete',
        text: 'Please fill in all 6 verification digits.',
        icon: 'warning',
        confirmButtonColor: '#5B7B5B'
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          otp: otpCode
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Verification failed. Please check the code.');
      }

      // 1. Save the security token
      localStorage.setItem('token', data.token);

      // 2. Convert the user object to a string and save it
      localStorage.setItem('user', JSON.stringify(data.user));

      // 🌟 SweetAlert for Success
      Swal.fire({
        title: 'Verified! 🎉',
        text: 'Account verified successfully!',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        // Verification Success! Redirect into the UI team's Onboarding flow
        navigate('/onboarding', { state: { email: email } });
      });

    } catch (err) {
      Swal.fire({
        title: 'Verification Error',
        text: err.message,
        icon: 'error',
        confirmButtonColor: '#5B7B5B'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative overflow-hidden flex flex-col font-sans">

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
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white flex items-center justify-center bg-white/80 backdrop-blur-md mb-2 p-1.5 shadow-lg transition-all duration-300">
            <img
              src="/assets/Logos/HeyColugoLogo.webp"
              alt="HeyColugo Logo"
              className="w-full h-full object-contain rounded-full drop-shadow-sm"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-neutral-900 font-bold tracking-tight mt-1 drop-shadow-md">HeyColugo</h1>
          <p className="text-xs sm:text-sm text-neutral-800 font-medium mt-0.5 drop-shadow-md">Verify Your Identity</p>
        </div>

        {/* Animated Baby Seed Character */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-10 z-30 animate-float pointer-events-none">
          <img
            src="/assets/Caracters/ReadingSeed.webp"
            alt="HeyColugo Mascot"
            className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-2xl transition-all duration-300"
          />
        </div>
      </div>

      {/* --- BOTTOM SECTION: Form Card --- */}
      <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-t-[32px] sm:rounded-t-[40px] -mt-8 sm:-mt-10 z-20 px-6 sm:px-8 pt-8 sm:pt-10 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex flex-col items-center overflow-y-auto hide-scroll border-t border-white">

        {/* Header */}
        <div className="text-center mb-8 w-full max-w-md">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-50 rounded-[16px] sm:rounded-[20px] flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-emerald-100 shadow-inner">
            <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#5B7B5B]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 flex items-center justify-center gap-2 tracking-tight">
            Enter Verification Code
          </h2>
          <p className="text-[11px] sm:text-xs text-neutral-500 mt-2 font-medium max-w-[280px] sm:max-w-sm mx-auto leading-relaxed">
            We sent a 6-digit code to <span className="font-bold text-neutral-800">{email}</span>.
          </p>
        </div>

        {/* Verification Core Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">

          {/* OTP Box Inputs */}
          <div className="flex justify-between sm:justify-center gap-1.5 sm:gap-3 my-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-11 h-14 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-bold bg-neutral-50 border-2 border-neutral-200 rounded-[12px] sm:rounded-[16px] text-neutral-900 focus:outline-none focus:border-[#5B7B5B] focus:bg-white focus:ring-4 focus:ring-[#5B7B5B]/10 transition-all shadow-sm"
              />
            ))}
          </div>

          {/* Action Trigger Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#5B7B5B] text-white py-3.5 sm:py-4 rounded-[16px] text-sm sm:text-base font-bold hover:bg-[#4A644A] hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-4"
          >
            {loading ? <span className="animate-pulse">Verifying...</span> : <>Verify & Continue <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" /></>}
          </button>

          {/* Counter Resend Actions */}
          <div className="text-center text-[11px] sm:text-xs text-neutral-500 font-medium mt-4">
            Didn't receive the email?{' '}
            <button
              type="button"
              onClick={handleResend}
              disabled={resendTimer > 0}
              className={`font-bold transition-colors ${resendTimer > 0
                  ? 'text-neutral-400 cursor-not-allowed'
                  : 'text-[#5B7B5B] hover:text-[#4A644A] underline-offset-4 hover:underline'
                }`}
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
            </button>
          </div>

        </form>

        {/* Quick Back-to-Safety Banner Footer */}
        <p className="mt-auto pt-10 pb-4 text-[10px] sm:text-xs text-neutral-400 text-center font-medium leading-relaxed">
          Need assistance? Contact our support team at <br className="sm:hidden" />
          <a href="mailto:support@heycolugo.com" className="underline hover:text-[#5B7B5B] transition-colors">support@heycolugo.com</a>
        </p>

      </div>
    </div>
  );
}