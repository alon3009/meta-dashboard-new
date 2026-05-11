'use client';

import React from 'react';
import { DashboardSidebar, DashboardNavbar } from '@/components/layout';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Premium animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-green-950/5 via-black to-black pointer-events-none z-0" />
      
      {/* Subtle animated accent */}
      <div className="fixed -top-40 -right-40 w-80 h-80 bg-green-500/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="flex relative z-10">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content */}
        <main className="flex-1 w-full lg:ml-64">
          {/* Top Navbar */}
          <DashboardNavbar />

          {/* Page Content with unified responsive container */}
          <div className="min-h-[calc(100vh-80px)]">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
              <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
                {children}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
