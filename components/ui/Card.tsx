import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'premium' | 'minimal';
}

export function Card({
  children,
  className = '',
  hover = true,
  variant = 'default',
}: CardProps) {
  const baseStyles = 'group relative overflow-hidden rounded-2xl backdrop-blur-xl transition-all duration-300';

  const variants = {
    default: `bg-gradient-to-br from-zinc-950/70 to-black/70 border border-zinc-800/60 ${
      hover
        ? 'hover:border-zinc-700/80 hover:from-zinc-950/80 hover:to-black/80 hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]'
        : ''
    }`,
    premium: `bg-gradient-to-br from-zinc-950/80 via-zinc-950/60 to-black/60 border border-zinc-800/50 backdrop-blur-2xl ${
      hover
        ? 'hover:border-green-500/30 hover:shadow-[0_0_40px_rgba(34,197,94,0.15)]'
        : ''
    }`,
    minimal: `bg-zinc-950/40 border border-zinc-800/30 ${
      hover
        ? 'hover:bg-zinc-950/50 hover:border-zinc-700/40'
        : ''
    }`,
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`}>
      {/* Subtle glow on hover */}
      {hover && (
        <>
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-green-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-green-500/0 group-hover:from-green-500/5 group-hover:via-green-500/2 group-hover:to-green-500/5 transition-all duration-300" />
        </>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
