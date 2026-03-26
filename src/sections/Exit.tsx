import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { useScrollController } from '../useScrollController';
import { useAudio } from '../AudioContext';

export const Exit = () => {
  const { exit } = SITE_CONTENT;
  const { allSectionsVisited, scrollToSection } = useScrollController();
  const { isAudioEnabled } = useAudio();

  return (
    <SectionContainer id="section-10" index={10} centered>
      <motion.div 
        variants={motionVariants.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[600px] w-full text-center flex flex-col items-center"
      >
        <motion.div variants={motionVariants.fadeIn} className="section-label mb-8">
          {exit.label}
        </motion.div>

        <motion.p variants={motionVariants.slideUpDelay1} className="heading text-3xl mb-12">
          {exit.closing}
        </motion.p>
        
        {allSectionsVisited && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[10px] font-sans tracking-widest text-[var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-2 rounded-full mb-12 border border-[var(--accent-soft)]"
          >
            {exit.completion}
          </motion.div>
        )}

        <button 
          onClick={(e) => {
            // Drop DOM focus to prevent spacebar inadvertently re-triggering the button
            e.currentTarget.blur();
            
            // Mute footsteps explicitly during the heavy smooth up-scroll
            (window as any).__disableAudioImmersion = true;
            
            if (isAudioEnabled) {
              const gateCloseAudio = new Audio('/gate_close.mp3');
              gateCloseAudio.volume = 0.35;
              gateCloseAudio.play().catch(e => console.warn('Gate close audio blocked:', e));
            }

            scrollToSection(0);
            
            // Re-enable ambient footsteps once the user is theoretically back at index 0 (approx 2s)
            setTimeout(() => {
              (window as any).__disableAudioImmersion = false;
            }, 2500);
          }}
          className="link font-sans text-sm font-medium tracking-widest uppercase p-2"
        >
          <motion.span variants={motionVariants.slideUpDelay2}>RETURN TO TOP</motion.span>
        </button>

        <motion.div variants={motionVariants.fadeIn} className="text-[10px] font-sans tracking-widest text-[var(--text-secondary)] mt-16 opacity-50">
          {exit.footer}
        </motion.div>
      </motion.div>
    </SectionContainer>
  );
};
