'use client';

import React, { useState, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Check, Sparkles, Crown, Zap, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

export const Membership: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openAuth } = useAppStore();

  const plans = [
    {
      id: 'basic',
      name: 'Basic Access',
      monthlyPrice: 4000,
      yearlyPrice: 18000,
      badge: 'Essential',
      popular: false,
      features: [
        'Full Gym Floor & Free Weights Access',
        'Locker Room & Shower Access',
        'Standard Biometric Access (6AM - 10PM)',
        'Basic AI BMI & Calorie Calculator',
        'Free WiFi & Locker Pass',
      ],
    },
    {
      id: 'pro',
      name: 'Pro Athletic Pass',
      monthlyPrice: 15000,
      yearlyPrice: 18000,
      badge: 'Most Popular',
      popular: true,
      features: [
        '24/7 Unlimited Club & Cryo Access',
        'Full AI Fitness Coach Suite & Workouts',
        'Infrared Sauna & Recovery Lounge',
        '2 Complimentary Personal Training Sessions',
        'Group HIIT & Power Yoga Classes',
        'Guest Pass (1/month)',
      ],
    },
    {
      id: 'elite',
      name: 'Elite VIP Club',
      monthlyPrice: 20100,
      yearlyPrice: 54500,
      badge: 'Ultimate Luxury',
      popular: false,
      features: [
        'All Pro Athletic Pass Benefits',
        'Dedicated VIP Executive Locker',
        'Unlimited 1-on-1 Trainer Mentorship',
        'Bespoke Weekly AI Diet & Meal Plans',
        'Free Nutrition & Supplement Bar Perks',
        'Unlimited Guest Passes',
        'Priority Towel & Valet Service',
      ],
    },
  ];

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : offsetWidth * 0.85;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(0, index), plans.length - 1));
  };

  const scrollPrev = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 320;
    scrollRef.current.scrollBy({ left: -step, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 320;
    scrollRef.current.scrollBy({ left: step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 320;
    scrollRef.current.scrollTo({ left: index * step, behavior: 'smooth' });
  };

  return (
    <section id="membership" className="py-16 sm:py-24 bg-[#0B0910] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-[#49225B]/20 rounded-full blur-[120px] sm:blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Invest In Yourself</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Membership <span className="text-gradient-purple">Plans</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Choose the membership tier that aligns with your athletic ambitions. No hidden fees.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-2 sm:pt-4 flex justify-center">
            <div className="inline-flex items-center p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10 max-w-full">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-full transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                    : 'text-[#E7DBEF]/70 hover:text-white'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-full transition-all flex items-center gap-1 sm:gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                    : 'text-[#E7DBEF]/70 hover:text-white'
                }`}
              >
                <span>Yearly Billing</span>
                <span className="px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] bg-emerald-500/20 text-emerald-300 font-extrabold rounded-full border border-emerald-500/30 shrink-0">
                  SAVE 20%
                </span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Swipe Hint & Arrows */}
          <div className="lg:hidden flex items-center justify-between pt-3 px-1">
            <span className="text-[11px] text-[#E7DBEF]/60 font-medium">Swipe to compare plans</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={scrollPrev}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Previous Plan"
              >
                <ChevronLeft className="w-4 h-4 text-[#A56ABD]" />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Next Plan"
              >
                <ChevronRight className="w-4 h-4 text-[#A56ABD]" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards: Responsive Carousel on Mobile/Tablet (< 1024px), Desktop Unchanged (>= 1024px) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-4"
        >
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;

            return (
              <div
                key={plan.id}
                className={`w-[86vw] max-w-[340px] md:w-[46vw] md:max-w-[380px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#6E3482]/40 via-[#49225B]/30 to-[#0B0910] border-2 border-[#A56ABD] glow-purple lg:scale-105 z-20 my-2 lg:my-0'
                    : 'glass-card-hover border border-white/15'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-full gradient-purple-btn text-white text-[10px] sm:text-[11px] font-extrabold tracking-widest uppercase glow-purple flex items-center gap-1 shrink-0 whitespace-nowrap">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div className="space-y-5 sm:space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A56ABD]">
                      {plan.name}
                    </span>
                    <div className="mt-3 sm:mt-4 flex items-baseline gap-1">
                      <span className="font-heading font-black text-4xl sm:text-5xl text-white">₹{price}</span>
                      <span className="text-xs text-[#E7DBEF]/60 font-medium">/ month</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <span className="text-[10px] sm:text-xs text-emerald-400 font-bold block mt-1">
                        Billed annually (₹{price * 12}/year)
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 pt-4 border-t border-white/10">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E7DBEF]/90">
                        <div className="p-0.5 rounded-full bg-[#A56ABD]/20 text-[#A56ABD] shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select Tier Button */}
                <div className="pt-6 sm:pt-8 mt-4 border-t border-white/10">
                  <button
                    onClick={() => openAuth('signup', 'member')}
                    className={`w-full py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'gradient-purple-btn text-white glow-purple'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Pagination Dots */}
        <div className="lg:hidden flex items-center justify-center gap-2 pt-4">
          {plans.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === idx 
                  ? 'w-7 bg-[#A56ABD]' 
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to plan ${idx + 1}`}
            />
          ))}
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs text-[#E7DBEF]/80">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>30-Day Money-Back Satisfaction Guarantee • Pause or cancel anytime</span>
          </div>
        </div>

      </div>
    </section>
  );
};
