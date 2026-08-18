import React, { useState, useEffect } from 'react'; // 👈 1. Updated to include useState
import { ChevronLeft, Mail, Lock, ArrowRight, Leaf, PlayCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
// import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';
// ✅ ADD THIS INSTEAD:
import fbLoginModule from 'react-facebook-login/dist/facebook-login-render-props';
const FacebookLogin = fbLoginModule.default || fbLoginModule;
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import AppleSignin from 'react-apple-signin-auth';

export default function Login() {
  const navigate = useNavigate();

  // 👈 2. ADDED: States for storing form data, backend error strings, and submission spin flags
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 👈 3. ADDED: Event handler to mirror user typing directly into our React state strings
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 👈 4. UPDATED: Dynamic form handler checking onboarding status
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Success: Save active authentication session variables to keep user logged in
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // 👇 DYNAMIC ROUTING CHECK 👇
      if (data.hasOnboarded) {
        // Already planted a seed! Take them straight to the main app dashboard space
        navigate('/dashboard', { replace: true });
      } else {
        // Brand new profile! Route to the 10-step questionnaire screen setup layout
        navigate('/onboarding', { state: { email: formData.email } });
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };



  // 👈 2. UPDATED GOOGLE LOGIN TRIGGER FUNCTION HERE
  const handleGoogleLoginSuccess = useGoogleLogin({
    flow: 'auth-code', // Secure production-ready approach
    onSuccess: async (codeResponse) => {
      setLoading(true);
      setError('');
      try {
        // Send the authorization code to our backend server to complete verification
        const response = await fetch(`${API_BASE_URL}/api/auth/google-login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code: codeResponse.code }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Google Auth failed');
        }

        // Save session data exactly like standard login
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // 👇 DYNAMIC ROUTING CHECK 👇
        if (data.hasOnboarded) {
          // Already planted a seed! Take them straight to the main app dashboard space
          navigate('/dashboard', { replace: true });
        } else {
   
          // Brand new profile! Route to the 10-step questionnaire screen setup layout
          navigate('/onboarding', { state: { email: data.user.email } });
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError('Google Login was cancelled or encountered an error.'),
  });

  // ... your existing Google handler ...


  // start insta
  // --- INSTAGRAM LOGIN LOGIC ---
  const INSTAGRAM_APP_ID = "YOUR_INSTAGRAM_APP_ID_HERE"; // ⚠️ Replace with real ID
  const REDIRECT_URI = "http://localhost:5173/login";

  // 1. Redirect user to Instagram's authorization page
  const handleInstagramClick = () => {
    const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_APP_ID}&redirect_uri=${REDIRECT_URI}&scope=user_profile,user_media&response_type=code`;
    window.location.href = authUrl;
  };

  // 2. Catch the code when Instagram redirects back to your login page
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    let code = urlParams.get('code');

    if (code) {
      // Instagram notoriously appends "#_" to the end of their codes. We must remove it!
      code = code.replace('#_', '');

      // Clean the URL so it doesn't try to log them in again if they refresh the page
      window.history.replaceState({}, document.title, "/login");

      // Send the code to your backend
      handleInstagramVerification(code);
    }
  }, []);

  // 3. Send the code to your Node.js backend
  const handleInstagramVerification = async (code) => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/instagram-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Instagram Auth failed');

      // Success! Save session data
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Dynamic Routing
      if (data.hasOnboarded) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/onboarding', { state: { email: data.user.email } });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // end insta


  // apple start
  // 👇 ADD APPLE HANDLER 👇
  const handleAppleResponse = async (response) => {
    // If user closes the popup or it fails
    if (response.error) {
      setError('Apple Login was cancelled or failed.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send the secure identity token to the backend
      const res = await fetch(`${API_BASE_URL}/api/auth/apple-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_token: response.authorization.id_token,
          // Apple ONLY sends the user's name on the very first login. We must catch it!
          user: response.user ? response.user : null
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Apple Auth failed');

      // Save session data
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Route dynamically
      if (data.hasOnboarded) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/onboarding', { state: { email: data.user.email } });
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // apple end

  // 👇 2. ADD FACEBOOK HANDLER 👇
  const handleFacebookResponse = async (response) => {
    // If the user closes the popup or an error occurs
    if (response.status === "unknown" || response.error) {
      setError('Facebook Login was cancelled or encountered an error.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send the access token to your backend to verify and log the user in
      const res = await fetch(`${API_BASE_URL}/api/auth/facebook-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accessToken: response.accessToken,
          userID: response.userID
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Facebook Auth failed');
      }

      // Save session data exactly like standard login
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Route dynamically based on onboarding status
      if (data.hasOnboarded) {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/onboarding', { state: { email: data.user.email } });
      }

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
        style={{ backgroundImage: "url('/assets/Backgrounds/background1.webp')" }}
      >
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)} // 👈 Updated to route backward historically
          className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/20 transition-colors z-20"
        >
          <ChevronLeft className="w-6 h-6 text-neutral" />
        </button>

        {/* Logo Area */}
        <div className="absolute top-8 w-full flex flex-col items-center justify-center z-10">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent flex items-center justify-center bg-base-100/80 backdrop-blur-sm mb-2 p-2 shadow-lg transition-all duration-300">
            <img
              src="/assets/Logos/HeyColugoLogo.webp"
              alt="HeyColugo Logo"
              className="w-full h-full object-contain rounded-full drop-shadow-sm"
            />
          </div>
          <h1 className="text-3xl font-serif text-primary tracking-wide mt-2">HeyColugo</h1>
          <p className="text-sm text-neutral/70 mt-1">Study the HeyColugo Way</p>
        </div>

        {/* Animated Baby Seed Character */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 z-10 animate-float">
          <img
            src="/assets/Caracters/ReadingSeed.webp"
            alt="HeyColugo Mascot"
            className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-xl transition-all duration-300"
          />
        </div>
      </div>

      {/* --- BOTTOM SECTION: Form Card --- */}
      <div className="flex-1 bg-base-200 rounded-t-[2.5rem] -mt-12 z-20 px-8 pt-10 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] animate-slide-up flex flex-col items-center">

        {/* Header */}
        <div className="text-center mb-8 w-full">
          <h2 className="text-2xl font-semibold text-neutral flex items-center justify-center gap-2">
            Welcome to HeyColugo <Leaf className="w-5 h-5 text-secondary" />
          </h2>
          <p className="text-sm text-neutral/60 mt-2">Your calm companion for consistent growth.</p>
        </div>

        {/* 👈 5. ADDED: Conditional Error Notice Alert component block */}
        {error && (
          <div className="w-full max-w-md p-3.5 mb-4 text-sm text-red-600 bg-red-50 rounded-2xl border border-red-200 text-center font-medium shadow-sm">
            {error}
          </div>
        )}

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4"> {/* 👈 6. Updated form tag to listen for submit */}

          {/* Email ID */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-neutral/40" />
            </div>
            <input
              type="email"
              name="email" // 👈 Added name
              value={formData.email} // 👈 Added value link
              onChange={handleChange} // 👈 Added handler hook
              required
              placeholder="Email ID"
              className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-neutral/40" />
            </div>
            <input
              type="password"
              name="password" // 👈 Added name
              value={formData.password} // 👈 Added value link
              onChange={handleChange} // 👈 Added handler hook
              required
              placeholder="Password"
              className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-mist-green rounded-2xl text-neutral placeholder:text-neutral/40 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit" // 👈 7. Converted type to submit so HTML intercepts enter key triggers cleanly
            disabled={loading} // 👈 Added safety lock
            className="w-full mt-6 bg-primary text-pale-cream py-4 rounded-2xl font-medium hover:bg-soft-moss hover:scale-[1.02] transition-all duration-300 shadow-md disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? 'Logging in...' : 'Login'} {/* 👈 Dynamic label text loading state */}
          </button>


          <div className="flex justify-end items-right  !m-0">
            {/* <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Password</label> */}
            {/* 👇 Add this link 👇 */}
            <Link to="/forgot-password" className="text-xs font-bold text-[#5B7B5B] hover:underline">
              Forgot Password?
            </Link>

          </div>


          {/* Registration Fallback Link */}
          <div className="mt-6 text-center text-sm text-neutral/80">
            Not registered?{' '}
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="font-bold text-primary hover:text-soft-moss transition-colors underline-offset-4 hover:underline"
            >
              Register now
            </button>
          </div>
        </form>

        {/* Social Login Divider */}
        <div className="w-full max-w-md flex items-center my-8">
          <div className="flex-grow border-t border-mist-green"></div>
          <span className="px-4 text-xs text-neutral/40">or continue with</span>
          <div className="flex-grow border-t border-mist-green"></div>
        </div>

        {/* Social Buttons */}
        <div className="w-full max-w-md flex justify-between gap-4">

          <button
            type="button"
            onClick={() => handleGoogleLoginSuccess()} // 👈 Triggers OAuth popup window
            disabled={loading}
            className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors disabled:opacity-50"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="text-[10px] text-neutral/80 font-medium">Google</span>
          </button>

          {/* Facebook */}
          {/* Facebook */}
          {/* 👇 3. WRAP YOUR BUTTON WITH THE FACEBOOK COMPONENT 👇 */}
          <FacebookLogin
            appId="1027474213210092" // ⚠️ Replace this with your actual Meta App ID!
            autoLoad={false}
            fields="name,email,picture"
            callback={handleFacebookResponse}
            render={renderProps => (
              <button
                type="button"
                onClick={renderProps.onClick} // Connects the click to Facebook's popup
                disabled={loading}
                className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors disabled:opacity-50"
              >
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
                  <path d="M16.671 15.542l.532-3.469h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.514V5.006s-1.375-.235-2.686-.235c-2.74 0-4.533 1.662-4.533 4.669v2.633H7.078v3.469h3.047v8.385a12.09 12.09 0 003.75 0v-8.385h2.796z" fill="#ffffff" />
                </svg>
                <span className="text-[10px] text-neutral/80 font-medium">Facebook</span>
              </button>
            )}
          />

          {/* Instagram */}
          <button type="button" onClick={handleInstagramClick} // 👈 1. Added click handler
            disabled={loading} className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors">
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <span className="text-[10px] text-neutral/80 font-medium">Instagram</span>
          </button>

          {/* Apple */}
          {/* Apple */}
          <AppleSignin
            authOptions={{
              clientId: 'com.heycolugo.app.serviceid', // ⚠️ Replace with your team's Apple Service ID
              scope: 'email name',
              redirectURI: 'https://your-ngrok-url.com/login', // ⚠️ MUST be HTTPS! Localhost will be rejected by Apple.
              state: 'state',
              nonce: 'nonce',
              usePopup: true,
            }}
            onSuccess={handleAppleResponse}
            onError={(error) => console.error(error)}
            render={(renderProps) => (
              <button
                type="button"
                onClick={renderProps.onClick} // Connects the click to the Apple popup
                disabled={loading}
                className="flex-1 py-3 flex flex-col items-center justify-center border border-mist-green rounded-2xl hover:bg-mist-green/30 transition-colors text-neutral disabled:opacity-50"
              >
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 10.97c-.02-3.13 2.56-4.66 2.68-4.73-1.46-2.13-3.71-2.42-4.52-2.46-1.92-.19-3.75 1.13-4.72 1.13-.98 0-2.48-1.1-4.07-1.07-2.07.03-3.98 1.2-5.04 3.05-2.15 3.73-.55 9.24 1.54 12.27 1.02 1.48 2.22 3.12 3.82 3.06 1.54-.06 2.13-1.01 4-1.01 1.86 0 2.39 1.01 3.98.98 1.63-.03 2.65-1.48 3.65-2.95 1.16-1.69 1.64-3.32 1.67-3.41-.03-.01-3.21-1.23-3.21-4.86zM13.62 3.26c.85-1.03 1.41-2.46 1.26-3.89-1.22.05-2.73.81-3.6 1.85-.7.88-1.36 2.34-1.18 3.74 1.36.1 2.67-.67 3.52-1.7z" fill="currentColor" />
                </svg>
                <span className="text-[10px] text-neutral/80 font-medium">Apple</span>
              </button>
            )}
          />

        </div>

        {/* Explore First Banner */}
        {/* <Link to="/explore" className="w-full max-w-md mt-8 p-4 border border-accent/30 rounded-2xl flex items-center justify-between hover:bg-accent/5 transition-colors group cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg text-accent">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral">Explore HeyColugo First</h3>
              <p className="text-xs text-neutral/60">Take a quick tour of the app</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-neutral/40 group-hover:text-primary transition-colors group-hover:translate-x-1" />
        </Link> */}
        <Link to="/explore" className="w-full max-w-md mt-8 p-4 border border-accent/30 rounded-2xl flex items-center justify-between hover:bg-accent/5 transition-colors group cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg text-accent">
              {/* 👇 1. Changed icon to represent a video */}
              <PlayCircle className="w-5 h-5 fill-accent/20" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral">Explore HeyColugo First</h3>
              {/* 👇 2. Updated text to match audit requirements */}
              <p className="text-xs text-neutral/60">Watch our video tour (User flow & features)</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-neutral/40 group-hover:text-primary transition-colors group-hover:translate-x-1" />
        </Link>

        {/* Footer Terms */}
        <p className="mt-auto pt-6 text-xs text-neutral/50 text-center">
          By continuing, you agree to our <br />
          <a href="#" className="underline hover:text-primary">Terms of Use</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>
        </p>

      </div>
    </div>
  );
}