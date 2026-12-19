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
  const [motes, setMotes] = useState([]);

  const visibleRef = useRef(false);
  const modeRef = useRef('default');
  const moteIdRef = useRef(1);
  const lastTrailRef = useRef(0);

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

    const spawnMote = (x, y, burst = false) => {
      const count = burst ? 3 : 1;
      const created = Array.from({ length: count }, (_, idx) => {
        const id = moteIdRef.current++;
        const angle = burst ? (idx * Math.PI * 2) / count + Math.random() * 0.6 : Math.random() * Math.PI * 2;
        const dist = burst ? 16 + Math.random() * 14 : 6 + Math.random() * 8;
        return {
          id,
          x,
          y,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - (burst ? 6 : 10),
          leaf: burst && idx === 0,
        };
      });
      setMotes((prev) => [...prev.slice(-7), ...created]);
      const ids = new Set(created.map((m) => m.id));
      window.setTimeout(() => {
        setMotes((prev) => prev.filter((m) => !ids.has(m.id)));
      }, 620);
    };

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      // Lightweight throttled sparkle trail (max ~1 mote every 110ms)
      const now = performance.now();
      if (now - lastTrailRef.current > 110) {
        lastTrailRef.current = now;
        spawnMote(e.clientX, e.clientY, false);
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

    const handleDown = (e) => {
      setIsPressed(true);
      spawnMote(e.clientX, e.clientY, true);
    };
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
  const ringSize = isCard ? 52 : isPointer ? 44 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Lightweight sparkling pollen / tiny leaf trail */}
      {motes.map((mote) => (
        <motion.span
          key={mote.id}
          initial={{ x: mote.x, y: mote.y, opacity: 0.9, scale: 1 }}
          animate={{
            x: mote.x + mote.dx,
            y: mote.y + mote.dy,
            opacity: 0,
            scale: 0.2,
            rotate: mote.leaf ? 55 : 0,
          }}
          transition={{ duration: 0.58, ease: 'easeOut' }}
          className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 ${
            mote.leaf ? 'h-2.5 w-1.5 rounded-full' : 'h-1.5 w-1.5 rounded-full'
          }`}
          style={{
            backgroundColor: mote.leaf ? '#94cc5e' : '#dcf4aa',
            boxShadow: '0 0 8px rgba(139, 206, 92, 0.85)',
          }}
        />
      ))}

      {/* Subtle green glowing organic halo ring */}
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
            ? 'rgba(166, 224, 108, 0.85)'
            : isCard
            ? 'rgba(139, 175, 85, 0.72)'
            : 'rgba(139, 198, 98, 0.45)',
          backgroundColor: isPointer
            ? 'rgba(104, 186, 86, 0.14)'
            : isCard
            ? 'rgba(23, 107, 69, 0.14)'
            : 'rgba(0, 0, 0, 0)',
          boxShadow: isPointer
            ? '0 0 18px rgba(128, 210, 96, 0.38)'
            : isCard
            ? '0 0 18px rgba(122, 188, 86, 0.28)'
            : '0 0 10px rgba(96, 172, 86, 0.22)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border"
      >
        {isCard && (
          <svg viewBox="0 0 54 54" className="h-full w-full opacity-80" fill="none">
            <path d="M27 2v5M27 47v5M2 27h5M47 27h5" stroke="#c8ec96" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        )}
      </motion.div>

      {/* Leaf-inspired pointer tip */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isPressed ? 0.82 : isPointer ? 1.12 : 1, rotate: isPointer ? -6 : 0 }}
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
              ? 'drop-shadow(0 0 8px rgba(154, 224, 108, 0.72)) drop-shadow(0 2px 4px rgba(4, 12, 8, 0.72))'
              : 'drop-shadow(0 0 5px rgba(114, 192, 86, 0.45)) drop-shadow(0 2px 4px rgba(4, 12, 8, 0.75))',
          }}
        >
          <defs>
            <linearGradient id="nature-leaf-grad" x1="2" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isPointer ? '#e8f8b8' : '#d2ee9c'} />
              <stop offset="48%" stopColor={isPointer ? '#8ed45a' : '#78b852'} />
              <stop offset="100%" stopColor="#176B45" />
            </linearGradient>
          </defs>
          <path
            d="M2.2 2.2C6.8 3.1 13.6 6.4 16.5 11.4C18.3 14.5 17.7 17.4 15.8 18.8C13.9 20.1 10.6 19.6 8.3 16.9C4.7 12.7 3.1 6.7 2.2 2.2Z"
            fill="url(#nature-leaf-grad)"
            fillOpacity="0.94"
            stroke="#07140D"
            strokeOpacity="0.65"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M3.2 3.3C7.2 7.1 11.2 11.4 14.9 17.2"
            stroke="#f5fde0"
            strokeOpacity={isPointer ? '0.95' : '0.72'}
            strokeWidth="0.95"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
