import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

interface ScrollContextType {
  activeSectionIndex: number;
  setActiveSectionIndex: (index: number) => void;
  scrollToSection: (index: number) => void;
  goNext: () => void;
  goPrev: () => void;
  isGuidedMode: boolean;
  setGuidedMode: (guided: boolean) => void;
  scrollLocked: boolean;
  setScrollLocked: (locked: boolean) => void;
  allSectionsVisited: boolean;
  markSectionVisited: (index: number) => void;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const ScrollProvider = ({ children, totalSections }: { children: ReactNode, totalSections: number }) => {
  const [activeSectionIndex, setActiveSectionIndexState] = useState(0);
  const [isGuidedMode, setGuidedMode] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const [visitedSections, setVisitedSections] = useState<Set<number>>(new Set([0]));

  const markSectionVisited = useCallback((index: number) => {
    setVisitedSections(prev => {
      const newSet = new Set(prev);
      newSet.add(index);
      return newSet;
    });
  }, []);

  const allSectionsVisited = visitedSections.size >= totalSections;

  const setActiveSectionIndex = useCallback((index: number) => {
    setActiveSectionIndexState(index);
    markSectionVisited(index);
  }, [markSectionVisited]);

  const scrollToSection = useCallback((index: number) => {
    if (scrollLocked) return;
    
    const element = document.getElementById(`section-${index}`);
    if (element) {
      // In a real smooth animated scroll, you might want to adjust behavior
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [scrollLocked]);

  const goNext = useCallback(() => {
    if (activeSectionIndex < totalSections - 1) {
      scrollToSection(activeSectionIndex + 1);
    }
  }, [activeSectionIndex, totalSections, scrollToSection]);

  const goPrev = useCallback(() => {
    if (activeSectionIndex > 0) {
      scrollToSection(activeSectionIndex - 1);
    }
  }, [activeSectionIndex, scrollToSection]);

  useEffect(() => {
    if (scrollLocked) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [scrollLocked]);

  return (
    <ScrollContext.Provider 
      value={{
        activeSectionIndex,
        setActiveSectionIndex,
        scrollToSection,
        goNext,
        goPrev,
        isGuidedMode,
        setGuidedMode,
        scrollLocked,
        setScrollLocked,
        allSectionsVisited,
        markSectionVisited
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
};

export const useScrollController = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollController must be used within a ScrollProvider');
  }
  return context;
};
