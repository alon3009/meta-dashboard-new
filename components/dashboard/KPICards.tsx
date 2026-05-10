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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {kpiData.map((kpi, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden rounded-xl lg:rounded-2xl bg-gradient-to-br from-zinc-950/70 to-black/70 border border-zinc-800/60 p-5 lg:p-6 backdrop-blur-xl hover:border-zinc-700/80 transition-all duration-300 hover:from-zinc-950/80 hover:to-black/80 hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]"
        >
          {/* Glow effect on hover */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
          
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-green-500/0 group-hover:from-green-500/5 group-hover:via-green-500/2 group-hover:to-green-500/5 transition-all duration-300" />
          
          <div className="relative z-10">
            <p className="text-zinc-400 text-xs lg:text-sm font-medium uppercase tracking-wider">
              {kpi.label}
            </p>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mt-2 lg:mt-3 mb-3 lg:mb-4">
              {kpi.value}
            </h3>
            <div
              className={`flex items-center gap-2 text-xs lg:text-sm font-medium transition-colors ${
                kpi.trend.direction === 'up'
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}
            >
              {kpi.trend.direction === 'up' ? (
                <TrendingUp className="w-4 h-4 flex-shrink-0" />
              ) : (
                <TrendingDown className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{kpi.trend.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
