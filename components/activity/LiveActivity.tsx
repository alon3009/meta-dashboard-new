import React from 'react';
import { TrendingUp, Zap, AlertCircle, Settings, Target } from 'lucide-react';

interface Activity {
  id: string;
  type: 'purchase' | 'budget' | 'roas' | 'ai' | 'pause';
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
  color: 'green' | 'blue' | 'yellow' | 'purple' | 'red';
}

const activityConfig = {
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    text: 'text-green-300',
    dot: 'bg-green-500',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-300',
    dot: 'bg-blue-500',
  },
  yellow: {
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-300',
    dot: 'bg-yellow-500',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-300',
    dot: 'bg-purple-500',
  },
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-300',
    dot: 'bg-red-500',
  },
};

const activities: Activity[] = [
  {
    id: '1',
    type: 'purchase',
    title: 'New Purchase Detected',
    description: 'Black Friday Promo converted user from France',
    timestamp: '2 minutes ago',
    icon: <TrendingUp className="w-4 h-4" />,
    color: 'green',
  },
  {
    id: '2',
    type: 'budget',
    title: 'Budget Increased',
    description: 'Summer Collection budget +$500 by AI optimizer',
    timestamp: '8 minutes ago',
    icon: <AlertCircle className="w-4 h-4" />,
    color: 'blue',
  },
  {
    id: '3',
    type: 'roas',
    title: 'ROAS Spike Detected',
    description: 'Retargeting campaign ROAS up 12% in last hour',
    timestamp: '15 minutes ago',
    icon: <Zap className="w-4 h-4" />,
    color: 'yellow',
  },
  {
    id: '4',
    type: 'ai',
    title: 'AI Optimization Applied',
    description: 'Learning phase complete - auto-scaling enabled',
    timestamp: '22 minutes ago',
    icon: <Settings className="w-4 h-4" />,
    color: 'purple',
  },
  {
    id: '5',
    type: 'pause',
    title: 'Campaign Paused',
    description: 'Email List Growth paused (low performance)',
    timestamp: '35 minutes ago',
    icon: <Target className="w-4 h-4" />,
    color: 'red',
  },
];

export function LiveActivity() {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-green-500/20 p-6 backdrop-blur-xl hover:border-green-500/40 transition-all duration-300 h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/5 group-hover:to-green-500/5 transition-all duration-300" />
      
      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Live Activity</h3>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">Live</span>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {activities.map((activity) => {
            const config = activityConfig[activity.color];
            return (
              <div
                key={activity.id}
                className={`p-3 rounded-lg border ${config.bg} ${config.border} hover:border-opacity-50 transition-all hover:bg-opacity-15`}
              >
                <div className="flex items-start gap-3">
                  {/* Animated dot */}
                  <div className="relative flex-shrink-0 mt-1">
                    <span
                      className={`w-2 h-2 rounded-full ${config.dot} animate-pulse block`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${config.text} truncate`}>
                      {activity.title}
                    </p>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                      {activity.description}
                    </p>
                    <p className="text-xs text-zinc-500 mt-2">
                      {activity.timestamp}
                    </p>
                  </div>

                  <div className={`flex-shrink-0 ${config.text}`}>
                    {activity.icon}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="w-full mt-6 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-sm hover:bg-green-500/20 hover:border-green-500/50 transition-all">
          View All Activity
        </button>
      </div>
    </div>
  );
}
