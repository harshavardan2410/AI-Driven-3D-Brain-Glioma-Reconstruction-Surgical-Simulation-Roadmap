'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePipeline } from '@/context/PipelineContext';
import { SECTION_IDS } from '@/lib/constants';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollTriggerConfig {
  onStageChange?: (stageIndex: number) => void;
  onProgress?: (progress: number) => void;
}

export function useGSAPScrollTrigger(config?: ScrollTriggerConfig) {
  const { setCurrentStage, setScrollProgress } = usePipeline();
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const initScrollTriggers = useCallback(() => {
    // Clear existing triggers
    triggersRef.current.forEach(trigger => trigger.kill());
    triggersRef.current = [];

    // Create a trigger for each section
    SECTION_IDS.forEach((sectionId, index) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          setCurrentStage(index);
          config?.onStageChange?.(index);
        },
        onEnterBack: () => {
          setCurrentStage(index);
          config?.onStageChange?.(index);
        },
        onUpdate: (self) => {
          const sectionProgress = self.progress;
          const globalProgress = (index + sectionProgress) / SECTION_IDS.length;
          setScrollProgress(globalProgress);
          config?.onProgress?.(globalProgress);
        }
      });

      triggersRef.current.push(trigger);
    });

    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
  }, [setCurrentStage, setScrollProgress, config]);

  useEffect(() => {
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      initScrollTriggers();
    }, 100);

    return () => {
      clearTimeout(timer);
      triggersRef.current.forEach(trigger => trigger.kill());
    };
  }, [initScrollTriggers]);

  const refreshTriggers = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return { refreshTriggers };
}

export function useGSAPAnimation() {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const createTimeline = useCallback((options?: gsap.TimelineVars) => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    timelineRef.current = gsap.timeline(options);
    return timelineRef.current;
  }, []);

  const animateElement = useCallback((
    element: Element | string,
    props: gsap.TweenVars,
    position?: gsap.Position
  ) => {
    if (!timelineRef.current) {
      timelineRef.current = gsap.timeline();
    }
    return timelineRef.current.to(element, props, position);
  }, []);

  const fadeIn = useCallback((element: Element | string, duration = 0.8) => {
    return gsap.fromTo(element, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration, ease: 'power2.out' }
    );
  }, []);

  const fadeOut = useCallback((element: Element | string, duration = 0.4) => {
    return gsap.to(element, { opacity: 0, y: -20, duration, ease: 'power2.in' });
  }, []);

  const drawLine = useCallback((element: Element | string, duration = 1) => {
    return gsap.fromTo(element,
      { strokeDashoffset: 1000 },
      { strokeDashoffset: 0, duration, ease: 'power2.inOut' }
    );
  }, []);

  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return {
    createTimeline,
    animateElement,
    fadeIn,
    fadeOut,
    drawLine,
    timeline: timelineRef.current
  };
}

export default useGSAPScrollTrigger;
