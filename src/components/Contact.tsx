'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Phone, Mail, MapPin, Clock, Send, MessageCircle, Camera, CheckCircle2, 
  Sparkles, FileSpreadsheet, Download, Upload, RefreshCw, Trash2, Search,
  Plus, Eye, ChevronDown, ChevronUp, AlertCircle, FileText, Check, ArrowRight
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

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    message: '',
    interest: 'VIP Black Diamond' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<ContactLead | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  
  // XLSX Leads Database Viewer State
  const [showDatabase, setShowDatabase] = useState(false);
  const [leads, setLeads] = useState<ContactLead[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isImporting, setIsImporting] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch leads from XLSX on mount and when database is opened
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

  // Handle Form Submission -> Save to XLSX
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
        setSubmittedLead(data.data);
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
        // Update local leads list
        if (data.contacts) {
          setLeads(data.contacts);
        } else {
          fetchLeads();
        }
        setFormState({ name: '', email: '', phone: '', message: '', interest: 'VIP Black Diamond' });
      } else {
        setErrorMessage(data.error || 'Failed to save contact to Excel.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMessage(err?.message || 'Network error while connecting to Excel service.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Direct download of contacts.xlsx
  const handleDownloadXLSX = () => {
    const link = document.createElement('a');
    link.href = '/api/contact?download=true';
    link.download = 'contacts.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Update lead status in XLSX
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
      }
    } catch (err) {
      console.error('Error updating status in XLSX:', err);
    }
  };

  // Delete lead from XLSX
  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to remove this entry from contacts.xlsx?')) return;
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success && data.contacts) {
        setLeads(data.contacts);
      }
    } catch (err) {
      console.error('Error deleting lead from XLSX:', err);
    }
  };

  // Handle local XLSX file upload/import
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    setImportMessage('');

    try {
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          const bstr = evt.target?.result;
          const wb = XLSX.read(bstr, { type: 'binary' });
          const wsname = wb.SheetNames[0];
          const ws = wb.Sheets[wsname];
          const importedData = XLSX.utils.sheet_to_json<any>(ws);

          if (!importedData || importedData.length === 0) {
            setImportMessage('No valid rows found in selected file.');
            setIsImporting(false);
            return;
          }

          // Send to API import endpoint
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'import', contacts: importedData })
          });

          const resData = await res.json();
          if (resData.success) {
            setImportMessage(`Imported ${importedData.length} records into contacts.xlsx!`);
            confetti({ particleCount: 50, spread: 60 });
            if (resData.contacts) {
              setLeads(resData.contacts);
            } else {
              fetchLeads();
            }
          } else {
            setImportMessage(resData.error || 'Import failed.');
          }
        } catch (parseErr: any) {
          console.error('Excel parse error:', parseErr);
          setImportMessage('Failed to parse Excel file: ' + parseErr.message);
        } finally {
          setIsImporting(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsBinaryString(file);
    } catch (err: any) {
      console.error('File read error:', err);
      setImportMessage('File upload error: ' + err.message);
      setIsImporting(false);
    }
  };

  // Filtered Leads list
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

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#0B0910] relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#A56ABD]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect & Live XLSX Sync</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Contact <span className="text-gradient-purple">Absolute Fitness</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Have questions about memberships, private coaching, or club access? Send us a message. Inquiries are automatically processed and stored in our verified <span className="text-[#A56ABD] font-semibold">contacts.xlsx</span> ledger.
          </p>

          {/* Quick Database & Export Action Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              onClick={() => setShowDatabase(!showDatabase)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center gap-2 transition-all glow-purple-sm"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#A56ABD]" />
              <span>{showDatabase ? 'Hide XLSX Records' : 'View Contact Leads in XLSX'}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#A56ABD]/20 text-[#A56ABD] text-[10px]">
                {leads.length} Saved
              </span>
              {showDatabase ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={handleDownloadXLSX}
              className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-bold text-emerald-300 flex items-center gap-2 transition-all"
              title="Download latest contacts.xlsx spreadsheet file"
            >
              <Download className="w-4 h-4" />
              <span>Download contacts.xlsx</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLLAPSIBLE LIVE XLSX LEADS DATABASE VIEWER & MANAGER */}
        {/* ========================================================================= */}
        {showDatabase && (
          <div className="mb-12 glass-card p-5 sm:p-7 rounded-3xl border border-[#A56ABD]/40 space-y-5 animate-in fade-in-50 slide-in-from-top-4 duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">
                    Live contacts.xlsx Database
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    Synced with /data/contacts.xlsx
                  </span>
                </div>
                <p className="text-xs text-[#E7DBEF]/70 mt-1">
                  View, filter, update statuses, or import/export all contact inquiries directly in Excel format.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={fetchLeads}
                  disabled={isLoadingLeads}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeads ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>

                <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-[#A56ABD]" />
                  <span>{isImporting ? 'Importing...' : 'Import .xlsx'}</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>

                <button
                  onClick={handleDownloadXLSX}
                  className="gradient-purple-btn px-3.5 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 glow-purple"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export XLSX</span>
                </button>
              </div>
            </div>

            {importMessage && (
              <div className="p-3 rounded-xl bg-[#A56ABD]/20 border border-[#A56ABD]/40 text-xs text-[#E7DBEF] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#A56ABD] shrink-0" />
                <span>{importMessage}</span>
              </div>
            )}

            {/* Search & Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-8 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#E7DBEF]/50" />
                <input
                  type="text"
                  placeholder="Search by name, email, phone, inquiry text or Lead ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-[#E7DBEF]/40 focus:border-[#A56ABD] outline-none"
                />
              </div>

              <div className="sm:col-span-4 flex items-center gap-2">
                <span className="text-xs text-[#E7DBEF]/60 font-semibold whitespace-nowrap">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full bg-[#0B0910] border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white focus:border-[#A56ABD] outline-none"
                >
                  <option value="All">All Statuses ({leads.length})</option>
                  <option value="New Lead">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="VIP Member">VIP Member</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto rounded-2xl border border-white/10 max-h-96 overflow-y-auto">
              <table className="w-full text-left text-xs min-w-[700px]">
                <thead className="bg-white/5 sticky top-0 z-10 text-[#E7DBEF]/70 uppercase text-[10px] font-bold backdrop-blur-md border-b border-white/10">
                  <tr>
                    <th className="p-3">ID & Date</th>
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Contact Details</th>
                    <th className="p-3">Message / Enquiry</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-xs text-[#E7DBEF]/60">
                        {leads.length === 0 ? 'No contacts stored in contacts.xlsx yet. Submit the form below to create your first entry!' : 'No entries matched your search criteria.'}
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead) => (
                      <tr key={lead.ID} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 whitespace-nowrap">
                          <span className="font-mono font-bold text-[#A56ABD] block">{lead.ID}</span>
                          <span className="text-[10px] text-[#E7DBEF]/50">{lead['Date & Time']}</span>
                        </td>
                        <td className="p-3 font-semibold text-white">
                          <div>{lead['Full Name']}</div>
                          <span className="text-[10px] text-[#E7DBEF]/50">{lead.Source || 'Web Form'}</span>
                        </td>
                        <td className="p-3">
                          <div className="text-white font-mono text-[11px]">{lead['Email Address']}</div>
                          <div className="text-[10px] text-emerald-400 font-mono">{lead['Phone Number']}</div>
                        </td>
                        <td className="p-3 max-w-xs text-[#E7DBEF]/80 text-[11px] leading-relaxed">
                          <p className="line-clamp-2" title={lead['Message / Enquiry']}>
                            {lead['Message / Enquiry']}
                          </p>
                        </td>
                        <td className="p-3">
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
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDeleteLead(lead.ID)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 transition-all"
                            title="Delete entry from Excel"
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

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#E7DBEF]/60 pt-1">
              <span>Showing {filteredLeads.length} of {leads.length} contacts from Excel</span>
              <span className="font-mono">File Path: data/contacts.xlsx</span>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* MAIN CONTACT SECTION: INFO + FORM */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">

          {/* Left Column: Info Cards & Google Map Embed */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">

            <div className="glass-card p-5 sm:p-6 rounded-3xl space-y-4 border border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">Gym Contact Information</h3>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Staff On Duty
                </span>
              </div>

              <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3 text-[#E7DBEF]">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase">Location</span>
                    <span className="font-semibold leading-relaxed">C 501 5th-6th floor, home town 05, near Sv Square, opposite NISHAN PRIDE, New Ranip, Ahmedabad, Gujarat 382480</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[#E7DBEF]">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase">Phone Line</span>
                    <span className="font-semibold">+91 6353 547 917</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[#E7DBEF]">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase">Email Enquiries</span>
                    <span className="font-semibold break-all">vip@absolutefitness.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[#E7DBEF]">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#6E3482]/30 border border-[#A56ABD]/40 text-[#A56ABD] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[#E7DBEF]/60 block text-[10px] sm:text-[11px] font-bold uppercase">Opening Hours</span>
                    <span className="font-semibold text-emerald-400">6:00AM - 10:00PM</span>
                    <span className="text-[10px] sm:text-[11px] text-[#E7DBEF]/70 block">(Staffed 6:00 AM - 10:00 PM)</span>
                  </div>
                </div>
              </div>

              {/* Quick Connect Buttons */}
              <div className="pt-3 sm:pt-4 border-t border-white/10 flex gap-2 sm:gap-3">
                <a
                  href="https://www.instagram.com/absolutefitnessgym_newranip/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-2 sm:px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400 shrink-0" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://wa.me/6353547917"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-2 sm:px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Dark Styled Map Card */}
            <div className="relative h-52 sm:h-64 rounded-3xl overflow-hidden glass-card border border-white/10">
              <iframe
                title="Absolute Fitness Location Map"
                src="https://maps.google.com/maps?q=3HQ7%2BVR%20Ahmedabad%2C%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>

          </div>

          {/* Right Column: Contact Form with XLSX Writer */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-white/15 relative">
            
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">Send Us a Direct Message</h3>
                <p className="text-xs text-[#E7DBEF]/70 mt-0.5">Form submissions are automatically written into contacts.xlsx</p>
              </div>
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hidden sm:flex items-center gap-1.5 text-xs font-bold">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Auto-Saves to XLSX</span>
              </div>
            </div>

            {submittedLead ? (
              <div className="py-8 sm:py-10 text-center space-y-4 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto glow-purple-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-[#A56ABD] font-bold uppercase tracking-wider">
                    Lead ID: {submittedLead.ID}
                  </span>
                  <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                    Data Recorded in contacts.xlsx!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#E7DBEF]/80 max-w-md mx-auto">
                    Thank you <strong className="text-white">{submittedLead['Full Name']}</strong>. Your inquiry has been saved into the Excel sheet database at <span className="text-emerald-400 font-mono font-semibold">{submittedLead['Date & Time']}</span>.
                  </p>
                </div>

                {/* Lead Summary Card */}
                <div className="p-4 rounded-2xl bg-[#0B0910] border border-white/15 text-left text-xs text-[#E7DBEF] space-y-1.5 max-w-md mx-auto">
                  <div className="flex justify-between border-b border-white/10 pb-1">
                    <span className="text-[#E7DBEF]/60">Email Address:</span>
                    <span className="font-semibold text-white">{submittedLead['Email Address']}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1">
                    <span className="text-[#E7DBEF]/60">Phone Number:</span>
                    <span className="font-semibold text-white">{submittedLead['Phone Number']}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#E7DBEF]/60">Excel Status:</span>
                    <span className="text-emerald-400 font-bold">Saved in contacts.xlsx</span>
                  </div>
                </div>

                {/* Action buttons after submission */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handleDownloadXLSX}
                    className="gradient-purple-btn px-4 py-2.5 text-xs font-bold text-white rounded-xl glow-purple flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download contacts.xlsx</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowDatabase(true);
                      setSubmittedLead(null);
                    }}
                    className="px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4 text-[#A56ABD]" />
                    <span>View in Table</span>
                  </button>

                  <button
                    onClick={() => setSubmittedLead(null)}
                    className="px-4 py-2.5 text-xs font-semibold text-[#E7DBEF]/70 hover:text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="aarav@example.com"
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Mobile Phone Number</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Primary Interest</label>
                    <select
                      value={formState.interest}
                      onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none"
                    >
                      <option value="VIP Black Diamond">VIP Black Diamond Tier</option>
                      <option value="Pro Athlete Pass">Pro Athlete Pass</option>
                      <option value="Personal Coaching">1-on-1 Personal Coaching</option>
                      <option value="Power Yoga & Mobility">Power Yoga & Recovery</option>
                      <option value="General Inquiry">General Club Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs font-bold text-[#E7DBEF]">Your Enquiry / Goals</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us how we can help you achieve your athletic goals or what membership you wish to explore..."
                    className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 sm:p-3 text-xs text-white focus:border-[#A56ABD] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-purple-btn py-3.5 sm:py-4 text-xs font-extrabold uppercase tracking-wider text-white rounded-xl glow-purple flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Writing to contacts.xlsx...</span>
                    </>
                  ) : (
                    <>
                      <FileSpreadsheet className="w-4 h-4" />
                      <span>Send & Save to contacts.xlsx</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-16 sm:mt-24 border-t border-white/10 pt-12 sm:pt-16 pb-8 sm:pb-12 bg-[#08060c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">

          {/* Brand Info */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-[#A56ABD] shrink-0">
                <Image src="/images/logo.jpg" alt="Absolute Fitness Logo" fill className="object-cover" sizes="32px" />
              </div>
              <span className="font-heading font-extrabold text-base sm:text-lg text-white">
                ABSOLUTE <span className="text-[#A56ABD]">FITNESS</span>
              </span>
            </div>
            <p className="text-xs text-[#E7DBEF]/70 leading-relaxed">
              The premier athletic club engineered for high performance, luxury recovery, and AI-driven results.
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

          {/* Legal & VIP */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">Club Policies & Data</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs text-[#E7DBEF]/70">
              <li><button onClick={handleDownloadXLSX} className="hover:text-white transition-colors flex items-center gap-1.5 text-emerald-400 font-semibold"><Download className="w-3 h-3" /> Download contacts.xlsx</button></li>
              <li><a href="#contact" onClick={() => setShowDatabase(true)} className="hover:text-white transition-colors">View Inquiries Table</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-2.5 sm:space-y-3">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">VIP Newsletter</h4>
            <p className="text-xs text-[#E7DBEF]/70">Receive exclusive athletic tips and AI fitness updates.</p>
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
          <span>© 2026 Absolute Fitness Gym. All rights reserved. Contacts saved in contacts.xlsx</span>
          <span>Designed with Nike × Gymshark × Apple Aesthetics</span>
        </div>
      </footer>
    </section>
  );
};

