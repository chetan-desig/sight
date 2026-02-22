import React from 'react';

export const Sidebar: React.FC = () => {
  const items = [
    { id: '01', label: 'Philosophy' },
    { id: '02', label: 'Craft' },
    { id: '03', label: 'Engineering' },
    { id: '04', label: 'Contact' },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-16 md:w-24 flex flex-col items-center justify-center border-r border-accent-grey/20 z-50 mix-blend-difference">
      <div className="flex flex-col gap-24 items-center">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col items-center gap-4 group cursor-pointer">
            <span className="font-mono text-[10px] text-tech-grey/40 group-hover:text-tech-grey transition-colors">
              {item.id}
            </span>
            <span className="vertical-text uppercase tracking-widest text-[10px] font-bold group-hover:text-tech-grey transition-colors">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
      `}</style>
    </nav>
  );
};
