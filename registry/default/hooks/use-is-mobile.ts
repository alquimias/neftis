'use client';

// Breakpoint-based mobile detection, for layout decisions that follow a
// fixed viewport width rather than pointer/touch capability (see
// useTouchPrimary for that). Returns false on the server and the first
// client render, so the desktop branch is the hydration-stable default.

import { useEffect, useState } from 'react';

export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}
