import { useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Flips to `true` once, the first time the element reaches the viewport — for
 * entrance animations that should play when a block is read, not when the page
 * mounts. The observer disconnects after the first hit, so the value never
 * goes back to false.
 */
export function useAnimateWhenVisible<T extends HTMLElement>(
  threshold = 0.35,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return [ref, isVisible];
}
