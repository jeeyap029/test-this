'use client';

import React, { useState } from 'react';
import { useVendorBridge, RFQ, RFQItem, Vendor } from '@/context/VendorBridgeContext';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  FileText, 
  User, 
  Users, 
  Clock, 
  ChevronRight, 
  Building,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export const RFQManagement: React.FC = () => {
  const { currentUser, rfqs, vendors, createRFQ, addToast } = useVendorBridge();
  
  // RFQ Creation Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [invitedVendors, setInvitedVendors] = useState<string[]>([]);
  
  // Dynamic Line Items State
  const [items, setItems] = useState<RFQItem[]>([
    { name: '', desc: '', qty: 1 }
  ]);

  // Filters State
  const [statusFilter, setStatusFilter] = useState<'All' | 'Draft' | 'Published' | 'PendingApproval' | 'Closed' | 'Approved'>('All');

  if (!currentUser) return null;

  // Active Vendors to invite
  const activeVendors = vendors.filter(v => v.status === 'Active');

  // Add Item Row
  const handleAddItemRow = () => {
    setItems([...items, { name: '', desc: '', qty: 1 }]);
  };

  // Remove Item Row
  const handleRemoveItemRow = (idx: number) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== idx));
  };

  // Update Item Value
  const handleUpdateItemValue = (idx: number, field: keyof RFQItem, val: any) => {
    const nextItems = [...items];
    nextItems[idx] = {
      ...nextItems[idx],
      [field]: val
    };
    setItems(nextItems);
  };

  // Checkbox Handler for Invited Vendors
  const handleVendorCheckbox = (vendorId: string) => {
    if (invitedVendors.includes(vendorId)) {
      setInvitedVendors(invitedVendors.filter(id => id !== vendorId));
    } else {
      setInvitedVendors([...invitedVendors, vendorId]);
    }
  };

  // Submit Handler
  const handleCreateRfq = (isDraft: boolean) => {
    if (!title || !description || !deadline) {
      addToast("Please fill the RFQ title, description, and deadline date.", "error");
      return;
    }

    // Check line items
    const invalidItems = items.some(item => !item.name || !item.desc || item.qty <= 0);
    if (invalidItems) {
      addToast("Please complete all line item details. Quantity must be greater than zero.", "error");
      return;
    }

    if (!isDraft && invitedVendors.length === 0) {
      addToast("Please invite at least one vendor to publish the RFQ.", "error");
      return;
    }

    createRFQ(title, description, items, deadline, invitedVendors, isDraft);
    
    // Reset Form
    setTitle('');
    setDescription('');
    setDeadline('');
    setInvitedVendors([]);
    setItems([{ name: '', desc: '', qty: 1 }]);
    setIsOpen(false);
  };

  // Role based filtering
  const visibleRfqs = rfqs.filter(r => {
    // Vendors only see RFQs they are invited to
    if (currentUser.role === 'vendor' && currentUser.vendorId) {
      if (!r.invitedVendors.includes(currentUser.vendorId) || r.status === 'Draft') {
        return false;
      }
    }
    
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesStatus;
  });

  const getStatusBadge = (status: RFQ['status']) => {
    switch (status) {
      case 'Draft':
        return 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
      case 'Published':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900';
      case 'PendingApproval':
        return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900';
      case 'Approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900';
      case 'Closed':
        return 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
            Request for Quotation Ledger
          </h1>
          <p className="text-xs text-slate-500">
            Create RFQs, assign items, invite vendors, and monitor deadline milestones.
          </p>
        </div>
        {currentUser.role === 'officer' && (
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer text-xs"
          >
            <Plus className="h-4 w-4" />
            Create New RFQ
          </button>
        )}
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">RFQ Campaigns</span>
        
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
          {(currentUser.role === 'vendor' ? ['All', 'Published', 'Closed', 'Approved'] : ['All', 'Draft', 'Published', 'PendingApproval', 'Approved', 'Closed']).map((s) => (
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

      {/* Grid of RFQs */}
      {visibleRfqs.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
          <FileText className="h-10 w-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs text-slate-500 font-bold uppercase">No RFQ records found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleRfqs.map((rfq) => (
            <div 
              key={rfq.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              {/* Top Row */}
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{rfq.id}</span>
                    <span className={`px-2 py-0.5 border text-[9px] font-black rounded-full uppercase tracking-wider ${getStatusBadge(rfq.status)}`}>
                      {rfq.status}
                    </span>
                  </div>
                  <h3 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                    {rfq.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Deadline: {rfq.deadline}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
                {rfq.description}
              </p>

              {/* Line Items Checklist */}
              <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 rounded-xl p-4">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-2">LINE ITEMS REQUIRED</span>
                <div className="space-y-2">
                  {rfq.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-slate-100 dark:border-slate-800/60 pb-1.5 last:border-b-0 last:pb-0">
                      <div>
                        <strong className="text-slate-800 dark:text-slate-200">{item.name}</strong>
                        <p className="text-[10px] text-slate-400">{item.desc}</p>
                      </div>
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-bold text-slate-700 dark:text-slate-300 text-[10px]">
                        Qty: {item.qty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Metadata & Invite list */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-500 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    <span>Created by: {rfq.createdBy}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <span>Invited Vendors: {rfq.invitedVendors.length}</span>
                  </div>
                </div>

                <div className="flex gap-1.5">
                  {rfq.invitedVendors.map((vId) => (
                    <span 
                      key={vId} 
                      className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md font-semibold text-[9px]"
                    >
                      {vendors.find(v => v.id === vId)?.name || vId}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Create RFQ Overlay Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Initiate Request for Quotation
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              
              {/* Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">RFQ Campaign Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Bulk Laptops Procurement Q3"
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Description & Requirements</label>
                  <textarea
                    required
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe detailed specifications, logistics instructions..."
                    className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 resize-none"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Bidding Deadline</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Line Items Section */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Product Line Items</span>
                  <button
                    type="button"
                    onClick={handleAddItemRow}
                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 flex items-center gap-0.5"
                  >
                    + Add Item
                  </button>
                </div>

                <div className="space-y-2.5">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-start bg-slate-50 dark:bg-slate-800/40 p-2.5 border border-slate-100 dark:border-slate-850 rounded-xl relative">
                      <div className="grid grid-cols-5 gap-2 flex-1">
                        <div className="col-span-2">
                          <input
                            type="text"
                            required
                            placeholder="Product Name"
                            value={item.name}
                            onChange={(e) => handleUpdateItemValue(idx, 'name', e.target.value)}
                            className="block w-full rounded-lg border border-slate-350 bg-white py-1 px-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        <div className="col-span-2">
                          <input
                            type="text"
                            required
                            placeholder="Description / Specs"
                            value={item.desc}
                            onChange={(e) => handleUpdateItemValue(idx, 'desc', e.target.value)}
                            className="block w-full rounded-lg border border-slate-350 bg-white py-1 px-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            required
                            min={1}
                            placeholder="Qty"
                            value={item.qty || ''}
                            onChange={(e) => handleUpdateItemValue(idx, 'qty', parseInt(e.target.value) || 0)}
                            className="block w-full rounded-lg border border-slate-350 bg-white py-1 px-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                      </div>
                      
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItemRow(idx)}
                          className="text-red-500 hover:text-red-700 mt-1 cursor-pointer"
                          title="Remove item row"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Vendor invites */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">Invite Suppliers to Bid</span>
                {activeVendors.length === 0 ? (
                  <div className="flex gap-2 items-center text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/40 p-2.5 rounded-lg">
                    <AlertCircle className="h-4 w-4" />
                    <span>No active vendors are registered in the directory. Onboard vendors first!</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-28 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-lg p-2 bg-slate-50/50 dark:bg-slate-800/20">
                    {activeVendors.map((vendor) => (
                      <label key={vendor.id} className="flex items-center gap-2 p-1 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          checked={invitedVendors.includes(vendor.id)}
                          onChange={() => handleVendorCheckbox(vendor.id)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="truncate">{vendor.name} ({vendor.category})</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleCreateRfq(true)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Save Draft
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCreateRfq(false)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    Publish RFQ
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
