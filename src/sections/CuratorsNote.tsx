import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ScrambleText } from '../components/ScrambleText';

export const CuratorsNote = () => {
  const { curatorNote } = SITE_CONTENT;
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <SectionContainer id="section-2" index={2} centered className="w-full py-8">
      <motion.h2 variants={motionVariants.fadeIn} className="section-label">
        <ScrambleText text={curatorNote.label} />
      </motion.h2>

      <div className="max-w-[1000px] w-full mt-4">
        <MuseumCard hoverScale={false} className="p-0 overflow-hidden">
          <div className="flex flex-col md:flex-row">

            <div className="w-full md:w-2/5 md:border-r border-[var(--border-subtle)] relative overflow-hidden bg-[var(--bg-main)] min-h-[400px] rounded-xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.1%22/%3E%3C/svg%3E')] z-10 pointer-events-none mix-blend-overlay" />

              {/* Parallax Image Wrapper */}
              <motion.div style={{ y }} className="absolute inset-0 w-full h-[100%] -top-[-14%]">
                <motion.img
                  variants={motionVariants.fadeIn}
                  src="/1111.jpg"
                  alt="Portrait"
                  className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-700 hover:scale-[1.03] rounded-xl"
                />
              </motion.div>
            </div>

            <div className="w-full md:w-3/5 p-8 md:p-12 pl-8 md:pl-16 flex flex-col justify-center bg-[var(--bg-card)]">
              <motion.div variants={motionVariants.container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <motion.p variants={motionVariants.slideUpDelay1} className="body text-lg mb-6 leading-relaxed text-[var(--text-primary)]">
                  {curatorNote.mainText1}
                </motion.p>

                <motion.p variants={motionVariants.slideUpDelay2} className="body text-lg italic mb-8 leading-relaxed">
                  {curatorNote.mainText2}
                </motion.p>

                <motion.p variants={motionVariants.slideUpDelay3} className="text-sm font-sans tracking-wide text-[var(--accent-primary)] font-medium mb-8 border-l-2 border-[var(--border-subtle)] pl-4 py-1">
                  {curatorNote.current}
                </motion.p>

                <motion.div variants={motionVariants.fadeIn} className="flex flex-wrap gap-2 pt-6 border-t border-[var(--border-subtle)]">
                  {curatorNote.chips.map((chip, i) => (
                    <span key={i} className="text-[10px] font-sans uppercase tracking-[0.15em] bg-[var(--bg-main)] text-[var(--text-secondary)] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors cursor-default">
                      {chip}
                    </span>
                  ))}
                </motion.div>

                <motion.div variants={motionVariants.fadeIn} className="mt-10 pt-6">
                  <p className="font-serif italic text-[0.95rem] text-[var(--text-secondary)] opacity-90">
                    "{curatorNote.signature}"
                  </p>
                </motion.div>
              </motion.div>
            </div>

          </div>
        </MuseumCard>
      </div>
    </SectionContainer>
  );
};
