import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollProvider } from './useScrollController';
import { SECTIONS } from './SectionRegistry';
import { Navigation } from './components/Navigation';
import { Progress } from './components/Progress';
import { Preloader } from './components/Preloader';
import { ThemeProvider } from './ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { AudioProvider } from './AudioContext';
import { AudioToggle } from './components/AudioToggle';
import { useAudioImmersion } from './hooks/useAudioImmersion';

function AppContent() {
  const [loading, setLoading] = useState(true);
  useAudioImmersion();

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.main 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-full"
        >
          <ThemeToggle />
          <AudioToggle />
          <Navigation />
          <Progress />
          <div className="flex flex-col w-full">
            {SECTIONS.map((section) => {
              const SectionComponent = section.component;
              return <SectionComponent key={section.id} />;
            })}
          </div>
        </motion.main>
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AudioProvider>
        <ScrollProvider totalSections={SECTIONS.length}>
          <AppContent />
        </ScrollProvider>
      </AudioProvider>
    </ThemeProvider>
  );
}

export default App;
