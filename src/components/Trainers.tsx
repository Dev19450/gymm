'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { Award, Calendar, Camera, Globe, Share2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  certificates: string[];
  image: string;
  instagram: string;
}

export const Trainers: React.FC = () => {
  const { openBookingModal } = useAppStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const trainersList: Trainer[] = [
    {
      id: 'yash',
      name: 'Yash Kanojiya',
      role: 'Head Strength & Hypertrophy Coach',
      experience: '10+ Years Exp.',
      specialization: 'Pro Bodybuilding & Powerlifting',
      certificates: ['IFBB Pro Card', 'CSCS Certified', 'Precision Nutrition L2'],
      image: "/images/yashh.jpeg",
      instagram: '@yash.kanojiya',
    },
    {
      id: 'akshay',
      name: 'Akshay Kanojiya',
      role: 'Master HIIT & Conditioning Specialist',
      experience: '8 Years Exp.',
      specialization: 'Fat Loss & Athletic Conditioning',
      certificates: ['NASM CPT', 'CrossFit L3 Trainer', 'Kettlebell Athletics'],
      image: "/images/akshay.jpeg",
      instagram: '@akshay_kanojiya9876',
    },
    {
      id: 'tanvi',
      name: 'Tanvi Rajput',
      role: 'Mobility & Physical Longevity Lead',
      experience: '8 Years Exp.',
      specialization: 'Functional Movement & Rehab',
      certificates: ['DPT Physical Therapy', 'FMS Level 2', 'FRC Mobility Specialist'],
      image: "/images/tanvi.jpeg",
      instagram: '@rajput_tanvi__',
    },
    {
      id: 'dharmesh',
      name: 'Dharmesh Rajak',
      role: 'Power Yoga & Mindset Mentor',
      experience: '7 Years Exp.',
      specialization: 'Flexibility, Core & Stress Recovery',
      certificates: ['500-hr RYT Certified', 'Holistic Health Coach', 'Breathwork Mastery'],
      image: "/images/dharmesh.jpeg",
      instagram: '@dharmeshrajak',
    }
  ];

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : offsetWidth * 0.85;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(0, index), trainersList.length - 1));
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
    <section id="trainers" className="py-16 sm:py-24 bg-[#0B0910] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Coaches</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Elite <span className="text-gradient-purple">Trainers</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Work 1-on-1 with world-class coaches who have trained world champions and elite athletes.
          </p>

          {/* Mobile/Tablet Controls */}
          <div className="lg:hidden flex items-center justify-between pt-2 px-1">
            <span className="text-[11px] text-[#E7DBEF]/60 font-medium">Swipe to meet our coaches</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={scrollPrev}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Previous Coach"
              >
                <ChevronLeft className="w-4 h-4 text-[#A56ABD]" />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Next Coach"
              >
                <ChevronRight className="w-4 h-4 text-[#A56ABD]" />
              </button>
            </div>
          </div>
        </div>

        {/* Trainers Cards: Responsive Carousel on Mobile/Tablet (< 1024px), Desktop Unchanged (>= 1024px) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-4 gap-6 sm:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-2"
        >
          {trainersList.map((trainer) => (
            <div
              key={trainer.id}
              className="w-[84vw] max-w-[320px] sm:w-[46vw] sm:max-w-[360px] md:w-[44vw] md:max-w-[380px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between border border-white/10 group"
            >
              {/* Photo Frame */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-transparent to-transparent opacity-90" />
                <div className="absolute top-3 right-3 px-2.5 sm:px-3 py-1 rounded-full bg-[#0B0910]/85 backdrop-blur-md border border-white/15 text-[10px] font-bold text-amber-400 flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>{trainer.experience}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">{trainer.name}</h3>
                  <span className="text-xs font-semibold text-[#A56ABD] block">{trainer.role}</span>
                  <p className="text-xs text-[#E7DBEF]/70 font-medium">
                    <span className="text-white font-bold">Focus:</span> {trainer.specialization}
                  </p>
                </div>

                {/* Certificates */}
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold text-[#E7DBEF]/50">Certifications</span>
                  <div className="flex flex-wrap gap-1">
                    {trainer.certificates.map((cert, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] sm:text-[10px] text-[#E7DBEF]"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Socials & Book CTA */}
                <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#E7DBEF]/60">
                    <Camera className="w-4 h-4 hover:text-[#A56ABD] cursor-pointer" />
                    <Globe className="w-4 h-4 hover:text-[#A56ABD] cursor-pointer" />
                    <Share2 className="w-4 h-4 hover:text-[#A56ABD] cursor-pointer" />
                  </div>

                  <button
                    onClick={() => openBookingModal(trainer)}
                    className="gradient-purple-btn px-3.5 sm:px-4 py-2 text-xs font-bold text-white rounded-full glow-purple flex items-center gap-1.5 shrink-0"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Session</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Mobile & Tablet Pagination Dots */}
        <div className="lg:hidden flex items-center justify-center gap-1.5 pt-4">
          {trainersList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === idx 
                  ? 'w-6 bg-[#A56ABD]' 
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to coach ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
