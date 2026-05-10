import React, { useState } from 'react';
import { Search, Filter, Calendar, Download } from 'lucide-react';

interface CampaignFiltersProps {
  onSearch?: (query: string) => void;
  onStatusFilter?: (status: string) => void;
  onDateFilter?: (date: string) => void;
}

export function CampaignFilters({
  onSearch,
  onStatusFilter,
  onDateFilter,
}: CampaignFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('7d');

  return (
    <div className="space-y-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h3 className="text-lg lg:text-xl font-bold text-white">Campaign Performance</h3>
        <button className="flex items-center justify-center gap-2 px-3 lg:px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-xs lg:text-sm hover:bg-green-500/15 hover:border-green-500/50 transition-all duration-200 whitespace-nowrap">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 lg:gap-4">
        {/* Search Input */}
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              onSearch?.(e.target.value);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900/40 border border-zinc-800/60 rounded-lg text-xs lg:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-green-500/50 focus:bg-zinc-900/60 transition-all duration-200"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              onStatusFilter?.(e.target.value);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900/40 border border-zinc-800/60 rounded-lg text-xs lg:text-sm text-white focus:outline-none focus:border-green-500/50 focus:bg-zinc-900/60 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* Date Filter */}
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          <select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              onDateFilter?.(e.target.value);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900/40 border border-zinc-800/60 rounded-lg text-xs lg:text-sm text-white focus:outline-none focus:border-green-500/50 focus:bg-zinc-900/60 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="7d">Last 7 days</option>
            <option value="14d">Last 14 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>
    </div>
  );
}
