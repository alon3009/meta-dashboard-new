'use client';

import React from 'react';
import { Download, FileText, TrendingUp, BarChart3 } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Button, ProgressBar } from '@/components/ui';

export default function ReportsPage() {
  const reports = [
    {
      title: 'Weekly Performance Report',
      date: 'May 3 - May 9, 2026',
      metrics: { spend: '$12,540', roas: '4.8x', purchases: 342 },
      icon: BarChart3,
    },
    {
      title: 'Monthly Summary',
      date: 'April 2026',
      metrics: { spend: '$48,200', roas: '4.5x', purchases: 1240 },
      icon: TrendingUp,
    },
    {
      title: 'Campaign Deep Dive',
      date: 'Black Friday Promo',
      metrics: { spend: '$3,890', roas: '5.2x', purchases: 156 },
      icon: FileText,
    },
  ];

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Generate and download performance analytics"
      >
        <Button variant="primary" size="md">
          <Download className="w-4 h-4" />
          Generate Report
        </Button>
      </PageHeader>

      {/* Report Cards */}
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <h3 className="text-lg lg:text-xl font-bold text-white">Available Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {reports.map((report, idx) => {
            const Icon = report.icon;
            return (
              <Card key={idx}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-zinc-400 uppercase tracking-wider mb-1">
                        {report.date}
                      </p>
                      <h4 className="text-lg font-bold text-white">
                        {report.title}
                      </h4>
                    </div>
                    <Icon className="w-6 h-6 text-green-400" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-800">
                    <div>
                      <p className="text-xs text-zinc-400 mb-1">Spend</p>
                      <p className="font-bold text-white">{report.metrics.spend}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400 mb-1">ROAS</p>
                      <p className="font-bold text-green-400">{report.metrics.roas}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400 mb-1">Purchases</p>
                      <p className="font-bold text-white">{report.metrics.purchases}</p>
                    </div>
                  </div>

                  <Button variant="secondary" size="sm" className="w-full">
                    <Download className="w-4 h-4" />
                    Download PDF
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <h3 className="text-lg lg:text-xl font-bold text-white">Scheduled Reports</h3>
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h4 className="font-bold text-white">Weekly Summary</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Sent every Monday at 9:00 AM
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-green-400 font-medium">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h4 className="font-bold text-white">Monthly Deep Dive</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Sent on the 1st of each month at 10:00 AM
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-green-400 font-medium">Active</span>
              </div>
            </div>
            <Button variant="secondary" size="sm" className="w-full">
              Manage Schedule
            </Button>
          </div>
        </Card>
      </div>

      {/* ROAS Trend */}
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
        <h3 className="text-lg lg:text-xl font-bold text-white">30-Day ROAS Trend</h3>
        <Card>
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <p className="text-5xl font-black text-green-400">4.8x</p>
              <p className="text-zinc-400">Average ROAS</p>
            </div>
            <ProgressBar label="Week 1" value={45} color="green" />
            <ProgressBar label="Week 2" value={62} color="blue" />
            <ProgressBar label="Week 3" value={78} color="purple" />
            <ProgressBar label="Week 4" value={92} color="pink" />
          </div>
        </Card>
      </div>
    </>
  );
}
