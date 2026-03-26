import React, { createContext, useContext, useState, useEffect } from 'react';

interface AudioContextType {
  isAudioEnabled: boolean;
  toggleAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('ab-portfolio-audio');
    if (saved === 'false') return false;
    return true; // Default to true
  });

  useEffect(() => {
    localStorage.setItem('ab-portfolio-audio', isAudioEnabled.toString());
  }, [isAudioEnabled]);

  const toggleAudio = () => setIsAudioEnabled(prev => !prev);

  return (
    <AudioContext.Provider value={{ isAudioEnabled, toggleAudio }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};
