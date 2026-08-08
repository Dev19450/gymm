'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { Menu as MenuIcon, X, Dumbbell, User, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openAuth, userRole, setUserRole } = useAppStore();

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
      className={`fixed top-8 sm:top-8 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0910]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-2.5 sm:py-3'
          : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-[#A56ABD]/40 shadow-[0_0_15px_rgba(165,106,189,0.4)] group-hover:scale-105 transition-transform shrink-0">
            <Image
              src="/images/logo.jpg"
              alt="Absolute Fitness Logo"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 32px, 40px"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base xs:text-lg sm:text-xl tracking-wider text-white flex items-center gap-1">
              ABSOLUTE <span className="text-[#A56ABD] glow-text-purple">FITNESS</span>
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-[#E7DBEF]/60 font-semibold leading-none">
              Premium Athletic Club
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
          {userRole !== 'guest' ? (
            <button
              onClick={() => setUserRole('guest')}
              className="px-3 sm:px-4 py-2 text-xs font-semibold rounded-full bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5 text-[#A56ABD]" />
              <span className="capitalize">Dashboard ({userRole})</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => openAuth('login')}
                className="px-3 py-2 text-xs font-semibold text-[#E7DBEF] hover:text-white transition-all"
              >
                Login
              </button>
              <button
                onClick={() => openAuth('signup')}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-all"
              >
                Sign Up
              </button>
              <button
                onClick={() => openAuth('signup', 'member')}
                className="gradient-purple-btn px-4 sm:px-5 py-2 text-xs font-bold text-white rounded-full glow-purple transition-all flex items-center gap-1.5 shrink-0"
              >
                <Dumbbell className="w-3.5 h-3.5" />
                <span>Join Now</span>
              </button>
            </>
          )}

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
          <button
            onClick={() => openAuth('signup', 'member')}
            className="gradient-purple-btn px-3 py-1.5 text-[11px] font-bold text-white rounded-full glow-purple shrink-0"
          >
            Join
          </button>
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
            {userRole !== 'guest' ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setUserRole('guest');
                }}
                className="w-full py-3 text-sm font-semibold rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4 text-[#A56ABD]" />
                <span>Return to Landing Page</span>
              </button>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuth('login');
                    }}
                    className="w-full py-2.5 text-xs font-semibold text-[#E7DBEF] bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-center"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuth('signup');
                    }}
                    className="w-full py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-xl border border-white/15 text-center"
                  >
                    Sign Up
                  </button>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuth('signup', 'member');
                  }}
                  className="w-full gradient-purple-btn py-3 text-xs font-bold text-white rounded-xl glow-purple text-center flex items-center justify-center gap-2"
                >
                  <Dumbbell className="w-4 h-4" />
                  <span>Join Absolute Fitness</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

