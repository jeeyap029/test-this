'use client';

import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  GitPullRequest, 
  FileCheck, 
  FileText, 
  TrendingUp, 
  Users 
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const features = [
    {
      icon: <Users className="h-6 w-6 text-accent" />,
      title: "Vendor Onboarding & Status",
      description: "Maintain verified vendor directories with active compliance tracking, GST logging, and unified performance scorecards."
    },
    {
      icon: <Layers className="h-6 w-6 text-indigo-500" />,
      title: "Structured RFQ Dispatch",
      description: "Draft line-item requirements, set bidding deadlines, and assign multiple vendors to competitive requests instantly."
    },
    {
      icon: <GitPullRequest className="h-6 w-6 text-sky-500" />,
      title: "Side-by-Side Bid Analysis",
      description: "Compare vendor quotations in a side-by-side matrix highlighting lowest unit pricing, lead times, and vendor ratings."
    },
    {
      icon: <FileCheck className="h-6 w-6 text-emerald-500" />,
      title: "Multi-Role Approvals Workflow",
      description: "Audit-ready approval chains with custom remarks, timeline milestones, and manager review states."
    },
    {
      icon: <FileText className="h-6 w-6 text-amber-500" />,
      title: "Auto-PO & Invoice Dispatch",
      description: "Convert approved quotes to Purchase Orders and Invoices automatically with precise GST tax calculations."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-purple-500" />,
      title: "Spend Intelligence Ledger",
      description: "Monitor procurement budgets with live analytical dashboards displaying spending trends, vendor scores, and CSV exports."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
                <ShieldCheck className="h-5.5 w-5.5" />
              </div>
              <span className="font-heading text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Vendor<span className="text-indigo-600 dark:text-indigo-400">Bridge</span>
              </span>
            </div>
            <div>
              <button
                onClick={onStart}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer"
              >
                Launch Portal
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-slate-200/50 dark:border-slate-800/30">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-full max-w-7xl rounded-full bg-indigo-500/5 blur-[120px] dark:bg-indigo-500/2" />
        
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 px-3.5 py-1 text-xs font-bold dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900/50">
              Procurement & Vendor Management ERP
            </div>
            <h1 className="font-heading text-4xl font-black tracking-tight text-slate-900 sm:text-6xl dark:text-white leading-tight">
              Centralized Procurement Operations <br />
              <span className="text-indigo-600 dark:text-indigo-400">Built for Enterprise Efficiency</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Ditch manual spreadsheets and emails. VendorBridge unifies vendor records, RFQs, competitive bid comparisons, internal approvals, purchase orders, and invoice dispatching in one secure ledger.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onStart}
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 font-semibold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/25 hover:translate-y-[-1px] cursor-pointer"
              >
                Explore Live Demo
                <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href="#features"
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-8 font-semibold text-slate-700 hover:bg-slate-50 transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-slate-900/50 border-b border-slate-200/50 dark:border-slate-800/30 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Cycle Time Reduction", value: "35%" },
              { label: "Procurement Compliance", value: "99.4%" },
              { label: "Bidding Efficiency Boost", value: "3x" },
              { label: "Spend Volume Tracked", value: "Rs. 1.2 Cr+" }
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20">
                <div className="font-heading text-3xl font-black text-indigo-600 dark:text-indigo-400">{stat.value}</div>
                <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              End-to-End Procurement Workflow
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Everything required to register vendors, receive bids, approve contracts, and settle invoices in one streamlined system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((fe, i) => (
              <div key={i} className="material-card p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/70 hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all rounded-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    {fe.icon}
                  </div>
                  <h3 className="font-heading text-base font-bold text-slate-950 dark:text-slate-50">{fe.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{fe.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-16 bg-white dark:bg-slate-900/40 border-y border-slate-200/50 dark:border-slate-800/30 transition-colors">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-heading text-2xl font-bold text-center text-slate-900 dark:text-white mb-12">
            The 5-Step Bidding Cycle
          </h2>
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-indigo-100 dark:bg-indigo-950 -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-12">
              {[
                { step: "01", title: "Create Request for Quotation", role: "Procurement Officer", desc: "Define inventory line-items, attach files, set binding deadlines, and choose list of vendors to invite." },
                { step: "02", title: "Submit Digital Bids", role: "Vendor Bidders", desc: "Invited suppliers receive system alerts, review specifications, input unit pricing, and dispatch bids." },
                { step: "03", title: "Side-by-Side Comparison", role: "Procurement Officer", desc: "Audit and verify bids in a side-by-side matrix, highlighting the lowest pricing bid, rating, and lead times." },
                { step: "04", title: "Manager Sign-Off", role: "Approver Manager", desc: "Selected quotation is routed to approvals ledger where managers review remarks and authorize contracts." },
                { step: "05", title: "Purchase Orders & Invoices", role: "Procurement Team", desc: "Approved quotes auto-generate sequence Purchase Orders. Fulfillers emit digital GST invoices for final print and PDF download." }
              ].map((w, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-6 relative ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  {/* Step Dot */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white font-heading font-black text-sm z-10 shadow-lg shadow-indigo-600/30">
                    {w.step}
                  </div>
                  
                  {/* Step Card */}
                  <div className="w-full md:w-[45%] p-5 rounded-2xl border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 block mb-1">{w.role}</span>
                    <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white mb-1.5">{w.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{w.desc}</p>
                  </div>
                  
                  {/* Spacer for structure */}
                  <div className="hidden md:block w-[45%]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 VendorBridge ERP Inc. All rights reserved. Designed for professional corporate procurement audits.</p>
        </div>
      </footer>
    </div>
  );
};
