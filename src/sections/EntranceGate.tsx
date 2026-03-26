import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';

export const EntranceGate = () => {
  const { hero } = SITE_CONTENT;

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  
  // Smooth spring configuration for the antigravity cursor feel
  const springConfig = { damping: 40, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div 
      className="relative w-full min-h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* 1. The Antigravity Grid Unmask Layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--accent-primary) 1px, transparent 1px),
            linear-gradient(to bottom, var(--accent-primary) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          WebkitMaskImage: useMotionTemplate`radial-gradient(400px circle at ${cursorX}px ${cursorY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`,
          maskImage: useMotionTemplate`radial-gradient(400px circle at ${cursorX}px ${cursorY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`,
        }}
      />

      {/* 2. The Soft Glowing Orb that tracks the cursor */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 w-[600px] h-[600px] rounded-full mix-blend-multiply z-0"
        style={{
          background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)',
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Main Content Component */}
      <SectionContainer id="section-0" index={0} centered className="relative z-10 pointer-events-none">
        <motion.div 
          variants={motionVariants.container}
          initial="hidden"
          animate="visible"
          className="max-w-[800px] w-full text-center flex flex-col items-center pointer-events-auto"
        >
          <motion.div variants={motionVariants.slideUp} className="mb-6">
            <div className="w-16 h-16 mx-auto bg-[var(--accent-soft)] rounded-2xl flex items-center justify-center transform rotate-45 mb-12 shadow-[0_0_40px_rgba(74,111,165,0.2)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 bg-[var(--accent-primary)] rounded-full -rotate-45" />
            </div>
          </motion.div>

          <motion.h1 
            variants={motionVariants.slideUp} 
            className="heading-hero text-[var(--text-primary)] mb-8"
          >
            {hero.name}
          </motion.h1>

          <motion.p 
            variants={motionVariants.slideUpDelay1} 
            className="body text-xl max-w-[600px]"
          >
            {hero.tagline}
          </motion.p>
        </motion.div>
      </SectionContainer>
    </div>
  );
};
