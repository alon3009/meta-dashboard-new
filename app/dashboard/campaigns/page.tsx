'use client';

import React from 'react';
import { Plus, Download } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Button } from '@/components/ui';
import { CampaignFilters, CampaignTable } from '@/components/campaigns';

export default function CampaignsPage() {
  return (
    <>
      <PageHeader
        title="Campaigns"
        subtitle="Manage and optimize your Meta Ads campaigns"
      >
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4" />
            New Campaign
          </Button>
        </div>
      </PageHeader>

      {/* Campaign Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Active Campaigns</p>
            <p className="text-3xl lg:text-4xl font-bold text-green-400">12</p>
            <p className="text-xs text-zinc-500">+2 this week</p>
          </div>
        </Card>
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Total Spend</p>
            <p className="text-3xl lg:text-4xl font-bold text-blue-400">$24,560</p>
            <p className="text-xs text-zinc-500">Across all campaigns</p>
          </div>
        </Card>
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Avg. ROAS</p>
            <p className="text-3xl lg:text-4xl font-bold text-purple-400">4.2x</p>
            <p className="text-xs text-zinc-500">Platform average</p>
          </div>
        </Card>
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Total Purchases</p>
            <p className="text-3xl lg:text-4xl font-bold text-pink-400">847</p>
            <p className="text-xs text-zinc-500">This month</p>
          </div>
        </Card>
      </div>

      {/* Filters and Table */}
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <CampaignFilters />
        <CampaignTable />
      </div>
    </>
  );
}
