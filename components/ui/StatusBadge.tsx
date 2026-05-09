import React from 'react';

type StatusType = 'active' | 'paused' | 'failed';

interface StatusBadgeProps {
  status: StatusType;
}

const statusConfig = {
  active: {
    bg: 'bg-green-500/20',
    border: 'border-green-500/30',
    text: 'text-green-300',
    dot: 'bg-green-500',
  },
  paused: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/30',
    text: 'text-yellow-300',
    dot: 'bg-yellow-500',
  },
  failed: {
    bg: 'bg-red-500/20',
    border: 'border-red-500/30',
    text: 'text-red-300',
    dot: 'bg-red-500',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${config.bg} border ${config.border}`}
    >
      {status === 'active' ? (
        <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
      ) : (
        <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      )}
      <span className={`text-xs font-semibold ${config.text} capitalize`}>
        {status}
      </span>
    </div>
  );
}
