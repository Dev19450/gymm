'use client';

import React from 'react';
import { Dumbbell, ArrowRight } from 'lucide-react';

export const FixedJoinButton: React.FC = () => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside 
      aria-label="Fixed Join Navigation" 
      className="fixed z-50 right-4 bottom-4 sm:right-5 sm:bottom-5 lg:right-6 lg:bottom-6"
    >
      <a
        href="/#contact"
        onClick={handleClick}
        id="fixed-join-now-btn"
        className="group relative flex items-center gap-2 sm:gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 rounded-full bg-gradient-to-r from-[#6E3482] via-[#85409E] to-[#A56ABD] text-white font-heading font-black text-xs sm:text-xs lg:text-sm uppercase tracking-wider border border-white/30 shadow-[0_8px_30px_rgba(165,106,189,0.55)] hover:shadow-[0_12px_40px_rgba(165,106,189,0.85)] hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md overflow-hidden"
        title="Join Absolute Fitness"
      >
        {/* Ambient Shimmer Beam Effect */}
        <span className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />

        {/* Live Glow Ping Indicator */}
        <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-amber-400" />
        </span>

        {/* Dumbbell Icon with Hover Animation */}
        <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-4.5 lg:h-4.5 text-white group-hover:rotate-45 transition-transform duration-300 shrink-0" />

        {/* Button Label */}
        <span className="relative z-10 whitespace-nowrap drop-shadow-md">
          Join Now
        </span>

        {/* Small Arrow Icon */}
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300 shrink-0" />
      </a>
    </aside>
  );
};
