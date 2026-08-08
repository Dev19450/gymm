'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Phone, Mail, MapPin, Clock, Send, MessageCircle, Camera, CheckCircle2,
  Sparkles, AlertCircle, ArrowRight, ShieldCheck, Dumbbell, Award, HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SubmittedInquiry {
  name: string;
  email: string;
  phone: string;
  interest: string;
  date: string;
}

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    interest: 'VIP Black Diamond'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<SubmittedInquiry | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const payload = {
        name: formState.name,
        email: formState.email,
        phone: formState.phone,
        message: formState.message ? `[${formState.interest}] ${formState.message}` : `Inquiry for ${formState.interest}`,
        source: 'Website Contact Page',
        status: 'New Lead'
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        setSubmittedInquiry({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          interest: formState.interest,
          date: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        });
        confetti({ particleCount: 85, spread: 75, origin: { y: 0.6 } });
        setFormState({ name: '', email: '', phone: '', message: '', interest: 'VIP Black Diamond' });
      } else {
        setErrorMessage(data.error || 'Failed to send your inquiry. Please try again.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMessage(err?.message || 'Network error while sending inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How do I book a private club tour or trial session?',
      a: 'Submit the inquiry form with your preferred program or message our concierge directly on WhatsApp. We provide a complimentary 1-day VIP trial pass upon scheduling.'
    },
    {
      q: 'What are the gym operating hours?',
      a: 'Our facilities are open daily from 6:00 AM to 10:00 PM with on-duty master trainers, nutritionists, and recovery suite staff.'
    },
    {
      q: 'Do you offer 1-on-1 personal training packages?',
      a: 'Yes, our certified coaches specialize in athletic strength conditioning, power yoga, contest prep, and body recomposition with personalized AI metrics tracking.'
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#0B0910] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] bg-[#A56ABD]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#6E3482]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIP Concierge & Inquiries</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Connect With <span className="text-gradient-purple">Absolute Fitness</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Ready to elevate your training? Contact our team for VIP memberships, private coaching consultations, or visit our world-class athletic facility in New Ranip.
          </p>
        </div>

        {/* MAIN CONTACT GRID: INFO CARDS + FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">

          {/* Left Column: Gym Info, Contact Methods & Interactive Map */}
          <div className="lg:col-span-5 space-y-6">

            {/* Main Info Card */}
            <div className="glass-card p-6 sm:p-7 rounded-3xl space-y-5 border border-white/10 glow-purple-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">Club Information</h3>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Staff On Duty
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5 text-[#E7DBEF]">
                  <div className="p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">Facility Address</span>
                    <span className="font-semibold leading-relaxed text-white">
                      C 501 5th-6th floor, home town 05, near Sv Square, opposite NISHAN PRIDE, New Ranip, Ahmedabad, Gujarat 382480
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-[#E7DBEF]">
                  <div className="p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">Direct Hotline</span>
                    <a href="tel:+916353547917" className="font-semibold text-white hover:text-[#A56ABD] transition-colors">
                      +91 6353 547 917
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-[#E7DBEF]">
                  <div className="p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">Email Concierge</span>
                    <a href="mailto:vip@absolutefitness.com" className="font-semibold text-white hover:text-[#A56ABD] transition-colors break-all">
                      vip@absolutefitness.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-[#E7DBEF]">
                  <div className="p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">Training Hours</span>
                    <span className="font-semibold text-emerald-400">6:00 AM – 10:00 PM</span>
                    <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 block">Open 7 Days a Week</span>
                  </div>
                </div>
              </div>

              {/* Direct Connect Buttons */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <a
                  href="https://www.instagram.com/absolutefitnessgym_newranip/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <Camera className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://wa.me/6353547917"
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-bold text-emerald-300 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Dark Styled Map Card */}
            <div className="relative h-60 sm:h-72 rounded-3xl overflow-hidden glass-card border border-white/10 group">
              <iframe
                title="Absolute Fitness Location Map"
                src="https://maps.google.com/maps?q=3HQ7%2BVR%20Ahmedabad%2C%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen={false}
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#0B0910]/85 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#E7DBEF]/80 font-medium">New Ranip, Ahmedabad</span>
                <a
                  href="https://maps.google.com/?q=Absolute+Fitness+New+Ranip+Ahmedabad"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#A56ABD] hover:underline flex items-center gap-1"
                >
                  <span>Open Maps</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* VIP Perks Highlight */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-[#A56ABD] text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>What Happens After You Inquire</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#E7DBEF]/80">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                  <span>Complimentary 1-Day Access Pass</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                  <span>Free Fitness Assessment & Body Composition Scan</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                  <span>Dedicated concierge response within 2–4 hours</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Direct Message Form / Success Confirmation */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 relative glow-purple-sm">

            <div className="mb-6 sm:mb-8">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">Send Us a Direct Message</h3>
              <p className="text-xs sm:text-sm text-[#E7DBEF]/70 mt-1">
                Fill out your details below. Our executive training team will reach out to tailor your fitness experience.
              </p>
            </div>

            {submittedInquiry ? (
              <div className="py-8 sm:py-10 text-center space-y-5 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto glow-purple-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Inquiry Confirmed
                  </span>
                  <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                    Thank You, {submittedInquiry.name}!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#E7DBEF]/80 max-w-md mx-auto">
                    Your request for <strong className="text-[#A56ABD]">{submittedInquiry.interest}</strong> has been received. Our concierge will contact you at <span className="text-white font-semibold">{submittedInquiry.email}</span> shortly.
                  </p>
                </div>

                {/* Inquiry Summary Card */}
                <div className="p-4 rounded-2xl bg-[#08060c] border border-white/15 text-left text-xs text-[#E7DBEF] space-y-2 max-w-md mx-auto">
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span className="text-[#E7DBEF]/60">Name:</span>
                    <span className="font-semibold text-white">{submittedInquiry.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span className="text-[#E7DBEF]/60">Email:</span>
                    <span className="font-semibold text-white">{submittedInquiry.email}</span>
                  </div>
                  {submittedInquiry.phone && (
                    <div className="flex justify-between border-b border-white/10 pb-1.5">
                      <span className="text-[#E7DBEF]/60">Phone:</span>
                      <span className="font-semibold text-white">{submittedInquiry.phone}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#E7DBEF]/60">Selected Program:</span>
                    <span className="text-[#A56ABD] font-bold">{submittedInquiry.interest}</span>
                  </div>
                </div>

                {/* Actions after submission */}
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="https://wa.me/6353547917"
                    target="_blank"
                    rel="noreferrer"
                    className="gradient-purple-btn px-4 py-2.5 text-xs font-bold text-white rounded-xl glow-purple flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Instant WhatsApp Chat</span>
                  </a>

                  <button
                    onClick={() => setSubmittedInquiry(null)}
                    className="px-4 py-2.5 text-xs font-semibold text-[#E7DBEF]/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#E7DBEF] flex items-center gap-1">
                      <span>Full Name</span>
                      <span className="text-[#A56ABD]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full bg-[#08060c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm text-white placeholder:text-[#E7DBEF]/30 focus:border-[#A56ABD] focus:ring-1 focus:ring-[#A56ABD] outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#E7DBEF] flex items-center gap-1">
                      <span>Email Address</span>
                      <span className="text-[#A56ABD]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="aarav@example.com"
                      className="w-full bg-[#08060c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm text-white placeholder:text-[#E7DBEF]/30 focus:border-[#A56ABD] focus:ring-1 focus:ring-[#A56ABD] outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#E7DBEF]">Mobile Phone Number</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#08060c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm text-white placeholder:text-[#E7DBEF]/30 focus:border-[#A56ABD] focus:ring-1 focus:ring-[#A56ABD] outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#E7DBEF]">Primary Goal / Tier</label>
                    <select
                      value={formState.interest}
                      onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      className="w-full bg-[#08060c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm text-white focus:border-[#A56ABD] focus:ring-1 focus:ring-[#A56ABD] outline-none transition-all"
                    >
                      <option value="VIP Black Diamond">VIP Black Diamond Membership</option>
                      <option value="Pro Athlete Pass">Pro Athlete Access</option>
                      <option value="Personal Coaching">1-on-1 Personal Coaching</option>
                      <option value="Power Yoga & Mobility">Power Yoga & Recovery Suite</option>
                      <option value="General Inquiry">General Club Inquiry / Tour</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#E7DBEF]">Your Message / Fitness Goals</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us what you're looking to achieve (e.g. muscle gain, weight loss, competition prep, trial pass)..."
                    className="w-full bg-[#08060c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm text-white placeholder:text-[#E7DBEF]/30 focus:border-[#A56ABD] focus:ring-1 focus:ring-[#A56ABD] outline-none resize-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-purple-btn py-3.5 sm:py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2.5 transition-all disabled:opacity-60 hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>Sending Your Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#E7DBEF]/60 pt-1 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#A56ABD]" />
                  <span>Your privacy is protected. We will never share your personal information.</span>
                </div>
              </form>
            )}

          </div>

        </div>

        {/* Quick FAQ Section */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white">Frequently Asked Questions</h3>
            <p className="text-xs text-[#E7DBEF]/70 mt-1">Quick answers to common questions regarding memberships and club visits.</p>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 max-w-5xl mx-auto overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-auto md:px-0 py-1">
            {faqs.map((faq, idx) => (
              <div key={idx} className="w-[84vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink glass-card p-4 sm:p-5 rounded-2xl border border-white/10 space-y-2">
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-[#A56ABD] shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-[#E7DBEF]/70 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-16 sm:mt-24 border-t border-white/10 pt-12 sm:pt-16 pb-8 sm:pb-12 bg-[#08060c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">

          {/* Brand Info */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo2.png"
                  alt="Absolute Fitness Logo"
                  fill
                  className="object-contain drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-base sm:text-lg text-white">
                  ABSOLUTE <span className="text-[#A855F7]">FITNESS</span>
                </span>
                <span className="text-[8px] uppercase tracking-widest text-[#E7DBEF]/60 font-semibold leading-none">
                  Premium Athletic Club
                </span>
              </div>
            </div>
            <p className="text-xs text-[#E7DBEF]/70 leading-relaxed">
              The premier athletic club engineered for high performance, luxury recovery, and results-driven training in New Ranip, Ahmedabad.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs text-[#E7DBEF]/70">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Workout Programs</a></li>
              <li><a href="#ai-coach" className="hover:text-white transition-colors">AI Fitness Suite</a></li>
              <li><a href="#membership" className="hover:text-white transition-colors">Membership Tiers</a></li>
            </ul>
          </div>

          {/* Club Policies & Info */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">Club Policies</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs text-[#E7DBEF]/70">
              <li><a href="#contact" className="hover:text-white transition-colors">Schedule VIP Tour</a></li>
              <li><a href="#membership" className="hover:text-white transition-colors">Guest Pass Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">VIP Newsletter</h4>
            <p className="text-xs text-[#E7DBEF]/70">Receive exclusive athletic training tips and nutrition updates.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to VIP Newsletter!'); }} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                required
                className="w-full bg-[#0B0910] border border-white/15 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#A56ABD] min-w-0"
              />
              <button type="submit" className="gradient-purple-btn px-3.5 sm:px-4 py-2 text-xs font-bold text-white rounded-xl glow-purple shrink-0">
                Join
              </button>
            </form>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] sm:text-[11px] text-[#E7DBEF]/50 text-center sm:text-left">
          <span>© 2026 Absolute Fitness Gym. All rights reserved.</span>
        </div>
      </footer>
    </section>
  );
};
