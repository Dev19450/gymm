'use client';

import React from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { Award, Calendar, Camera, Globe, Share2, Sparkles } from 'lucide-react';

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

  const trainersList: Trainer[] = [
    {
      id: 'yash',
      name: 'Yash Kanojiya',
      role: 'Head Strength & Hypertrophy Coach',
      experience: '10+ Years Exp.',
      specialization: 'Pro Bodybuilding & Powerlifting',
      certificates: ['IFBB Pro Card', 'CSCS Certified', 'Precision Nutrition L2'],
      image: "/images/yash.jpeg",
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

  return (
    <section id="trainers" className="py-16 sm:py-24 bg-[#0B0910] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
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
        </div>

        {/* Trainers Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {trainersList.map((trainer) => (
            <div
              key={trainer.id}
              className="glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between border border-white/10 group"
            >
              {/* Photo Frame */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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

      </div>
    </section>
  );
};

