import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const ASSETS = {
  monkeySitting: '/images/jungle/monkey-sitting.webp',
  parrotUp: '/images/jungle/parrot-wings-up.webp',
  birdPerched: '/images/jungle/bird-perched.webp',
  butterflyMorpho: '/images/jungle/butterfly-morpho.webp',
  butterflyGold: '/images/jungle/butterfly-gold.webp',
  dragonfly: '/images/jungle/dragonfly.webp',
};

const NATIVE_FACING = {
  parrot: 'right',
  birdPerched: 'right',
  dragonfly: 'right',
};

function flipScaleX(nativeDir, desiredDir) {
  return nativeDir === desiredDir ? 1 : -1;
}

function SafeAssetImg({ src, className = '', style, alt = '' }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      decoding="async"
      onError={() => setHidden(true)}
      className={className}
      style={style}
    />
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return reduced;
}

// 8 REAL physical rope & body actions (never disappears, never overlaps navbar!)
const PHYSICAL_ACTIONS = [
  { id: 'swing-wide', duration: 2200 },
  { id: 'climb-up-down', duration: 2400 },
  { id: 'jump-playful', duration: 1650 },
  { id: 'travel-left-right', duration: 2600 },
  { id: 'tarzan-drop', duration: 2250 },
  { id: 'look-around', duration: 1950 },
  { id: 'acrobat-bounce', duration: 1850 },
  { id: 'wave-dance', duration: 1900 },
];

/**
 * Braided natural hemp jungle rope segment with sprouting vine leaves.
 */
function BraidedRope({ className = '', leafTop = false }) {
  return (
    <svg
      viewBox="0 0 18 260"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="rope-base" x1="0" y1="0" x2="18" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f3721" />
          <stop offset="32%" stopColor="#946f43" />
          <stop offset="58%" stopColor="#b9905c" />
          <stop offset="100%" stopColor="#3c2917" />
        </linearGradient>
      </defs>
      <path d="M9 0V260" stroke="url(#rope-base)" strokeWidth="6.4" strokeLinecap="round" />
      {Array.from({ length: 28 }, (_, i) => {
        const y = i * 9 + 4;
        return (
          <path
            key={i}
            d={`M5.2 ${y}L12.8 ${y + 4.8}`}
            stroke="#2c1c0e"
            strokeOpacity="0.52"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M7.5 0V260" stroke="#e8c890" strokeOpacity="0.26" strokeWidth="1" />
      {leafTop && (
        <g>
          <path
            d="M9 94C3.5 88 0.5 81 3 76C8.5 78 11.5 85 9 94Z"
            fill="#5f9442"
            stroke="#0e2619"
            strokeWidth="0.6"
          />
          <path
            d="M9 132C14.5 126 17.5 119 15 114C9.5 116 6.5 123 9 132Z"
            fill="#7fa84f"
            stroke="#0e2619"
            strokeWidth="0.6"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * Interactive photorealistic monkey performing REAL physical activities on its
 * longer braided rope swing strictly BELOW the navbar and INSIDE viewport bounds.
 */
function InteractiveRopeMonkey({ reducedMotion, isActive }) {
  const [action, setAction] = useState(null);
  const [lastId, setLastId] = useState(null);
  const [sparkKey, setSparkKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const isActingRef = useRef(false);
  const timerRef = useRef(null);
  const monkeyBoxRef = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  // Subtle cursor look-tracking (zero React re-renders)
  const lookRaw = useMotionValue(0);
  const lookRotate = useSpring(lookRaw, { stiffness: 120, damping: 18, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion || !isActive || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const handleMove = (e) => {
      const box = monkeyBoxRef.current;
      if (!box || isActingRef.current) return;
      const rect = box.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      lookRaw.set(dx * 6 + dy * 1.5);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion, isActive, lookRaw]);

  const startAction = useCallback(
    (forcedId = null) => {
      if (isActingRef.current || !isActive || reducedMotion) return;
      const pool = PHYSICAL_ACTIONS.filter((a) => a.id !== lastId);
      const chosen = forcedId
        ? PHYSICAL_ACTIONS.find((a) => a.id === forcedId) || pool[0]
        : pool[Math.floor(Math.random() * pool.length)];

      isActingRef.current = true;
      setLastId(chosen.id);
      setAction(chosen);
      setSparkKey((k) => k + 1);

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setAction(null);
        isActingRef.current = false;
      }, chosen.duration);
    },
    [lastId, isActive, reducedMotion]
  );

  // Occasional autonomous idle physical activity (just like birds naturally flying & hopping)
  useEffect(() => {
    if (reducedMotion || !isActive) return undefined;
    let idleTimer;
    let cancelled = false;
    const schedule = () => {
      idleTimer = window.setTimeout(() => {
        if (!cancelled && !document.hidden && !isActingRef.current) {
          const idlePool = ['swing-wide', 'look-around', 'climb-up-down', 'jump-playful'];
          const pick = idlePool[Math.floor(Math.random() * idlePool.length)];
          startAction(pick);
        }
        if (!cancelled) schedule();
      }, 10000 + Math.random() * 5500);
    };
    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
    };
  }, [reducedMotion, isActive, startAction]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  // Safe horizontal slide range clamped strictly inside screen
  const travelLeft = isMobile ? -32 : -82;
  const travelRight = isMobile ? 8 : 20;

  // Rope pendulum assembly physical motion (rope + wooden bar move WITH the monkey!)
  const rigAnimate = () => {
    if (reducedMotion) return { rotate: 0, x: 0, y: 0 };
    switch (action?.id) {
      case 'swing-wide':
        return {
          rotate: [0, -22, 20, -15, 11, -5, 0],
          x: [0, -26, 20, -14, 10, -4, 0],
          y: [0, -6, -4, -3, 0, 0, 0],
          transition: { duration: 2.15, ease: 'easeInOut' },
        };
      case 'climb-up-down':
        return {
          rotate: [0, -5, 5, -4, 4, -2, 0],
          y: [0, -16, -28, -14, -22, 6, 0],
          transition: { duration: 2.35, ease: 'easeInOut' },
        };
      case 'travel-left-right':
        return {
          x: [0, travelLeft, travelLeft * 0.4, travelRight, 0],
          rotate: [0, -12, 8, 14, -4, 0],
          y: [0, 8, -4, 10, 0],
          transition: { duration: 2.55, ease: 'easeInOut' },
        };
      case 'tarzan-drop':
        return {
          y: [0, 32, 36, 12, -8, 0],
          rotate: [0, -14, 16, -8, 4, 0],
          x: [0, -18, 14, -6, 0],
          transition: { duration: 2.2, ease: [0.34, 0.08, 0.28, 1] },
        };
      case 'acrobat-bounce':
        return {
          y: [0, 20, -22, 16, -14, 6, 0],
          rotate: [0, -4, 5, -3, 2, 0],
          transition: { duration: 1.8, ease: 'easeInOut' },
        };
      case 'jump-playful':
        return {
          y: [0, 12, -10, 8, 0],
          rotate: [0, -4, 4, -2, 0],
          transition: { duration: 1.6, ease: 'easeInOut' },
        };
      case 'look-around':
        return {
          rotate: [0, -6, 6, -4, 0],
          x: [0, -10, 8, 0],
          transition: { duration: 1.9, ease: 'easeInOut' },
        };
      case 'wave-dance':
        return {
          rotate: [0, -11, 11, -9, 9, -4, 0],
          y: [0, -8, 2, -10, 2, 0],
          transition: { duration: 1.85, ease: 'easeInOut' },
        };
      default:
        return {
          rotate: [-3.2, 3.2, -3.2],
          x: [-4, 4, -4],
          y: [0, -2, 0],
          transition: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  // Monkey's own physical body jump, climb, turn, squash & stretch relative to the perch!
  const monkeyBodyAnimate = () => {
    if (reducedMotion) return { y: 0, scaleX: 1, scaleY: 1, rotate: 0 };
    switch (action?.id) {
      case 'jump-playful':
        // Crouch -> HIGH physical jump off the wooden bar -> airborne tilt -> soft landing squash!
        return {
          y: [0, 8, -46, -54, -22, 6, -14, 2, 0],
          scaleY: [1, 0.82, 1.15, 1.08, 0.96, 0.85, 1.08, 0.96, 1],
          scaleX: [1, 1.12, 0.9, 0.94, 1.02, 1.12, 0.94, 1.03, 1],
          rotate: [0, -5, -14, 12, 0, -3, 6, 0, 0],
          transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
        };
      case 'climb-up-down':
        // Shimmying hand-over-hand climb UP the rope, look out, then slide playfully back down!
        return {
          y: [0, -14, -30, -42, -34, -18, 0],
          scaleX: [1, 0.95, 1.04, 0.96, -1, 1.04, 1],
          scaleY: [1, 1.08, 0.96, 1.08, 1.02, 0.95, 1],
          rotate: [0, -8, 8, -10, 6, -4, 0],
          transition: { duration: 2.35, ease: 'easeInOut' },
        };
      case 'look-around':
        // Physically flips/turns left -> pauses -> right -> dips curiously -> returns!
        return {
          scaleX: [1, 1, 0.15, -1, -1, 0.15, 1],
          y: [0, -6, -8, -4, -10, -4, 0],
          rotate: [0, -12, 0, 14, 8, 0, 0],
          transition: { duration: 1.9, ease: 'easeInOut' },
        };
      case 'wave-dance':
        // Playful rocking bounce dance with lively body lean & hand-wave vibe
        return {
          y: [0, -12, 2, -16, 2, -10, 0],
          rotate: [0, -14, 14, -12, 12, -6, 0],
          scaleY: [1, 1.08, 0.94, 1.1, 0.92, 1.05, 1],
          transition: { duration: 1.85, ease: 'easeInOut' },
        };
      case 'acrobat-bounce':
        return {
          y: [0, 8, -28, 6, -18, 4, 0],
          scaleY: [1, 0.86, 1.14, 0.88, 1.1, 0.92, 1],
          scaleX: [1, 1.1, 0.9, 1.08, 0.92, 1.04, 1],
          rotate: [0, 6, -10, 8, -6, 2, 0],
          transition: { duration: 1.8, ease: 'easeInOut' },
        };
      case 'tarzan-drop':
        return {
          y: [0, 6, -14, -6, 0],
          rotate: [0, -12, 14, -6, 0],
          scaleY: [1, 1.08, 0.94, 1.04, 1],
          transition: { duration: 2.15, ease: 'easeInOut' },
        };
      case 'swing-wide':
        return {
          rotate: [0, -10, 12, -8, 6, 0],
          y: [0, -6, -4, -2, 0],
          scaleY: [1, 1.04, 0.97, 1.03, 1],
          transition: { duration: 2.1, ease: 'easeInOut' },
        };
      case 'travel-left-right':
        return {
          scaleX: [1, 1, -1, -1, 1],
          y: [0, -10, -4, -12, 0],
          rotate: [0, -10, 10, 8, 0],
          transition: { duration: 2.5, ease: 'easeInOut' },
        };
      default:
        return {
          scaleY: [1, 1.025, 0.985, 1],
          y: [0, -2, 0],
          rotate: [0, -2, 2, 0],
          transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  return (
    <div
      ref={monkeyBoxRef}
      className="pointer-events-none absolute top-0 right-[3%] z-20 flex flex-col items-center sm:right-[5%] lg:right-[6.5%] xl:right-[9%]"
      style={{ transformOrigin: 'top center' }}
    >
      <motion.div
        animate={rigAnimate()}
        style={{ transformOrigin: 'top center' }}
        className="relative flex flex-col items-center will-change-transform"
      >
        {/* Longer braided jungle ropes dropping cleanly past navbar */}
        <div className="relative h-[222px] w-[74px] sm:h-[260px] sm:w-[96px] lg:h-[296px] lg:w-[114px]">
          <BraidedRope
            leafTop
            className="absolute top-0 left-[6%] h-[calc(100%-10px)] w-[11px] drop-shadow-[2px_4px_6px_rgba(3,10,6,0.8)] sm:w-[13px]"
          />
          <BraidedRope
            className="absolute top-0 right-[12%] h-[calc(100%-10px)] w-[9px] opacity-92 drop-shadow-[2px_4px_6px_rgba(3,10,6,0.8)] sm:w-[11px]"
          />

          {/* Natural sprouting vine leaves along visible rope length */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[106px] left-[2%] h-3 w-4 -rotate-[26deg] rounded-full bg-gradient-to-br from-[#8baf55] to-[#245c34] shadow-sm sm:top-[120px] lg:top-[132px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[118px] right-[8%] h-2.5 w-3.5 rotate-[28deg] rounded-full bg-gradient-to-br from-[#a3c965] to-[#2e683b] shadow-sm sm:top-[132px] lg:top-[146px]"
          />

          {/* Interactive Monkey Hitbox — physically jumps, climbs, flips, swings! */}
          <motion.button
            type="button"
            onClick={() => startAction()}
            onMouseEnter={() => startAction()}
            aria-label="Play with the swinging jungle monkey"
            title="Hover or tap me!"
            data-cursor="pointer"
            style={{ rotate: lookRotate, pointerEvents: isActive ? 'auto' : 'none' }}
            whileTap={{ scale: 0.94 }}
            className="group absolute bottom-[2px] left-1/2 w-[74px] -translate-x-1/2 cursor-pointer focus:outline-none sm:w-[96px] lg:w-[114px]"
          >
            {/* Subtle tiny emerald-gold leaf sparks on physical action */}
            {sparkKey > 0 && (
              <span key={`sp-${sparkKey}`} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
                {[
                  { x: '10%', y: '18%', dx: -16, dy: -16 },
                  { x: '84%', y: '22%', dx: 18, dy: -16 },
                  { x: '6%', y: '72%', dx: -16, dy: 8 },
                  { x: '88%', y: '68%', dx: 16, dy: 8 },
                ].map((s, idx) => (
                  <span
                    key={idx}
                    className="hero-sparkle absolute h-2 w-2 rounded-[50%_0_50%_0] bg-[#a4e46c]"
                    style={{
                      left: s.x,
                      top: s.y,
                      '--sx': `${s.dx}px`,
                      '--sy': `${s.dy}px`,
                      boxShadow: '0 0 8px rgba(139, 212, 92, 0.9)',
                    }}
                  />
                ))}
              </span>
            )}

            {/* Articulated Monkey Sprite — visibly jumps OFF the bar, climbs UP, flips around! */}
            <motion.div
              animate={monkeyBodyAnimate()}
              style={{ transformOrigin: '50% 82%' }}
              className="relative z-10 w-full will-change-transform"
            >
              <SafeAssetImg
                src={ASSETS.monkeySitting}
                className="h-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(3,10,6,0.82)] transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_14px_24px_rgba(124,206,84,0.42)]"
              />
            </motion.div>

            {/* Rustic mossy wooden trapeze perch bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] bottom-[9%] left-[2%] z-20 h-[7px] rounded-full border border-[#2c1c0f] shadow-[0_6px_12px_rgba(2,8,4,0.88)] sm:h-[9px]"
              style={{
                background: 'linear-gradient(180deg, #8b6940 0%, #5b4027 52%, #342314 100%)',
              }}
            >
              <span className="absolute -top-[3px] left-[3%] h-[13px] w-[7px] rounded-sm bg-[#b08955] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              <span className="absolute -top-[3px] right-[4%] h-[13px] w-[7px] rounded-sm bg-[#a17a49] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              <span className="absolute -top-2 left-[1%] h-2.5 w-3.5 -rotate-12 rounded-full bg-[#5c8d3f]/90" />
              <span className="absolute -top-1.5 right-[2%] h-2 w-3 rotate-12 rounded-full bg-[#7aa64e]/85" />
            </div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Single photorealistic parrot gliding naturally between canopy branches.
 */
function FlyingParrot({ flight }) {
  const [gliding, setGliding] = useState(false);

  useEffect(() => {
    let timer;
    let cancelled = false;
    const cycle = () => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setGliding(true);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setGliding(false);
          cycle();
        }, 780 + Math.random() * 520);
      }, 2000 + Math.random() * 1100);
    };
    cycle();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const dir = flight.direction;
  const startX = dir === 'right' ? '-14vw' : '114vw';
  const endX = dir === 'right' ? '114vw' : '-14vw';
  const flip = flipScaleX(NATIVE_FACING.parrot, dir);

  return (
    <motion.div
      initial={{ x: startX, y: `${flight.yStart}vh`, opacity: 0 }}
      animate={{
        x: endX,
        y: [
          `${flight.yStart}vh`,
          `${flight.yStart - flight.arc}vh`,
          `${flight.yStart + flight.arc * 0.45}vh`,
          `${flight.yEnd}vh`,
        ],
        opacity: [0, 0.94, 0.94, 0],
      }}
      transition={{
        x: { duration: flight.duration, delay: flight.delay, ease: 'linear' },
        y: { duration: flight.duration, delay: flight.delay, ease: 'easeInOut' },
        opacity: { duration: flight.duration, delay: flight.delay, times: [0, 0.08, 0.9, 1] },
      }}
      style={{ width: `${flight.size}px` }}
      className="absolute top-0 left-0 will-change-transform"
    >
      <motion.div
        animate={
          gliding
            ? { scaleY: 0.92, y: 2, rotateZ: -3 }
            : { scaleY: [1, 0.56, 1.05, 0.62, 1], y: [0, 4, -2, 3, 0], rotateZ: [-5, -1, -6, -2, -5] }
        }
        transition={
          gliding
            ? { duration: 0.4, ease: 'easeOut' }
            : { duration: flight.flapCycleSec, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ transformOrigin: '52% 62%' }}
      >
        <SafeAssetImg
          src={ASSETS.parrotUp}
          className="h-auto w-full object-contain drop-shadow-[0_8px_12px_rgba(4,12,8,0.45)]"
          style={{ transform: `scaleX(${flip})` }}
        />
      </motion.div>
    </motion.div>
  );
}

function ParrotFlocks({ reducedMotion }) {
  const [flights, setFlights] = useState([]);
  const idRef = useRef(1);

  const spawnGroup = useCallback(() => {
    const dir = Math.random() > 0.45 ? 'right' : 'left';
    const isPair = Math.random() > 0.35;
    const baseY = 11 + Math.random() * 15;
    const baseDuration = 7.8 + Math.random() * 3.8;
    const baseSize = 68 + Math.random() * 24;
    const group = [];

    group.push({
      id: idRef.current++,
      direction: dir,
      yStart: baseY,
      yEnd: Math.max(8, baseY + (Math.random() * 8 - 4)),
      arc: 2.5 + Math.random() * 2.4,
      duration: baseDuration,
      delay: 0,
      size: baseSize,
      flapCycleSec: 0.52 + Math.random() * 0.16,
    });

    if (isPair) {
      group.push({
        id: idRef.current++,
        direction: dir,
        yStart: baseY + 3.6,
        yEnd: Math.max(10, baseY + 4 + (Math.random() * 4.5 - 2.2)),
        arc: 2.2 + Math.random() * 2,
        duration: baseDuration + 0.55,
        delay: 0.65,
        size: baseSize * 0.82,
        flapCycleSec: 0.58 + Math.random() * 0.14,
      });
    }

    setFlights((prev) => [...prev.slice(-3), ...group]);
    const ids = new Set(group.map((g) => g.id));
    window.setTimeout(() => {
      setFlights((prev) => prev.filter((item) => !ids.has(item.id)));
    }, (baseDuration + 2.2) * 1000);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const firstTimer = window.setTimeout(() => {
      if (!document.hidden) spawnGroup();
    }, 2000);

    let loopTimer;
    let cancelled = false;
    const scheduleNext = () => {
      loopTimer = window.setTimeout(() => {
        if (!cancelled && !document.hidden) spawnGroup();
        if (!cancelled) scheduleNext();
      }, 11500 + Math.random() * 7500);
    };
    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(firstTimer);
      window.clearTimeout(loopTimer);
    };
  }, [reducedMotion, spawnGroup]);

  if (reducedMotion) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {flights.map((flight) => (
        <FlyingParrot key={flight.id} flight={flight} />
      ))}
    </div>
  );
}

/**
 * Perched tropical bird on side foliage with idle tilts, hops & occasional flight departures.
 */
function PerchedTropicalBird({ side, topClass, desktopOnly = false, reducedMotion }) {
  const [state, setState] = useState('perched');
  const [flightKey, setFlightKey] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    let timer;
    let t1;
    let t2;
    let cancelled = false;

    const scheduleFlight = () => {
      timer = window.setTimeout(() => {
        if (cancelled || document.hidden) {
          scheduleFlight();
          return;
        }
        setState('departing');
        setFlightKey((k) => k + 1);
        t1 = window.setTimeout(() => {
          if (!cancelled) setState('away');
        }, 2500);
        t2 = window.setTimeout(() => {
          if (!cancelled) setState('perched');
          if (!cancelled) scheduleFlight();
        }, 7000);
      }, 13500 + Math.random() * 9500);
    };

    scheduleFlight();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion]);

  const faceDir = side === 'left' ? 'right' : 'left';
  const anchorClass =
    side === 'left' ? 'left-[2.2%] sm:left-[3.6%]' : 'right-[2.2%] sm:right-[3.6%]';

  return (
    <div
      className={`absolute ${topClass} ${anchorClass} ${
        desktopOnly ? 'hidden md:block' : 'hidden sm:block'
      }`}
    >
      {state === 'perched' && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={
            reducedMotion
              ? { opacity: 0.92, y: 0 }
              : {
                  opacity: 0.94,
                  y: [0, 0, -6, 0, -2, 0],
                  x: [0, 0, faceDir === 'right' ? 5 : -5, 0, 0, 0],
                  rotate: faceDir === 'right' ? [0, 3, -5, 0, 3, 0] : [0, -3, 5, 0, -3, 0],
                }
          }
          transition={{
            opacity: { duration: 0.6 },
            y: { duration: 6.2, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            x: { duration: 6.2, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            rotate: { duration: 6.6, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-10 lg:w-12"
        >
          <SafeAssetImg
            src={ASSETS.birdPerched}
            className="h-auto w-full object-contain drop-shadow-[0_8px_12px_rgba(4,12,8,0.55)]"
            style={{ transform: `scaleX(${flipScaleX(NATIVE_FACING.birdPerched, faceDir)})` }}
          />
        </motion.div>
      )}

      {state === 'departing' && (
        <motion.div
          key={flightKey}
          initial={{ x: 0, y: 0, opacity: 0.92, scale: 0.96, rotate: 0 }}
          animate={{
            x: side === 'left' ? ['0vw', '14vw', '28vw'] : ['0vw', '-14vw', '-28vw'],
            y: ['0vh', '-12vh', '-28vh'],
            rotate: side === 'left' ? [0, -14, -20] : [0, 14, 20],
            opacity: [0.92, 0.92, 0],
            scale: [0.96, 1.02, 0.7],
          }}
          transition={{ duration: 2.4, ease: [0.32, 0.08, 0.3, 1] }}
          className="w-10 lg:w-12"
        >
          <motion.div
            animate={{ scaleY: [1, 0.7, 1], y: [0, 3, -2] }}
            transition={{ duration: 0.22, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SafeAssetImg
              src={ASSETS.birdPerched}
              className="h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(4,12,8,0.5)]"
              style={{ transform: `scaleX(${flipScaleX(NATIVE_FACING.birdPerched, faceDir)})` }}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/**
 * Drifting butterfly fluttering naturally around leaves & foliage.
 */
function DriftingButterfly({
  src,
  sizeClass,
  positionClass,
  pathX,
  pathY,
  duration,
  delay,
  desktopOnly = false,
  reducedMotion,
}) {
  return (
    <motion.div
      className={`absolute ${positionClass} ${desktopOnly ? 'hidden md:block' : ''}`}
      initial={{ opacity: 0.85 }}
      animate={
        reducedMotion
          ? { opacity: 0.82 }
          : {
              x: pathX,
              y: pathY,
              rotate: [-9, 7, -5, 11, -9],
              opacity: [0.85, 0.96, 0.9, 0.96, 0.85],
            }
      }
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { scaleX: [1, 0.4, 0.96, 0.48, 1, 0.95, 0.95] }}
        transition={{ duration: 1.85, repeat: Infinity, ease: 'easeInOut' }}
        className={sizeClass}
      >
        <SafeAssetImg
          src={src}
          className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(4,12,8,0.48)]"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Iridescent hovering dragonfly darting gracefully near lower-right foliage.
 */
function HoverDragonfly({ reducedMotion }) {
  return (
    <motion.div
      className="absolute right-[8%] bottom-[17%] hidden sm:block"
      animate={
        reducedMotion
          ? { opacity: 0.8 }
          : {
              x: [0, 0, -52, -52, -14, -14, 18, 0],
              y: [0, 0, -30, -30, -6, -6, -36, 0],
              rotate: [-6, -6, -18, -12, 8, 8, -10, -6],
              opacity: [0.78, 0.88, 0.92, 0.86, 0.92, 0.84, 0.88, 0.78],
            }
      }
      transition={{
        duration: 12,
        repeat: Infinity,
        times: [0, 0.16, 0.25, 0.46, 0.54, 0.72, 0.82, 1],
        ease: 'easeInOut',
      }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -1.5, 0.8, 0] }}
        transition={{ duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}
        className="w-10 lg:w-12"
      >
        <SafeAssetImg
          src={ASSETS.dragonfly}
          className="h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(4,12,8,0.52)]"
          style={{ transform: `scaleX(${flipScaleX(NATIVE_FACING.dragonfly, 'left')})` }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function JungleWildlife() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const [monkeyActive, setMonkeyActive] = useState(true);

  const monkeyOpacity = useTransform(scrollYProgress, [0, 0.14, 0.28], [1, 0.88, 0]);
  const canopyWildlifeOpacity = useTransform(scrollYProgress, [0, 0.22, 0.45], [1, 0.72, 0.24]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const shouldBeActive = v < 0.24;
      setMonkeyActive((prev) => (prev === shouldBeActive ? prev : shouldBeActive));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Interactive Hanging Rope Monkey — REAL physical actions below navbar */}
      <motion.div
        style={{ opacity: monkeyOpacity }}
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
      >
        <InteractiveRopeMonkey reducedMotion={reducedMotion} isActive={monkeyActive} />
      </motion.div>

      {/* ALL Preserved Ambient Jungle Wildlife */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
        aria-hidden="true"
      >
        <motion.div style={{ opacity: canopyWildlifeOpacity }} className="absolute inset-0">
          <ParrotFlocks reducedMotion={reducedMotion} />
        </motion.div>

        <PerchedTropicalBird side="left" topClass="top-[62%]" reducedMotion={reducedMotion} />
        <PerchedTropicalBird
          side="right"
          topClass="top-[54%]"
          desktopOnly
          reducedMotion={reducedMotion}
        />

        <DriftingButterfly
          src={ASSETS.butterflyMorpho}
          sizeClass="w-8 sm:w-10 lg:w-11"
          positionClass="left-[4%] bottom-[24%] sm:left-[7%] sm:bottom-[26%]"
          pathX={[0, 30, 12, 42, 18, 0]}
          pathY={[0, -36, -54, -22, 14, 0]}
          duration={14.5}
          delay={0}
          reducedMotion={reducedMotion}
        />
        <DriftingButterfly
          src={ASSETS.butterflyGold}
          sizeClass="w-7 sm:w-9 lg:w-10"
          positionClass="right-[5%] bottom-[34%] sm:right-[8%] sm:bottom-[30%]"
          pathX={[0, -30, -46, -18, -36, 0]}
          pathY={[0, -24, 12, -42, -16, 0]}
          duration={17.5}
          delay={2.5}
          reducedMotion={reducedMotion}
        />
        <DriftingButterfly
          src={ASSETS.butterflyMorpho}
          sizeClass="w-7 lg:w-8"
          positionClass="left-[11%] top-[34%]"
          pathX={[0, 22, 4, -18, 12, 0]}
          pathY={[0, 22, -18, -32, 10, 0]}
          duration={20.5}
          delay={5}
          desktopOnly
          reducedMotion={reducedMotion}
        />

        <HoverDragonfly reducedMotion={reducedMotion} />
      </div>
    </>
  );
}
