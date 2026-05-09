import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-green-500/20 p-6 backdrop-blur-xl transition-all duration-300 ${
        hover
          ? 'hover:border-green-500/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]'
          : ''
      } ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/5 group-hover:to-green-500/5 transition-all duration-300" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
