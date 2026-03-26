import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Fast counter
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        setCounter(current);
        clearInterval(interval);
        setTimeout(onComplete, 500); // Hold at 100 for 500ms before triggering complete
      } else {
        setCounter(current);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100vh', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--bg-main)]"
    >
      <div className="flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-sans tracking-[0.3em] text-[var(--accent-primary)] mb-6 opacity-80"
        >
          PREPARING GALLERY
        </motion.div>
        
        <div className="text-6xl md:text-8xl flex items-baseline font-serif text-[var(--text-primary)] font-medium tabular-nums tracking-tighter">
          {counter}
          <span className="text-3xl text-[var(--text-secondary)] tracking-widest ml-2">%</span>
        </div>
        
        <div className="w-48 h-[1px] bg-[var(--border-subtle)] mt-12 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 bottom-0 bg-[var(--accent-primary)]"
            initial={{ width: '0%' }}
            animate={{ width: `${counter}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  );
};
