import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ScrambleText } from '../components/ScrambleText';

export const ThreeLenses = () => {
  const { threeLenses } = SITE_CONTENT;

  return (
    <SectionContainer id="section-3" index={3} className="w-full py-8">
      <motion.div variants={motionVariants.fadeIn} className="mb-12">
        <div className="section-label">
          <ScrambleText text={threeLenses.label} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {threeLenses.lenses.map((lens) => (
          <MuseumCard key={lens.id} className="flex flex-col h-full p-8 group">
            <motion.h3 variants={motionVariants.slideUp} className="heading text-2xl mb-4 relative inline-block self-start">
              {lens.title}
            </motion.h3>
            <motion.p variants={motionVariants.fadeIn} className="body text-sm leading-relaxed flex-grow">
              {lens.text}
            </motion.p>
          </MuseumCard>
        ))}
      </div>
    </SectionContainer>
  );
};
