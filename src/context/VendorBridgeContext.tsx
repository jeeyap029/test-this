'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// ==========================================
// Types & Interfaces
// ==========================================

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'officer' | 'manager' | 'vendor';
  vendorId?: string; // If role is vendor
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contactName: string;
  email: string;
  phone: string;
  gst: string;
  address: string;
  rating: number;
  status: 'Active' | 'Pending' | 'Suspended';
}

export interface RFQItem {
  name: string;
  desc: string;
  qty: number;
}

export interface RFQ {
  id: string;
  title: string;
  description: string;
  items: RFQItem[];
  deadline: string;
  invitedVendors: string[]; // Vendor IDs
  status: 'Draft' | 'Published' | 'PendingApproval' | 'Approved' | 'Closed';
  createdBy: string;
  createdAt: string;
}

export interface QuoteItem {
  name: string;
  price: number;
  total: number;
}

export interface Quotation {
  id: string;
  rfqId: string;
  vendorId: string;
  items: QuoteItem[];
  deliveryTimeline: number; // in days
  notes: string;
  status: 'Submitted' | 'PendingApproval' | 'Accepted' | 'Rejected';
  submittedAt: string;
}

export interface Approval {
  id: string;
  rfqId: string;
  quoteId: string;
  requestedBy: string;
  remarks: string;
  approverRemarks?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  approver?: string;
  date: string;
}

export interface POItem {
  name: string;
  desc: string;
  qty: number;
  price: number;
  total: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  rfqId: string;
  quoteId: string;
  vendorId: string;
  date: string;
  items: POItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  status: 'Issued' | 'Accepted';
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  poNumber: string;
  poId: string;
  date: string;
  items: POItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  status: 'Paid' | 'Unpaid' | 'Overdue';
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  message: string;
  user: string;
  role: string;
  category: 'auth' | 'vendor' | 'rfq' | 'quotation' | 'approval' | 'document' | 'general';
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  timestamp: string;
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

// Global Context Properties
interface VendorBridgeContextType {
  currentUser: User | null;
  vendors: Vendor[];
  rfqs: RFQ[];
  quotations: Quotation[];
  approvals: Approval[];
  purchaseOrders: PurchaseOrder[];
  invoices: Invoice[];
  activityLogs: ActivityLog[];
  notifications: Notification[];
  toasts: ToastMessage[];
  
  // Auth
  login: (email: string, role: User['role']) => boolean; // Bypass pwd for easy testing
  logout: () => void;
  signup: (name: string, email: string, role: User['role'], vendorName?: string, category?: string, gst?: string) => boolean;
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  switchRole: (role: User['role']) => void;
  
  // Actions
  registerVendor: (vendor: Omit<Vendor, 'id' | 'rating' | 'status'>) => void;
  updateVendorStatus: (id: string, status: Vendor['status']) => void;
  createRFQ: (title: string, description: string, items: RFQItem[], deadline: string, invitedVendors: string[], isDraft: boolean) => void;
  submitQuotation: (rfqId: string, pricing: { name: string; price: number }[], deliveryTimeline: number, notes: string) => void;
  compareAndSelectQuote: (rfqId: string, quoteId: string, remarks: string) => void;
  processApproval: (approvalId: string, status: 'Approved' | 'Rejected', remarks: string) => void;
  generatePO: (quoteId: string) => void;
  generateInvoice: (poId: string) => void;
  payInvoice: (invoiceId: string) => void;
  sendEmailInvoice: (invoiceId: string, email: string) => void;
  clearDatabase: () => void;
}

const VendorBridgeContext = createContext<VendorBridgeContextType | undefined>(undefined);

// ==========================================
// Default Mock Data
// ==========================================

const DEFAULT_VENDORS: Vendor[] = [
  {
    id: 'v-1',
    name: 'Apex Tech Solutions',
    category: 'IT & Technology',
    contactName: 'Vikram Mehta',
    email: 'vendor-apex@vendorbridge.com',
    phone: '+91 98765 43210',
    gst: '27AAAAA1111A1Z1',
    address: 'A-404, Tech Park, BKC, Mumbai, MH',
    rating: 4.8,
    status: 'Active'
  },
  {
    id: 'v-2',
    name: 'Nexus Logistics',
    category: 'Logistics & Shipping',
    contactName: 'Neha Gupta',
    email: 'vendor-nexus@vendorbridge.com',
    phone: '+91 98765 12345',
    gst: '24BBBBB2222B2Z2',
    address: 'Building 12, Logistic Hub, Sanand, Ahmedabad, GJ',
    rating: 4.5,
    status: 'Active'
  },
  {
    id: 'v-3',
    name: 'Zenith Office Supplies',
    category: 'Office Supplies & Stationery',
    contactName: 'Rajesh Patel',
    email: 'zenith@vendorbridge.com',
    phone: '+91 99887 76655',
    gst: '24CCCCC3333C3Z3',
    address: 'Shop 4, Market Plaza, CG Road, Ahmedabad, GJ',
    rating: 4.2,
    status: 'Active'
  },
  {
    id: 'v-4',
    name: 'Prompt Maintenance Services',
    category: 'Facilities & Maintenance',
    contactName: 'Sanjay Dutt',
    email: 'prompt@vendorbridge.com',
    phone: '+91 91234 56789',
    gst: '27DDDDD4444D4Z4',
    address: 'Office 102, Shanti Complex, Pune, MH',
    rating: 3.9,
    status: 'Pending'
  }
];

const DEFAULT_RFQS: RFQ[] = [
  {
    id: 'rfq-1',
    title: 'Enterprise Server Hardware Upgrade',
    description: 'Procurement of rack-mountable high-performance server hardware for our local data center.',
    items: [{ name: 'Rack Server 2U', desc: 'Dual Intel Xeon, 128GB RAM, 2TB SSD', qty: 2 }],
    deadline: '2026-06-25',
    invitedVendors: ['v-1', 'v-2'],
    status: 'Approved',
    createdBy: 'Aarav Sharma',
    createdAt: '2026-06-01T10:00:00.000Z'
  },
  {
    id: 'rfq-2',
    title: 'Corporate Office Furniture Refresh',
    description: 'Supply of high-quality ergonomic mesh office chairs and adjustable desks for Ahmedabad HQ.',
    items: [
      { name: 'Ergonomic Mesh Chair', desc: 'Lumbar support, adjustable 3D armrests', qty: 30 },
      { name: 'Standing Desk', desc: 'Motorized dual-motor adjustable desk', qty: 10 }
    ],
    deadline: '2026-06-30',
    invitedVendors: ['v-3'],
    status: 'Published',
    createdBy: 'Aarav Sharma',
    createdAt: '2026-06-03T11:30:00.000Z'
  },
  {
    id: 'rfq-3',
    title: 'Bulk Office Stationery Supply',
    description: 'Bi-annual office supplies including A4 paper rims, notebooks, pens, and desk accessories.',
    items: [
      { name: 'A4 Paper Rim Box', desc: '80 GSM, pack of 5 rims', qty: 50 },
      { name: 'Standard Stationery Kit', desc: 'Pens, staplers, notepad, paperclips', qty: 100 }
    ],
    deadline: '2026-06-12',
    invitedVendors: ['v-3'],
    status: 'Draft',
    createdBy: 'Aarav Sharma',
    createdAt: '2026-06-05T09:00:00.000Z'
  }
];

const DEFAULT_QUOTATIONS: Quotation[] = [
  {
    id: 'q-1',
    rfqId: 'rfq-1',
    vendorId: 'v-1',
    items: [{ name: 'Rack Server 2U', price: 185000, total: 370000 }],
    deliveryTimeline: 10,
    notes: 'Includes 3-year on-site manufacturer warranty and mounting rails.',
    status: 'Accepted',
    submittedAt: '2026-06-02T14:15:00.000Z'
  },
  {
    id: 'q-2',
    rfqId: 'rfq-1',
    vendorId: 'v-2',
    items: [{ name: 'Rack Server 2U', price: 195000, total: 390000 }],
    deliveryTimeline: 7,
    notes: 'Includes expedited shipping and installation support.',
    status: 'Rejected',
    submittedAt: '2026-06-02T16:00:00.000Z'
  }
];

const DEFAULT_APPROVALS: Approval[] = [
  {
    id: 'app-1',
    rfqId: 'rfq-1',
    quoteId: 'q-1',
    requestedBy: 'Aarav Sharma',
    remarks: 'Vendor Apex is offering the lowest price and fits within our quarterly budget. 3 years warranty included.',
    approverRemarks: 'Approved, budget verified and vendor rating is highly satisfactory.',
    status: 'Approved',
    approver: 'Meera Nair',
    date: '2026-06-03T15:20:00.000Z'
  }
];

const DEFAULT_POS: PurchaseOrder[] = [
  {
    id: 'po-1',
    poNumber: 'PO-2026-0001',
    rfqId: 'rfq-1',
    quoteId: 'q-1',
    vendorId: 'v-1',
    date: '2026-06-04T09:30:00.000Z',
    items: [{ name: 'Rack Server 2U', desc: 'Dual Intel Xeon, 128GB RAM, 2TB SSD', qty: 2, price: 185000, total: 370000 }],
    subtotal: 370000,
    taxRate: 18,
    taxAmount: 66600,
    totalAmount: 436600,
    status: 'Issued'
  }
];

const DEFAULT_INVOICES: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2026-0001',
    poNumber: 'PO-2026-0001',
    poId: 'po-1',
    date: '2026-06-05T10:00:00.000Z',
    items: [{ name: 'Rack Server 2U', desc: 'Dual Intel Xeon, 128GB RAM, 2TB SSD', qty: 2, price: 185000, total: 370000 }],
    subtotal: 370000,
    taxRate: 18,
    taxAmount: 66600,
    totalAmount: 436600,
    status: 'Unpaid'
  }
];

const DEFAULT_LOGS: ActivityLog[] = [
  { id: 'log-1', timestamp: '2026-06-01T10:05:00.000Z', message: 'Procurement Officer Aarav Sharma created RFQ "Enterprise Server Hardware Upgrade" (rfq-1) as Draft.', user: 'Aarav Sharma', role: 'officer', category: 'rfq' },
  { id: 'log-2', timestamp: '2026-06-01T11:00:00.000Z', message: 'Procurement Officer Aarav Sharma published RFQ "Enterprise Server Hardware Upgrade" (rfq-1) and invited Apex Tech Solutions and Nexus Logistics.', user: 'Aarav Sharma', role: 'officer', category: 'rfq' },
  { id: 'log-3', timestamp: '2026-06-02T14:15:00.000Z', message: 'Vendor Apex Tech Solutions submitted quotation (q-1) for RFQ (rfq-1).', user: 'Vikram Mehta', role: 'vendor', category: 'quotation' },
  { id: 'log-4', timestamp: '2026-06-02T16:00:00.000Z', message: 'Vendor Nexus Logistics submitted quotation (q-2) for RFQ (rfq-1).', user: 'Neha Gupta', role: 'vendor', category: 'quotation' },
  { id: 'log-5', timestamp: '2026-06-03T11:00:00.000Z', message: 'Procurement Officer Aarav Sharma submitted RFQ (rfq-1) and Quotation (q-1) to Manager for approval.', user: 'Aarav Sharma', role: 'officer', category: 'approval' },
  { id: 'log-6', timestamp: '2026-06-03T15:20:00.000Z', message: 'Manager Meera Nair approved Quotation (q-1) for RFQ (rfq-1). Remarks: "Approved, budget verified and vendor rating is highly satisfactory."', user: 'Meera Nair', role: 'manager', category: 'approval' },
  { id: 'log-7', timestamp: '2026-06-04T09:30:00.000Z', message: 'Purchase Order PO-2026-0001 generated for Apex Tech Solutions by Aarav Sharma.', user: 'Aarav Sharma', role: 'officer', category: 'document' },
  { id: 'log-8', timestamp: '2026-06-05T10:00:00.000Z', message: 'Invoice INV-2026-0001 generated from PO-2026-0001.', user: 'Aarav Sharma', role: 'officer', category: 'document' }
];

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: 'n-1', userId: 'manager', message: 'New Approval Request pending for RFQ: Enterprise Server Hardware Upgrade', read: false, timestamp: '2026-06-03T11:00:00.000Z' },
  { id: 'n-2', userId: 'officer', message: 'RFQ: Enterprise Server Hardware Upgrade has been approved by Meera Nair', read: false, timestamp: '2026-06-03T15:20:00.000Z' }
];

// ==========================================
// Provider Component
// ==========================================

export const VendorBridgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Database States
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const db = localStorage.getItem('vendorbridge_db');
      if (db) {
        try {
          const parsed = JSON.parse(db);
          setVendors(parsed.vendors || DEFAULT_VENDORS);
          setRfqs(parsed.rfqs || DEFAULT_RFQS);
          setQuotations(parsed.quotations || DEFAULT_QUOTATIONS);
          setApprovals(parsed.approvals || DEFAULT_APPROVALS);
          setPurchaseOrders(parsed.purchaseOrders || DEFAULT_POS);
          setInvoices(parsed.invoices || DEFAULT_INVOICES);
          setActivityLogs(parsed.activityLogs || DEFAULT_LOGS);
          setNotifications(parsed.notifications || DEFAULT_NOTIFICATIONS);
        } catch (e) {
          console.error("Error parsing VendorBridge local database, resetting to defaults", e);
          resetToDefaults();
        }
      } else {
        resetToDefaults();
      }

      // Check current session
      const session = localStorage.getItem('vendorbridge_session');
      if (session) {
        try {
          setCurrentUser(JSON.parse(session));
        } catch (e) {
          localStorage.removeItem('vendorbridge_session');
        }
      }
    }
  }, []);

  // Sync back to localStorage whenever state changes
  const saveToLocalDb = (updatedState: Partial<{
    vendors: Vendor[];
    rfqs: RFQ[];
    quotations: Quotation[];
    approvals: Approval[];
    purchaseOrders: PurchaseOrder[];
    invoices: Invoice[];
    activityLogs: ActivityLog[];
    notifications: Notification[];
  }>) => {
    if (typeof window !== 'undefined') {
      const dbStr = localStorage.getItem('vendorbridge_db') || '{}';
      let db = {};
      try {
        db = JSON.parse(dbStr);
      } catch (e) {}

      const newDb = {
        ...db,
        vendors: updatedState.vendors !== undefined ? updatedState.vendors : vendors,
        rfqs: updatedState.rfqs !== undefined ? updatedState.rfqs : rfqs,
        quotations: updatedState.quotations !== undefined ? updatedState.quotations : quotations,
        approvals: updatedState.approvals !== undefined ? updatedState.approvals : approvals,
        purchaseOrders: updatedState.purchaseOrders !== undefined ? updatedState.purchaseOrders : purchaseOrders,
        invoices: updatedState.invoices !== undefined ? updatedState.invoices : invoices,
        activityLogs: updatedState.activityLogs !== undefined ? updatedState.activityLogs : activityLogs,
        notifications: updatedState.notifications !== undefined ? updatedState.notifications : notifications,
      };

      localStorage.setItem('vendorbridge_db', JSON.stringify(newDb));
    }
  };

  const resetToDefaults = () => {
    setVendors(DEFAULT_VENDORS);
    setRfqs(DEFAULT_RFQS);
    setQuotations(DEFAULT_QUOTATIONS);
    setApprovals(DEFAULT_APPROVALS);
    setPurchaseOrders(DEFAULT_POS);
    setInvoices(DEFAULT_INVOICES);
    setActivityLogs(DEFAULT_LOGS);
    setNotifications(DEFAULT_NOTIFICATIONS);

    if (typeof window !== 'undefined') {
      const initialDb = {
        vendors: DEFAULT_VENDORS,
        rfqs: DEFAULT_RFQS,
        quotations: DEFAULT_QUOTATIONS,
        approvals: DEFAULT_APPROVALS,
        purchaseOrders: DEFAULT_POS,
        invoices: DEFAULT_INVOICES,
        activityLogs: DEFAULT_LOGS,
        notifications: DEFAULT_NOTIFICATIONS
      };
      localStorage.setItem('vendorbridge_db', JSON.stringify(initialDb));
    }
  };

  // Toast controls
  const addToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Log activity helper
  const logEvent = (
    message: string,
    user: string,
    role: string,
    category: ActivityLog['category'],
    currentLogs: ActivityLog[] = activityLogs
  ) => {
    const newLog: ActivityLog = {
      id: `log-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: new Date().toISOString(),
      message,
      user,
      role,
      category
    };
    const updated = [newLog, ...currentLogs];
    setActivityLogs(updated);
    return updated;
  };

  // Create notifications helper
  const triggerNotification = (
    userId: string,
    message: string,
    currentNotifs: Notification[] = notifications
  ) => {
    const newNotif: Notification = {
      id: `n-${Math.random().toString(36).substring(2, 9)}`,
      userId,
      message,
      read: false,
      timestamp: new Date().toISOString()
    };
    const updated = [newNotif, ...currentNotifs];
    setNotifications(updated);
    return updated;
  };

  // ==========================================
  // Auth Business Logic
  // ==========================================

  const login = (email: string, role: User['role']): boolean => {
    // Determine user profile based on role / mock users
    let name = "Demo User";
    let vendorId: string | undefined = undefined;

    if (email === 'officer@vendorbridge.com' || (role === 'officer' && !email.includes('@'))) {
      email = 'officer@vendorbridge.com';
      name = "Aarav Sharma";
    } else if (email === 'manager@vendorbridge.com' || (role === 'manager' && !email.includes('@'))) {
      email = 'manager@vendorbridge.com';
      name = "Meera Nair";
    } else if (email === 'admin@vendorbridge.com' || (role === 'admin' && !email.includes('@'))) {
      email = 'admin@vendorbridge.com';
      name = "Kabir Singh";
    } else if (role === 'vendor') {
      // Find matching vendor user
      const v = vendors.find(vend => vend.email === email) || vendors[0];
      email = v.email;
      name = v.contactName;
      vendorId = v.id;
    }

    const sessionUser: User = {
      id: role === 'vendor' && vendorId ? vendorId : role,
      name,
      email,
      role,
      vendorId
    };

    setCurrentUser(sessionUser);
    localStorage.setItem('vendorbridge_session', JSON.stringify(sessionUser));
    
    // Log Activity
    const updatedLogs = logEvent(`User ${name} logged in as ${role.toUpperCase()}.`, name, role, 'auth');
    saveToLocalDb({ activityLogs: updatedLogs });
    
    addToast(`Welcome back, ${name}! Logged in as ${role.toUpperCase()}.`, 'success');
    return true;
  };

  const logout = () => {
    if (currentUser) {
      const name = currentUser.name;
      const role = currentUser.role;
      setCurrentUser(null);
      localStorage.removeItem('vendorbridge_session');
      
      const updatedLogs = logEvent(`User ${name} logged out.`, name, role, 'auth');
      saveToLocalDb({ activityLogs: updatedLogs });
      
      addToast("Successfully logged out.", "info");
    }
  };

  const signup = (
    name: string,
    email: string,
    role: User['role'],
    vendorName?: string,
    category?: string,
    gst?: string
  ): boolean => {
    // Check if user already exists
    if (vendors.some(v => v.email === email) || email === 'officer@vendorbridge.com' || email === 'manager@vendorbridge.com') {
      addToast("An account with this email already exists.", "error");
      return false;
    }

    let newVendorId: string | undefined = undefined;
    let nextVendors = [...vendors];

    if (role === 'vendor' && vendorName) {
      newVendorId = `v-${vendors.length + 1}`;
      const newVendor: Vendor = {
        id: newVendorId,
        name: vendorName,
        category: category || "IT & Technology",
        contactName: name,
        email: email,
        phone: "+91 99999 88888",
        gst: gst || "24XXXXX0000X0Z0",
        address: "Registered Corporate Office Address",
        rating: 5.0,
        status: 'Pending'
      };
      nextVendors = [...vendors, newVendor];
      setVendors(nextVendors);
    }

    const sessionUser: User = {
      id: role === 'vendor' && newVendorId ? newVendorId : role,
      name,
      email,
      role,
      vendorId: newVendorId
    };

    setCurrentUser(sessionUser);
    localStorage.setItem('vendorbridge_session', JSON.stringify(sessionUser));

    // Log Activity
    let logs = logEvent(`New user account registered for ${name} (${role.toUpperCase()}).`, name, role, 'auth');
    if (role === 'vendor' && vendorName) {
      logs = logEvent(`Vendor company "${vendorName}" registered and set to PENDING verification.`, name, role, 'vendor', logs);
    }

    // Notify administrators of registration
    const notifs = triggerNotification('admin', `New vendor registration pending verification: ${vendorName || name}`);
    
    saveToLocalDb({
      vendors: nextVendors,
      activityLogs: logs,
      notifications: notifs
    });

    addToast("Registration successful!", "success");
    return true;
  };

  const switchRole = (role: User['role']) => {
    if (!currentUser) return;
    
    // Choose appropriate email/id
    let email = 'officer@vendorbridge.com';
    if (role === 'manager') email = 'manager@vendorbridge.com';
    else if (role === 'admin') email = 'admin@vendorbridge.com';
    else if (role === 'vendor') email = vendors[0]?.email || 'vendor-apex@vendorbridge.com';

    login(email, role);
    addToast(`Demo Mode: Switched role to ${role.toUpperCase()}`, 'info');
  };

  // ==========================================
  // ERP Core Operations
  // ==========================================

  const registerVendor = (vendor: Omit<Vendor, 'id' | 'rating' | 'status'>) => {
    const newVendor: Vendor = {
      ...vendor,
      id: `v-${vendors.length + 1}`,
      rating: 4.0,
      status: 'Active'
    };
    const updatedVendors = [...vendors, newVendor];
    setVendors(updatedVendors);

    const userName = currentUser?.name || "System";
    const userRole = currentUser?.role || "system";
    const logs = logEvent(`Vendor "${newVendor.name}" registered successfully.`, userName, userRole, 'vendor');
    
    saveToLocalDb({
      vendors: updatedVendors,
      activityLogs: logs
    });

    addToast(`Vendor "${newVendor.name}" registered as Active.`, "success");
  };

  const updateVendorStatus = (id: string, status: Vendor['status']) => {
    const updatedVendors = vendors.map(v => v.id === id ? { ...v, status } : v);
    setVendors(updatedVendors);

    const vendor = vendors.find(v => v.id === id);
    const userName = currentUser?.name || "System";
    const userRole = currentUser?.role || "system";
    
    const logs = logEvent(`Vendor "${vendor?.name || id}" status updated to ${status.toUpperCase()}.`, userName, userRole, 'vendor');
    saveToLocalDb({
      vendors: updatedVendors,
      activityLogs: logs
    });

    addToast(`Vendor status updated to ${status}.`, "success");
  };

  const createRFQ = (
    title: string,
    description: string,
    items: RFQItem[],
    deadline: string,
    invitedVendors: string[],
    isDraft: boolean
  ) => {
    const newRfq: RFQ = {
      id: `rfq-${rfqs.length + 1}`,
      title,
      description,
      items,
      deadline,
      invitedVendors,
      status: isDraft ? 'Draft' : 'Published',
      createdBy: currentUser?.name || "Aarav Sharma",
      createdAt: new Date().toISOString()
    };
    const updatedRfqs = [...rfqs, newRfq];
    setRfqs(updatedRfqs);

    const userName = currentUser?.name || "Aarav Sharma";
    const userRole = currentUser?.role || "officer";

    let logs = logEvent(`RFQ "${title}" (${newRfq.id}) created as ${isDraft ? 'DRAFT' : 'PUBLISHED'}.`, userName, userRole, 'rfq');
    let notifs = [...notifications];

    if (!isDraft) {
      // Create notification for invited vendors
      invitedVendors.forEach(vendorId => {
        const v = vendors.find(vend => vend.id === vendorId);
        if (v) {
          notifs = triggerNotification(vendorId, `New Request for Quotation: "${title}" (Deadline: ${deadline})`, notifs);
          logs = logEvent(`Invitation sent to vendor "${v.name}" for RFQ (${newRfq.id}).`, userName, userRole, 'rfq', logs);
        }
      });
    }

    saveToLocalDb({
      rfqs: updatedRfqs,
      activityLogs: logs,
      notifications: notifs
    });

    addToast(`RFQ "${title}" successfully ${isDraft ? 'saved as Draft' : 'published'}.`, "success");
  };

  const submitQuotation = (
    rfqId: string,
    pricing: { name: string; price: number }[],
    deliveryTimeline: number,
    notes: string
  ) => {
    if (!currentUser || !currentUser.vendorId) {
      addToast("Unauthorized: Must be logged in as a registered vendor to submit quotes.", "error");
      return;
    }

    const vId = currentUser.vendorId;
    const vendor = vendors.find(v => v.id === vId);
    
    // Construct quotation items matching pricing input
    const quoteItems: QuoteItem[] = pricing.map(p => {
      const rfq = rfqs.find(r => r.id === rfqId);
      const rfqItem = rfq?.items.find(ri => ri.name === p.name);
      const qty = rfqItem?.qty || 1;
      return {
        name: p.name,
        price: p.price,
        total: p.price * qty
      };
    });

    // Check if quotation already exists for this vendor & RFQ (update it if so)
    const existingIndex = quotations.findIndex(q => q.rfqId === rfqId && q.vendorId === vId);
    
    let updatedQuotes = [...quotations];
    const newQuoteId = existingIndex >= 0 ? quotations[existingIndex].id : `q-${quotations.length + 1}`;
    
    const newQuote: Quotation = {
      id: newQuoteId,
      rfqId,
      vendorId: vId,
      items: quoteItems,
      deliveryTimeline,
      notes,
      status: 'Submitted',
      submittedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      updatedQuotes[existingIndex] = newQuote;
    } else {
      updatedQuotes.push(newQuote);
    }
    
    setQuotations(updatedQuotes);

    // Notify procurement officers
    const rfq = rfqs.find(r => r.id === rfqId);
    const notifs = triggerNotification('officer', `New quote submitted by "${vendor?.name}" for RFQ: "${rfq?.title}"`);
    
    const actionText = existingIndex >= 0 ? 'updated' : 'submitted';
    const logs = logEvent(`Vendor "${vendor?.name}" ${actionText} quotation (${newQuote.id}) for RFQ (${rfqId}). Total value: Rs. ${quoteItems.reduce((acc, i) => acc + i.total, 0).toLocaleString()}`, vendor?.contactName || currentUser.name, 'vendor', 'quotation');

    saveToLocalDb({
      quotations: updatedQuotes,
      activityLogs: logs,
      notifications: notifs
    });

    addToast(`Quotation successfully ${actionText}!`, "success");
  };

  const compareAndSelectQuote = (rfqId: string, quoteId: string, remarks: string) => {
    // 1. Mark RFQ status as 'PendingApproval'
    const updatedRfqs = rfqs.map(r => r.id === rfqId ? { ...r, status: 'PendingApproval' as const } : r);
    setRfqs(updatedRfqs);

    // 2. Mark the selected quote as 'PendingApproval' and other quotes for this RFQ as 'Rejected'
    const updatedQuotes = quotations.map(q => {
      if (q.rfqId === rfqId) {
        if (q.id === quoteId) return { ...q, status: 'PendingApproval' as const };
        return { ...q, status: 'Rejected' as const };
      }
      return q;
    });
    setQuotations(updatedQuotes);

    // 3. Create Approval Request record
    const newApproval: Approval = {
      id: `app-${approvals.length + 1}`,
      rfqId,
      quoteId,
      requestedBy: currentUser?.name || 'Aarav Sharma',
      remarks,
      status: 'Pending',
      date: new Date().toISOString()
    };
    const updatedApprovals = [...approvals, newApproval];
    setApprovals(updatedApprovals);

    // 4. Create notification for Manager
    const rfq = rfqs.find(r => r.id === rfqId);
    const notifs = triggerNotification('manager', `Approval required: Procurement request for "${rfq?.title}"`);

    // Logs
    const selectedQuote = quotations.find(q => q.id === quoteId);
    const vendor = vendors.find(v => v.id === selectedQuote?.vendorId);
    const logs = logEvent(`Procurement Officer requested approval for RFQ (${rfqId}) selecting Quotation (${quoteId}) from ${vendor?.name}.`, currentUser?.name || 'Aarav Sharma', 'officer', 'approval');

    saveToLocalDb({
      rfqs: updatedRfqs,
      quotations: updatedQuotes,
      approvals: updatedApprovals,
      activityLogs: logs,
      notifications: notifs
    });

    addToast("Procurement request submitted for Manager approval.", "success");
  };

  const processApproval = (approvalId: string, status: 'Approved' | 'Rejected', remarks: string) => {
    // 1. Update Approval status
    const updatedApprovals = approvals.map(app => 
      app.id === approvalId 
        ? { ...app, status, approverRemarks: remarks, approver: currentUser?.name || 'Meera Nair' } 
        : app
    );
    setApprovals(updatedApprovals);

    // Find original approval request
    const appRecord = approvals.find(a => a.id === approvalId);
    if (!appRecord) return;

    const rfqId = appRecord.rfqId;
    const quoteId = appRecord.quoteId;

    // 2. Update RFQ Status based on Approval
    const nextRfqStatus = status === 'Approved' ? 'Approved' as const : 'Published' as const;
    const updatedRfqs = rfqs.map(r => r.id === rfqId ? { ...r, status: nextRfqStatus } : r);
    setRfqs(updatedRfqs);

    // 3. Update Quotation Status
    const nextQuoteStatus = status === 'Approved' ? 'Accepted' as const : 'Submitted' as const;
    const updatedQuotes = quotations.map(q => {
      if (q.id === quoteId) return { ...q, status: nextQuoteStatus };
      // If rejected, set others back to Submitted as well to allow re-selection
      if (q.rfqId === rfqId && status === 'Rejected') return { ...q, status: 'Submitted' as const };
      return q;
    });
    setQuotations(updatedQuotes);

    // 4. Notify Officer
    let notifs = triggerNotification('officer', `Approval request for RFQ: "${rfqs.find(r => r.id === rfqId)?.title}" was ${status.toUpperCase()} by Meera Nair.`);

    // If approved, notify the winning vendor
    const winningQuote = quotations.find(q => q.id === quoteId);
    if (status === 'Approved' && winningQuote) {
      notifs = triggerNotification(winningQuote.vendorId, `Your quote has been ACCEPTED for RFQ: "${rfqs.find(r => r.id === rfqId)?.title}". A PO will be generated shortly.`, notifs);
    }

    // Logs
    const rfq = rfqs.find(r => r.id === rfqId);
    const logs = logEvent(`Manager ${currentUser?.name || 'Meera Nair'} ${status.toUpperCase()} quotation comparison for RFQ "${rfq?.title}". Remarks: "${remarks}"`, currentUser?.name || 'Meera Nair', 'manager', 'approval');

    saveToLocalDb({
      approvals: updatedApprovals,
      rfqs: updatedRfqs,
      quotations: updatedQuotes,
      activityLogs: logs,
      notifications: notifs
    });

    addToast(`Procurement request has been ${status}.`, "success");
  };

  const generatePO = (quoteId: string) => {
    const quote = quotations.find(q => q.id === quoteId);
    if (!quote) return;

    const rfq = rfqs.find(r => r.id === quote.rfqId);
    if (!rfq) return;

    // Build PO items
    const poItems: POItem[] = quote.items.map(qi => {
      const rfqItem = rfq.items.find(ri => ri.name === qi.name);
      return {
        name: qi.name,
        desc: rfqItem?.desc || "",
        qty: rfqItem?.qty || 1,
        price: qi.price,
        total: qi.total
      };
    });

    const subtotal = poItems.reduce((acc, i) => acc + i.total, 0);
    const taxRate = 18; // 18% standard GST
    const taxAmount = Math.round(subtotal * (taxRate / 100));
    const totalAmount = subtotal + taxAmount;

    // Generate PO Number
    const poNum = `PO-2026-${String(purchaseOrders.length + 1).padStart(4, '0')}`;
    const newPO: PurchaseOrder = {
      id: `po-${purchaseOrders.length + 1}`,
      poNumber: poNum,
      rfqId: quote.rfqId,
      quoteId: quote.id,
      vendorId: quote.vendorId,
      date: new Date().toISOString(),
      items: poItems,
      subtotal,
      taxRate,
      taxAmount,
      totalAmount,
      status: 'Issued'
    };

    const updatedPOs = [...purchaseOrders, newPO];
    setPurchaseOrders(updatedPOs);

    // Change RFQ status to 'Closed' once PO is issued
    const updatedRfqs = rfqs.map(r => r.id === rfq.id ? { ...r, status: 'Closed' as const } : r);
    setRfqs(updatedRfqs);

    // Notify vendor
    const notifs = triggerNotification(quote.vendorId, `Purchase Order ${poNum} has been issued to you. Please fulfill order.`);

    const userName = currentUser?.name || 'Aarav Sharma';
    const logs = logEvent(`Purchase Order ${poNum} generated for vendor ${vendors.find(v => v.id === quote.vendorId)?.name}. Value: Rs. ${totalAmount.toLocaleString()}`, userName, 'officer', 'document');

    saveToLocalDb({
      purchaseOrders: updatedPOs,
      rfqs: updatedRfqs,
      notifications: notifs,
      activityLogs: logs
    });

    addToast(`Purchase Order ${poNum} successfully generated.`, "success");
  };

  const generateInvoice = (poId: string) => {
    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    // Generate Invoice Number
    const invNum = `INV-2026-${String(invoices.length + 1).padStart(4, '0')}`;
    const newInvoice: Invoice = {
      id: `inv-${invoices.length + 1}`,
      invoiceNumber: invNum,
      poNumber: po.poNumber,
      poId: po.id,
      date: new Date().toISOString(),
      items: po.items,
      subtotal: po.subtotal,
      taxRate: po.taxRate,
      taxAmount: po.taxAmount,
      totalAmount: po.totalAmount,
      status: 'Unpaid'
    };

    const updatedInvoices = [...invoices, newInvoice];
    setInvoices(updatedInvoices);

    // Notify vendor
    const notifs = triggerNotification(po.vendorId, `Invoice ${invNum} has been generated. Total outstanding: Rs. ${po.totalAmount.toLocaleString()}`);

    const userName = currentUser?.name || 'Aarav Sharma';
    const logs = logEvent(`Invoice ${invNum} generated from PO (${po.poNumber}). Total value: Rs. ${po.totalAmount.toLocaleString()}`, userName, 'officer', 'document');

    saveToLocalDb({
      invoices: updatedInvoices,
      notifications: notifs,
      activityLogs: logs
    });

    addToast(`Invoice ${invNum} generated successfully!`, "success");
  };

  const payInvoice = (invoiceId: string) => {
    const updatedInvoices = invoices.map(inv => 
      inv.id === invoiceId ? { ...inv, status: 'Paid' as const } : inv
    );
    setInvoices(updatedInvoices);

    const invoice = invoices.find(i => i.id === invoiceId);
    const po = purchaseOrders.find(p => p.poNumber === invoice?.poNumber);
    const userName = currentUser?.name || 'Aarav Sharma';
    const logs = logEvent(`Invoice ${invoice?.invoiceNumber} paid in full. Total: Rs. ${invoice?.totalAmount.toLocaleString()}`, userName, currentUser?.role || 'officer', 'document');
    
    let notifs = [...notifications];
    if (po) {
      notifs = triggerNotification(po.vendorId, `Invoice payment received for ${invoice?.invoiceNumber}. Status: PAID.`, notifs);
    }

    saveToLocalDb({
      invoices: updatedInvoices,
      activityLogs: logs,
      notifications: notifs
    });

    addToast(`Invoice ${invoice?.invoiceNumber} paid successfully!`, "success");
  };

  const sendEmailInvoice = (invoiceId: string, email: string) => {
    const invoice = invoices.find(i => i.id === invoiceId);
    if (!invoice) return;

    // Simulate sending email (activity logging and notifications)
    const userName = currentUser?.name || 'Aarav Sharma';
    const userRole = currentUser?.role || 'officer';
    
    const logs = logEvent(`Invoice ${invoice.invoiceNumber} emailed to ${email}.`, userName, userRole, 'document');
    saveToLocalDb({ activityLogs: logs });

    addToast(`Invoice successfully sent to ${email}!`, "success");
  };

  const clearDatabase = () => {
    resetToDefaults();
    addToast("Database reset to initial demo state.", "info");
  };

  return (
    <VendorBridgeContext.Provider value={{
      currentUser,
      vendors,
      rfqs,
      quotations,
      approvals,
      purchaseOrders,
      invoices,
      activityLogs,
      notifications,
      toasts,
      
      login,
      logout,
      signup,
      addToast,
      removeToast,
      switchRole,
      
      registerVendor,
      updateVendorStatus,
      createRFQ,
      submitQuotation,
      compareAndSelectQuote,
      processApproval,
      generatePO,
      generateInvoice,
      payInvoice,
      sendEmailInvoice,
      clearDatabase
    }}>
      {children}
      
      {/* Toast Overlay Container */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full no-print">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`flex items-start gap-3 p-4 rounded-xl border text-sm font-semibold shadow-xl transition-all duration-300 animate-slide-up ${
              toast.type === 'success' 
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-50 dark:border-emerald-800' 
                : toast.type === 'error'
                ? 'bg-red-50 text-red-900 border-red-200 dark:bg-red-950 dark:text-red-50 dark:border-red-800'
                : 'bg-indigo-50 text-indigo-900 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-50 dark:border-indigo-800'
            }`}
          >
            <div className="flex-1">{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-muted hover:text-foreground cursor-pointer"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </VendorBridgeContext.Provider>
  );
};

export const useVendorBridge = () => {
  const context = useContext(VendorBridgeContext);
  if (context === undefined) {
    throw new Error('useVendorBridge must be used within a VendorBridgeProvider');
  }
  return context;
};
