import { motion } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { MuseumCard } from '../components/MuseumCard';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { FileText, Download } from 'lucide-react';
import { Magnetic } from '../components/Magnetic';
import { ScrambleText } from '../components/ScrambleText';

export const ArchiveDocument = () => {
  const { archiveDocument } = SITE_CONTENT;

  return (
    <SectionContainer id="section-8" index={8} centered className="w-full py-8 mt-8">
      <motion.h2 variants={motionVariants.fadeIn} className="section-label">
        <ScrambleText text={archiveDocument.label} />
      </motion.h2>

      <div className="max-w-[700px] w-full mt-4">
        <MuseumCard hoverScale={true} className="p-8 md:p-16 flex flex-col items-center text-center relative overflow-hidden group">
          {/* Subtle Document styling overlay */}
          <div className="absolute inset-4 border border-[var(--border-subtle)] pointer-events-none rounded transition-colors duration-500 group-hover:border-[var(--accent-primary)] opacity-50" />
          
          <motion.div variants={motionVariants.slideUpDelay1} className="w-16 h-20 border border-[var(--border-subtle)] rounded-sm mb-8 flex items-center justify-center bg-[var(--bg-main)] shadow-sm transition-all duration-500 group-hover:scale-[1.05] relative">
            <span className="w-8 h-[1px] bg-[var(--text-primary)] block opacity-20" />
            <span className="w-6 h-[1px] bg-[var(--text-primary)] block absolute mt-3 opacity-20" />
            <span className="w-8 h-[1px] bg-[var(--text-primary)] block absolute -mt-3 opacity-20" />
            <div className="absolute top-0 right-0 w-3 h-3 border-b border-l border-[var(--border-subtle)] bg-[var(--bg-main)]" />
          </motion.div>

          <motion.h3 variants={motionVariants.slideUpDelay2} className="heading text-2xl mb-3">
            {archiveDocument.title}
          </motion.h3>
          
          <motion.p variants={motionVariants.slideUpDelay3} className="body mb-10 max-w-[400px]">
            {archiveDocument.description}
          </motion.p>

          <motion.div variants={motionVariants.slideUpDelay3} className="flex flex-col sm:flex-row gap-4">
            <Magnetic>
              <a 
                href={archiveDocument.resumeUrl}
                target="_blank" rel="noreferrer"
                className="button inline-flex items-center gap-2"
              >
                <FileText size={16} /> {archiveDocument.btnView}
              </a>
            </Magnetic>
            <Magnetic>
              <a 
                href={archiveDocument.resumeUrl}
                download
                className="button button-fill inline-flex items-center gap-2"
              >
                <Download size={16} /> {archiveDocument.btnDownload}
              </a>
            </Magnetic>
          </motion.div>
        </MuseumCard>
      </div>
    </SectionContainer>
  );
};
