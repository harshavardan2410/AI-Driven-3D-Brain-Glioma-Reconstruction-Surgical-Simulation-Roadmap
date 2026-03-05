'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface ScrollProgress {
  progress: number;
  direction: 'up' | 'down' | null;
  velocity: number;
}

const initialState: ScrollProgress = { progress: 0, direction: null, velocity: 0 };

export function useScrollProgress(): ScrollProgress {
  const [scrollState, setScrollState] = useState<ScrollProgress>(initialState);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
      
      const now = Date.now();
      const deltaTime = now - lastTime.current;
      const deltaScroll = scrollY - lastScrollY.current;
      
      const currentVelocity = deltaTime > 0 ? Math.abs(deltaScroll / deltaTime) : 0;
      const currentDirection = deltaScroll > 0 ? 'down' as const : deltaScroll < 0 ? 'up' as const : null;
      
      // Single state update instead of 3 separate setState calls
      setScrollState({
        progress: currentProgress,
        direction: currentDirection,
        velocity: currentVelocity,
      });
      
      lastScrollY.current = scrollY;
      lastTime.current = now;
    };

    // rAF-throttled scroll handler
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', throttledScroll);
    };
  }, []);

  return scrollState;
}

export function useScrollToSection() {
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToNext = useCallback((currentSectionId: string, sectionIds: string[]) => {
    const currentIndex = sectionIds.indexOf(currentSectionId);
    if (currentIndex < sectionIds.length - 1) {
      scrollToSection(sectionIds[currentIndex + 1]);
    }
  }, [scrollToSection]);

  const scrollToPrevious = useCallback((currentSectionId: string, sectionIds: string[]) => {
    const currentIndex = sectionIds.indexOf(currentSectionId);
    if (currentIndex > 0) {
      scrollToSection(sectionIds[currentIndex - 1]);
    }
  }, [scrollToSection]);

  return { scrollToSection, scrollToNext, scrollToPrevious };
}

export default useScrollProgress;
