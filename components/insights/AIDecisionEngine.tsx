import React from 'react';
import { Zap, AlertCircle, TrendingUp } from 'lucide-react';
import { AIInsightCard } from './AIInsightCard';
import { AlertsPanel } from '../alerts/AlertsPanel';

export function AIDecisionEngine() {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          AI Decision Engine
        </h2>
        <p className="text-zinc-400 text-sm">
          Real-time machine learning recommendations for Meta Ads optimization
        </p>
      </div>

      {/* AI Insights and Alerts Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* AI Insights Cards */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Insight Card 1 */}
          <AIInsightCard
            icon={<Zap className="w-6 h-6" />}
            title="Scale Campaign A"
            subtitle="Budget optimization"
            description="Increase daily budget by 20%. Campaign shows strong performance with ROAS climbing consistently."
            confidence={94}
            impact="high"
            borderColor="rgba(34, 197, 94, 0.2)"
            iconBg="linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.1) 100%)"
            iconColor="rgb(74, 222, 128)"
            shadowColor="rgba(34, 197, 94, 0.3)"
            confidenceColor="rgb(74, 222, 128)"
          />

          {/* AI Insight Card 2 */}
          <AIInsightCard
            icon={<AlertCircle className="w-6 h-6" />}
            title="Ad Fatigue Detected"
            subtitle="Creative performance alert"
            description="CTR declining on main creative assets. Recommend rotating ads or updating visuals."
            confidence={78}
            impact="medium"
            borderColor="rgba(234, 179, 8, 0.2)"
            iconBg="linear-gradient(135deg, rgba(234, 179, 8, 0.2) 0%, rgba(234, 179, 8, 0.1) 100%)"
            iconColor="rgb(250, 204, 21)"
            shadowColor="rgba(234, 179, 8, 0.3)"
            confidenceColor="rgb(250, 204, 21)"
          />

          {/* AI Insight Card 3 */}
          <AIInsightCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="Best Audience Found"
            subtitle="Audience intelligence"
            description="Women 25-34 segment showing 6.2x ROAS. Recommend increasing budget allocation here."
            confidence={86}
            impact="low"
            borderColor="rgba(59, 130, 246, 0.2)"
            iconBg="linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)"
            iconColor="rgb(96, 165, 250)"
            shadowColor="rgba(59, 130, 246, 0.3)"
            confidenceColor="rgb(96, 165, 250)"
          />
        </div>

        {/* Alerts Panel */}
        <AlertsPanel />
      </div>
    </div>
  );
}
