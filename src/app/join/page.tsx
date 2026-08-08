'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Membership } from '@/components/Membership';
import { Contact } from '@/components/Contact';
import { BookingModal } from '@/components/BookingModal';
import { Dumbbell, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function JoinPage() {
  return (
    <main className="min-h-screen bg-[#0B0910] text-[#E7DBEF] selection:bg-[#A56ABD] selection:text-white relative">
      {/* Global Navigation */}
      <Navbar />

      {/* Hero Header for Join Page */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-xs font-bold text-[#A56ABD] uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Membership Enrollment • New Ranip</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight max-w-4xl mx-auto mb-4">
          Join <span className="text-gradient-purple glow-text-purple">Absolute Fitness</span> Today
        </h1>

        <p className="text-xs sm:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto leading-relaxed mb-8">
          Choose your athletic plan, lock in special introductory pricing, and start your transformation with world-class equipment and AI-guided hypertrophy routines.
        </p>

        {/* Value Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto mb-8">
          <div className="glass-card p-3 sm:p-4 rounded-2xl flex items-center justify-center gap-2.5 border border-white/10">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-white">7-Day Money Back Guarantee</span>
          </div>
          <div className="glass-card p-3 sm:p-4 rounded-2xl flex items-center justify-center gap-2.5 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-[#A56ABD] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-white">Biometric Facial Access</span>
          </div>
          <div className="glass-card p-3 sm:p-4 rounded-2xl flex items-center justify-center gap-2.5 border border-white/10">
            <Dumbbell className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-white">Free Trainer Consultation</span>
          </div>
        </div>
      </section>

      {/* Plan Selection & Direct Contact/Registration Section */}
      <Membership />
      <Contact />

      {/* Modals */}
      <BookingModal />
    </main>
  );
}
