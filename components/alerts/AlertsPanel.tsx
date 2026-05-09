import React from 'react';
import { Bell } from 'lucide-react';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info' | 'success';
}

const alerts: Alert[] = [
  {
    id: '1',
    title: 'CPM Rising',
    description: 'Cost per 1k impressions up 18% in 2 hours',
    severity: 'critical',
  },
  {
    id: '2',
    title: 'Pixel Disconnected',
    description: 'Facebook conversion pixel offline since 45 minutes',
    severity: 'critical',
  },
  {
    id: '3',
    title: 'CTR Benchmark Miss',
    description: 'CTR dropped 0.8% below your set benchmark',
    severity: 'warning',
  },
  {
    id: '4',
    title: 'Learning Phase Reset',
    description: 'Campaign reset detected - optimization restarting',
    severity: 'warning',
  },
  {
    id: '5',
    title: 'Optimization Goal',
    description: 'Campaign reached stability milestone',
    severity: 'success',
  },
];

const severityConfig = {
  critical: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30 hover:border-red-500/50',
    text: 'text-red-300',
    dot: 'bg-red-500',
  },
  warning: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30 hover:border-orange-500/50',
    text: 'text-orange-300',
    dot: 'bg-orange-500',
  },
  info: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30 hover:border-blue-500/50',
    text: 'text-blue-300',
    dot: 'bg-blue-500',
  },
  success: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/30 hover:border-green-500/50',
    text: 'text-green-300',
    dot: 'bg-green-500',
  },
};

export function AlertsPanel() {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-950/30 to-zinc-950/60 border border-red-500/20 p-6 backdrop-blur-xl hover:border-red-500/40 transition-all duration-300 h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-red-500/0 group-hover:from-red-500/10 group-hover:to-red-500/5 transition-all duration-300" />
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Bell className="w-5 h-5 text-red-400" />
          Active Alerts
        </h3>

        <div className="space-y-4">
          {alerts.map((alert) => {
            const config = severityConfig[alert.severity];
            const showPulse = alert.severity === 'critical' || alert.severity === 'warning';

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border transition-all ${config.bg} ${config.border}`}
              >
                <div className="flex items-start gap-3">
                  {showPulse && (
                    <div className="relative flex-shrink-0 mt-1">
                      <span className={`w-2 h-2 rounded-full block animate-pulse ${config.dot}`} />
                      <span className={`absolute w-2 h-2 rounded-full animate-ping ${config.dot}`} />
                    </div>
                  )}
                  {!showPulse && (
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${config.dot}`} />
                  )}
                  <div className="flex-1">
                    <p className={`text-sm font-semibold mb-1 ${config.text}`}>
                      {alert.title}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="w-full mt-6 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-medium text-sm hover:bg-red-500/20 hover:border-red-500/50 transition-all">
          View All Alerts
        </button>
      </div>
    </div>
  );
}
