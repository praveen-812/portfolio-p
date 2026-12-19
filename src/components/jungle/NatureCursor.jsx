import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function isFinePointerEnabled() {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

export default function NatureCursor() {
  const [enabled, setEnabled] = useState(isFinePointerEnabled);
  const [hoverMode, setHoverMode] = useState('default'); // 'default' | 'pointer' | 'card'
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [motes, setMotes] = useState([]);
  const moteIdRef = useRef(1);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 290, damping: 26, mass: 0.42 });
  const ringY = useSpring(cursorY, { stiffness: 290, damping: 26, mass: 0.42 });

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
      setIsVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') {
        setHoverMode('default');
        return;
      }

      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]'
        )
      ) {
        setHoverMode('pointer');
        return;
      }

      const card = target.closest('[data-cursor="card"]');
      const img =
        target.tagName === 'IMG' && !target.closest('[aria-hidden="true"]');
      if (card || img) {
        setHoverMode('card');
        return;
      }

      setHoverMode('default');
    };

    const handleDown = (e) => {
      setIsPressed(true);
      // Spawn at most 2 subtle golden pollen motes on click
      const count = 2;
      const created = Array.from({ length: count }, (_, idx) => {
        const id = moteIdRef.current++;
        const angle = (idx === 0 ? -0.9 : 0.7) + (Math.random() - 0.5) * 0.7;
        const dist = 16 + Math.random() * 14;
        return {
          id,
          x: e.clientX,
          y: e.clientY,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 8,
        };
      });

      setMotes((prev) => [...prev.slice(-6), ...created]);
      const createdIds = new Set(created.map((m) => m.id));
      window.setTimeout(() => {
        setMotes((prev) => prev.filter((m) => !createdIds.has(m.id)));
      }, 650);
    };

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

  const isPointer = hoverMode === 'pointer';
  const isCard = hoverMode === 'card';
  const ringSize = isCard ? 54 : isPointer ? 44 : 28;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] hidden md:block"
      aria-hidden="true"
    >
      {/* Subtle click pollen motes */}
      {motes.map((mote) => (
        <motion.span
          key={mote.id}
          initial={{ x: mote.x, y: mote.y, opacity: 0.9, scale: 1 }}
          animate={{
            x: mote.x + mote.dx,
            y: mote.y + mote.dy,
            opacity: 0,
            scale: 0.25,
          }}
          transition={{ duration: 0.62, ease: 'easeOut' }}
          className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            backgroundColor: '#E8CB88',
            boxShadow: '0 0 8px rgba(214, 168, 79, 0.75)',
          }}
        />
      ))}

      {/* Spring-smoothed organic moss-gold halo ring */}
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
            ? 'rgba(232, 203, 136, 0.82)'
            : isCard
            ? 'rgba(139, 175, 85, 0.62)'
            : 'rgba(214, 168, 79, 0.42)',
          backgroundColor: isPointer
            ? 'rgba(214, 168, 79, 0.1)'
            : isCard
            ? 'rgba(23, 107, 69, 0.12)'
            : 'rgba(0, 0, 0, 0)',
          boxShadow: isPointer
            ? '0 0 22px rgba(214, 168, 79, 0.25)'
            : isCard
            ? '0 0 24px rgba(139, 175, 85, 0.18)'
            : '0 2px 8px rgba(4, 12, 8, 0.3)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {/* Subtle botanical corner reticle ticks on card hover */}
        {isCard && (
          <motion.svg
            initial={{ opacity: 0, rotate: -18, scale: 0.8 }}
            animate={{ opacity: 0.85, rotate: 0, scale: 1 }}
            transition={{ duration: 0.24 }}
            viewBox="0 0 54 54"
            className="h-full w-full"
            fill="none"
          >
            <path d="M27 2v5M27 47v5M2 27h5M47 27h5" stroke="#E8CB88" strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
        )}
      </motion.div>

      {/* Elegant Botanical Leaf-Tip Pointer */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isPressed ? 0.82 : isPointer ? 1.08 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 -translate-x-[3px] -translate-y-[2px]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            filter: isPointer
              ? 'drop-shadow(0 0 7px rgba(232, 203, 136, 0.55)) drop-shadow(0 2px 4px rgba(4, 12, 8, 0.72))'
              : 'drop-shadow(0 2px 5px rgba(4, 12, 8, 0.78))',
          }}
        >
          <defs>
            <linearGradient id="nature-leaf-grad" x1="2" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isPointer ? '#F6E2A3' : '#E8CB88'} />
              <stop offset="48%" stopColor={isPointer ? '#9CC45E' : '#8BAF55'} />
              <stop offset="100%" stopColor="#176B45" />
            </linearGradient>
          </defs>
          {/* Sleek organic leaf pointer silhouette anchored at tip (2,2) */}
          <path
            d="M2.2 2.2C6.8 3.1 13.6 6.4 16.5 11.4C18.3 14.5 17.7 17.4 15.8 18.8C13.9 20.1 10.6 19.6 8.3 16.9C4.7 12.7 3.1 6.7 2.2 2.2Z"
            fill="url(#nature-leaf-grad)"
            fillOpacity="0.92"
            stroke="#07140D"
            strokeOpacity="0.65"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          {/* Delicate sunlit central leaf vein */}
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
