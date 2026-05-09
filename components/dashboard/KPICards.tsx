import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICard {
  label: string;
  value: string;
  trend: {
    value: string;
    direction: 'up' | 'down';
  };
}

const kpiData: KPICard[] = [
  {
    label: 'Total Spend',
    value: '$12,540',
    trend: { value: '+8.2% from last week', direction: 'up' },
  },
  {
    label: 'Avg. ROAS',
    value: '4.8x',
    trend: { value: '+0.4x from last week', direction: 'up' },
  },
  {
    label: 'Total Purchases',
    value: '1,240',
    trend: { value: '+124 from last week', direction: 'up' },
  },
  {
    label: 'Avg. CTR',
    value: '3.24%',
    trend: { value: '-0.12% from last week', direction: 'down' },
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-green-500/20 p-6 backdrop-blur-xl hover:border-green-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/5 group-hover:to-green-500/5 transition-all duration-300" />
          <div className="relative z-10">
            <p className="text-zinc-400 text-sm font-medium">{kpi.label}</p>
            <h3 className="text-4xl font-bold text-white mt-3 mb-4">
              {kpi.value}
            </h3>
            <div
              className={`flex items-center gap-2 text-sm font-medium ${
                kpi.trend.direction === 'up'
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}
            >
              {kpi.trend.direction === 'up' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{kpi.trend.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
