import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollController } from '../useScrollController';
import { motionVariants } from '../motionVariants';

interface SectionContainerProps {
  id: string;
  index: number;
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}

export const SectionContainer: React.FC<SectionContainerProps> = ({ 
  id, 
  index, 
  children, 
  className = '',
  centered = false 
}) => {
  const { setActiveSectionIndex, isGuidedMode } = useScrollController();
  const ref = useRef<HTMLElement>(null);
  
  // Use Intersection Observer manually for context syncing (framer-motion's onViewportEnter can be glitchy for state)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isGuidedMode) {
            setActiveSectionIndex(index);
          }
        });
      },
      { threshold: 0.4 } // 40% of the section needs to be visible to become 'active' in nav
    );
    
    if (ref.current) observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [index, setActiveSectionIndex, isGuidedMode]);

  return (
    <section 
      id={id} 
      ref={ref}
      className={`section-wrapper ${className}`}
    >
      <motion.div 
        className={`container ${centered ? 'text-center' : ''}`}
        style={centered ? { display: 'flex', flexDirection: 'column', alignItems: 'center' } : {}}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // 0.2 Entry Offset
        variants={motionVariants.container}
      >
        {children}
      </motion.div>
    </section>
  );
};
