import React from 'react';

export function AnalyticsChart() {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-green-500/20 p-8 backdrop-blur-xl hover:border-green-500/40 transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/5 group-hover:to-green-500/5 transition-all duration-300" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-white">
            Performance Analytics
          </h3>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 text-sm font-medium text-zinc-300 transition-colors">
              Last 7 Days
            </button>
            <button className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-sm font-medium text-green-400 hover:bg-green-500/20 transition-all">
              Export
            </button>
          </div>
        </div>

        {/* Chart Placeholder with Fake Lines */}
        <div className="h-80 bg-black/30 rounded-2xl p-6 flex flex-col justify-end border border-green-500/10">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
          >
            {/* Grid lines */}
            <line
              x1="0"
              y1="50"
              x2="800"
              y2="50"
              stroke="#27272a"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="100"
              x2="800"
              y2="100"
              stroke="#27272a"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="150"
              x2="800"
              y2="150"
              stroke="#27272a"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="200"
              x2="800"
              y2="200"
              stroke="#27272a"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="250"
              x2="800"
              y2="250"
              stroke="#27272a"
              strokeWidth="1"
            />

            {/* ROAS line */}
            <polyline
              points="0,200 100,160 200,120 300,100 400,140 500,110 600,80 700,90 800,50"
              fill="none"
              stroke="#22c55e"
              strokeWidth="3"
              opacity="0.8"
            />

            {/* Spend line */}
            <polyline
              points="0,220 100,200 200,180 300,150 400,170 500,180 600,160 700,140 800,120"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              opacity="0.6"
            />

            {/* Purchases line */}
            <polyline
              points="0,240 100,210 200,190 300,160 400,180 500,150 600,130 700,110 800,70"
              fill="none"
              stroke="#ec4899"
              strokeWidth="3"
              opacity="0.6"
            />
          </svg>

          {/* Legend */}
          <div className="flex items-center justify-center gap-8 mt-6 pt-6 border-t border-zinc-800/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-zinc-400">ROAS</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-zinc-400">Spend</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-sm text-zinc-400">Purchases</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
