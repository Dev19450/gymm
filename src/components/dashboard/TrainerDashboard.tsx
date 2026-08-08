'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { 
  LayoutDashboard, Users, UserCheck, Dumbbell, Utensils, QrCode, 
  Calendar, MessageSquare, Video, Settings, LogOut, CheckCircle2, 
  Plus, Send, X, Play, Award 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const TrainerDashboard: React.FC = () => {
  const { currentUser, logout, addNotification } = useAppStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedClient, setSelectedClient] = useState<string>('Alex Rivera');
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [videoTitle, setVideoTitle] = useState('');
  const [chatMessage, setChatMessage] = useState('');

  const clients = [
    { name: 'Alex Rivera', goal: 'Muscle Mass', plan: 'Pro 4-Day Split', status: 'Active', adherence: '94%' },
    { name: 'Samantha Vance', goal: 'Fat Shred', plan: 'HIIT Conditioning', status: 'Active', adherence: '88%' },
    { name: 'David Miller', goal: 'Powerlifting', plan: '5x5 Strength', status: 'Active', adherence: '91%' },
  ];

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'clients', label: 'My Clients', icon: Users },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'library', label: 'Video Vault', icon: Video },
    { id: 'chat', label: 'Client Chat', icon: MessageSquare },
    { id: 'certifications', label: 'Certificates', icon: Award },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    addNotification(`Message sent to ${selectedClient}`, chatMessage);
    setChatMessage('');
    setShowChatModal(false);
  };

  const handleUploadVideo = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 50, spread: 60 });
    addNotification('Workout Video Published', `Successfully uploaded "${videoTitle}" to member library.`);
    setVideoTitle('');
    setShowVideoModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0910] text-[#E7DBEF] pt-20 flex flex-col md:flex-row">
      
      {/* Desktop Sidebar Navigation (>= 768px) */}
      <aside className="hidden md:flex w-64 bg-[#08060c] border-r border-white/10 p-6 flex-col justify-between shrink-0 min-h-[calc(100vh-5rem)]">
        <div className="space-y-6">
          
          {/* Trainer Summary Card */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-full bg-[#6E3482] flex items-center justify-center text-white font-bold font-heading glow-purple-sm shrink-0">
              {currentUser?.name ? currentUser.name[0] : 'T'}
            </div>
            <div className="overflow-hidden min-w-0">
              <h4 className="text-sm font-bold text-white truncate">{currentUser?.name || 'Coach Yash'}</h4>
              <span className="text-[10px] text-amber-400 font-semibold block uppercase tracking-wider">
                Head Master Coach
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                      : 'text-[#E7DBEF]/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div className="pt-6 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout Coach View</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 overflow-y-auto">
        
        {/* Workspace Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6">
          <div>
            <span className="text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-widest block">
              Coach Performance Suite
            </span>
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white mt-0.5 sm:mt-1">
              Coach Command: <span className="text-gradient-purple">{currentUser?.name || 'Yash Kanojiya'}</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowVideoModal(true)}
              className="gradient-purple-btn px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-bold text-white rounded-full glow-purple flex items-center gap-2 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Upload Video</span>
            </button>
          </div>
        </div>

        {/* METRICS SUMMARY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
            <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Active Clients</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">18 Athletes</h3>
            <span className="text-[11px] text-emerald-400 font-semibold block">+3 this month</span>
          </div>

          <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
            <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Today&apos;s Sessions</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#A56ABD]">6 Booked</h3>
            <span className="text-[11px] text-[#E7DBEF]/70 block">Next at 5:00 PM</span>
          </div>

          <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
            <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Client Retention</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-400">98.4%</h3>
            <span className="text-[11px] text-emerald-400 font-semibold block">Top 1% Club Coach</span>
          </div>

          <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
            <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Video Vault</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">42 Guides</h3>
            <span className="text-[11px] text-[#A56ABD] font-semibold block">4.9k Member Views</span>
          </div>

        </div>

        {/* CLIENT ROSTER TABLE */}
        <div className="glass-card p-5 sm:p-8 rounded-3xl border border-white/15 space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">Assigned Athlete Roster</h3>
              <p className="text-xs text-[#E7DBEF]/70">Track client hypertrophy progress and schedule 1-on-1 checks.</p>
            </div>
            
            <button
              onClick={() => setShowChatModal(true)}
              className="px-3 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center gap-2 shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-[#A56ABD]" />
              <span>Broadcast Notice</span>
            </button>
          </div>

          {/* Responsive Table with horizontal scroll container */}
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-xs min-w-[550px]">
              <thead className="bg-white/5 border-b border-white/10 text-[#E7DBEF]/60 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="p-3 sm:p-4">Athlete Name</th>
                  <th className="p-3 sm:p-4">Focus Goal</th>
                  <th className="p-3 sm:p-4">Current Program</th>
                  <th className="p-3 sm:p-4">Adherence</th>
                  <th className="p-3 sm:p-4 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {clients.map((c, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="p-3 sm:p-4 font-bold text-white flex items-center gap-2.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6E3482]/40 text-[#A56ABD] flex items-center justify-center font-bold shrink-0">
                        {c.name[0]}
                      </div>
                      <span className="truncate">{c.name}</span>
                    </td>
                    <td className="p-3 sm:p-4 text-[#A56ABD] font-semibold">{c.goal}</td>
                    <td className="p-3 sm:p-4 text-[#E7DBEF]/80 truncate max-w-[150px]">{c.plan}</td>
                    <td className="p-3 sm:p-4 font-bold text-emerald-400">{c.adherence}</td>
                    <td className="p-3 sm:p-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedClient(c.name);
                          setShowChatModal(true);
                        }}
                        className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#A56ABD]/20 text-[#A56ABD] hover:bg-[#A56ABD] hover:text-white font-bold transition-all"
                      >
                        Message
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* CHAT MODAL */}
      {showChatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg glass-card border border-white/20 p-5 sm:p-6 rounded-3xl space-y-4 shadow-2xl my-auto">
            <button
              onClick={() => setShowChatModal(false)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close chat modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading font-bold text-lg sm:text-xl text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#A56ABD]" />
              Direct Message: <span className="text-[#A56ABD] truncate">{selectedClient}</span>
            </h3>

            <form onSubmit={handleSendChat} className="space-y-3 sm:space-y-4">
              <textarea
                rows={4}
                required
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder={`Type workout tips or dietary adjustments for ${selectedClient}...`}
                className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-3 text-xs text-white focus:border-[#A56ABD] outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full gradient-purple-btn py-3 text-xs font-bold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Direct Feedback</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* VIDEO UPLOAD MODAL */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg glass-card border border-white/20 p-5 sm:p-6 rounded-3xl space-y-4 shadow-2xl my-auto">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close video upload modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading font-bold text-lg sm:text-xl text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-[#A56ABD]" />
              Publish Masterclass Exercise Video
            </h3>

            <form onSubmit={handleUploadVideo} className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#E7DBEF]">Exercise / Technique Title</label>
                <input
                  type="text"
                  required
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="e.g. Romanian Deadlift Hip Hinge Mastery"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#E7DBEF]">Target Muscle Group</label>
                <select className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none">
                  <option>Chest & Triceps Hypertrophy</option>
                  <option>Back & Posterior Chain</option>
                  <option>Quadriceps & Squat Form</option>
                  <option>Shoulders & Rotator Cuff</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full gradient-purple-btn py-3 text-xs font-bold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" />
                <span>Upload & Publish to Members</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
