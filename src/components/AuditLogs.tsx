'use client';

import React, { useState } from 'react';
import { useVendorBridge, ActivityLog } from '@/context/VendorBridgeContext';
import { Search, Filter, History, Calendar, User, ShieldAlert } from 'lucide-react';

export const AuditLogs: React.FC = () => {
  const { activityLogs } = useVendorBridge();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ActivityLog['category'] | 'all'>('all');

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const getCategoryBadge = (category: ActivityLog['category']) => {
    switch (category) {
      case 'auth':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/50';
      case 'vendor':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/50';
      case 'rfq':
        return 'bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-200/50';
      case 'quotation':
        return 'bg-teal-100 text-teal-800 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-200/50';
      case 'approval':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/50';
      case 'document':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200/50';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-400 border border-slate-200/50';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div>
        <h1 className="font-heading text-2xl font-black text-slate-900 dark:text-white">
          System Activity & Audit Logs
        </h1>
        <p className="text-xs text-slate-500">
          Verify regulatory compliance logs, access credentials monitoring, and track detailed document state histories.
        </p>
      </div>

      {/* Filters Toolbar */}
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
            placeholder="Search message or operator name..."
            className="block w-full rounded-lg border border-slate-350 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="rounded-lg border border-slate-300 bg-white p-1.5 text-xs text-slate-750 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <option value="all">All Operations</option>
            <option value="auth">Authentication</option>
            <option value="vendor">Vendor Registry</option>
            <option value="rfq">RFQ Lifecycle</option>
            <option value="quotation">Bid Quotations</option>
            <option value="approval">Contract Sign-off</option>
            <option value="document">PO & Invoices</option>
          </select>
        </div>

      </div>

      {/* Timeline list */}
      {filteredLogs.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
          <ShieldAlert className="h-10 w-10 text-slate-300 mx-auto mb-2" />
          <p className="text-xs text-slate-500 font-bold uppercase">No audit entries found matching search query</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
          <div className="flow-root">
            <ul className="-mb-8">
              {filteredLogs.map((log, logIdx) => (
                <li key={log.id}>
                  <div className="relative pb-8">
                    {logIdx !== filteredLogs.length - 1 ? (
                      <span className="absolute top-4 left-3 -ml-px h-full w-0.5 bg-slate-150 dark:bg-slate-800" aria-hidden="true" />
                    ) : null}
                    
                    <div className="relative flex space-x-4">
                      
                      {/* Timeline dot */}
                      <div>
                        <span className="h-6.5 w-6.5 rounded-full bg-slate-55 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[10px] font-bold text-indigo-550">
                          {filteredLogs.length - logIdx}
                        </span>
                      </div>

                      {/* Log details */}
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <p className="text-xs text-slate-800 dark:text-slate-250 leading-relaxed font-medium">
                            {log.message}
                          </p>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider w-fit shrink-0 ${getCategoryBadge(log.category)}`}>
                            {log.category}
                          </span>
                        </div>

                        <div className="text-[9px] text-slate-450 mt-1.5 flex flex-wrap items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-slate-400" />
                            <span>Operator: <strong>{log.user}</strong> ({log.role.toUpperCase()})</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            <span>Timestamp: {new Date(log.timestamp).toLocaleString()}</span>
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

    </div>
  );
};
