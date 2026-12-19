import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function isCustomCursorSupported() {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

export default function CustomCursor() {
  const [enabled] = useState(isCustomCursorSupported);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return undefined;

    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleOver = (e) => {
      const interactive = e.target.closest(
        'a, button, input, textarea, [data-cursor="pointer"]'
      );
      setIsHovering(Boolean(interactive));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Outer Cosmic Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: isHovering ? 'var(--galaxy-accent)' : 'var(--galaxy-primary)',
          backgroundColor: isHovering ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0)',
        }}
        animate={{
          width: isHovering ? 46 : 30,
          height: isHovering ? 46 : 30,
          scale: isPressed ? 0.85 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px]"
      />
      {/* Inner Core Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'var(--galaxy-button-gradient)',
          boxShadow: '0 0 12px var(--galaxy-accent)',
        }}
        animate={{
          scale: isPressed ? 1.5 : isHovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full"
      />
    </div>
  );
}
