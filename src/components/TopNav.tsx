import React from 'react';
import { Menu } from 'lucide-react';

export const TopNav: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full h-20 flex items-center justify-between px-8 md:px-12 z-50 mix-blend-difference">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-tech-grey rounded-full" />
        <span className="font-bold tracking-[0.2em] text-sm">SIGHT</span>
      </div>
      
      <div className="flex items-center gap-8">
        <span className="hidden md:block font-mono text-[10px] tracking-widest opacity-50">
          LAT: 34.0522° N / LONG: 118.2437° W
        </span>
        <button className="p-2 hover:opacity-50 transition-opacity">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
};
