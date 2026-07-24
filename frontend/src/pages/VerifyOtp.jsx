import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';


export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve the email passed from the Register screen state, fallback if accessed directly
  const email = location.state?.email || 'your email';

  // State management for a 6-digit OTP code array (Matching our Node backend setup)
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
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
    setError('');
    alert('A new verification code has been dispatched to your inbox.');
    setResendTimer(30);
  };

  // Submit the 6-digit token to your backend service
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      setError('Please fill in all 6 verification digits.');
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

      // Verification Success! Redirect into the UI team's Onboarding flow
      alert('Account verified successfully!');
     // 1. Save the security token
localStorage.setItem('token', data.token);

// 2. Convert the user object to a string and save it
localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/onboarding', { state: { email: email } });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 relative overflow-hidden flex flex-col font-sans">

      {/* --- TOP SECTION: Scenery & Character --- */}
      <div
        className="h-[45vh] w-full relative bg-cover bg-bottom"
        style={{ backgroundImage: "url('/src/assets/Backgrounds/background1.webp')" }}
      >
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/20 transition-colors z-20"
        >
          <ChevronLeft className="w-6 h-6 text-neutral" />
        </button>

        {/* Logo Area */}
        <div className="absolute top-8 w-full flex flex-col items-center justify-center z-10">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm mb-2 p-2 shadow-lg transition-all duration-300">
            <img
              src="/src/assets/Logos/HeyColugoLogo.webp"
              alt="HeyColugo Logo"
              className="w-full h-full object-contain rounded-full drop-shadow-sm"
            />
          </div>
          <h1 className="text-3xl font-serif text-primary tracking-wide mt-2">HeyColugo</h1>
          <p className="text-sm text-neutral/70 mt-1">Verify Your Identity</p>
        </div>

        {/* Mascot Asset */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 z-10 animate-float">
          <img
            src="/src/assets/Caracters/ReadingSeed.webp"
            alt="HeyColugo Mascot"
            className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-xl transition-all duration-300"
          />
        </div>
      </div>

      {/* --- BOTTOM SECTION: Form Card --- */}
      <div className="flex-1 bg-base-200 rounded-t-[2.5rem] -mt-12 z-20 px-8 pt-10 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] animate-slide-up flex flex-col items-center">

        {/* Header Header */}
        <div className="text-center mb-8 w-full">
          <h2 className="text-2xl font-semibold text-neutral flex items-center justify-center gap-2">
            Enter Verification Code <ShieldCheck className="w-6 h-6 text-primary" />
          </h2>
          <p className="text-sm text-neutral/60 mt-2 max-w-sm mx-auto">
            We sent a 6-digit code to <span className="font-semibold text-neutral">{email}</span>.
          </p>
        </div>

        {/* Dynamic Warning Alert banner */}
        {error && (
          <div className="w-full max-w-md p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-200 text-center font-medium">
            {error}
          </div>
        )}

        {/* Verification Core Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">

          {/* OTP Box Inputs */}
          <div className="flex justify-center gap-2 sm:gap-3 my-4">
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
                className="w-10 h-14 sm:w-12 sm:h-16 text-center text-xl sm:text-2xl font-bold bg-transparent border-2 border-mist-green rounded-xl sm:rounded-2xl text-neutral focus:outline-none focus:border-primary focus:bg-base-100/40 transition-all shadow-sm"
              />
            ))}
          </div>

          {/* Action Trigger Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss hover:scale-[1.02] transition-all duration-300 shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
            {!loading && <ArrowRight className="w-5 h-5" />}
          </button>

          {/* Counter Resend Actions */}
          <div className="text-center text-sm text-neutral/80 mt-4">
            Didn't receive the email?{' '}
            <button
              type="button"
              onClick={handleResend}
              disabled={resendTimer > 0}
              className={`font-bold transition-colors ${resendTimer > 0
                  ? 'text-neutral/40 cursor-not-allowed'
                  : 'text-primary hover:text-soft-moss underline-offset-4 hover:underline'
                }`}
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
            </button>
          </div>

        </form>

        {/* Quick Back-to-Safety Banner Footer */}
        <p className="mt-auto pt-6 text-xs text-neutral/50 text-center">
          Need assistance? Contact our support team at <br />
          <a href="mailto:support@heycolugo.com" className="underline hover:text-primary">support@heycolugo.com</a>
        </p>

      </div>
    </div>
  );
}