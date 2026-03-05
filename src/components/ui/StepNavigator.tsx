'use client';

import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Tiny fixed bottom-right prev/next arrows.
 * Scrolls each step tile to the exact vertical centre of the viewport.
 * Includes the flowchart as the final destination.
 */
function StepNavigatorInner() {
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const isScrolling = useRef(false);

  // Collect all roadmap sections on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>('[data-roadmap-step]')
      ).sort((a, b) => {
        const aIdx = parseInt(a.dataset.roadmapStep ?? '0', 10);
        const bIdx = parseInt(b.dataset.roadmapStep ?? '0', 10);
        return aIdx - bIdx;
      });
      setSections(els);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // IntersectionObserver — detect which step is in viewport
  useEffect(() => {
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setCurrentIndex(idx);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-30% 0px -30% 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  // Show nav only after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll target element to exact vertical center of viewport
  const scrollTo = useCallback(
    (index: number) => {
      const target = sections[index];
      if (!target) return;

      isScrolling.current = true;
      setCurrentIndex(index);

      const rect = target.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const scrollTarget = window.scrollY + elementCenter - viewportCenter;

      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });

      // Release lock after scroll finishes
      setTimeout(() => { isScrolling.current = false; }, 900);
    },
    [sections]
  );

  const goPrev = useCallback(() => {
    if (currentIndex > 0) scrollTo(currentIndex - 1);
  }, [currentIndex, scrollTo]);

  const goNext = useCallback(() => {
    if (currentIndex < sections.length - 1) scrollTo(currentIndex + 1);
  }, [currentIndex, sections.length, scrollTo]);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < sections.length - 1;

  return (
    <AnimatePresence>
      {visible && sections.length > 0 && (
        <motion.div
          className="fixed bottom-5 right-5 z-50 flex flex-col gap-1.5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Up / Prev */}
          <button
            onClick={goPrev}
            disabled={!hasPrev}
            aria-label="Previous step"
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200
              ${hasPrev
                ? 'border-white/15 bg-[#0a0a0f]/70 backdrop-blur-md text-white/80 hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer'
                : 'border-white/5 bg-[#0a0a0f]/40 text-gray-700 cursor-not-allowed'
              }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>

          {/* Down / Next */}
          <button
            onClick={goNext}
            disabled={!hasNext}
            aria-label="Next step"
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200
              ${hasNext
                ? 'border-white/15 bg-[#0a0a0f]/70 backdrop-blur-md text-white/80 hover:bg-white/10 hover:text-white active:scale-90 cursor-pointer'
                : 'border-white/5 bg-[#0a0a0f]/40 text-gray-700 cursor-not-allowed'
              }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const StepNavigator = memo(StepNavigatorInner);
