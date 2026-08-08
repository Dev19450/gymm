'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAppStore } from '@/store/useAppStore';
import { X, Calendar, Clock, CheckCircle2, Dumbbell, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const BookingModal: React.FC = () => {
  const { isBookingOpen, selectedTrainer, closeBookingModal, addNotification } = useAppStore();
  const [selectedDate, setSelectedDate] = useState('2026-08-10');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [focusArea, setFocusArea] = useState('Hypertrophy & Form Correction');
  const [isBooked, setIsBooked] = useState(false);

  if (!isBookingOpen || !selectedTrainer) return null;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    addNotification(
      'Session Booked!',
      `Confirmed session with ${selectedTrainer.name} on ${selectedDate} at ${selectedTime}.`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg glass-card border border-white/20 p-5 sm:p-8 rounded-3xl space-y-5 sm:space-y-6 max-h-[90vh] overflow-y-auto my-auto shadow-2xl">
        
        <button
          onClick={() => {
            setIsBooked(false);
            closeBookingModal();
          }}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          <div className="py-6 sm:py-8 text-center space-y-3 sm:space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto glow-purple-sm">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">Session Confirmed!</h3>
            <p className="text-xs sm:text-sm text-[#E7DBEF]/80 max-w-sm mx-auto">
              Your 1-on-1 VIP training session with <span className="text-[#A56ABD] font-bold">{selectedTrainer.name}</span> has been added to your calendar.
            </p>
            <div className="p-3.5 sm:p-4 glass-card border border-white/10 text-xs text-[#E7DBEF] space-y-1">
              <div><span className="text-[#E7DBEF]/60">Date:</span> {selectedDate}</div>
              <div><span className="text-[#E7DBEF]/60">Time:</span> {selectedTime}</div>
              <div><span className="text-[#E7DBEF]/60">Focus:</span> {focusArea}</div>
            </div>
            <button
              onClick={() => {
                setIsBooked(false);
                closeBookingModal();
              }}
              className="gradient-purple-btn px-6 py-2.5 text-xs font-bold text-white rounded-full glow-purple"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 sm:gap-4 border-b border-white/10 pb-4">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-[#A56ABD]/40 shrink-0">
                <Image src={selectedTrainer.image} alt={selectedTrainer.name} fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs text-[#A56ABD] font-bold uppercase tracking-wider block">Book Private Session</span>
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white truncate">{selectedTrainer.name}</h3>
                <span className="text-[11px] sm:text-xs text-[#E7DBEF]/70 truncate block">{selectedTrainer.role}</span>
              </div>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-3.5 sm:space-y-4">
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs font-bold text-[#E7DBEF] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#A56ABD]" /> Preferred Session Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                  required
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs font-bold text-[#E7DBEF] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#A56ABD]" /> Available Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                >
                  <option>08:00 AM - Morning Power</option>
                  <option>10:00 AM - Mid-Morning Split</option>
                  <option>02:00 PM - Afternoon Shred</option>
                  <option>05:00 PM - Evening Hypertrophy</option>
                  <option>07:00 PM - Night Conditioning</option>
                </select>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-xs font-bold text-[#E7DBEF] flex items-center gap-1.5">
                  <Dumbbell className="w-4 h-4 text-[#A56ABD]" /> Session Focus / Goal
                </label>
                <input
                  type="text"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  placeholder="e.g. Squats form review & maximum overload"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full gradient-purple-btn py-3 sm:py-3.5 text-xs font-bold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm Session Appointment</span>
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  );
};

