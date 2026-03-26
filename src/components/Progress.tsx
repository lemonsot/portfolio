import React from 'react';
import { useScrollController } from '../useScrollController';
import { SECTIONS_META } from './Navigation';
import { motion, useScroll, useSpring } from 'framer-motion';

export const Progress: React.FC = () => {
  const { activeSectionIndex, scrollLocked } = useScrollController();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (scrollLocked) return null;

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-4">
      <div className="text-[10px] uppercase font-sans tracking-widest text-[var(--text-secondary)] rotate-180" style={{ writingMode: 'vertical-rl' }}>
        {activeSectionIndex + 1} / {SECTIONS_META.length} spaces
      </div>
      
      <div className="w-[1px] h-32 bg-[var(--border-subtle)] rounded-full relative overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 right-0 bg-[var(--accent-primary)] origin-top"
          style={{ scaleY, height: '100%' }} 
        />
      </div>
    </div>
  );
};
