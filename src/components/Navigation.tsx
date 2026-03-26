import React, { useState } from 'react';
import { useScrollController } from '../useScrollController';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const SECTIONS_META = [
  { id: 'entrance', label: 'Entrance Gate', isNav: false },
  { id: 'orientation', label: 'Orientation', isNav: true },
  { id: 'note', label: 'Note', isNav: true },
  { id: 'lenses', label: 'Lenses', isNav: true },
  { id: 'exhibits', label: 'Exhibits', isNav: true },
  { id: 'studio', label: 'Studio', isNav: true },
  { id: 'corridor', label: 'Corridor', isNav: true },
  { id: 'milestones', label: 'Milestones', isNav: true },
  { id: 'archive-document', label: 'Document', isNav: true },
  { id: 'guestbook', label: 'Guestbook', isNav: true },
  { id: 'exit', label: 'Exit', isNav: false },
];

export const Navigation: React.FC = () => {
  const { activeSectionIndex, scrollToSection, scrollLocked } = useScrollController();
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  if (scrollLocked) return null;

  return (
    <>
      <div className="fixed top-8 right-8 z-50 md:hidden">
        <button 
          onClick={toggleOpen}
          className="p-2 border border-[var(--border-subtle)] rounded-full bg-[var(--bg-card)] backdrop-blur-md"
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X size={20} className="text-[#5C6B73]" /> : <Menu size={20} className="text-[#5C6B73]" />}
        </button>
      </div>

      <AnimatePresence>
        {(isOpen || window.innerWidth >= 768) && (
          <motion.nav 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className={`fixed right-8 top-1/2 -translate-y-1/2 z-40 
              ${isOpen ? 'flex bg-[var(--bg-modal)] backdrop-blur-md p-8 rounded-lg shadow-xl' : 'hidden md:flex'} 
              flex-col gap-4 text-sm font-sans
            `}
            style={{ 
              top: isOpen ? 'auto' : '50%',
              right: isOpen ? '16px' : '32px',
              bottom: isOpen ? '16px' : 'auto',
              transform: isOpen ? 'none' : 'translateY(-50%)' 
            }}
          >
            {SECTIONS_META.map((section, idx) => {
              if (!section.isNav) return null;
              
              const isActive = activeSectionIndex === idx;
              
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    scrollToSection(idx);
                    setIsOpen(false);
                  }}
                  className={`relative text-right group py-1 pr-6 flex items-center justify-end
                    ${isActive ? 'text-[var(--accent-primary)] font-medium' : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'}
                  `}
                  style={{ transition: 'color 0.3s ease' }}
                >
                  {section.label}
                  <span 
                    className={`absolute right-0 top-1/2 -translate-y-1/2 w-3 h-[1px] transition-all duration-300
                      ${isActive ? 'w-4 bg-[var(--accent-primary)]' : 'bg-current opacity-0 group-hover:opacity-100'}
                    `} 
                  />
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
