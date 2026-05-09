import React from 'react';

interface ProgressBarProps {
  label: string;
  value: number;
  max?: number;
  color?: 'green' | 'blue' | 'purple' | 'pink';
  showPercentage?: boolean;
}

const colorConfig = {
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    fill: 'bg-gradient-to-r from-green-500/40 to-green-400/20',
    text: 'text-green-400',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    fill: 'bg-gradient-to-r from-blue-500/40 to-blue-400/20',
    text: 'text-blue-400',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    fill: 'bg-gradient-to-r from-purple-500/40 to-purple-400/20',
    text: 'text-purple-400',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    fill: 'bg-gradient-to-r from-pink-500/40 to-pink-400/20',
    text: 'text-pink-400',
  },
};

export function ProgressBar({
  label,
  value,
  max = 100,
  color = 'green',
  showPercentage = true,
}: ProgressBarProps) {
  const config = colorConfig[color];
  const percentage = (value / max) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-400">{label}</span>
        {showPercentage && (
          <span className={`text-xs font-bold ${config.text}`}>
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      <div
        className={`w-full h-2 rounded-full overflow-hidden ${config.bg} border ${config.border}`}
      >
        <div
          className={`h-full ${config.fill} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
