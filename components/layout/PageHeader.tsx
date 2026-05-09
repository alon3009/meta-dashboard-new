import React, { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-black text-white mb-2">{title}</h1>
        {subtitle && <p className="text-zinc-400">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
