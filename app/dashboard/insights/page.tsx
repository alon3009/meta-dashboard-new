'use client';

import React from 'react';
import { Zap, TrendingUp, Users, AlertCircle, Target } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card } from '@/components/ui';

export default function InsightsPage() {
  const insights = [
    {
      title: 'Scale High-Performing Audience',
      description: 'Women 25-34 segment showing 6.2x ROAS. AI recommends increasing budget allocation by 30%.',
      confidence: 94,
      impact: 'High',
      icon: TrendingUp,
      color: 'from-green-500/20 to-green-600/20',
      borderColor: 'border-green-500/30',
    },
    {
      title: 'Ad Fatigue Detected',
      description: 'CTR declining on main creative assets for 5 days. Recommend rotating ads or updating visuals immediately.',
      confidence: 87,
      impact: 'Medium',
      icon: AlertCircle,
      color: 'from-yellow-500/20 to-yellow-600/20',
      borderColor: 'border-yellow-500/30',
    },
    {
      title: 'Expand to New Geography',
      description: 'Strong performance in France detected. Audience similarity suggests Germany and Spain could yield 3.5x+ ROAS.',
      confidence: 76,
      impact: 'High',
      icon: Target,
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500/30',
    },
    {
      title: 'Optimize Bidding Strategy',
      description: 'Machine learning model suggests switching to Value-Based Bidding for CPA campaigns. Potential +18% efficiency.',
      confidence: 82,
      impact: 'Medium',
      icon: Zap,
      color: 'from-purple-500/20 to-purple-600/20',
      borderColor: 'border-purple-500/30',
    },
  ];

  return (
    <>
      <PageHeader
        title="AI Insights"
        subtitle="Machine learning powered recommendations for your campaigns"
      />

      {/* Optimization Opportunities */}
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
        <h3 className="text-lg lg:text-xl font-bold text-white">Top Optimization Opportunities</h3>
        <div className="grid grid-cols-1 gap-4 lg:gap-6">
          {insights.map((insight, idx) => {
            const Icon = insight.icon;
            return (
              <Card key={idx}>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${insight.color} border ${insight.borderColor}`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white">
                        {insight.title}
                      </h4>
                      <p className="text-sm text-zinc-400 mt-1">
                        {insight.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-xs text-zinc-400 mb-1">Confidence</p>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-green-500 to-green-400"
                              style={{ width: `${insight.confidence}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-green-400">
                            {insight.confidence}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-400 mb-1">Impact</p>
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            insight.impact === 'High'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                              : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                          }`}
                        >
                          {insight.impact} Impact
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 font-medium text-sm hover:bg-green-500/20 hover:border-green-500/50 transition-all">
                      Apply
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Audience Intelligence */}
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <h3 className="text-lg lg:text-xl font-bold text-white">Audience Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {[
            { label: 'Women 25-34', roas: '6.2x', spent: '$5,420' },
            { label: 'Men 30-45', roas: '4.1x', spent: '$3,890' },
            { label: 'All Ages', roas: '3.8x', spent: '$2,120' },
            { label: 'Interests: Tech', roas: '5.1x', spent: '$4,560' },
          ].map((audience, idx) => (
            <Card key={idx}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-400" />
                    {audience.label}
                  </p>
                  <span className="text-lg font-black text-green-400">
                    {audience.roas}
                  </span>
                </div>
                <p className="text-sm text-zinc-400">Spent: {audience.spent}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
