import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ScrambleText } from '../components/ScrambleText';

export const ToolsOfTheStudio = () => {
  const { toolsOfTheStudio } = SITE_CONTENT;

  return (
    <SectionContainer id="section-5" index={5} className="w-full py-8">
      <motion.div variants={motionVariants.fadeIn} className="mb-12">
        <div className="section-label">
          <ScrambleText text={toolsOfTheStudio.label} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1000px] mx-auto w-full">
        {toolsOfTheStudio.groups.map((group) => (
          <motion.div key={group.title} variants={motionVariants.slideUp}>
            <MuseumCard hoverScale={false} className="h-full p-8 bg-[var(--bg-card)]">
              <h3 className="section-label mb-6 border-b border-[var(--border-subtle)] pb-4 tracking-widest text-xs">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-4">
                {group.items.map((item, j) => (
                  <motion.li 
                    key={j}
                    variants={motionVariants.fadeIn}
                    className="flex justify-between items-center group/item"
                  >
                    <span className="font-sans text-[var(--text-primary)] font-medium transition-colors group-hover/item:text-[var(--accent-primary)] text-[15px]">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </MuseumCard>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
