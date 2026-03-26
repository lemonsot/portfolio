import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../AudioContext';

export const AudioToggle = () => {
  const { isAudioEnabled, toggleAudio } = useAudio();

  return (
    <button
      onClick={toggleAudio}
      className="fixed top-8 left-[86px] z-[100] p-3 rounded-full bg-[var(--bg-card)] backdrop-blur-md border border-[var(--border-subtle)] text-[var(--text-primary)] hover:scale-105 hover:border-[var(--accent-primary)] transition-all shadow-sm group"
      aria-label="Toggle Audio"
    >
      {isAudioEnabled ? (
        <Volume2 size={18} className="group-hover:text-[var(--accent-primary)] transition-colors" />
      ) : (
        <VolumeX size={18} className="text-[var(--text-secondary)] opacity-60 group-hover:opacity-100 group-hover:text-[var(--text-primary)] transition-colors" />
      )}
    </button>
  );
};
