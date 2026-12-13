import { useEffect, useRef, useState } from 'react';

// Game boards on phones: idle → vertical finger swipes scroll the page (touch-action: pan-y);
// tap the board → it "locks" (touch-action: none) so every swipe goes to the game;
// tap anywhere outside → it releases again. Mouse/trackpad users are unaffected.
export const useTouchLock = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!locked) return;
    const release = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setLocked(false);
    };
    document.addEventListener('pointerdown', release, { capture: true });
    return () => document.removeEventListener('pointerdown', release, { capture: true });
  }, [locked]);

  return {
    ref,
    locked,
    lock: () => setLocked(true),
    className: locked ? 'touch-none ring-2 ring-terracotta ring-offset-2 ring-offset-coffee' : 'touch-pan-y',
  };
};
