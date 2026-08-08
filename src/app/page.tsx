'use client';

import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { DemoToolbar } from '@/components/DemoToolbar';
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
import { AuthModal } from '@/components/auth/AuthModal';
import { BookingModal } from '@/components/BookingModal';

import { MemberDashboard } from '@/components/dashboard/MemberDashboard';
import { TrainerDashboard } from '@/components/dashboard/TrainerDashboard';
import { OwnerDashboard } from '@/components/dashboard/OwnerDashboard';

export default function Home() {
  const { userRole } = useAppStore();

  return (
    <main className="min-h-screen bg-[#0B0910] text-[#E7DBEF] selection:bg-[#A56ABD] selection:text-white relative">
      
      {/* Demo Switcher Toolbar */}
      <DemoToolbar />

      {/* Global Navigation */}
      <Navbar />

      {/* Dynamic View Rendering based on Role */}
      {userRole === 'guest' && (
        <>
          <Hero />
          <About />
          <Programs />
          <AICoach />
          <Membership />
          <Trainers />
          <Gallery />
          <Testimonials />
          <Contact />
        </>
      )}

      {userRole === 'member' && <MemberDashboard />}
      {userRole === 'trainer' && <TrainerDashboard />}
      {userRole === 'owner' && <OwnerDashboard />}

      {/* Global Modals */}
      <AuthModal />
      <BookingModal />

    </main>
  );
}
