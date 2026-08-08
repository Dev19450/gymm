'use client';

import React from 'react';
import Image from 'next/image';
import { Dumbbell, Sparkles, ChevronRight, Star, Users, Award, Shield } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-28 sm:pt-32 pb-12 sm:pb-16 flex items-center overflow-hidden bg-[#08070D]">

      {/* ─── SUBTLE LUXURY AMBIENT BACKGROUND GLOWS ──────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">

        {/* 1. Large, blurred purple glow around center-right (behind athlete image/card) */}
        <div
          className="absolute pointer-events-none filter blur-[80px] sm:blur-[110px] lg:blur-[130px] opacity-90 sm:opacity-95 animate-ambient-glow"
          style={{
            top: '45%',
            left: '68%',
            transform: 'translate(-50%, -50%)',
            width: 'clamp(380px, 58vw, 850px)',
            height: 'clamp(380px, 58vw, 850px)',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.18) 0%, rgba(110, 52, 130, 0.10) 40%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        {/* 2. Softer, subtle purple glow toward the left-center (behind hero heading) */}
        <div
          className="absolute pointer-events-none filter blur-[70px] sm:blur-[100px] lg:blur-[120px] opacity-80 sm:opacity-85 animate-ambient-glow-delayed"
          style={{
            top: '45%',
            left: '32%',
            transform: 'translate(-50%, -50%)',
            width: 'clamp(320px, 48vw, 700px)',
            height: 'clamp(320px, 48vw, 700px)',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, rgba(73, 34, 91, 0.05) 45%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        {/* 3. Subtle radial glow at the bottom-right */}
        <div
          className="absolute pointer-events-none filter blur-[90px] sm:blur-[130px] opacity-70"
          style={{
            bottom: '0%',
            right: '0%',
            width: 'clamp(300px, 42vw, 600px)',
            height: 'clamp(300px, 42vw, 600px)',
            background: 'radial-gradient(circle at 85% 85%, rgba(168, 85, 247, 0.10) 0%, rgba(73, 34, 91, 0.04) 50%, transparent 75%)',
            borderRadius: '50%',
          }}
        />

        {/* 4. Subtle dark-to-purple transition near the bottom/right edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 80% 90%, rgba(168, 85, 247, 0.04) 0%, transparent 60%), linear-gradient(to bottom, transparent 75%, #08070D 100%)',
          }}
        />

        {/* 5. Responsive Logo Watermark behind heading and center-right */}
        <div
          className="absolute pointer-events-none transition-all duration-500 ease-out"
          style={{
            top: '50%',
            left: 'clamp(36%, 46vw, 54%)',
            transform: 'translate(-50%, -50%)',
            width: 'clamp(480px, 72vw, 1150px)',
            height: 'clamp(480px, 72vw, 1150px)',
            maxWidth: '98vw',
            maxHeight: '98vh',
          }}
        >
          <div className="relative w-full h-full opacity-[0.06] sm:opacity-[0.08] lg:opacity-[0.09] filter drop-shadow-[0_0_40px_rgba(168,85,247,0.35)]">
            <Image
              src="/images/logo-watermark.png"
              alt=""
              fill
              priority
              className="object-contain object-center select-none pointer-events-none"
              sizes="(max-width: 640px) 480px, (max-width: 1024px) 780px, 1150px"
              draggable={false}
            />
          </div>
        </div>

      </div>
      {/* ─── END AMBIENT BACKGROUND GLOWS ─────────────────────────────────── */}

      {/* Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">

          {/* Left Side: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">

            {/* Top Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-[#A855F7]/30 backdrop-blur-md glow-purple-sm max-w-full">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A855F7] shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#E7DBEF] truncate">
                ABSOLUTE FITNESS • LUXURY ATHLETIC CLUB
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl xl:text-7xl tracking-tight text-white leading-[1.1]">
                Train Hard. <br />
                <span className="text-gradient-purple glow-text-purple">Stay Strong.</span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-[#E7DBEF]/80 max-w-xl font-normal leading-relaxed">
                Achieve your dream physique with expert trainers, personalized workout plans,
                AI-powered fitness guidance, and premium gym facilities.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <a
                href="#contact"
                className="w-full sm:w-auto gradient-purple-btn px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold text-white rounded-full glow-purple transition-all flex items-center justify-center gap-2 group"
              >
                <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:rotate-45 transition-transform" />
                <span>Join Today</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#programs"
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-full backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Programs</span>
              </a>
            </div>

            {/* Floating Glass Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4 sm:pt-6 border-t border-white/10">
              <div className="glass-card p-2.5 sm:p-3.5 text-center flex flex-col items-center justify-center">
                <div className="flex items-center gap-1 text-amber-400 font-bold text-base sm:text-lg font-heading">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                  <span>200+</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 font-medium">Active Members</span>
              </div>

              <div className="glass-card p-2.5 sm:p-3.5 text-center flex flex-col items-center justify-center">
                <div className="flex items-center gap-1 text-[#A855F7] font-bold text-base sm:text-lg font-heading">
                  <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>100+</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 font-medium">Elite Equipment</span>
              </div>

              <div className="glass-card p-2.5 sm:p-3.5 text-center flex flex-col items-center justify-center">
                <div className="flex items-center gap-1 text-purple-300 font-bold text-base sm:text-lg font-heading">
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>10+</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 font-medium">Pro Trainers</span>
              </div>

              <div className="glass-card p-2.5 sm:p-3.5 text-center flex flex-col items-center justify-center">
                <div className="flex items-center gap-1 text-[#E7DBEF] font-bold text-base sm:text-lg font-heading">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                  <span>Est. 2026</span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 font-medium">Flagship Club</span>
              </div>
            </div>

          </div>

          {/* Right Side: Muscular Athlete Illustration & Ambient Backdrop */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-4 lg:mt-0">

            {/* Ambient Purple Glow extending outward from behind the Athlete Card */}
            <div className="absolute -inset-6 sm:-inset-10 rounded-full bg-[#A855F7]/15 blur-[60px] sm:blur-[90px] pointer-events-none animate-ambient-glow-delayed" />

            {/* Outer Glowing Circle Ring */}
            <div className="absolute w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 rounded-full border border-[#A855F7]/30 bg-gradient-to-tr from-[#6E3482]/20 to-transparent blur-sm animate-pulse pointer-events-none" />

            {/* Card Frame for User Image */}
            <div className="relative w-full max-w-sm sm:max-w-md h-[360px] xs:h-[420px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden border border-white/15 glass-card shadow-[0_20px_50px_rgba(73,34,91,0.6)] group">
              <Image
                src="/images/hero1.png"
                alt="Absolute Fitness Bodybuilder"
                fill
                priority
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 450px"
              />

              {/* Dark Gradient Overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08070D] via-transparent to-transparent opacity-80" />

              {/* Floating Badge overlay on image */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 glass-card border border-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#6E3482] flex items-center justify-center text-white glow-purple-sm shrink-0">
                    <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-white font-heading truncate">Personalized Guidance</h4>
                    <p className="text-[10px] sm:text-[11px] text-[#E7DBEF]/80 truncate">AI + Master Trainers Synergy</p>
                  </div>
                </div>
                <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-extrabold uppercase rounded-full bg-[#A855F7] text-white shrink-0">
                  PRO
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
