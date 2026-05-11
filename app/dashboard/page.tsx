'use client';

import React from 'react';
import { PageHeader } from '@/components/layout';
import { KPICards } from '@/components/dashboard';
import { AnalyticsChart, AIDecisionEngine } from '@/components/insights';
import { TopPerformingCampaign } from '@/components/performance';
import { LiveActivity } from '@/components/activity';
import { RecentCampaigns } from '@/components/dashboard';

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's your performance overview."
      />

      {/* KPI Cards */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <KPICards />
      </div>

      {/* Analytics Chart */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <AnalyticsChart />
      </div>

      {/* AI Decision Engine */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
        <AIDecisionEngine />
      </div>

      {/* Top Performing Campaign + Live Activity */}
      <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
        <TopPerformingCampaign />
        <LiveActivity />
      </div>

      {/* Recent Campaigns */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-250">
        <RecentCampaigns />
      </div>
    </>
  );
}
