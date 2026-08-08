'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, Sparkles, ChevronDown, ChevronUp, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reviews = [
    {
      name: 'Vikash_pardeshi ',
      role: 'Member since 2026',
      photo: "/images/akshay.jpeg",
      comment: 'Absolute Fitness redefined what a gym should feel like. The AI workout suite combined with Hammer Strength gear helped me drop 12kg while building serious muscle.',
      stars: 5,
    },
    {
      name: 'Dev Patel',
      role: 'Pro Member',
      photo: "/images/akshay.jpeg",
      comment: 'The luxury dark aesthetic and biometric access are unmatched. I train at 6 AM in peace, and the infrared sauna post-workout is absolute heaven.',
      stars: 5,
    },
    {
      name: 'Tanvi Rajput',
      role: 'Elite VIP Member',
      photo: "/images/tanvi.jpeg",
      comment: 'Working 1-on-1 with Coach Yash Kanojiya took my powerlifting totals to a state record. Worth every single penny of the Elite tier.',
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: 'What are the operating hours of Absolute Fitness?',
      a: 'Absolute Fitness is open 6:00AM-10:00PM, 365 days a year for Pro and Elite tier members via biometric facial & QR code access. Staffed hours are 6:00 AM to 10:00 PM daily.',
    },
    {
      q: 'How does the AI Fitness Coach work?',
      a: 'Our AI Fitness Coach analyzes your biometric parameters (weight, height, activity level, fitness goal) to generate custom hypertrophy routines, macronutrient diet plans, and daily calorie targets.',
    },
    {
      q: 'Is personal training included in membership?',
      a: 'Pro Athletic Pass includes 2 complimentary 1-on-1 personal training sessions. Elite VIP members receive unlimited dedicated coach mentorship and weekly program reviews.',
    },
    {
      q: 'Can I pause or cancel my membership at any time?',
      a: 'Yes, we offer zero-hassle membership management. You can freeze your account for up to 3 months or cancel anytime directly inside your Member Dashboard.',
    },
    {
      q: 'Do you offer guest passes?',
      a: 'Pro members receive 1 free monthly guest pass. Elite VIP members enjoy unlimited guest passes to bring workout partners anytime.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#0B0910] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">

        {/* TESTIMONIALS SECTION */}
        <div>
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real Transformations</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Member <span className="text-gradient-purple">Testimonials</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
              Hear directly from athletes who transformed their physiques at Absolute Fitness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((rev, i) => (
              <div
                key={i}
                className="glass-card-hover p-6 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between space-y-5 sm:space-y-6 relative"
              >
                <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-[#6E3482]/40 absolute top-5 right-5 sm:top-6 sm:right-6" />

                <div className="space-y-3 sm:space-y-4 relative z-10">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(rev.stars)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#E7DBEF]/90 italic leading-relaxed">
                    &quot;{rev.comment}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#A56ABD] shrink-0">
                    <Image
                      src={rev.photo}
                      alt={rev.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-sm sm:text-base text-white truncate">{rev.name}</h4>
                    <span className="text-[11px] sm:text-xs text-[#A56ABD] font-medium block truncate">{rev.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ ACCORDION SECTION */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl text-white">
              Frequently Asked <span className="text-gradient-purple">Questions</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#E7DBEF]/70 max-w-xl mx-auto">
              Everything you need to know about our club, memberships, and AI coaching.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-white">{faq.q}</span>
                    <div className="p-1.5 sm:p-2 rounded-full bg-white/5 text-[#A56ABD] shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-[#E7DBEF]/80 leading-relaxed border-t border-white/5 pt-3 sm:pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

