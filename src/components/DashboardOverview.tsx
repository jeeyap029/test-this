'use client';

import React from 'react';
import { useVendorBridge } from '@/context/VendorBridgeContext';
import { 
  FileText, 
  Users, 
  Clock, 
  DollarSign, 
  Plus, 
  GitPullRequest, 
  FileCheck, 
  TrendingUp, 
  Bell, 
  CheckCircle, 
  Activity,
  History
} from 'lucide-react';

interface DashboardOverviewProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ setActiveTab }) => {
  const { 
    currentUser, 
    vendors, 
    rfqs, 
    quotations, 
    approvals, 
    purchaseOrders, 
    invoices, 
    activityLogs, 
    notifications 
  } = useVendorBridge();

  if (!currentUser) return null;

  // Compute stats
  const activeVendorsCount = vendors.filter(v => v.status === 'Active').length;
  const activeRfqsCount = rfqs.filter(r => ['Published', 'PendingApproval', 'Approved'].includes(r.status)).length;
  const pendingApprovalsCount = approvals.filter(a => a.status === 'Pending').length;
  
  // Spend volume
  const totalSpend = invoices.reduce((acc, i) => acc + i.totalAmount, 0);

  // Role-based visible quick actions
  const getQuickActions = () => {
    switch (currentUser.role) {
      case 'officer':
        return [
          { label: 'Create New RFQ', icon: <Plus className="h-4 w-4" />, action: () => setActiveTab('rfqs'), color: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
          { label: 'Compare Quotations', icon: <GitPullRequest className="h-4 w-4" />, action: () => setActiveTab('compare'), color: 'bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-900/50 dark:text-indigo-400' },
          { label: 'Review Active POs', icon: <FileText className="h-4 w-4" />, action: () => setActiveTab('documents'), color: 'bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-900/50 dark:text-indigo-400' },
        ];
      case 'manager':
        return [
          { label: 'Pending Approvals Log', icon: <FileCheck className="h-4 w-4" />, action: () => setActiveTab('approvals'), color: 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse' },
          { label: 'View Procurement Spend', icon: <TrendingUp className="h-4 w-4" />, action: () => setActiveTab('analytics'), color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
        ];
      case 'vendor':
        return [
          { label: 'Explore RFQs', icon: <FileText className="h-4 w-4" />, action: () => setActiveTab('rfqs'), color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
          { label: 'Submit Quotations', icon: <GitPullRequest className="h-4 w-4" />, action: () => setActiveTab('compare'), color: 'bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900/50 dark:text-emerald-400' },
        ];
      case 'admin':
        return [
          { label: 'Audit Vendor Directory', icon: <Users className="h-4 w-4" />, action: () => setActiveTab('vendors'), color: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
          { label: 'Inspect Activity Logs', icon: <History className="h-4 w-4" />, action: () => setActiveTab('logs'), color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
        ];
    }
  };

  // Filter lists based on role
  const recentPOs = purchaseOrders
    .filter(po => currentUser.role !== 'vendor' || po.vendorId === currentUser.vendorId)
    .slice(0, 3);

  const recentInvoices = invoices
    .filter(inv => {
      if (currentUser.role === 'vendor') {
        const po = purchaseOrders.find(p => p.poNumber === inv.poNumber);
        return po?.vendorId === currentUser.vendorId;
      }
      return true;
    })
    .slice(0, 3);

  const pendingApprovalsList = approvals
    .filter(app => app.status === 'Pending')
    .slice(0, 3);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
            Procurement Overview Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Real-time status updates of active campaigns, compliance directories, and financial balances.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <Clock className="h-4 w-4 text-slate-400" />
          <span>Session date: June 6, 2026</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">TOTAL SPEND VALUE</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                Rs. {totalSpend.toLocaleString()}
              </h3>
            </div>
            <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100/40 dark:border-indigo-900/40">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold">
            <span>✓ Verified Audit Ledger</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ACTIVE RFQS</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                {activeRfqsCount}
              </h3>
            </div>
            <div className="p-2.5 rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-100/40 dark:border-sky-900/40">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
            <span>Inviting supplier bids</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">PENDING APPROVALS</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                {pendingApprovalsCount}
              </h3>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-100/40 dark:border-amber-900/40">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-amber-600 font-semibold animate-pulse">
            <span>● Action required by Manager</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">VERIFIED VENDORS</span>
              <h3 className="font-heading text-xl font-bold mt-1 text-slate-900 dark:text-white">
                {activeVendorsCount}
              </h3>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100/40 dark:border-emerald-900/40">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
            <span>Compliant supplier status</span>
          </div>
        </div>

      </div>

      {/* Main Workspace Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Actions and Recent Workflows */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Actions Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Quick Action Portal
            </h3>
            <div className="flex flex-wrap gap-3">
              {getQuickActions()?.map((qa, i) => (
                <button
                  key={i}
                  onClick={qa.action}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs shadow-sm transition-all hover:translate-y-[-1px] cursor-pointer ${qa.color}`}
                >
                  {qa.icon}
                  <span>{qa.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pending Approvals widget (Manager / Officer) */}
          {currentUser.role !== 'vendor' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Pending Authorizations
                </h3>
                <button 
                  onClick={() => setActiveTab('approvals')}
                  className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  View All
                </button>
              </div>
              
              {pendingApprovalsList.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-emerald-500 mx-auto mb-1.5" />
                  <p className="text-[10px] text-slate-500 font-bold uppercase">All approvals processed</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingApprovalsList.map((app) => {
                    const rfq = rfqs.find(r => r.id === app.rfqId);
                    return (
                      <div key={app.id} className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/60 rounded-xl">
                        <div className="min-w-0">
                          <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest block">PENDING VERIFICATION</span>
                          <strong className="text-xs text-slate-900 dark:text-white block truncate max-w-[200px] sm:max-w-md">{rfq?.title || app.rfqId}</strong>
                          <span className="text-[9px] text-slate-500 block">Requested by: {app.requestedBy}</span>
                        </div>
                        <button
                          onClick={() => setActiveTab('approvals')}
                          className="px-3 py-1 bg-amber-500 text-white rounded-lg text-[10px] font-bold hover:bg-amber-600 cursor-pointer"
                        >
                          Review Bids
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Recent POs and Invoices widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Purchase Orders */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Recent Purchase Orders
                  </h3>
                  <button 
                    onClick={() => setActiveTab('documents')}
                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    View All
                  </button>
                </div>

                {recentPOs.length === 0 ? (
                  <p className="text-[10px] text-slate-500 italic py-4 text-center">No Purchase Orders found.</p>
                ) : (
                  <div className="space-y-2.5">
                    {recentPOs.map(po => (
                      <div key={po.id} className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/50 rounded-lg">
                        <div className="min-w-0">
                          <strong className="text-[11px] text-slate-900 dark:text-white block font-heading">{po.poNumber}</strong>
                          <span className="text-[9px] text-slate-500 block truncate max-w-[130px]">{vendors.find(v => v.id === po.vendorId)?.name}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
                          Rs. {po.totalAmount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Invoices */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Recent Invoices
                  </h3>
                  <button 
                    onClick={() => setActiveTab('documents')}
                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    View All
                  </button>
                </div>

                {recentInvoices.length === 0 ? (
                  <p className="text-[10px] text-slate-500 italic py-4 text-center">No Invoices found.</p>
                ) : (
                  <div className="space-y-2.5">
                    {recentInvoices.map(inv => (
                      <div key={inv.id} className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-800/20 border border-slate-100 dark:border-slate-800/50 rounded-lg">
                        <div className="min-w-0">
                          <strong className="text-[11px] text-slate-900 dark:text-white block font-heading">{inv.invoiceNumber}</strong>
                          <span className={`inline-block text-[8px] font-black uppercase rounded px-1 mt-0.5 ${
                            inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
                          Rs. {inv.totalAmount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Right Side: Audit Logs and Notifications */}
        <div className="space-y-6">
          
          {/* Notifications Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-1.5 mb-3">
              <Bell className="h-4 w-4 text-slate-400" />
              <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                System Notifications
              </h3>
            </div>
            
            {notifications.filter(n => n.userId === currentUser.role || n.userId === currentUser.vendorId).length === 0 ? (
              <p className="text-[10px] text-slate-500 italic py-3 text-center">No new notifications.</p>
            ) : (
              <div className="space-y-2">
                {notifications
                  .filter(n => n.userId === currentUser.role || n.userId === currentUser.vendorId)
                  .slice(0, 3)
                  .map(n => (
                    <div key={n.id} className="p-2.5 bg-slate-50 dark:bg-slate-800/25 border border-slate-100 dark:border-slate-800/50 rounded-lg text-[10px] leading-relaxed">
                      <p className="text-slate-700 dark:text-slate-300">{n.message}</p>
                      <span className="text-[8px] text-slate-400 block mt-1">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Audit Trail Activity Logs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-slate-400" />
                <h3 className="font-heading text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Audit Activity Trail
                </h3>
              </div>
              <button 
                onClick={() => setActiveTab('logs')}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                Inspect Logs
              </button>
            </div>

            <div className="flow-root">
              <ul className="-mb-8">
                {activityLogs.slice(0, 4).map((log, logIdx) => (
                  <li key={log.id}>
                    <div className="relative pb-6">
                      {logIdx !== 3 ? (
                        <span className="absolute top-4 left-2.5 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className="h-5.5 w-5.5 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[8px] font-bold text-indigo-500 border border-slate-200/40 dark:border-slate-700">
                            •
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 pt-0.5">
                          <p className="text-[10px] text-slate-700 dark:text-slate-300 leading-normal">
                            {log.message}
                          </p>
                          <div className="text-[8px] text-slate-400 mt-0.5 flex gap-1 items-center">
                            <span>by {log.user}</span>
                            <span>•</span>
                            <span>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
