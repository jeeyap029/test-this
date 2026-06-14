'use client';

import React, { useState } from 'react';
import { useVendorBridge, Approval, RFQ, Quotation, Vendor } from '@/context/VendorBridgeContext';
import { 
  FileCheck, 
  User, 
  Calendar, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertCircle,
  TrendingDown,
  Truck,
  Star
} from 'lucide-react';

export const ApprovalWorkflow: React.FC = () => {
  const { currentUser, approvals, rfqs, quotations, vendors, processApproval, addToast } = useVendorBridge();
  
  // Selected approval request details
  const [selectedAppId, setSelectedAppId] = useState<string>('');
  const [remarks, setRemarks] = useState('');

  if (!currentUser) return null;

  const currentApproval = approvals.find(a => a.id === selectedAppId);
  const selectedRfq = currentApproval ? rfqs.find(r => r.id === currentApproval.rfqId) : null;
  const selectedQuote = currentApproval ? quotations.find(q => q.id === currentApproval.quoteId) : null;
  const selectedVendor = selectedQuote ? vendors.find(v => v.id === selectedQuote.vendorId) : null;

  const getStatusBadge = (status: Approval['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900';
      case 'Approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900';
    }
  };

  const handleAction = (status: 'Approved' | 'Rejected') => {
    if (!currentApproval) return;
    if (!remarks) {
      addToast("Please provide manager remarks before processing.", "error");
      return;
    }

    processApproval(currentApproval.id, status, remarks);
    setRemarks('');
    setSelectedAppId('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div>
        <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
          Approvals Workflow Ledger
        </h1>
        <p className="text-xs text-slate-500">
          Manage procurement authorization requests, review buyer remarks, and authorize supplier contracts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Approvals List */}
        <div className="space-y-4">
          <h3 className="font-heading text-xs font-bold text-slate-500 uppercase tracking-widest">Sign-off Requests</h3>
          
          {approvals.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
              <FileCheck className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold uppercase">No approval logs found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {approvals.map((app) => {
                const rfq = rfqs.find(r => r.id === app.rfqId);
                const active = selectedAppId === app.id;
                
                return (
                  <button
                    key={app.id}
                    onClick={() => {
                      setSelectedAppId(app.id);
                      setRemarks('');
                    }}
                    className={`w-full text-left p-4 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm transition-all hover:scale-[1.01] flex flex-col gap-2 cursor-pointer ${
                      active 
                        ? 'border-indigo-600 dark:border-indigo-500 ring-1 ring-indigo-600/30' 
                        : 'border-slate-200/60 dark:border-slate-800/80'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 w-full">
                      <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{app.id}</span>
                      <span className={`px-2 py-0.5 border text-[8px] font-black rounded-full uppercase tracking-wider ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </div>

                    <strong className="text-xs text-slate-900 dark:text-white block font-heading truncate max-w-[200px]">
                      {rfq?.title || app.rfqId}
                    </strong>

                    <div className="flex justify-between items-center text-[9px] text-slate-400 border-t border-slate-50 dark:border-slate-800/50 pt-2 w-full">
                      <span>By: {app.requestedBy}</span>
                      <span>{new Date(app.date).toLocaleDateString()}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right column: Detail View */}
        <div className="lg:col-span-2">
          {currentApproval && selectedRfq && selectedQuote && selectedVendor ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-6">
              
              {/* Document Header */}
              <div className="flex justify-between items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">AUTHORIZATION REQUEST DETAILED VIEW</span>
                  <h3 className="font-heading text-base font-extrabold text-slate-900 dark:text-white mt-1">
                    {selectedRfq.title}
                  </h3>
                  <span className="text-[9px] text-slate-400 block mt-0.5">Campaign ID: {selectedRfq.id} | Quote: {selectedQuote.id}</span>
                </div>
                <div className={`px-3 py-1 border text-xs font-black rounded-full uppercase tracking-widest ${getStatusBadge(currentApproval.status)}`}>
                  {currentApproval.status}
                </div>
              </div>

              {/* Bidding Summary Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Vendor Card */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800/50 rounded-xl space-y-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">SELECTED SUPPLIER</span>
                  <strong className="text-xs text-slate-900 dark:text-white block font-heading">{selectedVendor.name}</strong>
                  <div className="flex items-center gap-1.5 text-xs text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    <span className="font-semibold">{selectedVendor.rating.toFixed(1)} / 5.0 rating</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block">GSTIN: {selectedVendor.gst}</span>
                </div>

                {/* Financial Metric */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800/50 rounded-xl space-y-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">CONTRACT BID VALUE</span>
                  <strong className="text-sm text-indigo-600 dark:text-indigo-400 block font-heading">
                    Rs. {selectedQuote.items.reduce((acc, i) => acc + i.total, 0).toLocaleString()}
                  </strong>
                  <span className="text-[10px] text-slate-500 block">Lead time: {selectedQuote.deliveryTimeline} days</span>
                </div>

              </div>

              {/* Product list */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">QUOTE LINE DETAILS</span>
                <div className="border border-slate-200/60 dark:border-slate-800/80 rounded-xl overflow-hidden text-[10px]">
                  <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
                    <thead className="bg-slate-50 dark:bg-slate-950">
                      <tr>
                        <th className="px-3 py-2 text-left font-bold text-slate-500 uppercase">Item Description</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Qty</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Unit Price</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                      {selectedQuote.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2">{item.name}</td>
                          <td className="px-3 py-2 text-right">{selectedRfq.items.find(ri => ri.name === item.name)?.qty || 1}</td>
                          <td className="px-3 py-2 text-right">Rs. {item.price.toLocaleString()}</td>
                          <td className="px-3 py-2 text-right">Rs. {item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Procurement Officer Remarks */}
              <div className="p-3.5 bg-indigo-50/40 border border-indigo-100 dark:bg-indigo-950/20 dark:border-indigo-900/40 rounded-xl space-y-1">
                <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                  <User className="h-3.5 w-3.5" />
                  <span>Procurement Officer Justification (Aarav Sharma)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 italic leading-relaxed">
                  "{currentApproval.remarks}"
                </p>
              </div>

              {/* Manager Sign-off Remarks logs if processed */}
              {currentApproval.status !== 'Pending' && (
                <div className={`p-3.5 border rounded-xl space-y-1 ${
                  currentApproval.status === 'Approved' 
                    ? 'bg-emerald-50/40 border-emerald-100 dark:bg-emerald-950/10 dark:border-emerald-900/30' 
                    : 'bg-red-50/40 border-red-100 dark:bg-red-950/10 dark:border-red-900/30'
                }`}>
                  <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide ${
                    currentApproval.status === 'Approved' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Manager Sign-off remarks ({currentApproval.approver})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic leading-relaxed">
                    "{currentApproval.approverRemarks || "No remarks provided"}"
                  </p>
                </div>
              )}

              {/* Workflow States Timeline */}
              <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">Workflow Timeline Audit</span>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-[10px]">
                  {[
                    { label: "01. Created", active: true, desc: "Aarav Sharma" },
                    { label: "02. Quotation", active: true, desc: selectedVendor.name },
                    { label: "03. Authorization", active: true, desc: "Aarav Sharma" },
                    { label: "04. Sign-off", active: currentApproval.status !== 'Pending', desc: currentApproval.approver || "Manager" }
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className={`h-5 w-5 rounded-full flex items-center justify-center font-bold border text-[9px] ${
                        step.active 
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                          : 'bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
                      }`}>
                        {idx + 1}
                      </div>
                      <div>
                        <strong className="block text-slate-800 dark:text-slate-200">{step.label}</strong>
                        <span className="text-[8px] text-slate-400 block">{step.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manager Decision Drawer Form */}
              {currentUser.role === 'manager' && currentApproval.status === 'Pending' && (
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl space-y-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Manager Evaluation Sign-off</span>
                  
                  <textarea
                    required
                    rows={2}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter audit approval/rejection remarks..."
                    className="block w-full rounded-lg border border-slate-350 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white resize-none"
                  />

                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => handleAction('Rejected')}
                      className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/20 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Reject Contract
                    </button>
                    <button
                      onClick={() => handleAction('Approved')}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/10 cursor-pointer"
                    >
                      Approve & Authorize
                    </button>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl h-full flex flex-col justify-center">
              <Clock className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold uppercase">Please select a request from the sidebar list to inspect details</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
