import { useEffect, useRef } from 'react';
import { useAudio } from '../AudioContext';

// Configuration controller for audio settings
export const AUDIO_CONFIG = {
  // Number of pixels scrolled before playing a footstep again. 
  // Lower = faster steps, Higher = slower steps.
  pixelsPerStep: 550,

  // Volume for the footstep (0.0 to 1.0)
  stepVolume: 0.40,

  // The exact section ID to start playing audio after scrolling past.
  // 'section-1' maps to the OrientationHall, meaning steps start exactly
  // when leaving the first intro screen after clicking "Open Exploration".
  triggerSectionId: 'section-1'
};

export const useAudioImmersion = () => {
  const { isAudioEnabled } = useAudio();
  const isAudioEnabledRef = useRef(isAudioEnabled);

  useEffect(() => {
    isAudioEnabledRef.current = isAudioEnabled;
  }, [isAudioEnabled]);

  const stepAudioRef = useRef<HTMLAudioElement | null>(null);
  const lastScrollY = useRef(0);
  const accumulatedScroll = useRef(0);

  useEffect(() => {
    // Expects /step.mp3 in the public directory
    stepAudioRef.current = new Audio('/step.mp3');
    stepAudioRef.current.volume = AUDIO_CONFIG.stepVolume;

    // --- Global Audio Autoplay Unlocker ---
    // Modern browsers severely block background audio (like scrolling) unless the user 
    // has physically clicked or tapped the screen first. This module silently unlocks 
    // the audio context the very first time they click anywhere on the page.
    const unlockAudioContext = () => {
      if (stepAudioRef.current) {
        stepAudioRef.current.volume = 0; // Play silently to unlock
        stepAudioRef.current.play().then(() => {
          if (stepAudioRef.current) {
            stepAudioRef.current.pause();
            stepAudioRef.current.currentTime = 0;
            stepAudioRef.current.volume = AUDIO_CONFIG.stepVolume; // Restore original volume
          }
        }).catch(() => { }); // Catch safely if still blocked

        window.removeEventListener('click', unlockAudioContext);
        window.removeEventListener('touchstart', unlockAudioContext);
        window.removeEventListener('keydown', unlockAudioContext);
      }
    };

    window.addEventListener('click', unlockAudioContext, { once: true });
    window.addEventListener('touchstart', unlockAudioContext, { once: true });
    window.addEventListener('keydown', unlockAudioContext, { once: true });
    // --------------------------------------

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = Math.abs(currentScroll - lastScrollY.current);
      lastScrollY.current = currentScroll;

      // Locate the section dynamically based on the configuration ID
      const targetElement = document.getElementById(AUDIO_CONFIG.triggerSectionId);
      if (!targetElement) return;

      // Start the audio triggering as soon as the user starts scrolling past the target section's top edge
      const triggerPoint = targetElement.offsetTop + 20;

      // Check if footsteps are temporarily muted due to cinematic programmatic scrolling or global user mute
      if (!isAudioEnabledRef.current || (window as any).__disableAudioImmersion) {
        accumulatedScroll.current = 0;
        return;
      }

      // Play repeatedly only when scrolling below the target trigger section
      if (currentScroll > triggerPoint) {
        accumulatedScroll.current += delta;

        // Trigger a footstep every X pixels of scroll travel based on config
        if (accumulatedScroll.current > AUDIO_CONFIG.pixelsPerStep) {
          accumulatedScroll.current = 0;
          if (stepAudioRef.current) {
            // Clone allows overlapping concurrent sounds if scrolling fast
            const clone = stepAudioRef.current.cloneNode() as HTMLAudioElement;
            clone.volume = AUDIO_CONFIG.stepVolume;
            clone.play().catch((e) => {
              console.warn('Audio blocked until user interacts with document:', e);
            });
          }
        }
      } else {
        // Reset accumulation if scrolling above the trigger point
        accumulatedScroll.current = 0;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};
