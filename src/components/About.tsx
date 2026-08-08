'use client';

import React from 'react';
import Image from 'next/image';
import { Target, Compass, ShieldCheck, Zap, HeartPulse, Clock, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const facilities = [
    {
      icon: Clock,
      title: '6AM-10PM Biometric Access',
      desc: 'Train anytime on your terms with keyless facial & QR entry.',
    },
    {
      icon: Zap,
      title: 'Hammer Strength Equipment',
      desc: 'Top-tier plate-loaded machines engineered for biomechanical efficiency.',
    },
    {
      icon: HeartPulse,
      title: 'Recovery & Cryo Suite',
      desc: 'Infrared saunas, cold plunge tubs, and Theragun recovery lounges.',
    },
    {
      icon: ShieldCheck,
      title: 'Private Executive Lockers',
      desc: 'Spacious marble locker rooms with rainfall showers & luxury amenities.',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 relative bg-[#0B0910] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#49225B]/25 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Redefining Fitness Excellence</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            About <span className="text-gradient-purple">Absolute Fitness</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Founded with a singular vision: to build the ultimate sanctuary for serious athletes
            and fitness enthusiasts seeking unmatched quality, atmosphere, and performance.
          </p>
        </div>

        {/* Content Grid: Image + Mission/Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center mb-12 sm:mb-16">

          {/* Left: Gym Showcase Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[260px] xs:h-[320px] sm:h-[400px] lg:h-[450px] rounded-3xl overflow-hidden glass-card border border-white/15 shadow-2xl group">
              <Image
                src="/images/ab.png"
                alt="Absolute Fitness Gym Interior"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-transparent to-transparent opacity-70" />

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 glass-card border border-white/20 rounded-2xl">
                <span className="text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider block">
                  State of the Art Facility
                </span>
                <h4 className="text-sm sm:text-base lg:text-lg font-bold text-white font-heading mt-0.5">
                  10,000 Sq Ft of Pure Athletic Luxury
                </h4>
              </div>
            </div>
          </div>

          {/* Right: Mission & Vision Cards */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="glass-card-hover p-5 sm:p-6 rounded-2xl space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">Our Mission</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#E7DBEF]/80 leading-relaxed">
                To empower individuals to unlock their peak physical and mental potential through
                cutting-edge equipment, scientific training methodologies, and an uplifting community.
              </p>
            </div>

            <div className="glass-card-hover p-5 sm:p-6 rounded-2xl space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0">
                  <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">Our Vision</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#E7DBEF]/80 leading-relaxed">
                To stand as the world standard in luxury fitness clubs — fusing high-performance strength
                culture with AI-guided personalization and five-star hospitality.
              </p>
            </div>
          </div>

        </div>

        {/* Why Choose Us & Facilities Grid */}
        <div className="mt-12 sm:mt-20">
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-white text-center mb-8 sm:mb-10">
            Why Choose <span className="text-[#A56ABD]">Absolute Fitness</span>?
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div key={idx} className="glass-card-hover p-5 sm:p-6 rounded-2xl space-y-3 sm:space-y-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#49225B] flex items-center justify-center text-[#A56ABD] border border-[#A56ABD]/30 glow-purple-sm shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-heading">{fac.title}</h4>
                  <p className="text-xs text-[#E7DBEF]/70 leading-relaxed">{fac.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

