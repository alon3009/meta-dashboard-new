'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Target,
  TrendingUp,
  Lightbulb,
  AlertCircle,
  Settings,
  Menu,
  X,
  HelpCircle,
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Campaigns', href: '/dashboard/campaigns', icon: Target },
  { label: 'Reports', href: '/dashboard/reports', icon: TrendingUp },
  { label: 'Insights', href: '/dashboard/insights', icon: Lightbulb },
  { label: 'Alerts', href: '/dashboard/alerts', icon: AlertCircle },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="mb-8 px-2">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse" />
          <h1 className="text-2xl font-black bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
            MetaAI
          </h1>
        </div>
        <p className="text-xs text-zinc-500 mt-1 ml-0.5">Analytics Platform</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`w-full px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group relative overflow-hidden ${
                active
                  ? 'bg-green-500/15 border border-green-500/40 text-green-400'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              {/* Background glow on active */}
              {active && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}

              <Icon className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span className="text-sm font-medium flex-1">{item.label}</span>

              {/* Active indicator dot */}
              {active && (
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer - Help & Support */}
      <div className="pt-6 border-t border-zinc-800/50 mt-auto">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-800/50 transition-all duration-200 group">
          <div className="w-5 h-5 bg-gradient-to-br from-green-400/20 to-green-500/20 rounded-lg flex items-center justify-center group-hover:from-green-400/30 group-hover:to-green-500/30 transition-all duration-200">
            <HelpCircle className="w-3 h-3 text-green-400" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
              Help & Support
            </p>
            <p className="text-xs text-zinc-500">24/7 available</p>
          </div>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-zinc-800/50 p-6 hidden lg:flex flex-col fixed h-screen left-0 top-0 bg-gradient-to-b from-zinc-950/80 to-black/90 backdrop-blur-xl z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 hover:bg-zinc-800/50 rounded-xl transition-colors"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-zinc-200" />
        ) : (
          <Menu className="w-6 h-6 text-zinc-200" />
        )}
      </button>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <aside className="absolute left-0 top-0 w-64 h-screen bg-gradient-to-b from-zinc-950/95 to-black/95 backdrop-blur-xl border-r border-zinc-800/50 p-6 flex flex-col animate-in slide-in-from-left duration-300">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
