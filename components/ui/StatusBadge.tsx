import React from 'react';

type StatusType = 'active' | 'paused' | 'failed';

interface StatusBadgeProps {
  status: StatusType;
}

const statusConfig = {
  active: {
    bg: 'bg-green-500/15',
    border: 'border-green-500/40',
    text: 'text-green-300',
    dot: 'bg-green-500',
    shadow: 'shadow-[0_0_12px_rgba(34,197,94,0.4)]',
  },
  paused: {
    bg: 'bg-yellow-500/15',
    border: 'border-yellow-500/40',
    text: 'text-yellow-300',
    dot: 'bg-yellow-500',
    shadow: 'shadow-[0_0_12px_rgba(234,179,8,0.3)]',
  },
  failed: {
    bg: 'bg-red-500/15',
    border: 'border-red-500/40',
    text: 'text-red-300',
    dot: 'bg-red-500',
    shadow: 'shadow-[0_0_12px_rgba(239,68,68,0.3)]',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bg} border ${config.border} backdrop-blur-sm transition-all duration-200 hover:${config.bg} hover:border-opacity-60`}
    >
      {status === 'active' ? (
        <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse ${config.shadow}`} />
      ) : (
        <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      )}
      <span className={`text-xs font-semibold ${config.text} capitalize`}>
        {status}
      </span>
    </div>
  );
}
