'use client';

import React from 'react';
import { useVendorBridge } from '@/context/VendorBridgeContext';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Users, 
  FileText, 
  GitPullRequest, 
  FileCheck, 
  TrendingUp, 
  History, 
  LogOut,
  RefreshCw,
  User as UserIcon
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, logout, switchRole } = useVendorBridge();

  if (!currentUser) return null;

  // Tabs structure with icons and roles
  const allTabs = [
    { id: 'overview', label: 'Overview Hub', icon: <LayoutDashboard className="h-4 w-4" />, roles: ['admin', 'officer', 'manager', 'vendor'] },
    { id: 'vendors', label: 'Vendor Directory', icon: <Users className="h-4 w-4" />, roles: ['admin', 'officer', 'manager'] },
    { id: 'rfqs', label: 'Request for Quotes', icon: <FileText className="h-4 w-4" />, roles: ['officer', 'vendor'] },
    { id: 'compare', label: 'Quotations / Compare', icon: <GitPullRequest className="h-4 w-4" />, roles: ['officer', 'vendor'] },
    { id: 'approvals', label: 'Approvals Workflow', icon: <FileCheck className="h-4 w-4" />, roles: ['manager', 'officer'] },
    { id: 'documents', label: 'PO & Invoices', icon: <FileText className="h-4 w-4" />, roles: ['officer', 'vendor'] },
    { id: 'analytics', label: 'Reports & Spend', icon: <TrendingUp className="h-4 w-4" />, roles: ['admin', 'manager'] },
    { id: 'logs', label: 'Audit Logs', icon: <History className="h-4 w-4" />, roles: ['admin', 'officer', 'manager'] },
  ];

  const visibleTabs = allTabs.filter(tab => tab.roles.includes(currentUser.role));

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'manager': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'officer': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'vendor': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 text-slate-700 flex flex-col h-full z-30 no-print shadow-sm">
      
      {/* Brand Header */}
      <div className="h-16 px-6 border-b border-slate-200 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-600/20">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <span className="font-heading text-lg font-black tracking-tight text-slate-900">
          Vendor<span className="text-blue-600">Bridge</span>
        </span>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        <span className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">OPERATIONS</span>
        
        {visibleTabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer text-left ${
                active 
                  ? 'bg-blue-50 text-blue-600 font-bold border-l-2 border-blue-650' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Dev Mode Role Switcher */}
      <div className="mx-4 my-2 p-3 bg-slate-50 border border-slate-200/60 rounded-xl">
        <div className="flex items-center gap-1.5 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          <RefreshCw className="h-3 w-3 animate-spin-slow text-slate-400" />
          <span>Role Switcher (Evaluation)</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { id: 'officer', label: 'Officer' },
            { id: 'vendor', label: 'Vendor' },
            { id: 'manager', label: 'Manager' },
            { id: 'admin', label: 'Admin' }
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => {
                switchRole(r.id as any);
                setActiveTab('overview');
              }}
              className={`py-1 border rounded text-[9px] font-bold text-center cursor-pointer transition-colors ${
                currentUser.role === r.id
                  ? 'bg-blue-50 border-blue-300 text-blue-600'
                  : 'bg-white border-slate-200 text-slate-550 hover:bg-slate-105 hover:text-slate-900'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/50 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-200 text-slate-650">
            <UserIcon className="h-4.5 w-4.5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-slate-900 truncate block">{currentUser.name}</span>
            <span className="text-[10px] text-slate-500 truncate block">{currentUser.email}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-1">
          <div className={`px-2 py-0.5 border text-[9px] font-bold rounded-md uppercase tracking-wider ${getRoleBadgeColor(currentUser.role)}`}>
            {currentUser.role}
          </div>
          
          <button
            onClick={logout}
            className="flex items-center gap-1 text-[10px] font-bold text-red-650 hover:text-red-500 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
