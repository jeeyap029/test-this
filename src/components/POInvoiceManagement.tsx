'use client';

import React, { useState } from 'react';
import { useVendorBridge, PurchaseOrder, Invoice, Vendor } from '@/context/VendorBridgeContext';
import { 
  FileText, 
  Plus, 
  Printer, 
  Download, 
  Mail, 
  CheckCircle, 
  DollarSign, 
  Building,
  CreditCard,
  ShieldCheck,
  Send
} from 'lucide-react';
import { jsPDF } from 'jspdf';

export const POInvoiceManagement: React.FC = () => {
  const { 
    currentUser, 
    purchaseOrders, 
    invoices, 
    vendors, 
    generateInvoice, 
    payInvoice, 
    sendEmailInvoice, 
    addToast 
  } = useVendorBridge();

  const [activeSubTab, setActiveSubTab] = useState<'po' | 'invoice'>('po');
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // Email modal state
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [emailInvId, setEmailInvId] = useState('');

  if (!currentUser) return null;

  // Filter lists based on role
  const visiblePOs = purchaseOrders.filter(po => 
    currentUser.role !== 'vendor' || po.vendorId === currentUser.vendorId
  );

  const visibleInvoices = invoices.filter(inv => {
    if (currentUser.role === 'vendor') {
      const po = purchaseOrders.find(p => p.poNumber === inv.poNumber);
      return po?.vendorId === currentUser.vendorId;
    }
    return true;
  });

  // Check if invoice already exists for a PO
  const invoiceExistsForPo = (poNumber: string) => {
    return invoices.some(inv => inv.poNumber === poNumber);
  };

  // Dispatch Email Handler
  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailAddress) return;

    sendEmailInvoice(emailInvId, emailAddress);
    setIsEmailOpen(false);
    setEmailAddress('');
  };

  const openEmailModal = (invId: string) => {
    const defaultEmail = currentUser.role === 'vendor' ? 'procurement@company.com' : vendors.find(v => v.email !== '')?.email || '';
    setEmailAddress(defaultEmail);
    setEmailInvId(invId);
    setIsEmailOpen(true);
  };

  // PDF Export helper using jsPDF
  const exportPDF = (invoice: Invoice) => {
    try {
      const vendor = vendors.find(v => {
        const po = purchaseOrders.find(p => p.poNumber === invoice.poNumber);
        return v.id === po?.vendorId;
      });

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Corporate Header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(79, 70, 229); // Indigo Accent
      doc.text("VendorBridge ERP", 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139); // Slate 500
      doc.setFont("helvetica", "normal");
      doc.text("ENTERPRISE PROCUREMENT INVOICE", 14, 25);

      // Invoice Details (Top Right)
      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42); // Slate 900
      doc.text(`INVOICE: ${invoice.invoiceNumber}`, 140, 20);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 140, 25);
      doc.text(`PO Ref: ${invoice.poNumber}`, 140, 29);
      doc.text(`Status: ${invoice.status.toUpperCase()}`, 140, 33);

      // Divider line
      doc.setDrawColor(226, 232, 240);
      doc.line(14, 38, 196, 38);

      // Bill To / Bill From Info
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Supplier / Issuer:", 14, 45);
      doc.setFont("helvetica", "normal");
      doc.text(vendor?.name || "Verified Supplier", 14, 50);
      doc.setFontSize(9);
      doc.text(`GSTIN: ${vendor?.gst || "N/A"}`, 14, 54);
      doc.text(`Email: ${vendor?.email || ""}`, 14, 58);
      doc.text(`Phone: ${vendor?.phone || ""}`, 14, 62);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Bill To / Buyer:", 110, 45);
      doc.setFont("helvetica", "normal");
      doc.text("VendorBridge Corporate Ltd", 110, 50);
      doc.setFontSize(9);
      doc.text("GSTIN: 27VNDBD9999X1Z9", 110, 54);
      doc.text("Ahmedabad Corporate HQ, Gujarat, IN", 110, 58);

      // Table Header
      let y = 72;
      doc.setFillColor(248, 250, 252); // Slate 50 bg
      doc.rect(14, y, 182, 7, "F");
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("Item Description", 16, y + 5);
      doc.text("Qty", 110, y + 5, { align: 'right' });
      doc.text("Unit Price (Rs.)", 145, y + 5, { align: 'right' });
      doc.text("Total (Rs.)", 192, y + 5, { align: 'right' });

      // Table Rows
      doc.setFont("helvetica", "normal");
      invoice.items.forEach((item, index) => {
        y += 8;
        doc.text(item.name, 16, y + 5);
        doc.text(item.qty.toString(), 110, y + 5, { align: 'right' });
        doc.text(item.price.toLocaleString(), 145, y + 5, { align: 'right' });
        doc.text(item.total.toLocaleString(), 192, y + 5, { align: 'right' });
        
        doc.setDrawColor(241, 245, 249);
        doc.line(14, y + 8, 196, y + 8);
      });

      // Totals
      y += 15;
      doc.setFont("helvetica", "normal");
      doc.text("Subtotal:", 145, y, { align: 'right' });
      doc.text(`Rs. ${invoice.subtotal.toLocaleString()}`, 192, y, { align: 'right' });

      y += 6;
      doc.text(`GST (${invoice.taxRate}%):`, 145, y, { align: 'right' });
      doc.text(`Rs. ${invoice.taxAmount.toLocaleString()}`, 192, y, { align: 'right' });

      y += 8;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("Grand Total:", 145, y, { align: 'right' });
      doc.text(`Rs. ${invoice.totalAmount.toLocaleString()}`, 192, y, { align: 'right' });

      // Footer notice
      y += 20;
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text("This is an electronically generated compliance document. No signature required.", 105, y, { align: 'center' });

      doc.save(`${invoice.invoiceNumber}.pdf`);
      addToast(`PDF ${invoice.invoiceNumber}.pdf downloaded successfully!`, "success");
    } catch (err) {
      console.error(err);
      addToast("Failed to generate PDF document.", "error");
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
            Procurement Documents Manager
          </h1>
          <p className="text-xs text-slate-500">
            Fulfill issued Purchase Orders and manage regulatory GST invoicing cycles.
          </p>
        </div>
        
        {/* Toggle between PO and Invoices */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              setActiveSubTab('po');
              setSelectedPO(null);
              setSelectedInvoice(null);
            }}
            className={`px-4 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-colors ${
              activeSubTab === 'po'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Purchase Orders ({visiblePOs.length})
          </button>
          <button
            onClick={() => {
              setActiveSubTab('invoice');
              setSelectedPO(null);
              setSelectedInvoice(null);
            }}
            className={`px-4 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-colors ${
              activeSubTab === 'invoice'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Invoices ({visibleInvoices.length})
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Document List (Hidden during print if selected doc is active) */}
        <div className={`space-y-4 no-print ${selectedPO || selectedInvoice ? 'hidden lg:block' : ''}`}>
          <h3 className="font-heading text-xs font-bold text-slate-500 uppercase tracking-widest">
            {activeSubTab === 'po' ? "PO Registry Log" : "Invoicing Ledger"}
          </h3>

          {activeSubTab === 'po' ? (
            /* PO List */
            visiblePOs.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-6 text-center bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl">No Purchase Orders available.</p>
            ) : (
              <div className="space-y-3">
                {visiblePOs.map((po) => {
                  const vendor = vendors.find(v => v.id === po.vendorId);
                  const active = selectedPO?.id === po.id;
                  return (
                    <button
                      key={po.id}
                      onClick={() => {
                        setSelectedPO(po);
                        setSelectedInvoice(null);
                      }}
                      className={`w-full text-left p-4 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm hover:scale-[1.01] transition-all flex flex-col gap-2 cursor-pointer ${
                        active ? 'border-indigo-650 dark:border-indigo-500 ring-1 ring-indigo-500/20' : 'border-slate-200/60 dark:border-slate-800/80'
                      }`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{po.poNumber}</span>
                        <span className="text-[9px] text-slate-400">{new Date(po.date).toLocaleDateString()}</span>
                      </div>
                      <strong className="text-xs text-slate-900 dark:text-white block font-heading truncate">{vendor?.name}</strong>
                      <div className="flex justify-between items-center text-[10px] border-t border-slate-50 dark:border-slate-800/40 pt-2 w-full">
                        <span className="text-slate-500 font-semibold">Total Amount</span>
                        <strong className="text-slate-800 dark:text-slate-200">Rs. {po.totalAmount.toLocaleString()}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            )
          ) : (
            /* Invoice List */
            visibleInvoices.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-6 text-center bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl">No Invoices available.</p>
            ) : (
              <div className="space-y-3">
                {visibleInvoices.map((inv) => {
                  const po = purchaseOrders.find(p => p.poNumber === inv.poNumber);
                  const vendor = vendors.find(v => v.id === po?.vendorId);
                  const active = selectedInvoice?.id === inv.id;
                  
                  return (
                    <button
                      key={inv.id}
                      onClick={() => {
                        setSelectedInvoice(inv);
                        setSelectedPO(null);
                      }}
                      className={`w-full text-left p-4 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm hover:scale-[1.01] transition-all flex flex-col gap-2 cursor-pointer ${
                        active ? 'border-indigo-650 dark:border-indigo-500 ring-1 ring-indigo-500/20' : 'border-slate-200/60 dark:border-slate-800/80'
                      }`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{inv.invoiceNumber}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                          inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      <strong className="text-xs text-slate-900 dark:text-white block font-heading truncate">{vendor?.name}</strong>
                      <div className="flex justify-between items-center text-[10px] border-t border-slate-50 dark:border-slate-800/40 pt-2 w-full">
                        <span className="text-[9px] text-slate-400">PO: {inv.poNumber}</span>
                        <strong className="text-slate-800 dark:text-slate-200">Rs. {inv.totalAmount.toLocaleString()}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* Right Side: Document View Panel */}
        <div className="lg:col-span-2">
          
          {/* 1. PURCHASE ORDER VIEW */}
          {selectedPO && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-6">
              
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800 no-print">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Purchase Order Details</span>
                <button 
                  onClick={() => setSelectedPO(null)}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 lg:hidden cursor-pointer"
                >
                  ✕ Close View
                </button>
              </div>

              {/* Render PO content */}
              <div className="space-y-4 text-xs">
                
                {/* PO Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-widest block">STATUTORY PROCUREMENT ORDER</span>
                    <h2 className="font-heading text-lg font-black text-slate-900 dark:text-white mt-1">VendorBridge Corp</h2>
                    <span className="text-slate-500 block">GSTIN: 27VNDBD9999X1Z9</span>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm text-slate-900 dark:text-white font-heading block">{selectedPO.poNumber}</strong>
                    <span className="text-slate-500 block">Date: {new Date(selectedPO.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-slate-100 dark:border-slate-800/80 py-4">
                  <div>
                    <strong className="block text-slate-850 dark:text-slate-300 mb-1">Contractor / Fulfiller:</strong>
                    <span className="font-bold text-slate-950 dark:text-white block">{vendors.find(v => v.id === selectedPO.vendorId)?.name}</span>
                    <span className="text-slate-500 block">GSTIN: {vendors.find(v => v.id === selectedPO.vendorId)?.gst}</span>
                    <span className="text-slate-500 block">{vendors.find(v => v.id === selectedPO.vendorId)?.address}</span>
                  </div>
                  <div>
                    <strong className="block text-slate-850 dark:text-slate-300 mb-1">Ship / Bill To Address:</strong>
                    <span className="text-slate-950 dark:text-white block font-bold">VendorBridge HQ</span>
                    <span className="text-slate-500 block">Ahmedabad Corporate HQ, CG Road, Gujarat, IN</span>
                  </div>
                </div>

                {/* Items Table */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-[10px]">
                    <thead className="bg-slate-50 dark:bg-slate-950">
                      <tr>
                        <th className="px-3 py-2 text-left font-bold text-slate-500 uppercase">Description</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Quantity</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Unit Price</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                      {selectedPO.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2">
                            <strong>{item.name}</strong>
                            <p className="text-[9px] text-slate-450">{item.desc}</p>
                          </td>
                          <td className="px-3 py-2 text-right">{item.qty}</td>
                          <td className="px-3 py-2 text-right">Rs. {item.price.toLocaleString()}</td>
                          <td className="px-3 py-2 text-right">Rs. {item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals */}
                <div className="flex flex-col items-end gap-1.5 pt-2 text-[10px]">
                  <div className="flex justify-between w-48 text-slate-500">
                    <span>Subtotal:</span>
                    <span>Rs. {selectedPO.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between w-48 text-slate-500">
                    <span>GST ({selectedPO.taxRate}%):</span>
                    <span>Rs. {selectedPO.taxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between w-48 border-t border-slate-100 dark:border-slate-800 pt-1.5 font-bold text-slate-900 dark:text-white">
                    <span>Grand Total:</span>
                    <span>Rs. {selectedPO.totalAmount.toLocaleString()}</span>
                  </div>
                </div>

              </div>

              {/* Action trigger (Officer generates invoice from PO) */}
              {currentUser.role === 'officer' && !invoiceExistsForPo(selectedPO.poNumber) && (
                <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800 no-print">
                  <button
                    onClick={() => {
                      generateInvoice(selectedPO.id);
                      setActiveSubTab('invoice');
                      setSelectedPO(null);
                    }}
                    className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    Generate Invoice Document
                  </button>
                </div>
              )}

              {invoiceExistsForPo(selectedPO.poNumber) && (
                <div className="flex justify-end items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 pt-4 border-t border-slate-100 dark:border-slate-800 no-print">
                  <CheckCircle className="h-4 w-4" />
                  <span>Invoice has been generated for this PO reference.</span>
                </div>
              )}

            </div>
          )}

          {/* 2. INVOICE VIEW */}
          {selectedInvoice && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-6 print-card">
              
              {/* Toolbar Buttons (HIDDEN IN PRINT) */}
              <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 no-print">
                <button 
                  onClick={() => setSelectedInvoice(null)}
                  className="text-[11px] font-bold text-indigo-650 hover:text-indigo-500 lg:hidden cursor-pointer"
                >
                  ✕ Close View
                </button>
                
                <div className="flex flex-wrap gap-2 ml-auto">
                  {/* Mark Paid (Officer / Vendor) */}
                  {selectedInvoice.status === 'Unpaid' && (
                    <button
                      onClick={() => payInvoice(selectedInvoice.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      Settle Payment
                    </button>
                  )}
                  
                  <button
                    onClick={() => openEmailModal(selectedInvoice.id)}
                    className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email Document
                  </button>
                  
                  <button
                    onClick={() => exportPDF(selectedInvoice)}
                    className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </button>
                  
                  <button
                    onClick={triggerPrint}
                    className="px-3 py-1.5 bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print Invoice
                  </button>
                </div>
              </div>

              {/* invoice Printable sheet */}
              <div className="space-y-6 text-xs text-slate-800 dark:text-slate-200">
                
                {/* Logo and meta details */}
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-650 text-white font-bold text-sm">
                        VB
                      </div>
                      <span className="font-heading text-lg font-black tracking-tight text-slate-900 dark:text-white">
                        Vendor<span className="text-indigo-600 dark:text-indigo-400">Bridge</span>
                      </span>
                    </div>
                    <span className="text-[8px] text-slate-400 tracking-wider block mt-1">ENTERPRISE AUDITABLE INVOICE</span>
                  </div>
                  
                  <div className="text-right">
                    <strong className="text-sm text-slate-900 dark:text-white font-heading block">{selectedInvoice.invoiceNumber}</strong>
                    <span className="text-slate-500 block">Date: {new Date(selectedInvoice.date).toLocaleDateString()}</span>
                    <span className="text-slate-500 block font-semibold">PO Reference: {selectedInvoice.poNumber}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 border-y border-slate-100 dark:border-slate-800/80 py-4">
                  <div>
                    <strong className="block text-slate-500 uppercase text-[9px] tracking-wide mb-1">SUPPLIER (ISSUER)</strong>
                    <strong className="text-slate-955 dark:text-white block text-xs font-heading">
                      {vendors.find(v => {
                        const po = purchaseOrders.find(p => p.poNumber === selectedInvoice.poNumber);
                        return v.id === po?.vendorId;
                      })?.name}
                    </strong>
                    <span className="text-slate-500 block">GSTIN: {vendors.find(v => {
                      const po = purchaseOrders.find(p => p.poNumber === selectedInvoice.poNumber);
                      return v.id === po?.vendorId;
                    })?.gst}</span>
                    <span className="text-slate-500 block">{vendors.find(v => {
                      const po = purchaseOrders.find(p => p.poNumber === selectedInvoice.poNumber);
                      return v.id === po?.vendorId;
                    })?.address}</span>
                  </div>
                  <div>
                    <strong className="block text-slate-500 uppercase text-[9px] tracking-wide mb-1">BILL TO (BUYER)</strong>
                    <strong className="text-slate-955 dark:text-white block text-xs font-heading">VendorBridge Corp Ltd</strong>
                    <span className="text-slate-500 block">GSTIN: 27VNDBD9999X1Z9</span>
                    <span className="text-slate-500 block">Ahmedabad Corporate HQ, CG Road, Gujarat, IN</span>
                  </div>
                </div>

                {/* Items List */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-[10px]">
                    <thead className="bg-slate-50 dark:bg-slate-950">
                      <tr>
                        <th className="px-3 py-2 text-left font-bold text-slate-500 uppercase">Item Description</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Quantity</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Unit Price</th>
                        <th className="px-3 py-2 text-right font-bold text-slate-500 uppercase">Line Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 font-medium">
                      {selectedInvoice.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2.5">
                            <strong>{item.name}</strong>
                            <p className="text-[9px] text-slate-450">{item.desc}</p>
                          </td>
                          <td className="px-3 py-2.5 text-right">{item.qty}</td>
                          <td className="px-3 py-2.5 text-right">Rs. {item.price.toLocaleString()}</td>
                          <td className="px-3 py-2.5 text-right">Rs. {item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Summary calculation */}
                <div className="flex flex-col items-end gap-1.5 pt-2 text-[10px] border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between w-48 text-slate-500">
                    <span>Subtotal:</span>
                    <span>Rs. {selectedInvoice.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between w-48 text-slate-500">
                    <span>GST ({selectedInvoice.taxRate}%):</span>
                    <span>Rs. {selectedInvoice.taxAmount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between w-48 pt-2 border-t border-slate-200 dark:border-slate-700 font-black text-slate-900 dark:text-white text-xs">
                    <span>Grand Total:</span>
                    <span>Rs. {selectedInvoice.totalAmount.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between w-48 text-[9px] font-black uppercase tracking-wider mt-1.5">
                    <span>Invoice Status:</span>
                    <span className={selectedInvoice.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}>
                      {selectedInvoice.status}
                    </span>
                  </div>
                </div>

                {/* Footer notes */}
                <div className="text-center pt-8 border-t border-slate-100 dark:border-slate-800/80 text-[8px] text-slate-400">
                  <p>Thank you for partnering with VendorBridge ERP. Compliance audits remain fully active.</p>
                </div>

              </div>

            </div>
          )}

          {/* Empty state when no PO or Invoice selected */}
          {!selectedPO && !selectedInvoice && (
            <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl h-full flex flex-col justify-center">
              <FileText className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-bold uppercase">Please select a document from the register to display details</p>
            </div>
          )}

        </div>

      </div>

      {/* Email Invoice Overlay Modal */}
      {isEmailOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-up no-print">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-heading text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="h-4.5 w-4.5 text-indigo-650 dark:text-indigo-400" />
                Email Invoice Dispatcher
              </h2>
              <button 
                onClick={() => setIsEmailOpen(false)}
                className="text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-4">
              <p className="text-xs text-slate-500 leading-normal">
                Enter the destination email address below. This will simulate PDF generation and dispatch a notification.
              </p>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Recipient Email Address</label>
                <input
                  type="email"
                  required
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="accounts@vendor.com"
                  className="block w-full rounded-lg border border-slate-350 bg-white py-1.5 px-3 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEmailOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-605 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 shadow-md shadow-indigo-600/10 cursor-pointer flex items-center gap-1"
                >
                  <Send className="h-3 w-3" />
                  Send Document
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
