'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { 
  LayoutDashboard, Users, UserCheck, DollarSign, ShieldCheck, 
  Settings, LogOut, CheckCircle2, Megaphone, Send, Sparkles,
  FileSpreadsheet, Download, Upload, Trash2, Search, Plus, 
  RefreshCw, FileText, Phone, Mail, Clock, Eye, AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import * as XLSX from 'xlsx';

interface ContactLead {
  ID: string;
  'Date & Time': string;
  'Full Name': string;
  'Email Address': string;
  'Phone Number': string;
  'Message / Enquiry': string;
  'Status': string;
  'Source': string;
}

export const OwnerDashboard: React.FC = () => {
  const { currentUser, logout, addNotification } = useAppStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [announcement, setAnnouncement] = useState('');

  const [pendingTrainers, setPendingTrainers] = useState([
    { id: '1', name: 'Tanvi Rajput', exp: '8 Years', spec: 'Mobility & Rehab', status: 'Pending Review' },
    { id: '2', name: 'Dharmesh Rajak', exp: '7 Years', spec: 'Power Yoga & Mindset', status: 'Pending Review' },
  ]);

  // Contact Inquiries (XLSX) State
  const [leads, setLeads] = useState<ContactLead[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [manualForm, setManualForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    status: 'New Lead',
    source: 'Executive Console Manual Entry'
  });
  const [importStatus, setImportStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch leads from XLSX
  const fetchLeads = async () => {
    setIsLoadingLeads(true);
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      if (data.success && Array.isArray(data.contacts)) {
        setLeads(data.contacts);
      }
    } catch (err) {
      console.error('Failed to read from contacts.xlsx:', err);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleApproveTrainer = (id: string, name: string) => {
    confetti({ particleCount: 50, spread: 60 });
    setPendingTrainers(pendingTrainers.filter(t => t.id !== id));
    addNotification('Trainer Approved', `${name} is now an active certified coach.`);
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcement.trim()) return;
    confetti({ particleCount: 60, spread: 70 });
    addNotification('VIP Gym Broadcast Sent', announcement);
    setAnnouncement('');
  };

  // Download contacts.xlsx directly
  const handleDownloadXLSX = () => {
    const link = document.createElement('a');
    link.href = '/api/contact?download=true';
    link.download = 'contacts.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Update lead status
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      const data = await res.json();
      if (data.success && data.contacts) {
        setLeads(data.contacts);
        addNotification('Lead Updated', `Lead ${id} marked as ${newStatus}.`);
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Delete lead
  const handleDeleteLead = async (id: string) => {
    if (!confirm(`Are you sure you want to remove lead ${id} from contacts.xlsx?`)) return;
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success && data.contacts) {
        setLeads(data.contacts);
        addNotification('Lead Removed', `Lead ${id} deleted from contacts.xlsx.`);
      }
    } catch (err) {
      console.error('Error deleting lead:', err);
    }
  };

  // Add Manual Lead
  const handleAddManualLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(manualForm)
      });
      const data = await res.json();
      if (data.success) {
        confetti({ particleCount: 60, spread: 70 });
        if (data.contacts) setLeads(data.contacts);
        else fetchLeads();
        setIsManualModalOpen(false);
        setManualForm({
          name: '',
          email: '',
          phone: '',
          message: '',
          status: 'New Lead',
          source: 'Executive Console Manual Entry'
        });
        addNotification('Lead Added to XLSX', `Recorded ${manualForm.name} into contacts.xlsx`);
      }
    } catch (err) {
      console.error('Error adding manual lead:', err);
    }
  };

  // Import XLSX file
  const handleImportXLSX = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const imported = XLSX.utils.sheet_to_json<any>(ws);

        if (!imported || imported.length === 0) {
          setImportStatus('No rows found in uploaded sheet.');
          return;
        }

        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'import', contacts: imported })
        });
        const resData = await res.json();
        if (resData.success) {
          confetti({ particleCount: 50, spread: 60 });
          setImportStatus(`Imported ${imported.length} rows into contacts.xlsx!`);
          if (resData.contacts) setLeads(resData.contacts);
          else fetchLeads();
        }
      } catch (err: any) {
        setImportStatus('Failed to parse file: ' + err.message);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsBinaryString(file);
  };

  // Filtered Leads
  const filteredLeads = leads.filter((l) => {
    const matchSearch =
      !searchTerm ||
      (l['Full Name'] && l['Full Name'].toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l['Email Address'] && l['Email Address'].toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l['Phone Number'] && l['Phone Number'].toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l['Message / Enquiry'] && l['Message / Enquiry'].toLowerCase().includes(searchTerm.toLowerCase())) ||
      (l.ID && l.ID.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchStatus = statusFilter === 'All' || l.Status === statusFilter;
    return matchSearch && matchStatus;
  });

  const newLeadsCount = leads.filter(l => l.Status === 'New Lead').length;
  const contactedCount = leads.filter(l => l.Status === 'Contacted').length;
  const vipCount = leads.filter(l => l.Status === 'VIP Member').length;

  const navItems = [
    { id: 'dashboard', label: 'Management', icon: LayoutDashboard },
    { id: 'contacts', label: 'Contact Leads (XLSX)', icon: FileSpreadsheet, badge: leads.length },
    { id: 'revenue', label: 'Financials', icon: DollarSign },
    { id: 'trainers', label: 'Trainer Approvals', icon: UserCheck, badge: pendingTrainers.length },
    { id: 'members', label: 'Member Database', icon: Users },
    { id: 'announcements', label: 'Gym Broadcasts', icon: Megaphone },
    { id: 'security', label: 'Access Control', icon: ShieldCheck },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0B0910] text-[#E7DBEF] pt-20 flex flex-col md:flex-row">
      
      {/* Desktop Sidebar Navigation (>= 768px) */}
      <aside className="hidden md:flex w-64 bg-[#08060c] border-r border-white/10 p-6 flex-col justify-between shrink-0 min-h-[calc(100vh-5rem)]">
        <div className="space-y-6">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-full bg-[#6E3482] flex items-center justify-center text-white font-bold font-heading glow-purple-sm shrink-0">
              {currentUser?.name ? currentUser.name[0] : 'O'}
            </div>
            <div className="overflow-hidden min-w-0">
              <h4 className="text-sm font-bold text-white truncate">{currentUser?.name || 'Gym Owner'}</h4>
              <span className="text-[10px] text-amber-400 font-semibold block uppercase tracking-wider">
                Founder & Executive
              </span>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                      : 'text-[#E7DBEF]/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#A56ABD]/20 text-[#A56ABD]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout Owner Console</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sticky Tab Pill Bar (< 768px) */}
      <div className="md:hidden bg-[#08060c] border-b border-white/10 px-4 py-3 sticky top-16 z-30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#6E3482] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {currentUser?.name ? currentUser.name[0] : 'O'}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{currentUser?.name || 'Gym Owner'}</span>
              <span className="text-[9px] text-amber-400 font-semibold uppercase">Active: {activeTab}</span>
            </div>
          </div>
          <button onClick={logout} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#A56ABD] text-white shadow-[0_0_10px_rgba(165,106,189,0.5)]'
                    : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1 py-0.2 rounded-full bg-white/20 text-[9px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6">
          <div>
            <span className="text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-widest block">
              Absolute Fitness Executive Dashboard
            </span>
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white mt-0.5 sm:mt-1">
              Executive Console: <span className="text-gradient-purple">Ahmedabad Flagship</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadXLSX}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition-all"
              title="Download contacts.xlsx spreadsheet"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export contacts.xlsx</span>
            </button>
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs border border-emerald-500/30 hidden sm:inline-block">
              Club Status: 100% Operational
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB: CONTACT LEADS (XLSX DATABASE) */}
        {/* ========================================================================= */}
        {activeTab === 'contacts' && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            
            {/* METRICS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Total XLSX Records</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">{leads.length} Leads</h3>
                <span className="text-[11px] text-emerald-400 font-semibold block">Stored in data/contacts.xlsx</span>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">New Inquiries</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-amber-400">{newLeadsCount} Pending</h3>
                <span className="text-[11px] text-amber-300 font-semibold block">Requires Concierge Callback</span>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Contacted Inquiries</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-blue-400">{contactedCount} Follow-ups</h3>
                <span className="text-[11px] text-blue-300 font-semibold block">In active discussion</span>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Converted VIP Members</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-400">{vipCount} Enrolled</h3>
                <span className="text-[11px] text-emerald-300 font-semibold block">
                  {leads.length > 0 ? `${Math.round((vipCount / leads.length) * 100)}% Conversion Rate` : '0%'}
                </span>
              </div>
            </div>

            {/* ACTION TOOLBAR & SEARCH */}
            <div className="glass-card p-5 sm:p-6 rounded-3xl border border-white/15 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-[#A56ABD]" />
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">
                    Master contacts.xlsx Ledger
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={fetchLeads}
                    disabled={isLoadingLeads}
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeads ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>

                  <button
                    onClick={() => setIsManualModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#A56ABD]" />
                    <span>Add Manual Lead</span>
                  </button>

                  <label className="cursor-pointer px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Import .xlsx</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      className="hidden"
                      onChange={handleImportXLSX}
                    />
                  </label>

                  <button
                    onClick={handleDownloadXLSX}
                    className="gradient-purple-btn px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 glow-purple"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download contacts.xlsx</span>
                  </button>
                </div>
              </div>

              {importStatus && (
                <div className="p-3 rounded-xl bg-[#A56ABD]/20 border border-[#A56ABD]/40 text-xs text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#A56ABD]" />
                  <span>{importStatus}</span>
                </div>
              )}

              {/* Search & Filter */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
                <div className="sm:col-span-8 relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#E7DBEF]/50" />
                  <input
                    type="text"
                    placeholder="Search by Lead ID, Full Name, Email, Phone, or Inquiry details..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-[#0B0910] border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder:text-[#E7DBEF]/40 focus:border-[#A56ABD] outline-none"
                  />
                </div>

                <div className="sm:col-span-4 flex items-center gap-2">
                  <span className="text-xs text-[#E7DBEF]/60 font-semibold whitespace-nowrap">Filter Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full bg-[#0B0910] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                  >
                    <option value="All">All Leads ({leads.length})</option>
                    <option value="New Lead">New Lead ({newLeadsCount})</option>
                    <option value="Contacted">Contacted ({contactedCount})</option>
                    <option value="VIP Member">VIP Member ({vipCount})</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Full XLSX Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-xs min-w-[760px]">
                  <thead className="bg-white/5 border-b border-white/10 text-[#E7DBEF]/70 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="p-3.5">ID / Date</th>
                      <th className="p-3.5">Athlete / Candidate</th>
                      <th className="p-3.5">Contact Line</th>
                      <th className="p-3.5">Enquiry / Goals</th>
                      <th className="p-3.5">Lead Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-xs text-[#E7DBEF]/60">
                          No inquiries found. When visitors submit the contact form, leads appear here in real time.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => (
                        <tr key={lead.ID} className="hover:bg-white/5 transition-colors">
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="font-mono font-bold text-[#A56ABD] block">{lead.ID}</span>
                            <span className="text-[10px] text-[#E7DBEF]/50">{lead['Date & Time']}</span>
                          </td>
                          <td className="p-3.5 font-bold text-white">
                            <div>{lead['Full Name']}</div>
                            <span className="text-[10px] text-[#E7DBEF]/50 font-normal">{lead.Source}</span>
                          </td>
                          <td className="p-3.5">
                            <div className="text-white font-mono text-[11px]">{lead['Email Address']}</div>
                            <div className="text-[10px] text-emerald-400 font-mono">{lead['Phone Number']}</div>
                          </td>
                          <td className="p-3.5 max-w-xs text-[#E7DBEF]/80 text-[11px] leading-relaxed">
                            <p className="line-clamp-2" title={lead['Message / Enquiry']}>
                              {lead['Message / Enquiry']}
                            </p>
                          </td>
                          <td className="p-3.5">
                            <select
                              value={lead.Status}
                              onChange={(e) => handleUpdateStatus(lead.ID, e.target.value)}
                              className={`text-[10px] font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer ${
                                lead.Status === 'New Lead'
                                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                  : lead.Status === 'Contacted'
                                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                                  : lead.Status === 'VIP Member'
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : 'bg-white/10 text-white/70 border-white/20'
                              }`}
                            >
                              <option value="New Lead" className="bg-[#0B0910] text-amber-300">New Lead</option>
                              <option value="Contacted" className="bg-[#0B0910] text-blue-300">Contacted</option>
                              <option value="VIP Member" className="bg-[#0B0910] text-emerald-300">VIP Member</option>
                              <option value="Archived" className="bg-[#0B0910] text-gray-400">Archived</option>
                            </select>
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => handleDeleteLead(lead.ID)}
                              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-all"
                              title="Delete row from contacts.xlsx"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#E7DBEF]/60 pt-2 border-t border-white/10">
                <span>Showing {filteredLeads.length} of {leads.length} leads stored in contacts.xlsx</span>
                <span className="font-mono">Server Sync: Active (/data/contacts.xlsx)</span>
              </div>
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB: MANAGEMENT DASHBOARD (OVERVIEW) */}
        {/* ========================================================================= */}
        {activeTab === 'dashboard' && (
          <>
            {/* METRICS SUMMARY GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Monthly Revenue</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-emerald-400">₹8,42,000</h3>
                <span className="text-[11px] text-emerald-400 font-semibold block">+14.2% vs last month</span>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Active Members</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">428 Athletes</h3>
                <span className="text-[11px] text-[#A56ABD] font-semibold block">84% Pro / VIP Tier</span>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Contact Leads (XLSX)</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-amber-400">
                  {leads.length} Inquiries
                </h3>
                <button
                  onClick={() => setActiveTab('contacts')}
                  className="text-[11px] text-[#A56ABD] hover:underline font-semibold block"
                >
                  View & Manage Inquiries →
                </button>
              </div>
              <div className="glass-card-hover p-5 sm:p-6 rounded-3xl border border-white/10 space-y-2 sm:space-y-3">
                <span className="text-xs font-bold text-[#E7DBEF]/60 uppercase">Trainer Queue</span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#A56ABD]">
                  {pendingTrainers.length} Pending
                </h3>
                <span className="text-[11px] text-emerald-400 font-semibold block">Needs Review</span>
              </div>
            </div>

            {/* PENDING TRAINER APPROVALS & BROADCAST NOTICES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              <div className="lg:col-span-7 glass-card p-5 sm:p-8 rounded-3xl border border-white/15 space-y-4">
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#A56ABD]" />
                  Pending Trainer Applications
                </h3>

                {pendingTrainers.length === 0 ? (
                  <div className="py-8 text-center text-xs text-emerald-400 font-semibold bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                    <CheckCircle2 className="w-6 h-6 mx-auto mb-1" />
                    All trainer applications have been reviewed and approved!
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full text-left text-xs min-w-[450px]">
                      <thead className="bg-white/5 border-b border-white/10 text-[#E7DBEF]/60 uppercase text-[10px] font-bold">
                        <tr>
                          <th className="p-3 sm:p-4">Coach Candidate</th>
                          <th className="p-3 sm:p-4">Experience</th>
                          <th className="p-3 sm:p-4">Specialization</th>
                          <th className="p-3 sm:p-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {pendingTrainers.map((t) => (
                          <tr key={t.id} className="hover:bg-white/5 transition-colors">
                            <td className="p-3 sm:p-4 font-bold text-white truncate">{t.name}</td>
                            <td className="p-3 sm:p-4 text-[#E7DBEF]/80">{t.exp}</td>
                            <td className="p-3 sm:p-4 text-[#A56ABD] font-semibold truncate max-w-[130px]">{t.spec}</td>
                            <td className="p-3 sm:p-4 text-right">
                              <button
                                onClick={() => handleApproveTrainer(t.id, t.name)}
                                className="gradient-purple-btn px-3 py-1.5 text-xs font-bold text-white rounded-lg glow-purple"
                              >
                                Approve
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 glass-card p-5 sm:p-8 rounded-3xl border border-white/15 space-y-4">
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-[#A56ABD]" />
                  Broadcast Notification to All Members
                </h3>
                
                <form onSubmit={handlePostAnnouncement} className="space-y-3.5 sm:space-y-4">
                  <textarea
                    rows={4}
                    required
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    placeholder="e.g. Free Cryotherapy & Sauna guest weekend this Saturday! All member tiers welcome."
                    className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-3 text-xs text-white focus:border-[#A56ABD] outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full gradient-purple-btn py-3 sm:py-3.5 text-xs font-bold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Push Notification to All 428 Members</span>
                  </button>
                </form>
              </div>
            </div>
          </>
        )}

        {/* OTHER TABS PLACEHOLDER (Financials, Members, etc.) */}
        {activeTab !== 'dashboard' && activeTab !== 'contacts' && (
          <div className="glass-card p-8 rounded-3xl border border-white/10 text-center space-y-3">
            <h3 className="font-heading font-bold text-xl text-white capitalize">{activeTab} Console</h3>
            <p className="text-xs text-[#E7DBEF]/70">
              Active module for Absolute Fitness Ahmedabad flagship operations.
            </p>
            <button
              onClick={() => setActiveTab('contacts')}
              className="gradient-purple-btn px-4 py-2 text-xs font-bold text-white rounded-xl"
            >
              Go to Contact Inquiries (XLSX)
            </button>
          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* MANUAL LEAD CREATION MODAL */}
      {/* ========================================================================= */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-md glass-card border border-white/20 p-6 rounded-3xl space-y-4 shadow-2xl">
            <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#A56ABD]" />
              Add Lead to contacts.xlsx
            </h3>

            <form onSubmit={handleAddManualLead} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#E7DBEF]">Full Name *</label>
                <input
                  type="text"
                  required
                  value={manualForm.name}
                  onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#E7DBEF]">Email Address *</label>
                <input
                  type="email"
                  required
                  value={manualForm.email}
                  onChange={(e) => setManualForm({ ...manualForm, email: e.target.value })}
                  placeholder="ramesh@example.com"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#E7DBEF]">Phone Number</label>
                <input
                  type="tel"
                  value={manualForm.phone}
                  onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
                  placeholder="+91 98980 12345"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#E7DBEF]">Inquiry Details</label>
                <textarea
                  rows={3}
                  value={manualForm.message}
                  onChange={(e) => setManualForm({ ...manualForm, message: e.target.value })}
                  placeholder="Walk-in inquiry for Black Diamond membership"
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#E7DBEF]">Lead Status</label>
                <select
                  value={manualForm.status}
                  onChange={(e) => setManualForm({ ...manualForm, status: e.target.value })}
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                >
                  <option value="New Lead">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="VIP Member">VIP Member</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/10 text-xs font-semibold text-white hover:bg-white/15"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 gradient-purple-btn py-2.5 rounded-xl text-xs font-bold text-white glow-purple"
                >
                  Save to XLSX
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
