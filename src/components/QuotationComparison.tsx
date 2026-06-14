'use client';

import React, { useState } from 'react';
import { useVendorBridge, RFQ, Quotation, Vendor } from '@/context/VendorBridgeContext';
import { 
  FileText, 
  TrendingDown, 
  Truck, 
  Star, 
  ArrowRight, 
  Award,
  DollarSign,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  ThumbsUp
} from 'lucide-react';

export const QuotationComparison: React.FC = () => {
  const { 
    currentUser, 
    rfqs, 
    vendors, 
    quotations, 
    createRFQ, 
    submitQuotation, 
    compareAndSelectQuote,
    addToast 
  } = useVendorBridge();

  // Selected RFQ to compare (for Officer)
  const [selectedRfqId, setSelectedRfqId] = useState<string>('');
  
  // Submit Quote State (for Vendor)
  const [activeRfqBid, setActiveRfqBid] = useState<RFQ | null>(null);
  const [bidPrices, setBidPrices] = useState<{ [itemName: string]: number }>({});
  const [deliveryDays, setDeliveryDays] = useState<number>(7);
  const [bidNotes, setBidNotes] = useState('');

  // Selection Approval Remarks State
  const [isApprovalOpen, setIsApprovalOpen] = useState(false);
  const [selectedQuoteId, setSelectedQuoteId] = useState('');
  const [approvalRemarks, setApprovalRemarks] = useState('');

  if (!currentUser) return null;

  // Filter RFQs for dropdown
  const publishedRfqs = rfqs.filter(r => ['Published', 'PendingApproval', 'Approved', 'Closed'].includes(r.status));

  // Find quotations for selected RFQ
  const currentQuotes = quotations.filter(q => q.rfqId === selectedRfqId);
  const selectedRfq = rfqs.find(r => r.id === selectedRfqId);

  // Vendor RFQ views
  const vendorRfqs = rfqs.filter(r => 
    r.status === 'Published' && 
    currentUser.vendorId && 
    r.invitedVendors.includes(currentUser.vendorId)
  );

  // Check if vendor already bid on an RFQ
  const hasVendorBid = (rfqId: string) => {
    return quotations.some(q => q.rfqId === rfqId && q.vendorId === currentUser.vendorId);
  };

  // Open Bid Form Handler
  const handleOpenBidForm = (rfq: RFQ) => {
    setActiveRfqBid(rfq);
    
    // Find existing quote if any
    const existing = quotations.find(q => q.rfqId === rfq.id && q.vendorId === currentUser.vendorId);
    if (existing) {
      const priceMap: { [itemName: string]: number } = {};
      existing.items.forEach(item => {
        priceMap[item.name] = item.price;
      });
      setBidPrices(priceMap);
      setDeliveryDays(existing.deliveryTimeline);
      setBidNotes(existing.notes);
    } else {
      const initialPrices: { [itemName: string]: number } = {};
      rfq.items.forEach(item => {
        initialPrices[item.name] = 0;
      });
      setBidPrices(initialPrices);
      setDeliveryDays(7);
      setBidNotes('');
    }
  };

  // Submit Bid Handler
  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeRfqBid) return;

    // Check pricing inputs
    const pricingArray = Object.keys(bidPrices).map(name => ({
      name,
      price: Number(bidPrices[name]) || 0
    }));

    const invalidPrice = pricingArray.some(p => p.price <= 0);
    if (invalidPrice) {
      addToast("Please input valid unit prices greater than zero for all line items.", "error");
      return;
    }

    if (deliveryDays <= 0) {
      addToast("Delivery lead time must be at least 1 day.", "error");
      return;
    }

    submitQuotation(activeRfqBid.id, pricingArray, deliveryDays, bidNotes);
    setActiveRfqBid(null);
  };

  // Select Quote for Approval
  const handleSelectQuote = (quoteId: string) => {
    setSelectedQuoteId(quoteId);
    setApprovalRemarks(`Quotation matches our technical requirements. Low cost option verified.`);
    setIsApprovalOpen(true);
  };

  const submitToApprovals = () => {
    if (!approvalRemarks) {
      addToast("Please provide justification remarks for selection.", "error");
      return;
    }
    compareAndSelectQuote(selectedRfqId, selectedQuoteId, approvalRemarks);
    setIsApprovalOpen(false);
  };

  // Matrix comparison computations
  const getLowestSubtotal = () => {
    if (currentQuotes.length === 0) return 0;
    const totals = currentQuotes.map(q => q.items.reduce((acc, i) => acc + i.total, 0));
    return Math.min(...totals);
  };

  const getFastestDelivery = () => {
    if (currentQuotes.length === 0) return 0;
    return Math.min(...currentQuotes.map(q => q.deliveryTimeline));
  };

  const lowestSubtotal = getLowestSubtotal();
  const fastestDelivery = getFastestDelivery();

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div>
        <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
          Quotation Review & Analysis
        </h1>
        <p className="text-xs text-slate-500">
          {currentUser.role === 'vendor' 
            ? "Submit item pricing estimates and delivery timelines for active RFQ requests."
            : "Review supplier bidding matrices, highlight savings indicators, and trigger approvals."}
        </p>
      </div>

      {/* ======================================================
          1. SUPPLIER / VENDOR SCREEN
          ====================================================== */}
      {currentUser.role === 'vendor' && (
        <div className="space-y-6">
          
          {activeRfqBid ? (
            /* Bid Form */
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider">RFQ Bidding Portal</span>
                  <h3 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">{activeRfqBid.title}</h3>
                </div>
                <button 
                  onClick={() => setActiveRfqBid(null)}
                  className="text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                >
                  ✕ Cancel
                </button>
              </div>

              <form onSubmit={handleBidSubmit} className="space-y-4">
                
                {/* Pricing List */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Line Item Quotations</span>
                  
                  {activeRfqBid.items.map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/60 rounded-xl">
                      <div className="min-w-0">
                        <strong className="text-xs text-slate-800 dark:text-slate-200">{item.name}</strong>
                        <p className="text-[10px] text-slate-400">{item.desc}</p>
                        <span className="text-[9px] font-bold text-slate-400 uppercase mt-0.5 block">Quantity: {item.qty}</span>
                      </div>
                      
                      <div className="w-full sm:w-auto relative rounded-lg shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-slate-400 text-[10px]">Rs.</span>
                        </div>
                        <input
                          type="number"
                          required
                          min={1}
                          value={bidPrices[item.name] || ''}
                          onChange={(e) => setBidPrices({ ...bidPrices, [item.name]: parseFloat(e.target.value) || 0 })}
                          placeholder="Unit Price"
                          className="block w-full sm:w-40 rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Lead times and Notes */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Delivery Timeline (Days)</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={deliveryDays || ''}
                      onChange={(e) => setDeliveryDays(parseInt(e.target.value) || 0)}
                      className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                    />
                  </div>
                  
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Quotation Remarks</label>
                    <textarea
                      rows={2}
                      value={bidNotes}
                      onChange={(e) => setBidNotes(e.target.value)}
                      placeholder="Include notes about logistics, bulk discounts, custom warranties..."
                      className="block w-full rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 resize-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveRfqBid(null)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    Submit Quotation
                  </button>
                </div>

              </form>
            </div>
          ) : (
            /* RFQ Directory list for bidding */
            <div className="space-y-4">
              <h3 className="font-heading text-xs font-bold text-slate-500 uppercase tracking-widest">Invited RFQ Campaigns</h3>
              
              {vendorRfqs.length === 0 ? (
                <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
                  <CheckCircle className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 font-bold uppercase">All active bids submitted</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {vendorRfqs.map((rfq) => {
                    const bidPlaced = hasVendorBid(rfq.id);
                    return (
                      <div 
                        key={rfq.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{rfq.id}</span>
                            {bidPlaced ? (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[8px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50">✓ Quote Placed</span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[8px] font-black bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50">● Bid Required</span>
                            )}
                          </div>
                          <h4 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                            {rfq.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 mt-1 block">Deadline: {rfq.deadline}</span>
                        </div>
                        <button
                          onClick={() => handleOpenBidForm(rfq)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm hover:translate-y-[-1px] cursor-pointer ${
                            bidPlaced
                              ? 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          {bidPlaced ? "Revise Quote" : "Submit Quote"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>
      )}

      {/* ======================================================
          2. PROCUREMENT OFFICER / COMPARISON SCREEN
          ====================================================== */}
      {currentUser.role !== 'vendor' && (
        <div className="space-y-6">
          
          {/* RFQ Select Dropdown */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <FileText className="h-4 w-4 text-slate-400" />
              <select
                value={selectedRfqId}
                onChange={(e) => setSelectedRfqId(e.target.value)}
                className="w-full sm:w-80 rounded-lg border border-slate-350 bg-white p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">Select RFQ to analyze bids...</option>
                {publishedRfqs.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id}: {r.title} ({r.status})
                  </option>
                ))}
              </select>
            </div>
            
            {selectedRfq && (
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Invited suppliers: {selectedRfq.invitedVendors.length} | Quotes received: {currentQuotes.length}
              </div>
            )}
          </div>

          {/* Side-by-side analysis grid */}
          {selectedRfqId === '' ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
              <HelpCircle className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold uppercase">Please select an RFQ campaign above to view bidding matrix</p>
            </div>
          ) : currentQuotes.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
              <AlertCircle className="h-10 w-10 text-amber-500 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold uppercase">No vendor quotes have been submitted yet for this RFQ campaign</p>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Matrix Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Quotations Bidding Matrix
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold">GST 18% calculated dynamically at PO issuance</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800/80 text-[11px]">
                    <thead className="bg-slate-50 dark:bg-slate-950">
                      <tr>
                        <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase tracking-wider">VENDOR SUPPLIER</th>
                        <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase tracking-wider">RATING</th>
                        {selectedRfq?.items.map((item, idx) => (
                          <th key={idx} className="px-4 py-3 text-right font-bold text-slate-500 uppercase tracking-wider">
                            {item.name} <span className="text-[9px] font-normal block lowercase">qty {item.qty}</span>
                          </th>
                        ))}
                        <th className="px-4 py-3 text-right font-bold text-slate-500 uppercase tracking-wider">SUBTOTAL</th>
                        <th className="px-4 py-3 text-center font-bold text-slate-500 uppercase tracking-wider">TIMELINE</th>
                        <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase tracking-wider">NOTES</th>
                        <th className="px-4 py-3 text-center font-bold text-slate-500 uppercase tracking-wider no-print">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 bg-white dark:bg-slate-900">
                      {currentQuotes.map((quote) => {
                        const vendor = vendors.find(v => v.id === quote.vendorId);
                        const subtotal = quote.items.reduce((acc, i) => acc + i.total, 0);
                        const isLowest = subtotal === lowestSubtotal;
                        const isFastest = quote.deliveryTimeline === fastestDelivery;

                        return (
                          <tr key={quote.id} className={quote.status === 'PendingApproval' ? 'bg-indigo-50/20 dark:bg-indigo-950/20' : ''}>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <strong className="text-slate-900 dark:text-white text-xs">{vendor?.name}</strong>
                              <span className="text-[9px] text-slate-400 block mt-0.5">GSTIN: {vendor?.gst}</span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-slate-700 dark:text-slate-350">
                              <span className="flex items-center gap-1 font-bold">
                                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                {vendor?.rating.toFixed(1)}
                              </span>
                            </td>
                            
                            {/* Line Item Prices */}
                            {selectedRfq?.items.map((item, idx) => {
                              const qi = quote.items.find(q => q.name === item.name);
                              return (
                                <td key={idx} className="px-4 py-4 text-right whitespace-nowrap text-slate-700 dark:text-slate-300">
                                  <div>Rs. {qi?.price.toLocaleString()}</div>
                                  <span className="text-[9px] text-slate-450 block">Tot: Rs. {qi?.total.toLocaleString()}</span>
                                </td>
                              );
                            })}

                            {/* Subtotal */}
                            <td className="px-4 py-4 text-right whitespace-nowrap">
                              <strong className={`text-xs ${isLowest ? 'text-emerald-600 dark:text-emerald-400 font-black' : 'text-slate-900 dark:text-white'}`}>
                                Rs. {subtotal.toLocaleString()}
                              </strong>
                              {isLowest && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-black bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 mt-1 block w-fit ml-auto border border-emerald-200/50">
                                  <TrendingDown className="h-2.5 w-2.5" />
                                  Lowest Cost
                                </span>
                              )}
                            </td>

                            {/* Delivery Timeline */}
                            <td className="px-4 py-4 text-center whitespace-nowrap text-slate-700 dark:text-slate-300">
                              <strong className={isFastest ? 'text-indigo-600 dark:text-indigo-400' : ''}>
                                {quote.deliveryTimeline} days
                              </strong>
                              {isFastest && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-black bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400 mt-1 block w-fit mx-auto border border-indigo-200/50">
                                  <Truck className="h-2.5 w-2.5" />
                                  Fastest
                                </span>
                              )}
                            </td>

                            {/* Notes */}
                            <td className="px-4 py-4 max-w-xs truncate text-slate-500" title={quote.notes}>
                              {quote.notes || "—"}
                            </td>

                            {/* Actions */}
                            <td className="px-4 py-4 whitespace-nowrap text-center no-print">
                              {quote.status === 'Accepted' || selectedRfq?.status === 'Closed' ? (
                                <span className="text-[10px] font-bold text-slate-400 uppercase">RFQ Settle</span>
                              ) : quote.status === 'PendingApproval' ? (
                                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-black bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50">
                                  Pending Sign-off
                                </span>
                              ) : selectedRfq?.status === 'PendingApproval' ? (
                                <span className="text-[9px] text-slate-450 italic">Other Quote Selected</span>
                              ) : (
                                <button
                                  onClick={() => handleSelectQuote(quote.id)}
                                  disabled={selectedRfq?.status === 'Approved'}
                                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Select Bid
                                </button>
                              )}
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Approval Remarks Overlay Modal */}
      {isApprovalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                Initiate Sign-off request
              </h2>
              <button 
                onClick={() => setIsApprovalOpen(false)}
                className="text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Provide technical justifications and notes. This request will be routed to the Approvals ledger for Manager sign-off.
              </p>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Audit Justification Remarks</label>
                <textarea
                  required
                  rows={3}
                  value={approvalRemarks}
                  onChange={(e) => setApprovalRemarks(e.target.value)}
                  placeholder="Explain why this supplier was selected (e.g. lowest cost, warranty, faster timeline)..."
                  className="block w-full rounded-lg border border-slate-350 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsApprovalOpen(false)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-750 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitToApprovals}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/10 cursor-pointer"
              >
                Submit Request
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
