import React from 'react';
import { TrendingUp, Users, Zap } from 'lucide-react';
import { ProgressBar } from '@/components/ui';

export function TopPerformingCampaign() {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-green-500/20 p-8 backdrop-blur-xl hover:border-green-500/40 transition-all duration-300 lg:col-span-2">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-green-500/0 group-hover:from-green-500/10 group-hover:to-green-500/5 transition-all duration-300" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-widest mb-2">
              Top Performing Campaign
            </p>
            <h3 className="text-3xl font-black text-white mb-2">
              Black Friday Promo
            </h3>
            <p className="text-zinc-400 text-sm">
              Highest ROAS and revenue generation this period
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* ROAS Score */}
          <div className="space-y-2">
            <p className="text-xs text-zinc-400 uppercase tracking-wider">ROAS Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-green-400">5.2x</span>
              <span className="text-sm text-green-300">+0.8x</span>
            </div>
            <p className="text-xs text-zinc-500">Highest on platform</p>
          </div>

          {/* Revenue */}
          <div className="space-y-2">
            <p className="text-xs text-zinc-400 uppercase tracking-wider">Revenue</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-blue-400">$20,280</span>
              <span className="text-sm text-blue-300">↑ $2,400</span>
            </div>
            <p className="text-xs text-zinc-500">Total generated</p>
          </div>

          {/* Audience */}
          <div className="space-y-2">
            <p className="text-xs text-zinc-400 uppercase tracking-wider">Audience</p>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              <span className="text-xl font-bold text-purple-400">24K</span>
            </div>
            <p className="text-xs text-zinc-500">Reached today</p>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <ProgressBar
            label="Budget Usage"
            value={78}
            color="green"
            showPercentage={true}
          />
          <ProgressBar
            label="Campaign Scaling"
            value={92}
            color="blue"
            showPercentage={true}
          />
          <ProgressBar
            label="Learning Phase"
            value={100}
            color="purple"
            showPercentage={false}
          />
          <ProgressBar
            label="Optimization Level"
            value={85}
            color="pink"
            showPercentage={true}
          />
        </div>

        {/* AI Recommendation */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/30 hover:border-green-500/50 transition-all">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-300 mb-1">
                AI Recommendation
              </p>
              <p className="text-sm text-zinc-300">
                Increase daily budget by 25% to capitalize on strong performance. Learning phase complete - consider expanding to similar audiences in Germany and Spain.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
