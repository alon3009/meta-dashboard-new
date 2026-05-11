'use client';

import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Button } from '@/components/ui';

type SeverityType = 'critical' | 'warning' | 'resolved';

export default function AlertsPage() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'resolved'>('all');

  

const alerts: {
  id: string;
  title: string;
  description: string;
  severity: SeverityType;
  timestamp: string;
  campaign: string;
}[] = [

    {
      id: '1',
      title: 'CPM Rising Rapidly',
      description: 'Cost per 1k impressions up 28% in last 2 hours',
      severity: 'critical',
      timestamp: '5 minutes ago',
      campaign: 'Summer Collection',
    },
    {
      id: '2',
      title: 'Pixel Disconnected',
      description: 'Facebook conversion pixel offline - tracking may be affected',
      severity: 'critical',
      timestamp: '18 minutes ago',
      campaign: 'All campaigns',
    },
    {
      id: '3',
      title: 'Low CTR Alert',
      description: 'Black Friday Promo CTR dropped below 2.5% threshold',
      severity: 'warning',
      timestamp: '35 minutes ago',
      campaign: 'Black Friday Promo',
    },
    {
      id: '4',
      title: 'Budget Nearly Depleted',
      description: 'Email List Growth reached 95% of daily budget limit',
      severity: 'warning',
      timestamp: '1 hour ago',
      campaign: 'Email List Growth',
    },
    {
      id: '5',
      title: 'Campaign Optimization Complete',
      description: 'Learning phase finished - best audience identified',
      severity: 'resolved',
      timestamp: '2 hours ago',
      campaign: 'Retargeting Campaign',
    },
    {
      id: '6',
      title: 'High ROAS Achieved',
      description: 'Campaign exceeded target ROAS by 18%',
      severity: 'resolved',
      timestamp: '3 hours ago',
      campaign: 'Instagram Stories',
    },
  ];

  const severityConfig = {
    critical: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/30',
      text: 'text-red-300',
      icon: AlertTriangle,
      badge: 'bg-red-500/20 text-red-300 border-red-500/30',
    },
    warning: {
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      text: 'text-yellow-300',
      icon: Clock,
      badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    },
    resolved: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      text: 'text-green-300',
      icon: CheckCircle2,
      badge: 'bg-green-500/20 text-green-300 border-green-500/30',
    },
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'all') return true;
    return alert.severity === filter;
  });

  return (
    <>
      <PageHeader
        title="Alerts"
        subtitle="Manage campaign alerts and notifications"
      >
        <Button variant="secondary" size="md">
          <Bell className="w-4 h-4" />
          Settings
        </Button>
      </PageHeader>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 lg:gap-3 flex-wrap animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        {(['all', 'critical', 'warning', 'resolved'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              filter === tab
                ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                : 'bg-zinc-800/50 border border-zinc-700 text-zinc-400 hover:text-white'
            }`}
          >
            {tab === 'all' && 'All Alerts'}
            {tab === 'critical' && 'Critical'}
            {tab === 'warning' && 'Warnings'}
            {tab === 'resolved' && 'Resolved'}
          </button>
        ))}
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium">Critical Alerts</p>
            <p className="text-4xl font-black text-red-400">
              {alerts.filter((a) => a.severity === 'critical').length}
            </p>
            <p className="text-xs text-zinc-500">Require immediate attention</p>
          </div>
        </Card>
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium">Warnings</p>
            <p className="text-4xl font-black text-yellow-400">
              {alerts.filter((a) => a.severity === 'warning').length}
            </p>
            <p className="text-xs text-zinc-500">Monitor closely</p>
          </div>
        </Card>
        <Card>
          <div className="space-y-2">
            <p className="text-zinc-400 text-sm font-medium">Resolved</p>
            <p className="text-4xl font-black text-green-400">
              {alerts.filter((a) => a.severity === 'resolved').length}
            </p>
            <p className="text-xs text-zinc-500">This period</p>
          </div>
        </Card>
      </div>

      {/* Alerts List */}
      <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
        {filteredAlerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const IconComponent = config.icon;

          return (
            <Card key={alert.id}>
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg ${config.bg} border ${config.border}`}
                >
                  <IconComponent className={`w-5 h-5 ${config.text}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-white">{alert.title}</h4>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${config.badge}`}
                    >
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 mb-2">{alert.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-zinc-500">
                      <span className="font-medium">{alert.campaign}</span> •{' '}
                      {alert.timestamp}
                    </div>
                    {alert.severity !== 'resolved' && (
                      <Button variant="secondary" size="sm">
                        Acknowledge
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
