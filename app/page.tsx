'use client';

import React, { useState } from 'react';
import { Sidebar, Navbar, KPICards, RecentCampaigns } from '@/components/dashboard';
import { AnalyticsChart, AIDecisionEngine } from '@/components/insights';
import { CampaignFilters, CampaignTable } from '@/components/campaigns';
import { LiveActivity } from '@/components/activity';
import { TopPerformingCampaign } from '@/components/performance';

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background gradient effect */}
      <div className="fixed inset-0 bg-gradient-to-br from-green-950/10 via-black to-black pointer-events-none" />

      <div className="flex relative z-10">
        {/* Sidebar */}
        <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64">
          {/* Top Navbar */}
          <Navbar title={activeMenu} />

          {/* Page Content */}
          <div className="p-6 lg:p-8 space-y-8">
            {/* KPI Cards Section */}
            <KPICards />

            {/* Analytics Chart Section */}
            <AnalyticsChart />

            {/* AI Decision Engine Section */}
            <AIDecisionEngine />

            {/* Top Performing Campaign + Live Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              <TopPerformingCampaign />
              <LiveActivity />
            </div>

            {/* Campaign Performance Section */}
            <div className="space-y-6">
              <CampaignFilters />
              <CampaignTable />
            </div>

            {/* Recent Campaigns Table */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-3">
                <RecentCampaigns />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
