'use client';

import React from 'react';
import { Download, Calendar } from 'lucide-react';

export function AnalyticsChart() {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-950/80 via-zinc-950/60 to-black/60 border border-zinc-800/60 backdrop-blur-xl hover:border-zinc-700/80 transition-all duration-300">
      {/* Premium gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-green-500/0 group-hover:from-green-500/5 group-hover:via-green-500/2 group-hover:to-green-500/5 transition-all duration-300" />

      {/* Subtle glow on hover */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

      <div className="relative z-10 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-lg lg:text-xl font-bold text-white">
              Performance Analytics
            </h3>
            <p className="text-xs lg:text-sm text-zinc-500 mt-1">
              Real-time campaign performance metrics
            </p>
          </div>

          <div className="flex items-center gap-2 lg:gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-3 lg:px-4 py-2 rounded-lg bg-zinc-900/40 hover:bg-zinc-800/60 border border-zinc-800/40 hover:border-zinc-700/60 text-xs lg:text-sm font-medium text-zinc-300 hover:text-white transition-all duration-200 flex items-center justify-center gap-2 group">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Last 7 Days</span>
              <span className="sm:hidden">7D</span>
            </button>
            <button className="flex-1 sm:flex-none px-3 lg:px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 hover:border-green-500/50 text-xs lg:text-sm font-medium text-green-400 hover:bg-green-500/15 hover:text-green-300 transition-all duration-200 flex items-center justify-center gap-2 group">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="h-80 bg-gradient-to-b from-zinc-900/30 to-black/30 rounded-xl p-6 flex flex-col justify-end border border-zinc-800/40 backdrop-blur-sm">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
          >
            {/* Animated grid lines with glow */}
            <defs>
              <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#27272a" stopOpacity="0" />
                <stop offset="50%" stopColor="#27272a" stopOpacity="1" />
                <stop offset="100%" stopColor="#27272a" stopOpacity="0" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid lines */}
            <line x1="0" y1="50" x2="800" y2="50" stroke="#27272a" strokeWidth="1" opacity="0.4" />
            <line x1="0" y1="100" x2="800" y2="100" stroke="#27272a" strokeWidth="1" opacity="0.4" />
            <line x1="0" y1="150" x2="800" y2="150" stroke="#27272a" strokeWidth="1" opacity="0.4" />
            <line x1="0" y1="200" x2="800" y2="200" stroke="#27272a" strokeWidth="1" opacity="0.4" />
            <line x1="0" y1="250" x2="800" y2="250" stroke="#27272a" strokeWidth="1" opacity="0.4" />

            {/* ROAS line with glow */}
            <polyline
              points="0,200 100,160 200,120 300,100 400,140 500,110 600,80 700,90 800,50"
              fill="none"
              stroke="#22c55e"
              strokeWidth="3"
              opacity="0.9"
              filter="url(#glow)"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Spend line */}
            <polyline
              points="0,220 100,200 200,180 300,150 400,170 500,180 600,160 700,140 800,120"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              opacity="0.7"
              filter="url(#glow)"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Purchases line */}
            <polyline
              points="0,240 100,210 200,190 300,160 400,180 500,150 600,130 700,110 800,70"
              fill="none"
              stroke="#ec4899"
              strokeWidth="3"
              opacity="0.7"
              filter="url(#glow)"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Area fills for depth */}
            <defs>
              <linearGradient id="roasGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="spendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>

            <polygon
              points="0,200 100,160 200,120 300,100 400,140 500,110 600,80 700,90 800,50 800,300 0,300"
              fill="url(#roasGradient)"
            />
          </svg>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 pt-6 border-t border-zinc-800/40">
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-3 h-3 rounded-full bg-green-500 group-hover:shadow-[0_0_8px_rgba(34,197,94,0.6)] transition-shadow" />
              <span className="text-xs lg:text-sm text-zinc-400 group-hover:text-green-400 transition-colors font-medium">
                ROAS
              </span>
            </div>
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-3 h-3 rounded-full bg-blue-500 group-hover:shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-shadow" />
              <span className="text-xs lg:text-sm text-zinc-400 group-hover:text-blue-400 transition-colors font-medium">
                Spend
              </span>
            </div>
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-3 h-3 rounded-full bg-pink-500 group-hover:shadow-[0_0_8px_rgba(236,72,153,0.6)] transition-shadow" />
              <span className="text-xs lg:text-sm text-zinc-400 group-hover:text-pink-400 transition-colors font-medium">
                Purchases
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
