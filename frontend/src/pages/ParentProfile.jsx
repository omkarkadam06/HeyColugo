import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  User, Mail, Bell, Shield, Users, Plus, LogOut, Settings, 
  ChevronRight, Smartphone, BookHeart, UserPlus, Star, Edit3, CheckCircle2
} from 'lucide-react';

export default function ParentProfile() {
  const navigate = useNavigate();

  // Profile States
  const [parentName] = useState("Omkar Kadam");
  const [email] = useState("aaswacontact@gmail.com");
  const [phone] = useState("+91 98765 43210");
  
  // Dynamic Connected Children List
  const [connectedChildren, setConnectedChildren] = useState([
    { id: 1, name: 'Shivay', grade: '10th Grade', active: true }
  ]);

  // Preference States
  const [notifications, setNotifications] = useState({
    weeklyReport: true,
    instantAlerts: true,
    wellbeingUpdates: false
  });

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Sign Out?',
      text: "Are you sure you want to log out of your parent account?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#5B7B5B',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, sign out',
      customClass: { popup: 'rounded-[24px]' }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    });
  };

  const handleInviteCoParent = () => {
    Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight">Invite Co-Parent</div>',
      html: `
        <div class="text-left px-1 mt-2">
          <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Invite a partner or guardian to share access to Shivay's dashboard.</p>
          <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Co-Parent's Email</label>
          <input type="email" id="coparent-email" defaultValue="divyani@example.com" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="partner@example.com" />
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Invite',
      confirmButtonColor: '#5B7B5B',
      customClass: { popup: 'rounded-[24px]' },
      preConfirm: () => {
        const emailInput = document.getElementById('coparent-email').value.trim();
        if (!emailInput) Swal.showValidationMessage('Email is required');
        return emailInput;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Invite Sent!',
          text: `An invitation has been sent to ${result.value}.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        });
      }
    });
  };

  // 🌟 CHANGE PASSWORD FUNCTIONALITY
  const handleChangePassword = async () => {
    const { value: formValues } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-1">Change Password</div>',
      html: `
        <div class="text-left px-1 mt-2 space-y-3">
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Current Password</label>
            <input type="password" id="curr-pass" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="Enter current password" />
          </div>
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">New Password</label>
            <input type="password" id="new-pass" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="Create new password" />
          </div>
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Confirm New Password</label>
            <input type="password" id="conf-pass" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="Repeat new password" />
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Update Securely',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const curr = document.getElementById('curr-pass').value;
        const newVal = document.getElementById('new-pass').value;
        const conf = document.getElementById('conf-pass').value;

        if (!curr || !newVal || !conf) {
          Swal.showValidationMessage('All fields are required.');
          return false;
        }
        if (newVal.length < 6) {
          Swal.showValidationMessage('New password must be at least 6 characters.');
          return false;
        }
        if (newVal !== conf) {
          Swal.showValidationMessage('New passwords do not match.');
          return false;
        }
        return { curr, newVal };
      }
    });

    if (formValues) {
      Swal.fire({
        title: 'Updating...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      // Simulate API delay
      setTimeout(() => {
        Swal.fire({
          title: 'Password Updated!',
          text: 'Your account is secured with the new password.',
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        });
      }, 1200);
    }
  };

  // 🌟 LINK ANOTHER CHILD FLOW (Email -> OTP -> Add to State)
  const handleLinkChild = async () => {
    const { value: email, isConfirmed: emailConfirmed } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Connect New Child</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter your child's HeyColugo registered email to sync their account.</p>
          <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Child's Email</label>
          <input type="email" id="child-email" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] focus:ring-1 focus:ring-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="student@example.com" />
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Code',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const emailInput = document.getElementById('child-email').value.trim();
        if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
          Swal.showValidationMessage('Please enter a valid email address.');
          return false;
        }
        return emailInput;
      }
    });

    if (emailConfirmed && email) {
      Swal.fire({
        title: 'Sending Code...',
        text: `Routing secure OTP to ${email}`,
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      setTimeout(() => showOtpPopup(email), 1500);
    }
  };

  const showOtpPopup = (email) => {
    let timerInterval;
    let timeLeft = 120; // 2 mins

    Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Verify Connection</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-5 leading-relaxed">Enter the 6-digit verification code sent to <b>${email}</b>.</p>
          <input type="text" id="otp-input" maxlength="6" class="w-full text-center tracking-[0.75em] font-mono text-2xl p-4 rounded-[16px] border border-neutral-200 focus:border-[#5B7B5B] outline-none shadow-inner mb-4 bg-white" placeholder="••••••" />
          <div class="flex justify-between items-center text-xs font-medium px-1">
            <span id="timer-display" class="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">02:00</span>
            <button id="resend-btn" disabled class="text-neutral-400 cursor-not-allowed font-bold uppercase tracking-wider text-[10px]">Resend Code</button>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Verify & Link',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      allowOutsideClick: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)] bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      didOpen: () => {
        const timerDisplay = document.getElementById('timer-display');
        const resendBtn = document.getElementById('resend-btn');
        const otpInput = document.getElementById('otp-input');

        otpInput.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, ''); });

        timerInterval = setInterval(() => {
          timeLeft--;
          const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
          const s = (timeLeft % 60).toString().padStart(2, '0');
          if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;
          if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (timerDisplay) { timerDisplay.innerText = "00:00"; timerDisplay.className = "text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50"; }
            if (resendBtn) {
              resendBtn.disabled = false;
              resendBtn.className = "text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer";
              resendBtn.onclick = () => { Swal.close(); showOtpPopup(email); };
            }
          }
        }, 1000);
      },
      willClose: () => clearInterval(timerInterval),
      preConfirm: () => {
        const otp = document.getElementById('otp-input').value;
        if (otp.length !== 6) { Swal.showValidationMessage('Enter a valid 6-digit code.'); return false; }
        return otp;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const extractedName = email.split('@')[0].split(/[._]/)[0];
        const formattedName = extractedName.charAt(0).toUpperCase() + extractedName.slice(1);
        
        setConnectedChildren(prev => [
          ...prev, 
          { id: Date.now(), name: formattedName, grade: 'Linked Account', active: false }
        ]);

        Swal.fire({
          title: 'Connected! 🎉',
          text: `${formattedName}'s account has been successfully linked.`,
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        });
      }
    });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-24 pt-4 md:pt-6 relative font-sans hide-scroll">
      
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
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        /* Custom Toggle Switch */
        .toggle-checkbox:checked { right: 0; border-color: #5B7B5B; }
        .toggle-checkbox:checked + .toggle-label { background-color: #5B7B5B; }
      `}} />

      <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6 relative z-10">

        {/* --- HEADER: PROFILE INFO --- */}
        <div className="animate-slide-up-fade glass-card rounded-[24px] p-5 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-50 to-[#FAF8F3] -z-10"></div>
          
          <div className="relative group shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-orange-200 to-rose-300 flex items-center justify-center text-white font-bold text-2xl sm:text-3xl shadow-md border-4 border-white">
              {parentName.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-md border border-neutral-100 text-neutral-500 hover:text-[#5B7B5B] transition-colors">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-center sm:text-left flex-1">
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 tracking-tight mb-1">{parentName}</h1>
            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 text-xs sm:text-sm text-neutral-500 font-medium mb-3">
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {email}</span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span className="flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5" /> {phone}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-emerald-100/50">
              <Star className="w-3.5 h-3.5 fill-emerald-600" /> Premium Parent
            </span>
          </div>
        </div>

        {/* --- GRID LAYOUT FOR MOBILE COMPACTNESS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

          {/* CONNECTED CHILDREN */}
          <div className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" /> My Family
            </h3>
            
            <div className="space-y-3">
              
              {/* Dynamic Child Mapping */}
              {connectedChildren.map((child) => (
                <div key={child.id} className="flex items-center justify-between p-3 rounded-[16px] border border-neutral-100 bg-neutral-50 hover:bg-white transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                      {child.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900 group-hover:text-[#5B7B5B] transition-colors">{child.name}</p>
                      <p className="text-[10px] text-neutral-500 font-medium">{child.grade}</p>
                    </div>
                  </div>
                  {child.active ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-[#5B7B5B] transition-colors" />}
                </div>
              ))}

              <button onClick={handleLinkChild} className="w-full flex items-center justify-center gap-2 p-3.5 border-2 border-dashed border-neutral-200 rounded-[16px] text-neutral-500 hover:text-[#5B7B5B] hover:border-[#5B7B5B] hover:bg-neutral-50 transition-all active:scale-[0.98]">
                <Plus className="w-4 h-4" />
                <span className="text-xs font-bold">Link Another Child</span>
              </button>

              {/* <button onClick={handleInviteCoParent} className="w-full flex items-center justify-between p-3 rounded-[16px] bg-orange-50/50 hover:bg-orange-50 border border-orange-100/50 transition-colors active:scale-[0.98]">
                <div className="flex items-center gap-2 text-orange-600">
                  <UserPlus className="w-4 h-4" />
                  <span className="text-xs font-bold">Invite Co-Parent</span>
                </div>
                <ChevronRight className="w-4 h-4 text-orange-300" />
              </button> */}
            </div>
          </div>

          {/* NOTIFICATION PREFERENCES */}
          <div className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-500" /> Notifications
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-neutral-800">Weekly Growth Report</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Receive a summary of academic progress every Sunday.</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle1" checked={notifications.weeklyReport} onChange={() => handleToggle('weeklyReport')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-neutral-200 appearance-none cursor-pointer z-10 transition-transform duration-300 ease-in-out" style={{ right: notifications.weeklyReport ? '0' : '20px' }} />
                  <label htmlFor="toggle1" className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer transition-colors duration-300 ease-in-out ${notifications.weeklyReport ? 'bg-[#5B7B5B]' : 'bg-neutral-200'}`}></label>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-neutral-800">Instant Test Alerts</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Get notified immediately when a test is completed.</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle2" checked={notifications.instantAlerts} onChange={() => handleToggle('instantAlerts')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-neutral-200 appearance-none cursor-pointer z-10 transition-transform duration-300 ease-in-out" style={{ right: notifications.instantAlerts ? '0' : '20px' }} />
                  <label htmlFor="toggle2" className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer transition-colors duration-300 ease-in-out ${notifications.instantAlerts ? 'bg-[#5B7B5B]' : 'bg-neutral-200'}`}></label>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-neutral-800">Wellbeing Updates</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Alerts when stress levels appear consistently high.</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle3" checked={notifications.wellbeingUpdates} onChange={() => handleToggle('wellbeingUpdates')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-neutral-200 appearance-none cursor-pointer z-10 transition-transform duration-300 ease-in-out" style={{ right: notifications.wellbeingUpdates ? '0' : '20px' }} />
                  <label htmlFor="toggle3" className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer transition-colors duration-300 ease-in-out ${notifications.wellbeingUpdates ? 'bg-[#5B7B5B]' : 'bg-neutral-200'}`}></label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- ACCOUNT & SECURITY --- */}
        <div className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6" style={{ animationDelay: '0.4s' }}>
          <h3 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-neutral-500" /> Account Settings
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <button onClick={handleChangePassword} className="flex items-center justify-between p-3.5 rounded-[16px] border border-neutral-100 bg-neutral-50 hover:bg-white hover:border-neutral-200 transition-colors group">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-neutral-400 group-hover:text-neutral-700" />
                <span className="text-xs font-bold text-neutral-700">Change Password</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </button>

            <button className="flex items-center justify-between p-3.5 rounded-[16px] border border-neutral-100 bg-neutral-50 hover:bg-white hover:border-neutral-200 transition-colors group">
              <div className="flex items-center gap-3">
                <BookHeart className="w-4 h-4 text-neutral-400 group-hover:text-neutral-700" />
                <span className="text-xs font-bold text-neutral-700">Platform Guidelines</span>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-300" />
            </button>
          </div>
        </div>

        {/* --- LOGOUT BUTTON --- */}
        <div className="animate-slide-up-fade pt-2 pb-6" style={{ animationDelay: '0.5s' }}>
          <button 
            onClick={handleLogout}
            className="w-full sm:w-auto mx-auto flex items-center justify-center gap-2 px-6 py-4 bg-red-50 text-red-600 rounded-[16px] text-sm font-bold border border-red-100 hover:bg-red-100 hover:border-red-200 transition-all active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4" />
            Sign Out Securely
          </button>
        </div>

      </div>
    </div>
  );
}