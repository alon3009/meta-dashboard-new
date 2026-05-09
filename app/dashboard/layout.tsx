'use client';

import React from 'react';
import { DashboardSidebar, DashboardNavbar } from '@/components/layout';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background gradient effect */}
      <div className="fixed inset-0 bg-gradient-to-br from-green-950/10 via-black to-black pointer-events-none" />

      <div className="flex relative z-10">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64">
          {/* Top Navbar */}
          <DashboardNavbar />

          {/* Page Content */}
          <div className="p-6 lg:p-8 space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
