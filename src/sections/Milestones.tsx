import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { ScrambleText } from '../components/ScrambleText';

export const Milestones = () => {
  const { milestones } = SITE_CONTENT;

  return (
    <SectionContainer id="section-7" index={7} className="w-full py-8">
      <motion.div variants={motionVariants.fadeIn} className="mb-16">
        <h2 className="section-label">
          <ScrambleText text={milestones.label} />
        </h2>
      </motion.div>

      <div className="max-w-[900px] mx-auto">
        <MuseumCard hoverScale={false} className="p-8 md:p-12 relative overflow-hidden bg-[var(--bg-card)]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-primary)] opacity-5 blur-[80px]" />
          <motion.div variants={motionVariants.slideUpDelay1} className="text-[10px] font-sans tracking-widest text-[var(--accent-primary)] mb-6">
            FILED PATENT
          </motion.div>
          <motion.h3 variants={motionVariants.slideUpDelay2} className="heading text-2xl md:text-3xl mb-4 max-w-[600px] leading-tight text-[var(--text-primary)]">
            {milestones.patent.title}
          </motion.h3>
          <motion.div variants={motionVariants.slideUpDelay3} className="flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-sans tracking-widest text-[var(--text-secondary)] uppercase">App. ID</span>
              <span className="font-mono text-[13px] bg-[var(--bg-main)] px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)]">
                {milestones.patent.appId}
              </span>
            </div>
            <p className="body text-[15px] leading-relaxed max-w-[600px] text-[var(--text-secondary)]">
              {milestones.patent.text}
            </p>
          </motion.div>
        </MuseumCard>
      </div>

      <div className="max-w-[900px] mx-auto mt-8">
        <MuseumCard hoverScale={false} className="p-8 bg-[rgba(255,255,255,0.4)]">
          <motion.div variants={motionVariants.slideUp} className="text-[10px] font-sans tracking-widest text-[var(--accent-primary)] mb-6">
            CERTIFICATIONS
          </motion.div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {milestones.certificates.map((cert, i) => (
              <motion.li key={i} variants={motionVariants.fadeIn} className="body pl-4 border-l-2 border-[var(--border-subtle)] flex flex-col justify-start gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-[15.5px] text-[var(--text-primary)]">{cert.title}</span>
                  <div className="text-[13px] text-[var(--text-secondary)] flex flex-wrap items-center gap-2 mt-1">
                    <span>{cert.issuer}</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--border-subtle)] opacity-70" />
                    <span>{cert.date}</span>
                  </div>
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-sans font-medium uppercase tracking-[0.1em] text-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors inline-block mt-1"
                >
                  View Details &rarr;
                </a>
              </motion.li>
            ))}
          </ul>
        </MuseumCard>
      </div>
    </SectionContainer>
  );
};
