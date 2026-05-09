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
      <KPICards />

      {/* Analytics Chart */}
      <AnalyticsChart />

      {/* AI Decision Engine */}
      <AIDecisionEngine />

      {/* Top Performing Campaign + Live Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <TopPerformingCampaign />
        <LiveActivity />
      </div>

      {/* Recent Campaigns */}
      <RecentCampaigns />
    </>
  );
}
