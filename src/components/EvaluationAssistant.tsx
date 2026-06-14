'use client';

import React, { useState, useEffect } from 'react';
import { useVendorBridge, RFQ, Quotation } from '@/context/VendorBridgeContext';
import { 
  Play, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Sparkles,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EvaluationAssistantProps {
  setActiveTab: (tab: string) => void;
}

export const EvaluationAssistant: React.FC<EvaluationAssistantProps> = ({ setActiveTab }) => {
  const { 
    currentUser, 
    login, 
    switchRole, 
    createRFQ, 
    submitQuotation, 
    compareAndSelectQuote, 
    processApproval, 
    generatePO, 
    generateInvoice, 
    rfqs, 
    quotations, 
    purchaseOrders,
    approvals,
    addToast 
  } = useVendorBridge();

  const [isOpen, setIsOpen] = useState(true);
  const [step, setStep] = useState(1);

  // Monitor DB states to auto-advance guide steps when actions are performed manually
  useEffect(() => {
    // Determine the current step of the procurement lifecycle
    const laptopRfq = rfqs.find(r => r.title === 'Developer Laptops Procurement Q4');
    if (!laptopRfq) {
      setStep(1);
      return;
    }

    const laptopQuotes = quotations.filter(q => q.rfqId === laptopRfq.id);
    if (laptopQuotes.length < 2) {
      setStep(2);
      return;
    }

    if (laptopRfq.status === 'Published') {
      setStep(3);
      return;
    }

    if (laptopRfq.status === 'PendingApproval') {
      setStep(4);
      return;
    }

    const po = purchaseOrders.find(p => p.rfqId === laptopRfq.id);
    if (laptopRfq.status === 'Approved' || (laptopRfq.status === 'Closed' && !po)) {
      setStep(5);
      return;
    }

    if (laptopRfq.status === 'Closed' && po) {
      setStep(6); // Completed!
    }
  }, [rfqs, quotations, purchaseOrders]);

  const runStep1 = () => {
    // 1. Ensure logged in as officer
    if (!currentUser || currentUser.role !== 'officer') {
      login('officer@vendorbridge.com', 'officer');
    }

    // 2. Create Laptop RFQ
    createRFQ(
      'Developer Laptops Procurement Q4',
      'Supply of 15 high-performance developer laptops. Specs: 16-inch screen, 32GB RAM, 1TB SSD.',
      [{ name: 'Developer Laptop 16"', desc: 'Core i7/M3, 32GB RAM, 1TB SSD', qty: 15 }],
      '2026-06-28',
      ['v-1', 'v-2'], // Invite Apex Tech and Nexus Logistics
      false // Publish immediately
    );

    setActiveTab('rfqs');
    addToast("Step 1 Complete: RFQ created. Role switched to Supplier v-1 (Apex Tech).", "success");
    // Switch role to Vendor 1 so they can perform step 2
    setTimeout(() => {
      login('vendor-apex@vendorbridge.com', 'vendor');
    }, 800);
  };

  const runStep2 = () => {
    const laptopRfq = rfqs.find(r => r.title === 'Developer Laptops Procurement Q4');
    if (!laptopRfq) {
      addToast("Error: RFQ not found. Please execute Step 1 first.", "error");
      return;
    }

    // Submit Quote for Vendor 1 (Apex Tech - price Rs. 1,45,000)
    // First ensure logged in as Vendor 1
    login('vendor-apex@vendorbridge.com', 'vendor');
    submitQuotation(
      laptopRfq.id,
      [{ name: 'Developer Laptop 16"', price: 145000 }],
      10, // 10 days
      "Offering immediate dispatch on 15 units. 3-year warranty included."
    );

    // Switch to Vendor 2 (Nexus Logistics - price Rs. 1,38,000)
    setTimeout(() => {
      login('vendor-nexus@vendorbridge.com', 'vendor');
      submitQuotation(
        laptopRfq.id,
        [{ name: 'Developer Laptop 16"', price: 138000 }],
        15, // 15 days
        "Alternative laptop specs matched. Delivery in 15 days via bulk cargo."
      );
      
      addToast("Step 2 Complete: Vendor bids submitted. Switched to Officer.", "success");
      // Switch back to Officer to compare
      setTimeout(() => {
        login('officer@vendorbridge.com', 'officer');
        setActiveTab('compare');
      }, 800);
    }, 1000);
  };

  const runStep3 = () => {
    const laptopRfq = rfqs.find(r => r.title === 'Developer Laptops Procurement Q4');
    if (!laptopRfq) return;

    const quotes = quotations.filter(q => q.rfqId === laptopRfq.id);
    const nexusQuote = quotes.find(q => q.vendorId === 'v-2');
    if (!nexusQuote) {
      addToast("Error: Quotations not found.", "error");
      return;
    }

    // Login as officer
    if (!currentUser || currentUser.role !== 'officer') {
      login('officer@vendorbridge.com', 'officer');
    }

    // Select Nexus quote (lowest price)
    compareAndSelectQuote(
      laptopRfq.id,
      nexusQuote.id,
      "Select Nexus Logistics. They offer the lowest unit price of Rs. 1,38,000 fitting within our tech hardware budget."
    );

    addToast("Step 3 Complete: Lowest quote submitted for approval. Switched to Manager.", "success");
    // Switch to Manager to approve
    setTimeout(() => {
      login('manager@vendorbridge.com', 'manager');
      setActiveTab('approvals');
    }, 800);
  };

  const runStep4 = () => {
    const laptopRfq = rfqs.find(r => r.title === 'Developer Laptops Procurement Q4');
    if (!laptopRfq) return;

    const approval = approvals.find(a => a.rfqId === laptopRfq.id && a.status === 'Pending');
    if (!approval) {
      addToast("Error: Pending approval request not found.", "error");
      return;
    }

    // Login as manager
    if (!currentUser || currentUser.role !== 'manager') {
      login('manager@vendorbridge.com', 'manager');
    }

    processApproval(
      approval.id,
      'Approved',
      "Approved. Quotation fits Q4 IT allocation. Nexus rating verified."
    );

    addToast("Step 4 Complete: Contract authorized. Switched to Officer.", "success");
    // Switch to Officer to generate PO/Invoice
    setTimeout(() => {
      login('officer@vendorbridge.com', 'officer');
      setActiveTab('documents');
    }, 800);
  };

  const runStep5 = () => {
    const laptopRfq = rfqs.find(r => r.title === 'Developer Laptops Procurement Q4');
    if (!laptopRfq) return;

    const quote = quotations.find(q => q.rfqId === laptopRfq.id && q.status === 'Accepted');
    if (!quote) {
      addToast("Error: Approved quote not found.", "error");
      return;
    }

    // Login as officer
    if (!currentUser || currentUser.role !== 'officer') {
      login('officer@vendorbridge.com', 'officer');
    }

    // Generate PO
    generatePO(quote.id);

    // Generate Invoice from the generated PO
    setTimeout(() => {
      const generatedPO = purchaseOrders.find(p => p.quoteId === quote.id);
      if (generatedPO) {
        generateInvoice(generatedPO.id);
        
        // Trigger Confetti!
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });

        addToast("Simulation Complete! Purchase Order and Invoice generated successfully.", "success");
      }
    }, 1000);
  };

  const stepsDetails = [
    {
      step: 1,
      title: "Create RFQ",
      role: "Officer (Aarav)",
      desc: "Log in as Procurement Officer, navigate to RFQ tab and create a new request for Laptops.",
      button: "Auto-Create RFQ",
      action: runStep1
    },
    {
      step: 2,
      title: "Submit Vendor Quotes",
      role: "Vendors (Apex & Nexus)",
      desc: "Supplier portal receives RFQ. Apex & Nexus submit competing unit prices.",
      button: "Auto-Submit Bids",
      action: runStep2
    },
    {
      step: 3,
      title: "Compare Bids",
      role: "Officer (Aarav)",
      desc: "Officer audits bid matrix. Selects lowest price quote and submits for approval.",
      button: "Auto-Select & Route",
      action: runStep3
    },
    {
      step: 4,
      title: "Manager Sign-off",
      role: "Manager (Meera)",
      desc: "Manager evaluates justification remarks, reviews vendor scoring, and authorizes request.",
      button: "Auto-Authorize",
      action: runStep4
    },
    {
      step: 5,
      title: "Issue PO & Invoice",
      role: "Officer (Aarav)",
      desc: "Convert authorized quotation to Purchase Order and generate printable GST Invoice.",
      button: "Auto-Fulfill PO & Invoice",
      action: runStep5
    }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-indigo-900/60 text-slate-205 text-xs shadow-2xl z-50 no-print transition-all duration-350">
      
      {/* Drawer Header Toggle */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="h-10 bg-indigo-950/60 hover:bg-indigo-950/80 px-6 flex justify-between items-center cursor-pointer border-b border-indigo-900/20"
      >
        <div className="flex items-center gap-2 text-indigo-400 font-bold">
          <Compass className="h-4.5 w-4.5 animate-spin-slow" />
          <span className="font-heading tracking-wide">ERP Evaluation Walkthrough Guide</span>
        </div>
        
        <div className="flex items-center gap-4 text-[10px] text-slate-400">
          <span>Active Step: {step <= 5 ? `0${step} / 05` : "Completed!"}</span>
          {isOpen ? <ChevronDown className="h-4.5 w-4.5" /> : <ChevronUp className="h-4.5 w-4.5" />}
        </div>
      </div>

      {/* Walkthrough Body */}
      {isOpen && (
        <div className="p-5 max-w-7xl mx-auto">
          {step <= 5 ? (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
              
              {/* Stepper Steps (Left 3 cols) */}
              <div className="lg:col-span-3 flex justify-between items-center border-r border-slate-800/80 pr-6 gap-2 overflow-x-auto">
                {stepsDetails.map((s) => {
                  const active = step === s.step;
                  const done = step > s.step;
                  return (
                    <div key={s.step} className="flex items-center gap-2 shrink-0">
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[10px] border ${
                        active 
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/30' 
                          : done
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}>
                        {done ? <CheckCircle2 className="h-4 w-4" /> : s.step}
                      </div>
                      <div className="hidden sm:block text-left">
                        <strong className={`block text-[10px] ${active ? 'text-white' : 'text-slate-500'}`}>{s.title}</strong>
                        <span className="text-[8px] text-slate-500 block">{s.role}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Step Detail Card & Auto-Action (Right 2 cols) */}
              <div className="lg:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest block">STEP GUIDE</span>
                  <p className="text-[10px] text-slate-350 leading-relaxed mt-0.5">
                    {stepsDetails[step - 1].desc}
                  </p>
                </div>
                
                <button
                  onClick={stepsDetails[step - 1].action}
                  className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.01] transition-all rounded-lg font-bold text-[10px] shrink-0 flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-600/20"
                >
                  <Play className="h-3 w-3 fill-white" />
                  {stepsDetails[step - 1].button}
                </button>
              </div>

            </div>
          ) : (
            /* Complete State */
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0 shadow-inner">
                  <Sparkles className="h-5.5 w-5.5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">Full Bidding and Invoicing Simulation Complete!</h4>
                  <p className="text-[10px] text-slate-400">
                    The entire ERP relational workflow was successfully simulated. Check out PO-2026-0002, INV-2026-0002, Spend charts, and Activity Logs.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  // Reset steps
                  const dbStr = localStorage.getItem('vendorbridge_db');
                  if (dbStr) {
                    try {
                      const db = JSON.parse(dbStr);
                      // Remove laptop specific items
                      const nextRfqs = db.rfqs.filter((r: any) => r.title !== 'Developer Laptops Procurement Q4');
                      const nextQuotes = db.quotations.filter((q: any) => !nextRfqs.some((r: any) => r.id === q.rfqId) && q.rfqId !== 'rfq-4');
                      const nextPOs = db.purchaseOrders.filter((p: any) => !nextRfqs.some((r: any) => r.id === p.rfqId));
                      const nextInvoices = db.invoices.filter((inv: any) => !nextPOs.some((p: any) => p.poNumber === inv.poNumber));
                      
                      db.rfqs = nextRfqs;
                      db.quotations = nextQuotes;
                      db.purchaseOrders = nextPOs;
                      db.invoices = nextInvoices;
                      localStorage.setItem('vendorbridge_db', JSON.stringify(db));
                      window.location.reload();
                    } catch (e) {}
                  }
                }}
                className="px-4 py-2 border border-slate-800 text-slate-350 hover:bg-slate-900 rounded-lg font-bold text-[10px] cursor-pointer shrink-0"
              >
                Reset Walkthrough
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
