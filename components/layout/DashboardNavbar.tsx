'use client';

import React from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function DashboardNavbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <nav className="border-b border-zinc-800/50 bg-gradient-to-b from-zinc-950/60 to-black/40 backdrop-blur-xl sticky top-0 z-40 transition-all duration-200">
      <div className="px-4 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Left - Title */}
        <div className="hidden sm:block">
          <h2 className="text-xl lg:text-2xl font-bold text-white">Dashboard</h2>
        </div>

        {/* Center - Search (Desktop only) */}
        <div className="flex-1 max-w-md hidden md:flex items-center gap-3 bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-2.5 hover:border-zinc-700/80 focus-within:border-green-500/50 transition-all duration-200">
          <Search className="w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search campaigns, reports..."
            className="bg-transparent outline-none text-sm w-full placeholder-zinc-500 text-white"
          />
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-2 lg:gap-4">
          {/* Mobile Search Icon */}
          <button className="md:hidden p-2 hover:bg-zinc-800/50 rounded-lg transition-colors text-zinc-400 hover:text-white">
            <Search className="w-5 h-5" />
          </button>

          {/* Notification Bell */}
          <button className="relative p-2 lg:p-2.5 hover:bg-zinc-800/50 rounded-lg transition-all duration-200 group text-zinc-400 hover:text-white">
            <Bell className="w-5 h-5 lg:w-5 lg:h-5 transition-transform group-hover:scale-110" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2.5 hover:bg-zinc-800/50 rounded-lg transition-all duration-200 group"
            >
              <div className="w-8 h-8 lg:w-9 lg:h-9 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center font-bold text-sm text-black shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-shadow cursor-pointer">
                SR
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors hidden sm:block" />
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-gradient-to-b from-zinc-900/95 to-zinc-950/95 backdrop-blur-xl border border-zinc-800/50 rounded-xl shadow-2xl overflow-hidden animate-in fade-in duration-200 z-50">
                <div className="p-4 border-b border-zinc-800/50">
                  <p className="text-sm font-medium text-white">Suraj Rawal</p>
                  <p className="text-xs text-zinc-500 mt-1">admin@metaai.com</p>
                </div>
                <button className="w-full px-4 py-2.5 text-left text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/50 transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Profile Settings
                </button>
                <button className="w-full px-4 py-2.5 text-left text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/50 transition-colors border-t border-zinc-800/50 text-red-400 hover:text-red-300">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
