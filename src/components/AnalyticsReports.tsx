'use client';

import React from 'react';
import { useVendorBridge } from '@/context/VendorBridgeContext';
import { 
  Bar, 
  Doughnut, 
  Line 
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Download, TrendingUp, DollarSign, Award, CreditCard } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const AnalyticsReports: React.FC = () => {
  const { purchaseOrders, invoices, vendors, rfqs, addToast } = useVendorBridge();

  // 1. Calculations for Spending summaries
  const totalPOAmount = purchaseOrders.reduce((acc, po) => acc + po.totalAmount, 0);
  const totalPaidAmount = invoices.filter(inv => inv.status === 'Paid').reduce((acc, inv) => acc + inv.totalAmount, 0) || 0;
  const totalOutstanding = invoices.filter(inv => inv.status === 'Unpaid').reduce((acc, inv) => acc + inv.totalAmount, 0) || 0;

  // 2. Spending by Category (IT & Tech, Office Supplies, Logistics, Facilities)
  const categorySpends = vendors.reduce((acc, v) => {
    // Find all POs for this vendor
    const vendorPOs = purchaseOrders.filter(po => po.vendorId === v.id);
    const spend = vendorPOs.reduce((sum, po) => sum + po.totalAmount, 0);
    acc[v.category] = (acc[v.category] || 0) + spend;
    return acc;
  }, {} as { [cat: string]: number });

  // Add default categories if empty to keep charts visual
  const categoriesList = ["IT & Technology", "Office Supplies & Stationery", "Logistics & Shipping", "Facilities & Maintenance"];
  categoriesList.forEach(c => {
    if (!categorySpends[c]) categorySpends[c] = 0;
  });

  const doughnutData = {
    labels: Object.keys(categorySpends),
    datasets: [{
      data: Object.values(categorySpends),
      backgroundColor: [
        'rgba(79, 70, 229, 0.75)',  // Indigo
        'rgba(14, 165, 233, 0.75)',  // Sky
        'rgba(16, 185, 129, 0.75)',  // Emerald
        'rgba(245, 158, 11, 0.75)'   // Amber
      ],
      borderColor: [
        '#4f46e5',
        '#0ea5e9',
        '#10b981',
        '#f59e0b'
      ],
      borderWidth: 1.5,
    }]
  };

  // 3. Monthly Spend trends (Simulating months leading up to June 2026)
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Spend Volume (Rs.)',
      data: [150000, 320000, 220000, 560000, 410000, totalPOAmount],
      borderColor: '#4f46e5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      tension: 0.3,
      fill: true,
      borderWidth: 2
    }]
  };

  // 4. Vendor Rating Analytics
  const vendorPerformanceData = {
    labels: vendors.map(v => v.name),
    datasets: [{
      label: 'Performance Score (Out of 5.0)',
      data: vendors.map(v => v.rating),
      backgroundColor: 'rgba(14, 165, 233, 0.75)',
      borderColor: '#0ea5e9',
      borderWidth: 1.5
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          boxWidth: 12,
          font: { size: 9 }
        }
      }
    }
  };

  // 5. CSV Export Handler
  const handleCSVExport = () => {
    try {
      const headers = ["Document Number", "Type", "Vendor Supplier", "Issue Date", "Items Count", "Subtotal", "Tax Amount", "Grand Total", "Status"];
      
      const rows: string[][] = [];
      
      // Map POs
      purchaseOrders.forEach(po => {
        const v = vendors.find(vend => vend.id === po.vendorId);
        rows.push([
          po.poNumber,
          "Purchase Order",
          v?.name || "N/A",
          new Date(po.date).toLocaleDateString(),
          po.items.length.toString(),
          po.subtotal.toString(),
          po.taxAmount.toString(),
          po.totalAmount.toString(),
          po.status
        ]);
      });

      // Map Invoices
      invoices.forEach(inv => {
        const po = purchaseOrders.find(p => p.poNumber === inv.poNumber);
        const v = vendors.find(vend => vend.id === po?.vendorId);
        rows.push([
          inv.invoiceNumber,
          "Invoice",
          v?.name || "N/A",
          new Date(inv.date).toLocaleDateString(),
          inv.items.length.toString(),
          inv.subtotal.toString(),
          inv.taxAmount.toString(),
          inv.totalAmount.toString(),
          inv.status
        ]);
      });

      if (rows.length === 0) {
        addToast("No data available to export.", "info");
        return;
      }

      // Format CSV rows
      const csvRows = [headers.join(",")];
      rows.forEach(row => {
        // Wrap vendor name with quotes to prevent comma splitting issues
        const formattedRow = row.map((val, idx) => idx === 2 ? `"${val}"` : val);
        csvRows.push(formattedRow.join(","));
      });

      const csvString = csvRows.join("\n");
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `vendorbridge_procurement_report_${new Date().getFullYear()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      addToast("Report exported successfully as CSV!", "success");
    } catch (e) {
      addToast("Failed to compile CSV spreadsheet.", "error");
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
            Procurement Analytics & Reports
          </h1>
          <p className="text-xs text-slate-500">
            Monitor organizational spend volume, audit vendor compliance, and download spreadsheet logs.
          </p>
        </div>
        <button
          onClick={handleCSVExport}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer text-xs"
        >
          <Download className="h-4 w-4" />
          Export Ledger (CSV)
        </button>
      </div>

      {/* Spend Summary widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        {/* Metric 1 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">ORDER VOLUME VALUE</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                Rs. {totalPOAmount.toLocaleString()}
              </h3>
            </div>
            <div className="p-2 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 rounded-lg">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <span className="text-[9px] text-slate-500 block mt-2">Cumulative value of all issued POs</span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">SETTLED INVOICES VALUE</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                Rs. {totalPaidAmount.toLocaleString()}
              </h3>
            </div>
            <div className="p-2 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-lg">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <span className="text-[9px] text-slate-500 block mt-2">Invoices settled in full by finance</span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">OUTSTANDING LIABILITIES</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                Rs. {totalOutstanding.toLocaleString()}
              </h3>
            </div>
            <div className="p-2 bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 rounded-lg">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <span className="text-[9px] text-slate-500 block mt-2">Unpaid outstanding invoice accounts</span>
        </div>

      </div>

      {/* Charts Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Monthly spend Line */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm md:col-span-2">
          <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
            Monthly Procurement Spending Trend
          </h3>
          <div className="h-64 relative">
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>

        {/* Category Spend Doughnut */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
            Spend Volume By Category
          </h3>
          <div className="h-64 relative">
            <Doughnut data={doughnutData} options={chartOptions} />
          </div>
        </div>

        {/* Vendor Performance Scorecard */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm md:col-span-3">
          <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
            Supplier Compliance & Performance Ratings
          </h3>
          <div className="h-64 relative">
            <Bar 
              data={vendorPerformanceData} 
              options={{
                ...chartOptions,
                scales: {
                  y: {
                    min: 0,
                    max: 5,
                    ticks: { stepSize: 1 }
                  }
                }
              }} 
            />
          </div>
        </div>

      </div>

      {/* Tabular summary */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Procurement Documents Summary Ledger
          </h3>
        </div>
        <div className="overflow-x-auto text-[10px]">
          <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-850">
            <thead className="bg-slate-50 dark:bg-slate-950">
              <tr>
                <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase">Document Reference</th>
                <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase">Document Type</th>
                <th className="px-4 py-3 text-left font-bold text-slate-500 uppercase">Supplier</th>
                <th className="px-4 py-3 text-right font-bold text-slate-500 uppercase">Total Value</th>
                <th className="px-4 py-3 text-center font-bold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350">
              {purchaseOrders.map(po => (
                <tr key={po.id}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{po.poNumber}</td>
                  <td className="px-4 py-3 text-slate-500">Purchase Order</td>
                  <td className="px-4 py-3">{vendors.find(v => v.id === po.vendorId)?.name}</td>
                  <td className="px-4 py-3 text-right font-bold">Rs. {po.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center font-bold text-indigo-500 uppercase tracking-wide">{po.status}</td>
                </tr>
              ))}
              {invoices.map(inv => {
                const po = purchaseOrders.find(p => p.poNumber === inv.poNumber);
                const vendor = vendors.find(v => v.id === po?.vendorId);
                return (
                  <tr key={inv.id}>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{inv.invoiceNumber}</td>
                    <td className="px-4 py-3 text-slate-500">Invoice</td>
                    <td className="px-4 py-3">{vendor?.name}</td>
                    <td className="px-4 py-3 text-right font-bold">Rs. {inv.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                        inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
