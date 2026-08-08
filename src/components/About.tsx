'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Target, Compass, ShieldCheck, Zap, HeartPulse, Clock, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export const About: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : offsetWidth * 0.85;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(0, index), facilities.length - 1));
  };

  const scrollPrev = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 280;
    scrollRef.current.scrollBy({ left: -step, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 280;
    scrollRef.current.scrollBy({ left: step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 280;
    scrollRef.current.scrollTo({ left: index * step, behavior: 'smooth' });
  };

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
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 sm:mb-10">
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-white text-center sm:text-left">
              Why Choose <span className="text-[#A56ABD]">Absolute Fitness</span>?
            </h3>

            {/* Mobile/Tablet Carousel Controls */}
            <div className="lg:hidden flex items-center gap-1.5">
              <button
                onClick={scrollPrev}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Previous Facility"
              >
                <ChevronLeft className="w-4 h-4 text-[#A56ABD]" />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Next Facility"
              >
                <ChevronRight className="w-4 h-4 text-[#A56ABD]" />
              </button>
            </div>
          </div>

          {/* 4 Facility Cards: Responsive Carousel on Mobile/Tablet (< 1024px), Desktop Unchanged (>= 1024px) */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-2"
          >
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div
                  key={idx}
                  className="w-[84vw] max-w-[300px] sm:w-[46vw] sm:max-w-[340px] md:w-[44vw] md:max-w-[360px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink glass-card-hover p-5 sm:p-6 rounded-2xl space-y-3 sm:space-y-4"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#49225B] flex items-center justify-center text-[#A56ABD] border border-[#A56ABD]/30 glow-purple-sm shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-heading">{fac.title}</h4>
                  <p className="text-xs text-[#E7DBEF]/70 leading-relaxed">{fac.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet Pagination Dots */}
          <div className="lg:hidden flex items-center justify-center gap-1.5 pt-4">
            {facilities.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx 
                    ? 'w-6 bg-[#A56ABD]' 
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to facility ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
