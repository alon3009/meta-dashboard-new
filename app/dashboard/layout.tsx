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

          {/* Page Content */}
          <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
