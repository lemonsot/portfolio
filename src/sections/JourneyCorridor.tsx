import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ScrambleText } from '../components/ScrambleText';

export const JourneyCorridor = () => {
  const { journeyCorridor } = SITE_CONTENT;

  return (
    <SectionContainer id="section-6" index={6} className="w-full py-8">
      <motion.div variants={motionVariants.fadeIn} className="mb-16 md:mb-24 flex flex-col items-center text-center">
        <h2 className="section-label">
          <ScrambleText text={journeyCorridor.label} />
        </h2>
      </motion.div>

      <div className="max-w-[800px] mx-auto relative">
        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[var(--border-subtle)] -translate-x-1/2" />

        <div className="flex flex-col gap-16 md:gap-24">
          {journeyCorridor.milestones.map((item, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div 
                key={i} 
                variants={motionVariants.slideUp}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="absolute left-[28px] md:left-1/2 w-3 h-3 bg-[var(--bg-main)] border-2 border-[var(--accent-primary)] rounded-full -translate-x-1/2 mt-1.5 md:mt-0 z-10" />

                <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                  <div className="text-[10px] font-sans tracking-widest text-[var(--text-secondary)] mb-2">
                    {item.year}
                  </div>
                  <h3 className="heading text-2xl mb-3">
                    {item.title}
                  </h3>
                  {item.sub && (
                    <div className="text-[15px] font-sans font-medium text-[var(--text-primary)] mb-4">
                      {item.sub}
                    </div>
                  )}
                  <p className="body text-[15px] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
};
