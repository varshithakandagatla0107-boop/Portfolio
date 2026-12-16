import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Observes an element once and marks it visible when it enters the viewport.
 * Immediately evaluates as visible when `prefers-reduced-motion` is enabled.
 *
 * @param {{ threshold?: number, rootMargin?: string }} [options]
 * @returns {{ ref: import('react').RefObject, isVisible: boolean }}
 */
export function useReveal(options = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -40px 0px' } = options;
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (reducedMotion || hasEntered) {
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, hasEntered, threshold, rootMargin]);

  return { ref, isVisible: reducedMotion || hasEntered };
}
