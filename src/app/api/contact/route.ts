import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

export interface ContactLead {
  ID: string;
  'Date & Time': string;
  'Full Name': string;
  'Email Address': string;
  'Phone Number': string;
  'Message / Enquiry': string;
  'Status': 'New Lead' | 'Contacted' | 'VIP Member' | 'Follow-up' | 'Archived' | string;
  'Source': string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'contacts.xlsx');
const PUBLIC_FILE_PATH = path.join(process.cwd(), 'public', 'contacts.xlsx');

// Initial default sample data if no file exists yet
const DEFAULT_SAMPLE_LEADS: ContactLead[] = [
  {
    ID: 'AF-109281',
    'Date & Time': '2026-08-08 17:30:00',
    'Full Name': 'Aarav Sharma',
    'Email Address': 'aarav.sharma@example.com',
    'Phone Number': '+91 98250 12345',
    'Message / Enquiry': 'Interested in Black Diamond VIP membership and personal coaching with Coach Tanvi.',
    'Status': 'New Lead',
    'Source': 'Website Contact Form'
  },
  {
    ID: 'AF-109282',
    'Date & Time': '2026-08-08 17:45:00',
    'Full Name': 'Priya Patel',
    'Email Address': 'priya.patel@example.com',
    'Phone Number': '+91 98980 67890',
    'Message / Enquiry': 'Inquiry regarding power yoga slots and nutrition consultation.',
    'Status': 'Contacted',
    'Source': 'Website Contact Form'
  }
];

// Helper to ensure data directory exists
function ensureDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
}

// Helper to read contacts from xlsx
export function readContactsFromExcel(): ContactLead[] {
  ensureDirectory();
  if (!fs.existsSync(FILE_PATH)) {
    // If file doesn't exist, initialize with sample leads
    writeContactsToExcel(DEFAULT_SAMPLE_LEADS);
    return DEFAULT_SAMPLE_LEADS;
  }
  try {
    const workbook = XLSX.readFile(FILE_PATH);
    const sheetName = workbook.SheetNames[0] || 'Contacts';
    const worksheet = workbook.Sheets[sheetName];
    if (!worksheet) return [];
    const data = XLSX.utils.sheet_to_json<ContactLead>(worksheet);
    return data;
  } catch (error) {
    console.error('Error reading contacts.xlsx:', error);
    return [];
  }
}

// Helper to write contacts to xlsx with styling & column widths
export function writeContactsToExcel(contacts: ContactLead[]) {
  ensureDirectory();
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(contacts);

  // Set column widths for readable Excel display
  worksheet['!cols'] = [
    { wch: 16 }, // ID
    { wch: 22 }, // Date & Time
    { wch: 26 }, // Full Name
    { wch: 30 }, // Email Address
    { wch: 20 }, // Phone Number
    { wch: 50 }, // Message / Enquiry
    { wch: 18 }, // Status
    { wch: 25 }, // Source
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Contact Inquiries');

  // Write to data directory
  XLSX.writeFile(workbook, FILE_PATH);

  // Also write to public directory for direct download availability
  try {
    XLSX.writeFile(workbook, PUBLIC_FILE_PATH);
  } catch (err) {
    console.warn('Could not write to public/contacts.xlsx:', err);
  }
}

// GET: Retrieve contact list OR download the .xlsx file directly
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const shouldDownload = searchParams.get('download') === 'true' || searchParams.get('export') === 'xlsx';
    const search = searchParams.get('search')?.toLowerCase();
    const status = searchParams.get('status');

    let contacts = readContactsFromExcel();

    if (shouldDownload) {
      if (!fs.existsSync(FILE_PATH)) {
        writeContactsToExcel(contacts);
      }

      const fileBuffer = fs.readFileSync(FILE_PATH);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          'Content-Disposition': 'attachment; filename="contacts.xlsx"',
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Cache-Control': 'no-store, max-age=0',
        },
      });
    }

    // Apply filtering if requested
    if (search) {
      contacts = contacts.filter((c) => 
        (c['Full Name'] && c['Full Name'].toLowerCase().includes(search)) ||
        (c['Email Address'] && c['Email Address'].toLowerCase().includes(search)) ||
        (c['Phone Number'] && c['Phone Number'].toLowerCase().includes(search)) ||
        (c['Message / Enquiry'] && c['Message / Enquiry'].toLowerCase().includes(search)) ||
        (c.ID && c.ID.toLowerCase().includes(search))
      );
    }

    if (status && status !== 'All') {
      contacts = contacts.filter((c) => c.Status === status);
    }

    return NextResponse.json({
      success: true,
      count: contacts.length,
      contacts: contacts,
      filePath: '/contacts.xlsx',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}

// POST: Add new contact inquiry or bulk import to .xlsx
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Check if bulk import
    if (body.action === 'import' && Array.isArray(body.contacts)) {
      const validContacts = body.contacts.map((c: any, index: number) => ({
        ID: c.ID || `AF-${Date.now().toString().slice(-6)}-${index}`,
        'Date & Time': c['Date & Time'] || new Date().toISOString().replace('T', ' ').substring(0, 19),
        'Full Name': String(c['Full Name'] || c.name || 'Unnamed').trim(),
        'Email Address': String(c['Email Address'] || c.email || 'no-email@example.com').trim(),
        'Phone Number': String(c['Phone Number'] || c.phone || 'N/A').trim(),
        'Message / Enquiry': String(c['Message / Enquiry'] || c.message || 'Imported contact').trim(),
        'Status': c.Status || c.status || 'New Lead',
        'Source': c.Source || c.source || 'Bulk XLSX Import',
      }));

      const existing = readContactsFromExcel();
      const updatedContacts = [...validContacts, ...existing];
      writeContactsToExcel(updatedContacts);

      return NextResponse.json({
        success: true,
        message: `Successfully imported ${validContacts.length} contacts into contacts.xlsx`,
        contacts: updatedContacts,
        totalCount: updatedContacts.length,
      });
    }

    const { name, email, phone, message, source, status } = body;

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: 'Name and Email are required fields' },
        { status: 400 }
      );
    }

    const existingContacts = readContactsFromExcel();

    const timestamp = new Date();
    const formattedDate = timestamp.toISOString().replace('T', ' ').substring(0, 19);
    const leadId = `AF-${Date.now().toString().slice(-6)}`;

    const newLead: ContactLead = {
      ID: leadId,
      'Date & Time': formattedDate,
      'Full Name': String(name).trim(),
      'Email Address': String(email).trim(),
      'Phone Number': phone ? String(phone).trim() : 'N/A',
      'Message / Enquiry': message ? String(message).trim() : 'General Inquiry',
      'Status': status || 'New Lead',
      'Source': source ? String(source) : 'Website Contact Form',
    };

    const updatedContacts = [newLead, ...existingContacts];
    writeContactsToExcel(updatedContacts);

    return NextResponse.json({
      success: true,
      message: 'Contact details successfully recorded and saved in contacts.xlsx',
      data: newLead,
      contacts: updatedContacts,
      totalCount: updatedContacts.length,
    });
  } catch (error: any) {
    console.error('Error saving contact to XLSX:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to save contact details' },
      { status: 500 }
    );
  }
}

// PUT: Update contact lead status or details in .xlsx
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, message, phone, email, name } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Lead ID is required for update' },
        { status: 400 }
      );
    }

    const contacts = readContactsFromExcel();
    let found = false;

    const updatedContacts = contacts.map((contact) => {
      if (contact.ID === id) {
        found = true;
        return {
          ...contact,
          ...(status ? { Status: status } : {}),
          ...(message ? { 'Message / Enquiry': message } : {}),
          ...(phone ? { 'Phone Number': phone } : {}),
          ...(email ? { 'Email Address': email } : {}),
          ...(name ? { 'Full Name': name } : {}),
        };
      }
      return contact;
    });

    if (!found) {
      return NextResponse.json(
        { success: false, error: `Lead with ID ${id} not found in contacts.xlsx` },
        { status: 404 }
      );
    }

    writeContactsToExcel(updatedContacts);

    return NextResponse.json({
      success: true,
      message: `Lead ${id} successfully updated in contacts.xlsx`,
      contacts: updatedContacts,
      totalCount: updatedContacts.length,
    });
  } catch (error: any) {
    console.error('Error updating contact in XLSX:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update contact in XLSX' },
      { status: 500 }
    );
  }
}

// DELETE: Remove a contact from .xlsx
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Lead ID is required for deletion' },
        { status: 400 }
      );
    }

    const contacts = readContactsFromExcel();
    const updatedContacts = contacts.filter((c) => c.ID !== id);

    if (updatedContacts.length === contacts.length) {
      return NextResponse.json(
        { success: false, error: `Lead with ID ${id} not found in contacts.xlsx` },
        { status: 404 }
      );
    }

    writeContactsToExcel(updatedContacts);

    return NextResponse.json({
      success: true,
      message: `Lead ${id} removed from contacts.xlsx`,
      contacts: updatedContacts,
      totalCount: updatedContacts.length,
    });
  } catch (error: any) {
    console.error('Error deleting contact from XLSX:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to delete contact' },
      { status: 500 }
    );
  }
}

