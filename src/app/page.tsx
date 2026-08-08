'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Programs } from '@/components/Programs';
import { AICoach } from '@/components/AICoach';
import { Membership } from '@/components/Membership';
import { Trainers } from '@/components/Trainers';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { BookingModal } from '@/components/BookingModal';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08070D] text-[#E7DBEF] selection:bg-[#A855F7] selection:text-white relative">
      {/* Global Navigation */}
      <Navbar />

      {/* Main Gym Experience */}
      <Hero />
      <About />
      <Programs />
      <AICoach />
      <Membership />
      <Trainers />
      <Gallery />
      <Testimonials />
      <Contact />

      {/* Global Modals */}
      <BookingModal />
    </main>
  );
}

