import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function isFinePointerEnabled() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Detailed tropical monstera/fern leaf cursor pointer with glowing emerald veins
 * and crisp sunlit golden tip anchored directly at the click point (2, 2).
 */
function MonsteraLeafPointer({ isPointer, isCard }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      style={{
        filter: isPointer
          ? 'drop-shadow(0 0 10px rgba(232, 203, 136, 0.78)) drop-shadow(0 0 6px rgba(102, 214, 118, 0.65)) drop-shadow(0 2px 5px rgba(3, 10, 6, 0.8))'
          : isCard
          ? 'drop-shadow(0 0 8px rgba(132, 216, 108, 0.62)) drop-shadow(0 2px 5px rgba(3, 10, 6, 0.8))'
          : 'drop-shadow(0 0 6px rgba(98, 198, 92, 0.5)) drop-shadow(0 2px 5px rgba(3, 10, 6, 0.82))',
      }}
    >
      <defs>
        <linearGradient id="monstera-blade" x1="2" y1="2" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isPointer ? '#f9eaab' : '#e8cb88'} />
          <stop offset="18%" stopColor={isPointer ? '#a8ea6e' : '#8fd15c'} />
          <stop offset="56%" stopColor="#1f7a49" />
          <stop offset="100%" stopColor="#0d3d25" />
        </linearGradient>
        <linearGradient id="monstera-vein" x1="2" y1="2" x2="25" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff4be" />
          <stop offset="45%" stopColor={isPointer ? '#c7ff99' : '#94e67a'} />
          <stop offset="100%" stopColor="#3aa362" />
        </linearGradient>
      </defs>

      {/* Fenestrated tropical monstera leaf silhouette pointing cleanly to tip (2,2) */}
      <path
        d="M2.2 2.2
           C6.8 3.2 12.2 4.8 16.4 8.2
           C14.2 9.2 13.0 10.6 12.8 11.7
           C15.2 11.4 18.0 11.2 20.6 12.6
           C22.2 13.5 23.4 15.0 24.1 16.5
           C21.6 16.6 19.8 17.5 19.1 18.6
           C21.5 19.0 23.6 19.8 25.0 21.6
           C26.2 23.4 25.6 26.0 23.8 27.1
           C21.4 28.5 17.8 28.0 15.4 26.1
           C15.6 23.8 14.9 22.0 13.8 21.0
           C13.5 23.1 12.6 24.8 11.2 25.6
           C8.8 23.6 7.4 20.8 7.0 18.2
           C8.5 17.4 9.7 16.0 9.9 14.8
           C8.0 15.0 6.2 14.8 4.8 13.8
           C3.2 10.2 2.4 6.2 2.2 2.2Z"
        fill="url(#monstera-blade)"
        stroke="#06170e"
        strokeOpacity="0.82"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />

      {/* Glowing central midrib vein */}
      <path
        d="M3.2 3.2C8.4 8.2 14.8 15.2 23.2 25.2"
        stroke="url(#monstera-vein)"
        strokeWidth={isPointer ? '1.35' : '1.15'}
        strokeLinecap="round"
      />

      {/* Delicate side emerald fern veins */}
      <path
        d="M9.6 9.8C12.8 8.8 15.8 8.8 18.6 10.2
           M12.6 13.4C15.8 12.6 19.4 13.2 22.2 15.0
           M15.8 17.2C18.8 17.0 21.8 18.0 23.8 20.2
           M10.4 11.6C9.2 14.4 8.8 17.4 9.8 20.6
           M14.2 16.2C12.8 19.0 12.6 22.0 13.8 24.4"
        stroke="url(#monstera-vein)"
        strokeOpacity={isPointer ? '0.88' : '0.68'}
        strokeWidth="0.72"
        strokeLinecap="round"
      />

      {/* Small curled stem tail at leaf base */}
      <path
        d="M23.4 26.8C25.2 28.6 26.6 29.8 27.6 30.2"
        stroke="#669e43"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Crisp sunlit golden tip spark */}
      <circle cx="2.6" cy="2.6" r={isPointer ? '2.1' : '1.6'} fill="#fff2b5" />
    </svg>
  );
}

export default function NatureCursor() {
  const [enabled, setEnabled] = useState(isFinePointerEnabled);
  const [hoverMode, setHoverMode] = useState('default');
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [motes, setMotes] = useState([]);
  const [ripples, setRipples] = useState([]);

  const visibleRef = useRef(false);
  const modeRef = useRef('default');
  const moteIdRef = useRef(1);
  const lastTrailRef = useRef(0);
  const lastXRef = useRef(0);
  const tiltTimerRef = useRef(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const rawMoveTilt = useMotionValue(0);

  const ringX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.4 });
  const moveTilt = useSpring(rawMoveTilt, { stiffness: 220, damping: 20, mass: 0.35 });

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

  // Lightweight mobile touch ripple feedback when mouse cursor is unavailable
  useEffect(() => {
    if (typeof window === 'undefined' || enabled) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const handleTouch = (e) => {
      const t = e.touches?.[0];
      if (!t) return;
      const id = moteIdRef.current++;
      setRipples((prev) => [...prev.slice(-3), { id, x: t.clientX, y: t.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    };

    window.addEventListener('touchstart', handleTouch, { passive: true });
    return () => window.removeEventListener('touchstart', handleTouch);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-enabled');
      return undefined;
    }

    document.body.classList.add('custom-cursor-enabled');

    const spawnMote = (x, y, burst = false) => {
      const count = burst ? 4 : 1;
      const created = Array.from({ length: count }, (_, idx) => {
        const id = moteIdRef.current++;
        const angle = burst
          ? (idx * Math.PI * 2) / count + Math.random() * 0.5
          : Math.random() * Math.PI * 2;
        const dist = burst ? 18 + Math.random() * 14 : 6 + Math.random() * 10;
        const isLeafDust = burst ? idx % 2 === 0 : Math.random() > 0.55;
        return {
          id,
          x: x + (burst ? 4 : 12),
          y: y + (burst ? 4 : 14),
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - (burst ? 6 : 8),
          leaf: isLeafDust,
          gold: !isLeafDust && Math.random() > 0.45,
        };
      });
      setMotes((prev) => [...prev.slice(-8), ...created]);
      const ids = new Set(created.map((m) => m.id));
      window.setTimeout(() => {
        setMotes((prev) => prev.filter((m) => !ids.has(m.id)));
      }, 640);
    };

    const handleMove = (e) => {
      const dx = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Rotate slightly while sweeping cursor left/right
      rawMoveTilt.set(Math.max(-18, Math.min(18, dx * 0.9)));
      if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
      tiltTimerRef.current = window.setTimeout(() => rawMoveTilt.set(0), 110);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      // Subtle throttled leaf-dust & golden pollen trail
      const now = performance.now();
      if (now - lastTrailRef.current > 95) {
        lastTrailRef.current = now;
        spawnMote(e.clientX, e.clientY, false);
      }
    };

    const handleOver = (e) => {
      const target = e.target;
      let next = 'default';
      if (target && typeof target.closest === 'function') {
        if (
          target.closest(
            'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]'
          )
        ) {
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
      if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY, rawMoveTilt]);

  // Mobile touch feedback ripples
  if (!enabled) {
    if (!ripples.length) return null;
    return (
      <div className="pointer-events-none fixed inset-0 z-[90] md:hidden" aria-hidden="true">
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ x: r.x, y: r.y, scale: 0.2, opacity: 0.85 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
            className="fixed top-0 left-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a8ea6e]/75"
            style={{ boxShadow: '0 0 14px rgba(132, 214, 96, 0.45)' }}
          />
        ))}
      </div>
    );
  }

  if (!isVisible) return null;

  const isPointer = hoverMode === 'pointer';
  const isCard = hoverMode === 'card';
  const ringSize = isCard ? 54 : isPointer ? 48 : 30;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Subtle leaf-dust & golden pollen trail */}
      {motes.map((mote) => (
        <motion.span
          key={mote.id}
          initial={{ x: mote.x, y: mote.y, opacity: 0.92, scale: 1, rotate: -20 }}
          animate={{
            x: mote.x + mote.dx,
            y: mote.y + mote.dy,
            opacity: 0,
            scale: 0.2,
            rotate: mote.leaf ? 65 : 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 ${
            mote.leaf ? 'h-2.5 w-1.5 rounded-[50%_0_50%_0]' : 'h-1.5 w-1.5 rounded-full'
          }`}
          style={{
            backgroundColor: mote.leaf ? '#7ec852' : mote.gold ? '#f3dc92' : '#c8f09c',
            boxShadow: mote.gold
              ? '0 0 8px rgba(232, 203, 136, 0.85)'
              : '0 0 7px rgba(124, 210, 92, 0.8)',
          }}
        />
      ))}

      {/* Golden hover halo ring over clickable elements / emerald moss ring over cards */}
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
            ? 'rgba(236, 206, 128, 0.92)'
            : isCard
            ? 'rgba(139, 198, 92, 0.72)'
            : 'rgba(139, 198, 98, 0.36)',
          backgroundColor: isPointer
            ? 'rgba(214, 168, 79, 0.14)'
            : isCard
            ? 'rgba(23, 107, 69, 0.14)'
            : 'rgba(0, 0, 0, 0)',
          boxShadow: isPointer
            ? '0 0 22px rgba(232, 203, 136, 0.45), inset 0 0 12px rgba(140, 218, 102, 0.22)'
            : isCard
            ? '0 0 18px rgba(122, 188, 86, 0.28)'
            : '0 0 8px rgba(96, 172, 86, 0.18)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border"
      >
        {isCard && (
          <svg viewBox="0 0 54 54" className="h-full w-full opacity-82" fill="none">
            <path
              d="M27 2v5M27 47v5M2 27h5M47 27h5"
              stroke="#e8cb88"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </motion.div>

      {/* Detailed tropical monstera/fern leaf pointer with live movement tilt + hover rotation */}
      <motion.div
        style={{ x: cursorX, y: cursorY, rotate: moveTilt, transformOrigin: '2px 2px' }}
        animate={{
          scale: isPressed ? 0.84 : isPointer ? 1.14 : 1,
        }}
        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 -translate-x-[2px] -translate-y-[2px]"
      >
        <motion.div
          animate={{ rotate: isPointer ? -12 : isCard ? -4 : 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '2px 2px' }}
        >
          <MonsteraLeafPointer isPointer={isPointer} isCard={isCard} />
        </motion.div>
      </motion.div>
    </div>
  );
}
