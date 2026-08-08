'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { 
  LayoutDashboard, User, ShieldCheck, QrCode, Dumbbell, Utensils, Bot, 
  Camera, Calendar, Bell, Settings, LogOut, CheckCircle2, Flame, Clock, 
  Sparkles, ArrowUpRight, Plus, RefreshCw, Menu as MenuIcon, X 
} from 'lucide-react';

export const MemberDashboard: React.FC = () => {
  const { currentUser, logout, notifications } = useAppStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrCodeVal, setQrCodeVal] = useState('AF-MEM-2026-8891');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'membership', label: 'Membership', icon: ShieldCheck },
    { id: 'attendance', label: 'Attendance (QR)', icon: QrCode },
    { id: 'workout', label: 'Workout Plan', icon: Dumbbell },
    { id: 'diet', label: 'Diet Plan', icon: Utensils },
    { id: 'aicoach', label: 'AI Coach', icon: Bot },
    { id: 'progress', label: 'Progress Photos', icon: Camera },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0B0910] text-[#E7DBEF] pt-20 flex flex-col md:flex-row">
      
      {/* Desktop Sidebar Navigation (>= 768px) */}
      <aside className="hidden md:flex w-64 bg-[#08060c] border-r border-white/10 p-6 flex-col justify-between shrink-0 min-h-[calc(100vh-5rem)]">
        <div className="space-y-6">
          
          {/* User Profile Summary */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-full bg-[#6E3482] flex items-center justify-center text-white font-bold font-heading glow-purple-sm shrink-0">
              {currentUser?.name ? currentUser.name[0] : 'M'}
            </div>
            <div className="overflow-hidden min-w-0">
              <h4 className="text-sm font-bold text-white truncate">{currentUser?.name || 'Alex Member'}</h4>
              <span className="text-[10px] text-[#A56ABD] font-semibold block uppercase tracking-wider">
                Member Pass
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                      : 'text-[#E7DBEF]/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout Button */}
        <div className="pt-6 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout Account</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sticky Tab Pill Bar (< 768px) */}
      <div className="md:hidden bg-[#08060c] border-b border-white/10 px-4 py-3 sticky top-16 z-30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#6E3482] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {currentUser?.name ? currentUser.name[0] : 'M'}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{currentUser?.name || 'Alex Member'}</span>
              <span className="text-[9px] text-[#A56ABD] font-semibold uppercase">Active: {activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowQrModal(true)}
              className="gradient-purple-btn px-2.5 py-1 text-[11px] font-bold text-white rounded-full flex items-center gap-1 shrink-0"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>QR</span>
            </button>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Navigation Chips for Mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#A56ABD] text-white shadow-[0_0_10px_rgba(165,106,189,0.5)]'
                    : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Dashboard Workspace Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 overflow-y-auto">
        
        {/* Workspace Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6">
          <div>
            <span className="text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-widest block">
              Member Control Panel
            </span>
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white mt-0.5 sm:mt-1">
              Welcome back, <span className="text-gradient-purple">{currentUser?.name || 'Alex'}</span>! 💪
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowQrModal(true)}
              className="gradient-purple-btn px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-bold text-white rounded-full glow-purple flex items-center gap-2 shrink-0"
            >
              <QrCode className="w-4 h-4" />
              <span>QR Check-In</span>
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 sm:space-y-8">
            
            {/* Overview Stat Cards Grid (NO CHARTS AS REQUESTED) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              
              {/* Card 1: Membership Status */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Membership Tier</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">Pro Athletic Pass</h3>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 mt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Active • Auto-renews Sept 2026
                  </span>
                </div>
              </div>

              {/* Card 2: Today's Workout */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Today&apos;s Workout</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">Push Day A</h3>
                  <p className="text-xs text-[#E7DBEF]/80 mt-1">Heavy Incline Press + Lateral Raises (45 mins)</p>
                </div>
              </div>

              {/* Card 3: Today's Diet Target */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Today&apos;s Nutrition</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <Utensils className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-amber-400">2,800 kcal</h3>
                  <p className="text-xs text-[#E7DBEF]/80 mt-1">180g Protein Target • 3 Meals Left</p>
                </div>
              </div>

              {/* Card 4: Next Appointment */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Next Appointment</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">Coach Yash Kanojiya</h3>
                  <p className="text-xs text-[#A56ABD] font-semibold mt-1">Today @ 5:00 PM • 1-on-1 Session</p>
                </div>
              </div>

              {/* Card 5: Attendance Percentage */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Monthly Attendance</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <QrCode className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-400">92% Consistency</h3>
                  <p className="text-xs text-[#E7DBEF]/80 mt-1">22 workouts completed this month</p>
                </div>
              </div>

              {/* Card 6: Upcoming Events */}
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Club Events</span>
                  <div className="p-2 rounded-xl bg-[#6E3482]/30 text-[#A56ABD]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-white">Deadlift Competition</h3>
                  <p className="text-xs text-[#E7DBEF]/80 mt-1">Saturday @ 10:00 AM • Main Gym Floor</p>
                </div>
              </div>

            </div>

            {/* Quick Action Interactive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Today's Workout Quick View */}
              <div className="glass-card p-5 sm:p-6 rounded-3xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-[#A56ABD]" />
                    Active Workout Plan
                  </h3>
                  <button onClick={() => setActiveTab('workout')} className="text-xs text-[#A56ABD] font-bold hover:underline flex items-center gap-1">
                    View Full Split <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2.5 sm:space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center gap-2">
                    <div>
                      <span className="font-bold text-white block">Incline Barbell Bench Press</span>
                      <span className="text-[10px] text-[#E7DBEF]/60">4 Sets x 8 Reps • RPE 8.5</span>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px] shrink-0">Target 95kg</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center gap-2">
                    <div>
                      <span className="font-bold text-white block">Dumbbell Lateral Raise</span>
                      <span className="text-[10px] text-[#E7DBEF]/60">4 Sets x 15 Reps • Strict Form</span>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px] shrink-0">Target 18kg</span>
                  </div>
                </div>
              </div>

              {/* Today's Diet Plan Quick View */}
              <div className="glass-card p-5 sm:p-6 rounded-3xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white flex items-center gap-2">
                    <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-[#A56ABD]" />
                    Daily Meal Breakdown
                  </h3>
                  <button onClick={() => setActiveTab('diet')} className="text-xs text-[#A56ABD] font-bold hover:underline flex items-center gap-1">
                    Full Meal Plan <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2.5 sm:space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center gap-2">
                    <div>
                      <span className="font-bold text-white block">Meal 1: Protein Oats & Whey</span>
                      <span className="text-[10px] text-[#E7DBEF]/60">650 kcal • 45g Protein</span>
                    </div>
                    <span className="text-emerald-400 font-bold text-[11px] shrink-0">Completed</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center gap-2">
                    <div>
                      <span className="font-bold text-white block">Meal 2: Chicken & Sweet Potato</span>
                      <span className="text-[10px] text-[#E7DBEF]/60">750 kcal • 55g Protein</span>
                    </div>
                    <span className="text-amber-400 font-bold text-[11px] shrink-0">Pending 1:30 PM</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: ATTENDANCE & QR CHECK-IN */}
        {(activeTab === 'attendance' || showQrModal) && (
          <div className="glass-card p-5 sm:p-8 rounded-3xl border border-white/15 max-w-lg mx-auto text-center space-y-5 sm:space-y-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#6E3482]/30 text-[#A56ABD] flex items-center justify-center mx-auto border border-[#A56ABD]/40 glow-purple-sm">
              <QrCode className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">Biometric Door Check-In</h3>
              <p className="text-xs text-[#E7DBEF]/70 mt-1">Scan this digital pass at the turnstile for instant 24/7 entry.</p>
            </div>

            {/* Generated QR Box */}
            <div className="p-4 sm:p-6 bg-white rounded-3xl inline-block shadow-2xl border-4 border-[#A56ABD] max-w-full">
              <div className="w-40 h-40 sm:w-48 sm:h-48 bg-slate-900 rounded-2xl flex items-center justify-center p-3 text-white text-[10px] font-mono text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-cyan-500/20" />
                <span className="font-bold tracking-widest text-emerald-400 z-10 break-all">{qrCodeVal}</span>
              </div>
            </div>

            <p className="text-xs text-emerald-400 font-semibold flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Live Syncing • Valid for Today
            </p>

            {showQrModal && (
              <button
                onClick={() => setShowQrModal(false)}
                className="gradient-purple-btn px-6 py-2.5 text-xs font-bold text-white rounded-full glow-purple"
              >
                Close QR Window
              </button>
            )}
          </div>
        )}

        {/* TAB 3: WORKOUT PLAN */}
        {activeTab === 'workout' && (
          <div className="glass-card p-5 sm:p-8 rounded-3xl border border-white/15 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white flex items-center gap-2">
                <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-[#A56ABD]" />
                Assigned 4-Day Split Routine
              </h3>
              <span className="text-xs px-3 py-1 rounded-full bg-[#A56ABD] text-white font-bold">
                Coach Yash Kanojiya
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { day: 'Day 1: Chest & Triceps', ex: 'Incline Bench (4x8), Cable Flyes (3x12), Skullcrushers (4x10)' },
                { day: 'Day 2: Back & Biceps', ex: 'Lat Pulldowns (4x10), T-Bar Row (4x8), EZ-Bar Curls (3x12)' },
                { day: 'Day 3: Quads & Hamstrings', ex: 'Barbell Back Squat (4x6), Leg Press (4x12), Romanian Deadlifts (3x10)' },
                { day: 'Day 4: Shoulders & Abs', ex: 'Overhead Press (4x8), DB Lateral Raises (4x15), Hanging Leg Raises (4x15)' },
              ].map((split, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h4 className="font-heading font-bold text-sm sm:text-base text-[#A56ABD]">{split.day}</h4>
                  <p className="text-xs text-[#E7DBEF]/80">{split.ex}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="glass-card p-5 sm:p-8 rounded-3xl border border-white/15 space-y-4">
            <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white mb-4">Member Activity Alerts</h3>
            <div className="space-y-3">
              {notifications.map((n) => (
                <div key={n.id} className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap sm:flex-nowrap justify-between items-center gap-2 text-xs">
                  <div>
                    <h4 className="font-bold text-white">{n.title}</h4>
                    <p className="text-[#E7DBEF]/70">{n.message}</p>
                  </div>
                  <span className="text-[10px] text-[#A56ABD] font-mono shrink-0">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
