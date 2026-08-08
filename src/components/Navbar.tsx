'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu as MenuIcon, X, Dumbbell, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'AI Coach', href: '#ai-coach' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
        ? 'bg-[#0B0910]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-2.5 sm:py-3'
        : 'bg-transparent py-3 sm:py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0 select-none">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/logo2.png"
              alt="Absolute Fitness Logo"
              fill
              priority
              className="object-contain object-center drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
              sizes="(max-width: 640px) 48px, (max-width: 1024px) 56px, 64px"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-sm sm:text-base lg:text-lg tracking-wider text-white flex items-center gap-1.5 leading-tight group-hover:text-white transition-colors">
              ABSOLUTE <span className="text-[#A855F7] glow-text-purple">FITNESS</span>
            </span>
            <span className="text-[7px] sm:text-[8px] lg:text-[9px] uppercase tracking-[0.22em] text-[#E7DBEF]/70 font-semibold leading-none mt-0.5">
              PREMIUM ATHLETIC CLUB
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links (>= 1024px) */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md px-3 xl:px-4 py-1.5 rounded-full border border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-2.5 xl:px-3 py-1.5 text-xs font-medium text-[#E7DBEF]/80 hover:text-white hover:bg-white/10 rounded-full transition-all flex items-center gap-1"
            >
              {link.name === 'AI Coach' && <Sparkles className="w-3.5 h-3.5 text-[#A56ABD]" />}
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons (Right side - Desktop & Tablet) */}
        <div className="hidden sm:flex items-center gap-2 lg:gap-3">
          <a
            href="#contact"
            className="gradient-purple-btn px-4 sm:px-5 py-2 text-xs font-bold text-white rounded-full glow-purple transition-all flex items-center gap-1.5 shrink-0"
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Join Now</span>
          </a>

          {/* Tablet hamburger button (between 640px and 1024px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-[#E7DBEF] hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Buttons (< 640px) */}
        <div className="sm:hidden flex items-center gap-1.5">
          <a
            href="#contact"
            className="gradient-purple-btn px-3 py-1.5 text-[11px] font-bold text-white rounded-full glow-purple shrink-0 flex items-center gap-1"
          >
            <Dumbbell className="w-3 h-3" />
            <span>Join</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#E7DBEF] hover:text-white"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0910]/98 backdrop-blur-2xl border-b border-white/15 px-5 sm:px-8 py-5 mt-2 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 text-sm font-medium text-[#E7DBEF] hover:text-white hover:bg-white/10 rounded-xl transition-all flex items-center gap-2.5 active:bg-white/15"
              >
                {link.name === 'AI Coach' && <Sparkles className="w-4 h-4 text-[#A56ABD]" />}
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full gradient-purple-btn py-3 text-xs font-bold text-white rounded-xl glow-purple text-center flex items-center justify-center gap-2"
            >
              <Dumbbell className="w-4 h-4" />
              <span>Join Absolute Fitness</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};



