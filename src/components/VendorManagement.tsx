'use client';

import React, { useState } from 'react';
import { useVendorBridge, Vendor } from '@/context/VendorBridgeContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Star, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Building,
  Mail,
  Phone,
  FileText,
  MapPin
} from 'lucide-react';

export const VendorManagement: React.FC = () => {
  const { currentUser, vendors, registerVendor, updateVendorStatus, addToast } = useVendorBridge();
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Pending' | 'Suspended'>('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Register Vendor Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [vendorName, setVendorName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('IT & Technology');
  const [gst, setGst] = useState('');
  const [address, setAddress] = useState('');

  const categories = [
    "IT & Technology",
    "Office Supplies & Stationery",
    "Logistics & Shipping",
    "Facilities & Maintenance",
    "Marketing & Advertising"
  ];

  // Submit Handler
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!vendorName || !contactName || !email || !phone || !gst || !address) {
      addToast("Please fill all vendor profile details.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast("Please enter a valid email address.", "error");
      return;
    }

    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (!gstRegex.test(gst.toUpperCase())) {
      addToast("Please enter a valid GSTIN format (e.g., 24AAAAA1111A1Z1).", "error");
      return;
    }

    registerVendor({
      name: vendorName,
      contactName,
      email,
      phone,
      category,
      gst: gst.toUpperCase(),
      address
    });

    // Reset Form
    setVendorName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setCategory('IT & Technology');
    setGst('');
    setAddress('');
    setIsOpen(false);
  };

  // Filter logic
  const filteredVendors = vendors.filter(v => {
    const matchesSearch = 
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.gst.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || v.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: Vendor['status']) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900">
            <CheckCircle className="h-3 w-3" />
            Active
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900">
            <AlertTriangle className="h-3 w-3" />
            Pending
          </span>
        );
      case 'Suspended':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-800 border border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900">
            <XCircle className="h-3 w-3" />
            Suspended
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
            Vendor Supplier Directory
          </h1>
          <p className="text-xs text-slate-500">
            Manage corporate vendor onboarding, verify GST records, and audit performance ratings.
          </p>
        </div>
        {currentUser?.role !== 'manager' && (
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer text-xs"
          >
            <Plus className="h-4 w-4" />
            Onboard Vendor
          </button>
        )}
      </div>

      {/* Filters and Search toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-80 shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, GSTIN, email..."
            className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white p-1.5 text-xs text-slate-700 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:focus:border-indigo-500"
            >
              <option value="All">All Categories</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
            {['All', 'Active', 'Pending', 'Suspended'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s as any)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold cursor-pointer transition-colors ${
                  statusFilter === s
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Grid List */}
      {filteredVendors.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
          <Building className="h-10 w-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs text-slate-500 font-bold uppercase">No suppliers found matching current query</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVendors.map((vendor) => (
            <div 
              key={vendor.id} 
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Title line */}
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div>
                    <h3 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white">
                      {vendor.name}
                    </h3>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 block">{vendor.category}</span>
                  </div>
                  {getStatusBadge(vendor.status)}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 text-xs text-amber-500 mb-4 bg-amber-500/5 px-2 py-0.5 border border-amber-500/10 rounded-md w-fit">
                  <Star className="h-3.5 w-3.5 fill-amber-500" />
                  <span className="font-bold">{vendor.rating.toFixed(1)} / 5.0 Rating</span>
                </div>

                {/* Contacts grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] text-slate-500 mb-4 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  <div className="flex items-center gap-2">
                    <Building className="h-3.5 w-3.5 text-slate-400" />
                    <span>Contact: {vendor.contactName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    <span className="truncate">{vendor.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    <span>{vendor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    <span>GSTIN: {vendor.gst}</span>
                  </div>
                  <div className="flex items-start gap-2 sm:col-span-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{vendor.address}</span>
                  </div>
                </div>
              </div>

              {/* Administrative Actions */}
              {currentUser?.role === 'admin' && (
                <div className="flex justify-end gap-2 border-t border-slate-100 dark:border-slate-800/80 pt-3 mt-1.5">
                  {vendor.status === 'Pending' && (
                    <button
                      onClick={() => updateVendorStatus(vendor.id, 'Active')}
                      className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      Verify Supplier
                    </button>
                  )}
                  {vendor.status === 'Active' && (
                    <button
                      onClick={() => updateVendorStatus(vendor.id, 'Suspended')}
                      className="px-3 py-1 bg-red-600 text-white rounded-lg text-[10px] font-bold hover:bg-red-700 cursor-pointer"
                    >
                      Suspend Supplier
                    </button>
                  )}
                  {vendor.status === 'Suspended' && (
                    <button
                      onClick={() => updateVendorStatus(vendor.id, 'Active')}
                      className="px-3 py-1 bg-slate-600 text-white rounded-lg text-[10px] font-bold hover:bg-slate-700 cursor-pointer"
                    >
                      Re-activate Supplier
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Register Vendor Overlay Wizard Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Onboard New supplier Account
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRegister} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={vendorName}
                    onChange={(e) => setVendorName(e.target.value)}
                    placeholder="e.g. Apex Industrial Solutions Ltd"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Contact Name</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Rajesh Nair"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Vendor Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="block w-full rounded-lg border border-slate-300 bg-white p-1.5 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  >
                    {categories.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sales@company.com"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Contact Phone</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 99999 88888"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">GSTIN Number</label>
                  <input
                    type="text"
                    required
                    maxLength={15}
                    value={gst}
                    onChange={(e) => setGst(e.target.value)}
                    placeholder="e.g. 24AAAAA1111A1Z1"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                  <span className="text-[8px] text-slate-400 mt-0.5 block">15-character statutory format: 2 digits state code + 10 digits PAN + 3 digits checksum</span>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Company Address</label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Full corporate headquarters address..."
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  Authorize Vendor
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
