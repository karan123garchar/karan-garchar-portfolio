import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target;
      const interactive = target?.closest?.('a, button, input, textarea, [role="button"]');
      setIsPointer(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled || !isVisible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60 transition-transform duration-150"
        style={{
          x: springX,
          y: springY,
          width: isPointer ? 40 : 26,
          height: isPointer ? 40 : 26,
          backgroundColor: isPointer ? 'rgba(201, 162, 39, 0.08)' : 'transparent',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
}
