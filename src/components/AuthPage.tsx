'use client';

import React, { useState } from 'react';
import { useVendorBridge } from '@/context/VendorBridgeContext';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User as UserIcon, 
  ArrowLeft, 
  Key, 
  Building, 
  FileText,
  KeyRound
} from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onBack }) => {
  const { login, signup, addToast } = useVendorBridge();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'officer' | 'manager' | 'admin' | 'vendor'>('officer');
  
  // Vendor-specific Form State
  const [vendorName, setVendorName] = useState('');
  const [category, setCategory] = useState('IT & Technology');
  const [gst, setGst] = useState('');

  // Form Validation and Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      addToast("Email is required.", "error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast("Please enter a valid email address.", "error");
      return;
    }

    if (mode === 'forgot') {
      addToast(`A password reset link has been dispatched to ${email}.`, "success");
      setMode('login');
      return;
    }

    if (!password || password.length < 4) {
      addToast("Password must be at least 4 characters long.", "error");
      return;
    }

    if (mode === 'login') {
      const success = login(email, role);
      if (!success) {
        addToast("Invalid email or password configuration.", "error");
      }
    } else {
      // Signup validations
      if (!name) {
        addToast("Name is required.", "error");
        return;
      }
      
      if (role === 'vendor') {
        if (!vendorName) {
          addToast("Vendor Company Name is required.", "error");
          return;
        }
        if (!gst) {
          addToast("GST Identification Number is required.", "error");
          return;
        }
        // GST format: 15 characters (e.g. 24AAAAA1111A1Z1)
        const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        if (!gstRegex.test(gst.toUpperCase())) {
          addToast("Please enter a valid GSTIN format (e.g., 24AAAAA1111A1Z1).", "error");
          return;
        }
      }

      const success = signup(name, email, role, vendorName, category, gst.toUpperCase());
      if (!success) {
        addToast("Registration failed. Email might already be taken.", "error");
      }
    }
  };

  // Demo Accounts Quick Login Click
  const handleQuickLogin = (demoEmail: string, demoRole: typeof role) => {
    login(demoEmail, demoRole);
  };

  const categories = [
    "IT & Technology",
    "Office Supplies & Stationery",
    "Logistics & Shipping",
    "Facilities & Maintenance",
    "Marketing & Advertising"
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors">
      <div className="mx-auto w-full max-w-md px-4 sm:px-0">
        
        {/* Brand Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button 
            onClick={onBack}
            className="flex items-center justify-center h-8 w-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer mr-2"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg">
            <ShieldCheck className="h-5.5 w-5.5" />
          </div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Vendor<span className="text-indigo-600 dark:text-indigo-400">Bridge</span>
          </span>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-slate-900 py-8 px-6 shadow-xl border border-slate-200/50 dark:border-slate-800/40 rounded-2xl sm:px-10">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white text-center mb-6">
            {mode === 'login' ? "Log in to your workspace" : mode === 'signup' ? "Create an ERP account" : "Reset your password"}
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name field (Signup only) */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">FULL NAME</label>
                <div className="relative rounded-lg shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <UserIcon className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">EMAIL ADDRESS</label>
              <div className="relative rounded-lg shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Password Field (Login/Signup only) */}
            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">PASSWORD</label>
                <div className="relative rounded-lg shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Role selection (Login/Signup only) */}
            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">SYSTEM ROLE</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {[
                    { id: 'officer', label: 'Procurement Officer' },
                    { id: 'vendor', label: 'Vendor supplier' },
                    { id: 'manager', label: 'Workflow Manager' },
                    { id: 'admin', label: 'Administrator' }
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id as any)}
                      className={`py-2 px-3 border text-[10px] font-bold rounded-lg transition-colors cursor-pointer text-center ${
                        role === r.id
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-400'
                          : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Vendor specific fields (Signup only, if Vendor role selected) */}
            {mode === 'signup' && role === 'vendor' && (
              <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Supplier Profile Details</span>
                
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">VENDOR COMPANY NAME</label>
                  <div className="relative rounded-lg shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Building className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      required
                      value={vendorName}
                      onChange={(e) => setVendorName(e.target.value)}
                      placeholder="e.g. Apex Tech Ltd"
                      className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">VENDORS CATEGORY</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="block w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  >
                    {categories.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">GST NUMBER (GSTIN)</label>
                  <div className="relative rounded-lg shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <FileText className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={15}
                      value={gst}
                      onChange={(e) => setGst(e.target.value)}
                      placeholder="e.g. 24AAAAA1111A1Z1"
                      className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1">Format: 15-digit Indian GST Identification Number</span>
                </div>
              </div>
            )}

            {/* Forgot password helper */}
            {mode === 'login' && (
              <div className="flex items-center justify-end text-xs">
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer text-xs"
            >
              {mode === 'login' ? "Access Workspace" : mode === 'signup' ? "Initialize Credentials" : "Send Recovery Email"}
            </button>
          </form>

          {/* Form switch trigger */}
          <div className="mt-6 text-center text-xs text-slate-500 border-t border-slate-200 dark:border-slate-800 pt-4">
            {mode === 'login' && (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => setMode('signup')}
                  className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                >
                  Register new account
                </button>
              </p>
            )}
            {mode === 'signup' && (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                >
                  Log in
                </button>
              </p>
            )}
            {mode === 'forgot' && (
              <p>
                <button
                  onClick={() => setMode('login')}
                  className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                >
                  Return to log in
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Evaluation Panel Card */}
        <div className="mt-6 bg-indigo-950/10 border border-indigo-200/40 rounded-2xl p-5 dark:bg-indigo-950/20 dark:border-indigo-900/40 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <KeyRound className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-heading text-xs font-bold text-indigo-950 dark:text-indigo-200">
              Demo Evaluation Accounts
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal mb-3">
            VendorBridge is pre-configured with active database users. Click below to sign in instantly without typing passwords.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { email: 'officer@vendorbridge.com', label: 'Procurement Officer', role: 'officer' as const },
              { email: 'manager@vendorbridge.com', label: 'Approver Manager', role: 'manager' as const },
              { email: 'vendor-apex@vendorbridge.com', label: 'Supplier (Apex Tech)', role: 'vendor' as const },
              { email: 'vendor-nexus@vendorbridge.com', label: 'Supplier (Nexus Log)', role: 'vendor' as const },
              { email: 'admin@vendorbridge.com', label: 'System Admin', role: 'admin' as const }
            ].map((u, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleQuickLogin(u.email, u.role)}
                className={`py-1.5 px-2.5 bg-white border border-slate-200 hover:border-indigo-300 dark:bg-slate-900 dark:border-slate-800 dark:hover:border-indigo-500 text-[10px] font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg text-left transition-all shadow-sm flex flex-col justify-between cursor-pointer ${
                  u.role === 'admin' ? 'col-span-2' : ''
                }`}
              >
                <span className="font-bold text-[9px] uppercase tracking-wide opacity-75">{u.label}</span>
                <span className="text-[9px] truncate max-w-[170px] opacity-90">{u.email}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
