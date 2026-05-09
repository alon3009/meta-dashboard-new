import React, { ReactNode } from 'react';

export type ImpactLevel = 'high' | 'medium' | 'low';

interface AIInsightCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
  confidence: number;
  impact: ImpactLevel;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  shadowColor: string;
  confidenceColor: string;
}

const impactConfig = {
  high: {
    badge: 'High Impact',
    badgeBg: 'bg-red-500/20',
    badgeText: 'text-red-300',
    badgeBorder: 'border-red-500/30',
  },
  medium: {
    badge: 'Medium Impact',
    badgeBg: 'bg-yellow-500/20',
    badgeText: 'text-yellow-300',
    badgeBorder: 'border-yellow-500/30',
  },
  low: {
    badge: 'Low Impact',
    badgeBg: 'bg-green-500/20',
    badgeText: 'text-green-300',
    badgeBorder: 'border-green-500/30',
  },
};

export function AIInsightCard({
  icon,
  title,
  subtitle,
  description,
  confidence,
  impact,
  borderColor,
  iconBg,
  iconColor,
  shadowColor,
  confidenceColor,
}: AIInsightCardProps) {
  const impactInfo = impactConfig[impact];

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_40px_${shadowColor}]`}
      style={{
        borderColor: borderColor,
        borderWidth: '1px',
      }}
    >
      <div
        className="absolute inset-0 group-hover:opacity-10 opacity-5 transition-all duration-300"
        style={{
          background: `linear-gradient(135deg, ${borderColor}00 0%, ${borderColor}00 100%)`,
        }}
      />
      <div className="relative z-10 flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`relative w-12 h-12 rounded-xl border flex items-center justify-center group-hover:shadow-[0_0_20px_${shadowColor}] transition-all duration-300`}
              style={{
                background: iconBg,
                borderColor: borderColor,
              }}
            >
              <div style={{ color: iconColor }}>{icon}</div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-xs text-zinc-500">{subtitle}</p>
            </div>
          </div>
          <p className="text-zinc-300 text-sm mb-4">{description}</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400">Confidence</span>
              <div
                className="relative w-20 h-6 bg-black/30 rounded-full overflow-hidden"
                style={{ borderColor: borderColor, borderWidth: '1px' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-xs font-bold"
                    style={{ color: confidenceColor }}
                  >
                    {confidence}%
                  </span>
                </div>
                <div
                  className="absolute inset-y-0 left-0"
                  style={{
                    width: `${confidence}%`,
                    background: `linear-gradient(90deg, ${borderColor}30 0%, ${borderColor}20 100%)`,
                  }}
                />
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${impactInfo.badgeBg} ${impactInfo.badgeText} ${impactInfo.badgeBorder}`}
            >
              {impactInfo.badge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
