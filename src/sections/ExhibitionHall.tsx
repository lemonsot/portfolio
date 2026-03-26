import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { SectionContainer } from '../components/SectionContainer';
import { SITE_CONTENT } from '../constants';
import { motionVariants } from '../motionVariants';
import { X, ExternalLink, Check } from 'lucide-react';
import { useScrollController } from '../useScrollController';
import { ScrambleText } from '../components/ScrambleText';

const EXHIBIT_IMAGES: Record<string, string> = {
  "01": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  "02": "/image2.png",
  "03": "/image3.png",
  "04": "/image4.png"
};

export const ExhibitionHall = () => {
  const { exhibitionHall } = SITE_CONTENT;
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [viewedExhibits, setViewedExhibits] = useState<Set<string>>(new Set());
  const [isExploreModalOpen, setIsExploreModalOpen] = useState(false);
  const { setScrollLocked } = useScrollController();
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const handleOpen = (id: string) => {
    setActiveModalId(id);
    setViewedExhibits((prev) => new Set(prev).add(id));
    setScrollLocked(true);
  };

  const handleClose = () => {
    setActiveModalId(null);
    if (!isExploreModalOpen) setScrollLocked(false);
  };

  const closeExploreModal = () => {
    setIsExploreModalOpen(false);
    if (!activeModalId) setScrollLocked(false);
  };

  const openExploreModal = () => {
    setIsExploreModalOpen(true);
    setScrollLocked(true);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const activeExhibit = exhibitionHall.exhibits.find(e => e.number === activeModalId);
  const displayedExhibits = exhibitionHall.exhibits.slice(0, 3);

  return (
    <SectionContainer id="section-4" index={4} className="w-full py-8">
      <motion.div variants={motionVariants.fadeIn} className="mb-12">
        <div className="section-label">
          <ScrambleText text={exhibitionHall.label} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative max-w-[1000px] mx-auto place-items-stretch">
        {displayedExhibits.map((exhibit) => {
          const hasViewed = viewedExhibits.has(exhibit.number);

          return (
            <motion.div
              key={exhibit.number}
              variants={motionVariants.slideUp}
              className="card overflow-hidden cursor-pointer group flex flex-col h-full"
              onClick={() => handleOpen(exhibit.number)}
            >
              {/* Premium Visual Preview header */}
              <div className="w-full aspect-video overflow-hidden bg-[var(--bg-img-placeholder)] relative border-b border-[var(--border-subtle)] rounded-xl">
                <motion.div
                  className="absolute inset-0 bg-[var(--bg-card)] mix-blend-color z-10 pointer-events-none"
                />
                <motion.div style={{ y: yParallax }} className="w-full h-[124%] -top-[12%] relative">
                  <img
                    src={EXHIBIT_IMAGES[exhibit.number]}
                    alt={exhibit.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </motion.div>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-[10px] font-sans tracking-[0.2em] text-[var(--text-secondary)]">
                      EXHIBIT {exhibit.number}
                    </div>
                    {hasViewed && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-[var(--accent-primary)] border border-[var(--accent-primary)] px-1.5 py-0.5 rounded-full bg-[var(--accent-soft)]">
                        <Check size={10} /> Viewed
                      </motion.div>
                    )}
                  </div>
                </div>

                <h3 className="heading text-2xl mb-2">
                  {exhibit.title}
                </h3>
                <p className="body text-[15px] mb-4">
                  {exhibit.subtitle}
                </p>

                <p className="body text-[14px] leading-relaxed mb-6">
                  {exhibit.preview}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-[var(--border-subtle)]">
                  {exhibit.chips.map((chip, i) => (
                    <span key={i} className="text-[11px] font-sans tracking-widest bg-[var(--bg-main)] text-[var(--text-secondary)] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] transition-colors">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}

        {exhibitionHall.exhibits.length > 3 && (
          <motion.div
            variants={motionVariants.slideUp}
            className="card overflow-hidden cursor-pointer group flex flex-col h-full bg-[var(--bg-card)] border-dashed border-2 border-[var(--border-subtle)] hover:bg-[var(--accent-soft)] hover:border-[var(--accent-primary)] items-center justify-center transition-all duration-500 min-h-[300px]"
            onClick={openExploreModal}
          >
            <div className="text-[14px] font-sans tracking-[0.2em] text-[var(--accent-primary)] font-medium uppercase text-center flex flex-col items-center gap-6">
              <span className="w-16 h-16 rounded-full border border-[var(--accent-primary)] flex items-center justify-center group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors duration-300 text-3xl font-light">
                +
              </span>
              Explore More Archive
            </div>
          </motion.div>
        )}
      </div>

      {/* Explore Archive Modal */}
      <AnimatePresence>
        {isExploreModalOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-md"
              onClick={closeExploreModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[1100px] h-full max-h-[85vh] bg-[var(--bg-main)] rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10 border border-[var(--border-subtle)]"
            >
              <div className="p-6 md:p-8 border-b border-[var(--border-subtle)] flex items-center justify-between sticky top-0 bg-[var(--bg-modal)] backdrop-blur z-20">
                <div>
                  <h3 className="heading text-2xl md:text-3xl">Archive Gallery</h3>
                  <p className="body text-sm mt-1 text-[var(--text-secondary)]">Complete index of previous projects and explorations.</p>
                </div>
                <button
                  onClick={closeExploreModal}
                  className="bg-[var(--bg-card)] p-2 rounded-full text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition-colors border border-[var(--border-subtle)]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exhibitionHall.exhibits.slice(3).map(exhibit => (
                  <motion.div
                    key={exhibit.number}
                    className="card overflow-hidden cursor-pointer group flex flex-col h-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors"
                    onClick={() => handleOpen(exhibit.number)}
                  >
                    <div className="w-full aspect-video overflow-hidden bg-[var(--bg-img-placeholder)] relative border-b border-[var(--border-subtle)]">
                      <img
                        src={EXHIBIT_IMAGES[exhibit.number] || "/image2.png"}
                        alt={exhibit.title}
                        className="w-full h-full object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="text-[10px] font-sans tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                        EXHIBIT {exhibit.number}
                      </div>
                      <h3 className="heading text-xl mb-2">{exhibit.title}</h3>
                      <p className="body text-[13px]">{exhibit.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Premium Full-Screen Modal */}
      <AnimatePresence>
        {activeModalId && activeExhibit && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
            {/* Dark semi-transparent background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-md"
              onClick={handleClose}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[900px] max-h-full bg-[var(--bg-modal)] rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10"
            >
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 z-20 bg-[var(--bg-card)] p-2 rounded-full text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition-colors"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto w-full max-h-full">
                {/* Modal Hero Image */}
                <div className="w-full aspect-video md:aspect-[21/9] bg-[var(--bg-main)] relative">
                  <img
                    src={EXHIBIT_IMAGES[activeExhibit.number]}
                    alt={activeExhibit.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>

                <div className="p-8 md:p-12">
                  <div className="text-[10px] font-sans tracking-[0.2em] text-[var(--accent-primary)] mb-4">
                    EXHIBIT {activeExhibit.number}
                  </div>

                  <h2 className="heading text-4xl md:text-5xl mb-4">
                    {activeExhibit.title}
                  </h2>
                  <p className="body text-xl text-[var(--text-primary)] mb-10 pb-10 border-b border-[var(--border-subtle)]">
                    {activeExhibit.subtitle}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                    <div>
                      <h4 className="section-label">Why</h4>
                      <p className="body leading-relaxed">{activeExhibit.why}</p>
                    </div>
                    <div>
                      <h4 className="section-label">How</h4>
                      <p className="body leading-relaxed">{activeExhibit.how}</p>
                    </div>
                  </div>

                  <div className="mb-10 p-6 bg-[var(--bg-main)] rounded-xl border border-[var(--border-subtle)]">
                    <h4 className="section-label">Outcome</h4>
                    <p className="body text-lg text-[var(--text-primary)]">{activeExhibit.outcome}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-10 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-2">
                      {activeExhibit.chips.map((chip, i) => (
                        <span key={i} className="text-[11px] font-sans tracking-widest bg-[var(--accent-soft)] text-[var(--accent-primary)] px-4 py-2 rounded-full font-medium">
                          {chip}
                        </span>
                      ))}
                    </div>

                    {activeExhibit.github && (
                      <a
                        href={activeExhibit.github}
                        target="_blank"
                        rel="noreferrer"
                        className="button text-sm"
                      >
                        View Source <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
};
