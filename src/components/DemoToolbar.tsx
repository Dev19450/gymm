'use client';

import React from 'react';
import { useAppStore, UserRole } from '@/store/useAppStore';
import { ShieldCheck, User, UserCheck, Crown, Globe, LogIn } from 'lucide-react';

export const DemoToolbar: React.FC = () => {
  const { userRole, setUserRole, openAuth } = useAppStore();

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#0B0910]/95 backdrop-blur-md border-b border-[#A56ABD]/20 py-1 px-2 sm:px-4 text-[11px] sm:text-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 text-[#E7DBEF]/80 font-medium shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A56ABD] animate-pulse" />
          <span className="hidden xs:inline">Interactive Preview:</span>
          <span className="text-[#A56ABD] font-semibold uppercase tracking-wider text-[10px] sm:text-xs">
            [{userRole === 'guest' ? 'Landing' : `${userRole}`}]
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
          <button
            onClick={() => handleRoleChange('guest')}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full transition-all shrink-0 ${
              userRole === 'guest'
                ? 'bg-[#A56ABD] text-white font-semibold shadow-[0_0_12px_rgba(165,106,189,0.6)]'
                : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[10px] sm:text-xs">Landing</span>
          </button>

          <button
            onClick={() => handleRoleChange('member')}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full transition-all shrink-0 ${
              userRole === 'member'
                ? 'bg-[#A56ABD] text-white font-semibold shadow-[0_0_12px_rgba(165,106,189,0.6)]'
                : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[10px] sm:text-xs">Member</span>
          </button>

          <button
            onClick={() => handleRoleChange('trainer')}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full transition-all shrink-0 ${
              userRole === 'trainer'
                ? 'bg-[#A56ABD] text-white font-semibold shadow-[0_0_12px_rgba(165,106,189,0.6)]'
                : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <UserCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[10px] sm:text-xs">Trainer</span>
          </button>

          <button
            onClick={() => handleRoleChange('owner')}
            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full transition-all shrink-0 ${
              userRole === 'owner'
                ? 'bg-[#A56ABD] text-white font-semibold shadow-[0_0_12px_rgba(165,106,189,0.6)]'
                : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[10px] sm:text-xs">Owner</span>
          </button>

          <div className="h-3 sm:h-4 w-[1px] bg-white/20 mx-0.5 sm:mx-1 shrink-0" />

          <button
            onClick={() => openAuth('login')}
            className="flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-gradient-to-r from-[#49225B] to-[#6E3482] text-white font-medium hover:brightness-125 transition-all border border-[#A56ABD]/30 shrink-0"
          >
            <LogIn className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[10px] sm:text-xs">Auth</span>
          </button>
        </div>
      </div>
    </div>
  );
};

