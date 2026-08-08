'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAppStore, UserRole } from '@/store/useAppStore';
import { X, Dumbbell, UserCheck, Crown, ArrowRight, Lock, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, closeAuth, authMode, setAuthMode, selectedSignUpRole, setSignUpRole, setCurrentUser, addNotification } = useAppStore();
  
  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Member Registration State
  const [memberForm, setMemberForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Male',
    height: '178',
    weight: '75',
    goal: 'Muscle Building & Hypertrophy',
    password: '',
    confirmPassword: '',
  });

  // Trainer Registration State
  const [trainerForm, setTrainerForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialization: 'Hypertrophy & Strength',
    experience: '5 Years',
    certifications: 'NASM, CSCS',
    password: '',
  });

  // Owner Registration State
  const [ownerForm, setOwnerForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
  });

  if (!isAuthOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const role: UserRole = loginEmail.includes('owner') ? 'owner' : loginEmail.includes('trainer') ? 'trainer' : 'member';
    
    setCurrentUser({
      id: Date.now().toString(),
      name: loginEmail.split('@')[0] || 'Athlete User',
      email: loginEmail || 'user@absolutefitness.com',
      role: role,
      membershipPlan: 'Pro Athletic Pass',
    });

    confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    addNotification('Logged In Successfully', `Welcome back to Absolute Fitness (${role.toUpperCase()} View).`);
    closeAuth();
  };

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      id: Date.now().toString(),
      name: memberForm.fullName || 'New Member',
      email: memberForm.email,
      role: 'member',
      goal: memberForm.goal,
      membershipPlan: 'Pro Athletic Pass',
    });
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    addNotification('Welcome to Absolute Fitness!', 'Member account created successfully.');
    closeAuth();
  };

  const handleTrainerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      id: Date.now().toString(),
      name: trainerForm.fullName || 'Coach User',
      email: trainerForm.email,
      role: 'trainer',
      specialization: trainerForm.specialization,
    });
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    addNotification('Trainer Account Submitted', 'Application under review by Owner Concierge.');
    closeAuth();
  };

  const handleOwnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      id: Date.now().toString(),
      name: ownerForm.fullName || 'Gym Owner',
      email: ownerForm.email,
      role: 'owner',
    });
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    addNotification('Owner Access Granted', 'Logged in to Absolute Fitness Management Console.');
    closeAuth();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-lg overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#0B0910] border border-white/15 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(73,34,91,0.7)] my-auto max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={closeAuth}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
          aria-label="Close authentication modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
          
          {/* Left Side: Luxury Gym Motivational Background (Hidden on small mobile/tablet) */}
          <div className="md:col-span-5 relative p-6 sm:p-8 flex flex-col justify-between hidden md:flex border-r border-white/10">
            <Image
              src="/images/hero-athlete.jpg"
              alt="Absolute Fitness Gym Background"
              fill
              className="object-cover opacity-35"
              sizes="400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-[#0B0910]/60 to-transparent" />

            <div className="relative z-10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#A56ABD]/40 shrink-0">
                <Image src="/images/logo.jpg" alt="Logo" width={36} height={36} className="object-cover" />
              </div>
              <span className="font-heading font-extrabold text-base lg:text-lg text-white">
                ABSOLUTE <span className="text-[#A56ABD]">FITNESS</span>
              </span>
            </div>

            <div className="relative z-10 space-y-3">
              <span className="px-2.5 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-[#A56ABD] text-white tracking-widest inline-block">
                Cinematic Athletic Club
              </span>
              <h3 className="font-heading font-extrabold text-xl lg:text-2xl text-white leading-tight">
                &quot;The pain you feel today will be the strength you feel tomorrow.&quot;
              </h3>
              <p className="text-xs text-[#E7DBEF]/70">
                Join our elite community of dedicated athletes.
              </p>
            </div>
          </div>

          {/* Right Side: Auth Form */}
          <div className="md:col-span-7 p-5 sm:p-8 flex flex-col justify-between bg-[#0B0910]/95">
            
            {/* Mode Tabs (Login / Sign Up) */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`font-heading font-extrabold text-base sm:text-lg transition-all ${
                    authMode === 'login'
                      ? 'text-[#A56ABD] border-b-2 border-[#A56ABD] pb-1'
                      : 'text-[#E7DBEF]/50 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`font-heading font-extrabold text-base sm:text-lg transition-all ${
                    authMode === 'signup'
                      ? 'text-[#A56ABD] border-b-2 border-[#A56ABD] pb-1'
                      : 'text-[#E7DBEF]/50 hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>
            </div>

            {/* LOGIN FORM */}
            {authMode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5 sm:space-y-4 my-auto">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#E7DBEF]">Email or Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="member@absolutefitness.com (or trainer/owner)"
                      className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs text-white outline-none focus:border-[#A56ABD]"
                    />
                    <Mail className="w-4 h-4 text-[#A56ABD] absolute left-3.5 top-3 sm:top-3.5" />
                  </div>
                  <span className="text-[10px] text-[#E7DBEF]/50 block">
                    Tip: Type &apos;trainer&apos; or &apos;owner&apos; in email to test those views directly!
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#E7DBEF]">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs text-white outline-none focus:border-[#A56ABD]"
                    />
                    <Lock className="w-4 h-4 text-[#A56ABD] absolute left-3.5 top-3 sm:top-3.5" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#E7DBEF]/80 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-[#A56ABD] rounded"
                    />
                    <span className="text-[11px] sm:text-xs">Remember Me</span>
                  </label>
                  <button type="button" className="text-[#A56ABD] hover:underline font-semibold text-[11px] sm:text-xs">
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full gradient-purple-btn py-3 sm:py-3.5 text-xs font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2 mt-3"
                >
                  <span>Login to Absolute Fitness</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="relative text-center my-3 sm:my-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
                  <span className="relative bg-[#0B0910] px-3 text-[10px] uppercase font-bold text-[#E7DBEF]/50">OR</span>
                </div>

                <button
                  type="button"
                  onClick={handleLoginSubmit}
                  className="w-full py-2.5 sm:py-3 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                    <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z" />
                    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <p className="text-center text-xs text-[#E7DBEF]/60 pt-1">
                  Don&apos;t have an account?{' '}
                  <button type="button" onClick={() => setAuthMode('signup')} className="text-[#A56ABD] font-bold hover:underline">
                    Sign Up
                  </button>
                </p>
              </form>
            )}

            {/* SIGN UP FORM */}
            {authMode === 'signup' && (
              <div className="space-y-3.5 sm:space-y-4 my-auto">
                
                {/* Role Selector Cards */}
                <div className="space-y-1.5 sm:space-y-2">
                  <span className="text-xs font-bold text-[#E7DBEF]">Select Account Role</span>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setSignUpRole('member')}
                      className={`p-2 sm:p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1 ${
                        selectedSignUpRole === 'member'
                          ? 'bg-[#6E3482]/40 border-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.4)]'
                          : 'bg-white/5 border-white/10 text-[#E7DBEF]/60 hover:text-white'
                      }`}
                    >
                      <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-[#A56ABD]" />
                      <span className="text-[10px] sm:text-xs font-bold">Member</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSignUpRole('trainer')}
                      className={`p-2 sm:p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1 ${
                        selectedSignUpRole === 'trainer'
                          ? 'bg-[#6E3482]/40 border-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.4)]'
                          : 'bg-white/5 border-white/10 text-[#E7DBEF]/60 hover:text-white'
                      }`}
                    >
                      <UserCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#A56ABD]" />
                      <span className="text-[10px] sm:text-xs font-bold">Trainer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSignUpRole('owner')}
                      className={`p-2 sm:p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1 ${
                        selectedSignUpRole === 'owner'
                          ? 'bg-[#6E3482]/40 border-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.4)]'
                          : 'bg-white/5 border-white/10 text-[#E7DBEF]/60 hover:text-white'
                      }`}
                    >
                      <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-[#A56ABD]" />
                      <span className="text-[10px] sm:text-xs font-bold">Owner</span>
                    </button>
                  </div>
                </div>

                {/* ROLE FORM 1: MEMBER */}
                {selectedSignUpRole === 'member' && (
                  <form onSubmit={handleMemberSubmit} className="space-y-2.5 sm:space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={memberForm.fullName}
                        onChange={(e) => setMemberForm({ ...memberForm, fullName: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A56ABD]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={memberForm.email}
                        onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A56ABD]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="tel"
                        required
                        placeholder="Mobile Number"
                        value={memberForm.phone}
                        onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A56ABD]"
                      />
                      <input
                        type="date"
                        required
                        value={memberForm.dob}
                        onChange={(e) => setMemberForm({ ...memberForm, dob: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A56ABD]"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <select
                        value={memberForm.gender}
                        onChange={(e) => setMemberForm({ ...memberForm, gender: e.target.value })}
                        className="bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Height (cm)"
                        value={memberForm.height}
                        onChange={(e) => setMemberForm({ ...memberForm, height: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                      <input
                        type="number"
                        placeholder="Weight (kg)"
                        value={memberForm.weight}
                        onChange={(e) => setMemberForm({ ...memberForm, weight: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Primary Fitness Goal"
                      value={memberForm.goal}
                      onChange={(e) => setMemberForm({ ...memberForm, goal: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A56ABD]"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="password"
                        required
                        placeholder="Password"
                        value={memberForm.password}
                        onChange={(e) => setMemberForm({ ...memberForm, password: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                      <input
                        type="password"
                        required
                        placeholder="Confirm Password"
                        value={memberForm.confirmPassword}
                        onChange={(e) => setMemberForm({ ...memberForm, confirmPassword: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full gradient-purple-btn py-3 text-xs font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple"
                    >
                      Register Member Account
                    </button>
                  </form>
                )}

                {/* ROLE FORM 2: TRAINER */}
                {selectedSignUpRole === 'trainer' && (
                  <form onSubmit={handleTrainerSubmit} className="space-y-2.5 sm:space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={trainerForm.fullName}
                      onChange={(e) => setTrainerForm({ ...trainerForm, fullName: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="email"
                        required
                        placeholder="Email"
                        value={trainerForm.email}
                        onChange={(e) => setTrainerForm({ ...trainerForm, email: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={trainerForm.phone}
                        onChange={(e) => setTrainerForm({ ...trainerForm, phone: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Specialization (e.g. HIIT, Bodybuilding)"
                      value={trainerForm.specialization}
                      onChange={(e) => setTrainerForm({ ...trainerForm, specialization: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Experience (e.g. 5 Years)"
                        value={trainerForm.experience}
                        onChange={(e) => setTrainerForm({ ...trainerForm, experience: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Certifications (e.g. CSCS, NASM)"
                        value={trainerForm.certifications}
                        onChange={(e) => setTrainerForm({ ...trainerForm, certifications: e.target.value })}
                        className="bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <input
                      type="password"
                      required
                      placeholder="Password"
                      value={trainerForm.password}
                      onChange={(e) => setTrainerForm({ ...trainerForm, password: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />

                    <button
                      type="submit"
                      className="w-full gradient-purple-btn py-3 text-xs font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple"
                    >
                      Submit Trainer Application
                    </button>
                  </form>
                )}

                {/* ROLE FORM 3: OWNER */}
                {selectedSignUpRole === 'owner' && (
                  <form onSubmit={handleOwnerSubmit} className="space-y-2.5 sm:space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={ownerForm.fullName}
                      onChange={(e) => setOwnerForm({ ...ownerForm, fullName: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={ownerForm.email}
                      onChange={(e) => setOwnerForm({ ...ownerForm, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Phone"
                      value={ownerForm.mobile}
                      onChange={(e) => setOwnerForm({ ...ownerForm, mobile: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />
                    <input
                      type="password"
                      required
                      placeholder="Password"
                      value={ownerForm.password}
                      onChange={(e) => setOwnerForm({ ...ownerForm, password: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl p-2.5 text-xs text-white outline-none"
                    />

                    <button
                      type="submit"
                      className="w-full gradient-purple-btn py-3 text-xs font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple"
                    >
                      Register Gym Owner Access
                    </button>
                  </form>
                )}

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

