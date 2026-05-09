import React from 'react';
import { Settings } from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
}

export function Sidebar({ activeMenu, onMenuChange }: SidebarProps) {
  const menuItems = [
    'Dashboard',
    'Campaigns',
    'Reports',
    'AI Insights',
    'Alerts',
    'Settings',
  ];

  return (
    <aside className="w-64 border-r border-zinc-800/50 p-6 hidden lg:flex flex-col fixed h-screen left-0 top-0 bg-zinc-950/40 backdrop-blur-xl z-40">
      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-3xl font-black bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full" />
          MetaAI
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => onMenuChange(item)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
              activeMenu === item
                ? 'bg-green-500/20 border border-green-500/50 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)]'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <span className="text-sm font-medium">{item}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="pt-6 border-t border-zinc-800/50">
        <div className="flex items-center gap-3 px-2 py-3 rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
            <Settings className="w-4 h-4 text-green-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Settings</p>
            <p className="text-xs text-zinc-500">Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
