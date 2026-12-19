import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function isFinePointerEnabled() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function NatureCursor() {
  const [enabled, setEnabled] = useState(isFinePointerEnabled);
  const [hoverMode, setHoverMode] = useState('default');
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);
  const modeRef = useRef('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const fineMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(fineMq.matches && !motionMq.matches);
    fineMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      fineMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-enabled');
      return undefined;
    }

    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleOver = (e) => {
      const target = e.target;
      let next = 'default';
      if (target && typeof target.closest === 'function') {
        if (target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]')) {
          next = 'pointer';
        } else if (
          target.closest('[data-cursor="card"]') ||
          (target.tagName === 'IMG' && !target.closest('[aria-hidden="true"]'))
        ) {
          next = 'card';
        }
      }
      if (modeRef.current !== next) {
        modeRef.current = next;
        setHoverMode(next);
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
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

  const isPointer = hoverMode === 'pointer';
  const isCard = hoverMode === 'card';
  const ringSize = isCard ? 50 : isPointer ? 42 : 26;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: isPressed ? 0.84 : 1,
          borderColor: isPointer
            ? 'rgba(232, 203, 136, 0.8)'
            : isCard
            ? 'rgba(139, 175, 85, 0.6)'
            : 'rgba(214, 168, 79, 0.42)',
          backgroundColor: isPointer
            ? 'rgba(214, 168, 79, 0.08)'
            : isCard
            ? 'rgba(23, 107, 69, 0.1)'
            : 'rgba(0, 0, 0, 0)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border"
      />

      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isPressed ? 0.82 : isPointer ? 1.08 : 1 }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 -translate-x-[3px] -translate-y-[2px]"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="nature-leaf-grad" x1="2" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isPointer ? '#F6E2A3' : '#E8CB88'} />
              <stop offset="48%" stopColor={isPointer ? '#9CC45E' : '#8BAF55'} />
              <stop offset="100%" stopColor="#176B45" />
            </linearGradient>
          </defs>
          <path
            d="M2.2 2.2C6.8 3.1 13.6 6.4 16.5 11.4C18.3 14.5 17.7 17.4 15.8 18.8C13.9 20.1 10.6 19.6 8.3 16.9C4.7 12.7 3.1 6.7 2.2 2.2Z"
            fill="url(#nature-leaf-grad)"
            fillOpacity="0.92"
            stroke="#07140D"
            strokeOpacity="0.65"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M3.2 3.3C7.2 7.1 11.2 11.4 14.9 17.2"
            stroke="#F8EED2"
            strokeOpacity={isPointer ? '0.92' : '0.68'}
            strokeWidth="0.95"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
