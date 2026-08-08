'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { Flame, Clock, Dumbbell, Sparkles, X, ChevronRight, ChevronLeft } from 'lucide-react';

interface Program {
  id: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
  description: string;
  benefits: string[];
}

export const Programs: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openAuth } = useAppStore();

  const programs: Program[] = [
    {
      id: 'weight-loss',
      title: 'Weight Loss & Shred',
      category: 'Fat Loss',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      duration: '45 mins / session',
      intensity: 'Intermediate',
      description: 'High-energy calorie incinerator designed to accelerate metabolism, shed fat, and preserve lean muscle mass.',
      benefits: ['Fast Fat Oxidation', 'Metabolic Boost', 'Endurance Enhancement'],
    },
    {
      id: 'muscle-building',
      title: 'Muscle Building Hypertrophy',
      category: 'Mass Gain',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
      duration: '60 mins / session',
      intensity: 'Advanced',
      description: 'Scientific hypertrophy volume programming targeted at maximizing muscle fiber recruitment and aesthetic muscle density.',
      benefits: ['Maximum Hypertrophy', 'Progressive Overload', 'Sculpted Symmetry'],
    },
    {
      id: 'bodybuilding',
      title: 'Pro Bodybuilding',
      category: 'Competition',
      image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80',
      duration: '75 mins / session',
      intensity: 'Elite',
      description: 'Elite level conditioning, isolated muscle targeting, pose training, and strict split routines for serious competitors.',
      benefits: ['Peak Muscle Definition', 'Stage Conditioning', 'V-Taper Sculpting'],
    },
    {
      id: 'strength-training',
      title: 'Power Strength Training',
      category: 'Powerlifting',
      image: "/images/power strength.jpeg",
      duration: '60 mins / session',
      intensity: 'Advanced',
      description: 'Heavy compound lifts focusing on Squat, Bench Press, and Deadlift mechanics for raw explosive power.',
      benefits: ['Raw Power Gains', 'Central Nervous System Conditioning', 'Bone Density Increase'],
    },
    {
      id: 'hiit',
      title: 'Metabolic HIIT Blitz',
      category: 'Conditioning',
      image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&w=800&q=80',
      duration: '35 mins / session',
      intensity: 'Intermediate',
      description: 'Short bursts of maximum effort followed by active recovery intervals. Burn calories for 24 hours post-workout.',
      benefits: ['Afterburn EPOC Effect', 'Cardiovascular Strength', 'Time-Efficient'],
    },
    {
      id: 'crossfit',
      title: 'CrossFit Functional Power',
      category: 'Hybrid Athleticism',
      image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
      duration: '50 mins / session',
      intensity: 'Advanced',
      description: 'Constantly varied functional movements executed at high intensity across gymnastics, Olympic lifting, and mono-structural cardio.',
      benefits: ['Full Body Athleticism', 'Work Capacity Improvement', 'Community Grit'],
    },
    {
      id: 'functional-training',
      title: 'Functional Movement & Mobility',
      category: 'Longevity',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
      duration: '45 mins / session',
      intensity: 'Beginner',
      description: 'Enhance real-world movement patterns, joint longevity, core stability, and kinetic movement alignment.',
      benefits: ['Injury Prevention', 'Posture Realignment', 'Core Stabilization'],
    },
    {
      id: 'cardio',
      title: 'Elite Cardio Performance',
      category: 'Endurance',
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
      duration: '40 mins / session',
      intensity: 'Intermediate',
      description: 'Structured VO2 max training utilizing curved treadmills, Wattbikes, and rowing ergometers.',
      benefits: ['VO2 Max Peak', 'Heart Rate Recovery', 'Stamina Build'],
    },
    {
      id: 'yoga',
      title: 'Power Yoga & Mindset',
      category: 'Mind & Body',
      image: "/images/yoga.jpeg",
      duration: '60 mins / session',
      intensity: 'Beginner',
      description: 'Dynamic Vinyasa flow combined with deep breathing techniques to stretch tight fascia and calm the nervous system.',
      benefits: ['Flexibility & Balance', 'Stress Reduction', 'Active Muscle Recovery'],
    },
    {
      id: 'personal-training',
      title: '1-on-1 VIP Personal Coaching',
      category: 'Bespoke VIP',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
      duration: '60 mins / session',
      intensity: 'Elite',
      description: 'Dedicated 1-on-1 mentorship with a master trainer, featuring biometric tracking, custom split routines, and full diet plans.',
      benefits: ['100% Customized Routine', 'Biometric Accountability', 'Rapid Target Results'],
    },
  ];

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : offsetWidth * 0.8;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(0, index), programs.length - 1));
  };

  const scrollPrev = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollBy({ left: -step, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollBy({ left: step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollTo({ left: index * step, behavior: 'smooth' });
  };

  return (
    <section id="programs" className="py-16 sm:py-24 bg-[#0B0910] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>World-Class Curriculum</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Workout <span className="text-gradient-purple">Programs</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Tailored disciplines engineered to elevate strength, endurance, and physical aesthetics.
          </p>

          {/* Mobile/Tablet Swipe Hint & Arrows */}
          <div className="lg:hidden flex items-center justify-between pt-2 px-1">
            <span className="text-[11px] text-[#E7DBEF]/60 font-medium">Swipe to explore ({programs.length} programs)</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={scrollPrev}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Previous Program"
              >
                <ChevronLeft className="w-4 h-4 text-[#A56ABD]" />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Next Program"
              >
                <ChevronRight className="w-4 h-4 text-[#A56ABD]" />
              </button>
            </div>
          </div>
        </div>

        {/* 10 Programs: Responsive Carousel on Mobile/Tablet (< 1024px), Unchanged Grid on Desktop (>= 1024px) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-2"
        >
          {programs.map((prog) => (
            <div
              key={prog.id}
              onClick={() => setSelectedProgram(prog)}
              className="w-[82vw] max-w-[300px] sm:w-[44vw] sm:max-w-[340px] md:w-[42vw] md:max-w-[360px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink glass-card-hover group cursor-pointer rounded-2xl overflow-hidden flex flex-col justify-between border border-white/10"
            >
              {/* Image Container */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                <Image
                  src={prog.image}
                  alt={prog.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-transparent to-transparent opacity-90" />
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#0B0910]/85 backdrop-blur-md border border-white/15 text-[10px] font-bold text-[#A56ABD]">
                  {prog.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-[#A56ABD] transition-colors line-clamp-1">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-[#E7DBEF]/70 line-clamp-2 mt-1">
                    {prog.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#E7DBEF]/80 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#A56ABD]" />
                    {prog.duration.split(' ')[0]}m
                  </span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Flame className="w-3.5 h-3.5" />
                    {prog.intensity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile & Tablet Pagination Indicator Dots */}
        <div className="lg:hidden flex items-center justify-center gap-1.5 pt-4">
          {programs.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === idx 
                  ? 'w-6 bg-[#A56ABD]' 
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to program ${idx + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg sm:max-w-xl glass-card border border-white/20 p-5 sm:p-8 rounded-3xl space-y-5 sm:space-y-6 max-h-[90vh] overflow-y-auto my-auto shadow-2xl">

            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
              aria-label="Close program details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-44 sm:h-56 rounded-2xl overflow-hidden border border-white/15">
              <Image
                src={selectedProgram.image}
                alt={selectedProgram.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-[#0B0910]/40 to-transparent" />
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 right-3">
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold rounded-full bg-[#A56ABD] text-white">
                  {selectedProgram.category}
                </span>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-white mt-1">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-[#E7DBEF]/90 leading-relaxed">
                {selectedProgram.description}
              </p>

              <div className="flex items-center gap-4 sm:gap-6 py-3 border-y border-white/10 text-xs">
                <div>
                  <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-xs">Duration</span>
                  <span className="font-bold text-white text-xs sm:text-sm">{selectedProgram.duration}</span>
                </div>
                <div>
                  <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-xs">Intensity Level</span>
                  <span className="font-bold text-amber-400 text-xs sm:text-sm">{selectedProgram.intensity}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white font-heading mb-2">Key Program Benefits</h4>
                <ul className="space-y-1.5 sm:space-y-2">
                  {selectedProgram.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#E7DBEF]">
                      <Sparkles className="w-3.5 h-3.5 text-[#A56ABD] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-1 sm:pt-2">
              <button
                onClick={() => {
                  setSelectedProgram(null);
                  openAuth('signup', 'member');
                }}
                className="w-full gradient-purple-btn py-3 sm:py-3.5 text-xs font-bold text-white rounded-xl glow-purple flex items-center justify-center gap-2"
              >
                <Dumbbell className="w-4 h-4" />
                <span>Start This Program</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
