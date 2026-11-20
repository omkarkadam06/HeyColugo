import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  Mail, Bell, Users, Plus, LogOut,
  ChevronRight, Smartphone, Star, Edit3, CheckCircle2
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ParentProfile() {
  const navigate = useNavigate();
  const outletContext = useOutletContext() || {};
  const { activeChildId } = outletContext;

  const [loading, setLoading] = useState(true);
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [connectedChildren, setConnectedChildren] = useState([]);

  // Static Notification Toggles
  const [notifications, setNotifications] = useState({
    weeklyReport: true,
    instantAlerts: true,
    wellbeingUpdates: false
  });

  const handleToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 1. FETCH DYNAMIC PROFILE & LINKED CHILDREN
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/api/auth/parent-profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.ok) {
        const data = await res.json();
        setParentName(data.name || 'Parent');
        setEmail(data.email || '');
        setPhone(data.phone || 'Not added');
        setConnectedChildren(data.linkedChildren || []);
      }
    } catch (error) {
      console.error('Failed to load parent profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // 2. EDIT NAME & PHONE
  const handleEditProfile = async () => {
    const { value: formValues } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-1">Edit Profile</div>',
      html: `
        <div class="text-left px-1 mt-2 space-y-3">
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Full Name</label>
            <input type="text" id="edit-name" value="${parentName}" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] outline-none text-sm shadow-inner" />
          </div>
          <div>
            <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Phone Number</label>
            <input type="text" id="edit-phone" value="${phone === 'Not added' ? '' : phone}" placeholder="+91 98765 43210" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] outline-none text-sm shadow-inner" />
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Save Changes',
      cancelButtonText: 'Cancel',
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-2xl bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: () => {
        const name = document.getElementById('edit-name').value.trim();
        const phoneVal = document.getElementById('edit-phone').value.trim();
        if (!name) {
          Swal.showValidationMessage('Name cannot be empty.');
          return false;
        }
        return { name, phone: phoneVal };
      }
    });

    if (formValues) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/update-profile`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(formValues)
        });

        if (res.ok) {
          const data = await res.json();
          setParentName(data.user.name);
          setPhone(data.user.phone || 'Not added');
          localStorage.setItem('user', JSON.stringify(data.user));
          Swal.fire({
            title: 'Updated!',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            customClass: { popup: 'rounded-[24px]' }
          });
        } else {
          Swal.fire('Error', 'Could not update profile.', 'error');
        }
      } catch (err) {
        Swal.fire('Error', 'Connection failed.', 'error');
      }
    }
  };

  // 3. LINK ANOTHER CHILD (OTP Flow)
  const handleLinkChild = async () => {
    const { value: childEmail, isConfirmed } = await Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Connect New Child</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-4 leading-relaxed">Enter your child's HeyColugo registered email to sync their account.</p>
          <label class="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1.5 block">Child's Email</label>
          <input type="email" id="child-email" class="w-full p-3 rounded-[12px] border border-neutral-200 focus:border-[#5B7B5B] outline-none text-sm shadow-inner" placeholder="student@example.com" />
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Code',
      cancelButtonText: 'Cancel',
      showLoaderOnConfirm: true,
      buttonsStyling: false,
      customClass: {
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-2xl bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      preConfirm: async () => {
        const emailInput = document.getElementById('child-email').value.trim();
        if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
          Swal.showValidationMessage('Please enter a valid email address.');
          return false;
        }
        try {
          const response = await fetch(`${API_BASE_URL}/api/auth/request-child-link`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ childEmail: emailInput })
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message);
          return emailInput;
        } catch (error) {
          Swal.showValidationMessage(error.message || 'Failed to send OTP.');
          return false;
        }
      }
    });

    if (isConfirmed && childEmail) {
      showOtpPopup(childEmail);
    }
  };

  const showOtpPopup = (childEmail) => {
    let timerInterval;
    let timeLeft = 120;

    Swal.fire({
      title: '<div class="font-serif text-2xl text-neutral-800 tracking-tight mb-2">Verify Connection</div>',
      html: `
        <div class="text-left px-1">
          <p class="text-xs text-neutral-500 mb-5 leading-relaxed">Enter the 6-digit verification code sent to <b>${childEmail}</b>.</p>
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
        popup: 'rounded-[24px] p-6 border border-neutral-100 shadow-2xl bg-[#FDFBF7]',
        confirmButton: 'bg-neutral-900 text-white text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-[#5B7B5B] transition-colors w-full sm:w-auto shadow-sm',
        cancelButton: 'bg-white border border-neutral-200 text-neutral-600 text-xs font-bold px-6 py-3 rounded-[12px] hover:bg-neutral-50 transition-colors w-full sm:w-auto mt-3 sm:mt-0 sm:ml-3'
      },
      didOpen: () => {
        const timerDisplay = document.getElementById('timer-display');
        const resendBtn = document.getElementById('resend-btn');
        const otpInput = document.getElementById('otp-input');

        otpInput.addEventListener('input', function () {
          this.value = this.value.replace(/[^0-9]/g, '');
        });

        timerInterval = setInterval(() => {
          timeLeft--;
          const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
          const s = (timeLeft % 60).toString().padStart(2, '0');
          if (timerDisplay) timerDisplay.innerText = `${m}:${s}`;
          if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (timerDisplay) {
              timerDisplay.innerText = '00:00';
              timerDisplay.className = 'text-red-500 font-mono font-bold bg-red-50 px-2 py-1 rounded-md border border-red-200/50';
            }
            if (resendBtn) {
              resendBtn.disabled = false;
              resendBtn.className = 'text-[#5B7B5B] hover:text-neutral-900 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer';
              resendBtn.onclick = () => {
                Swal.close();
                handleLinkChild();
              };
            }
          }
        }, 1000);
      },
      willClose: () => clearInterval(timerInterval),
      preConfirm: async () => {
        const otp = document.getElementById('otp-input').value;
        if (otp.length !== 6) {
          Swal.showValidationMessage('Enter a valid 6-digit code.');
          return false;
        }
        try {
          const response = await fetch(`${API_BASE_URL}/api/auth/verify-child-link`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ childEmail, otp })
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message);
          return data.updatedUser;
        } catch (error) {
          Swal.showValidationMessage(error.message || 'Invalid OTP');
          return false;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.setItem('user', JSON.stringify(result.value));
        fetchProfile();
        Swal.fire({
          title: 'Connected! 🎉',
          text: 'Account has been successfully linked.',
          icon: 'success',
          confirmButtonColor: '#5B7B5B',
          customClass: { popup: 'rounded-[24px]' }
        });
      }
    });
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Sign Out?',
      text: 'Are you sure you want to log out of your parent account?',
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

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-[#5B7B5B] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
      `}} />

      <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6 relative z-10">

        {/* --- HEADER: PROFILE INFO --- */}
        <div className="animate-slide-up-fade glass-card rounded-[24px] p-5 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 relative overflow-hidden" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-50 to-[#FAF8F3] -z-10"></div>

          <div className="relative group shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-orange-200 to-rose-300 flex items-center justify-center text-white font-bold text-2xl sm:text-3xl shadow-md border-4 border-white uppercase">
              {(parentName || 'P').charAt(0)}
            </div>
            <button
              onClick={handleEditProfile}
              title="Edit Profile"
              className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-md border border-neutral-100 text-neutral-500 hover:text-[#5B7B5B] transition-colors"
            >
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
              <Star className="w-3.5 h-3.5 fill-emerald-600" /> Parent Account
            </span>
          </div>
        </div>

        {/* --- GRID LAYOUT --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

          {/* CONNECTED CHILDREN (Dynamic) */}
          <div className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" /> My Family
            </h3>

            <div className="space-y-3">
              {connectedChildren.length > 0 ? (
                connectedChildren.map((child) => {
                  const isActive = activeChildId ? String(child.id) === String(activeChildId) : false;
                  return (
                    <div key={child.id} className="flex items-center justify-between p-3 rounded-[16px] border border-neutral-100 bg-neutral-50 hover:bg-white transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-inner uppercase">
                          {(child.name || 'S').charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-900 group-hover:text-[#5B7B5B] transition-colors">{child.name}</p>
                          <p className="text-[10px] text-neutral-500 font-medium">{child.grade}</p>
                        </div>
                      </div>
                      {isActive ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <ChevronRight className="w-4 h-4 text-neutral-300" />}
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-neutral-400 italic text-center py-2">No children linked yet.</p>
              )}

              <button onClick={handleLinkChild} className="w-full flex items-center justify-center gap-2 p-3.5 border-2 border-dashed border-neutral-200 rounded-[16px] text-neutral-500 hover:text-[#5B7B5B] hover:border-[#5B7B5B] hover:bg-neutral-50 transition-all active:scale-[0.98]">
                <Plus className="w-4 h-4" />
                <span className="text-xs font-bold">Link Another Child</span>
              </button>
            </div>
          </div>

          {/* NOTIFICATION PREFERENCES (Static) */}
          <div className="animate-slide-up-fade glass-card rounded-[20px] sm:rounded-[24px] p-4 sm:p-6" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-500" /> Notifications
            </h3>

            <div className="space-y-4">
              {[
                { key: 'weeklyReport', title: 'Weekly Growth Report', desc: 'Receive a summary of academic progress every Sunday.' },
                { key: 'instantAlerts', title: 'Instant Test Alerts', desc: 'Get notified immediately when a test is completed.' },
                { key: 'wellbeingUpdates', title: 'Wellbeing Updates', desc: 'Alerts when stress levels appear consistently high.' }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-neutral-800">{item.title}</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">{item.desc}</p>
                  </div>
                  <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in shrink-0">
                    <input
                      type="checkbox"
                      id={`toggle-${item.key}`}
                      checked={notifications[item.key]}
                      onChange={() => handleToggle(item.key)}
                      className="absolute block w-5 h-5 rounded-full bg-white border-4 border-neutral-200 appearance-none cursor-pointer z-10 transition-all duration-300"
                      style={{ right: notifications[item.key] ? '0' : '20px' }}
                    />
                    <label
                      htmlFor={`toggle-${item.key}`}
                      className={`block overflow-hidden h-5 rounded-full cursor-pointer transition-colors duration-300 ${notifications[item.key] ? 'bg-[#5B7B5B]' : 'bg-neutral-200'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- LOGOUT BUTTON --- */}
        <div className="animate-slide-up-fade pt-2 pb-6" style={{ animationDelay: '0.4s' }}>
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