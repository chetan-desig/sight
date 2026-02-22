import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center translate-x-[-50%] translate-y-[-50%]"
    >
      <div className="w-1 h-1 bg-white rounded-full" />
      <div className="absolute w-full h-[1px] bg-white/30" />
      <div className="absolute h-full w-[1px] bg-white/30" />
    </div>
  );
};
