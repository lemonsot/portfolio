import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { SITE_CONTENT } from '../constants';
import { useScrollController } from '../useScrollController';
import { motionVariants } from '../motionVariants';
import { Magnetic } from '../components/Magnetic';
import { useAudio } from '../AudioContext';

export const OrientationHall = () => {
  const { orientation } = SITE_CONTENT;
  const { goNext } = useScrollController();
  const { isAudioEnabled } = useAudio();

  return (
    <SectionContainer id="section-1" index={1} centered>
      <motion.div 
        variants={motionVariants.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[600px] w-full text-center flex flex-col items-center"
      >
        <motion.div variants={motionVariants.fadeIn} className="section-label mb-8">
          {orientation.label}
        </motion.div>

        <motion.p variants={motionVariants.slideUp} className="body text-lg mb-12">
          {orientation.mainText}
        </motion.p>

        <motion.div variants={motionVariants.slideUp} className="flex gap-4">
          <Magnetic>
            <button 
              onClick={(e) => {
                e.currentTarget.blur();
                if (isAudioEnabled) {
                  const gateAudio = new Audio('/gate.mp3');
                  gateAudio.volume = 0.3;
                  gateAudio.play().catch(e => console.warn('Gate audio blocked:', e));
                }
                goNext();
              }}
              className="button button-fill"
            >
              {orientation.buttonOpen}
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </SectionContainer>
  );
};
