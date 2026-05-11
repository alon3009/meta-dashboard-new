import React, { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6 mb-6 lg:mb-8 pb-6 lg:pb-8 border-b border-zinc-800/40 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex-1">
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm lg:text-base text-zinc-400">{subtitle}</p>
        )}
      </div>
      {children && <div className="flex flex-wrap gap-2 lg:gap-3">{children}</div>}
    </div>
  );
}
