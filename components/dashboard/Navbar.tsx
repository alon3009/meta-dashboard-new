import React from 'react';
import { Search, Bell } from 'lucide-react';

interface NavbarProps {
  title: string;
}

export function Navbar({ title }: NavbarProps) {
  return (
    <nav className="border-b border-zinc-800/50 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>

        <div className="flex items-center gap-6">
          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 w-64">
            <Search className="w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="bg-transparent outline-none text-sm w-full placeholder-zinc-500"
            />
          </div>

          {/* Icons */}
          <button className="relative p-2 hover:bg-zinc-900/50 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-zinc-400 hover:text-green-400 transition-colors" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Profile Avatar */}
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center font-bold cursor-pointer hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-shadow">
            SR
          </div>

          {/* Connect Meta Button */}
          <button className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
            <span>+</span> Connect Meta
          </button>
        </div>
      </div>
    </nav>
  );
}
