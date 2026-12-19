import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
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

const REACTIONS = [
  { id: 'swing', label: 'Wheee!', emoji: '🌿', duration: 1550 },
  { id: 'wave', label: 'Hi there!', emoji: '👋', duration: 1400 },
  { id: 'peek', label: 'Ooh ooh!', emoji: '👀', duration: 1250 },
  { id: 'bounce', label: 'Hehe!', emoji: '✨', duration: 1200 },
  { id: 'spin', label: 'Boo!', emoji: '🍃', duration: 1300 },
  { id: 'tilt', label: 'Curious!', emoji: '🐒', duration: 1250 },
];

/**
 * Braided natural hemp jungle rope segment with subtle sprouting vine leaves.
 */
function BraidedRope({ className = '', leafTop = false }) {
  return (
    <svg
      viewBox="0 0 18 200"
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
      <path d="M9 0V200" stroke="url(#rope-base)" strokeWidth="6.4" strokeLinecap="round" />
      {Array.from({ length: 22 }, (_, i) => {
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
      <path d="M7.5 0V200" stroke="#e8c890" strokeOpacity="0.26" strokeWidth="1" />
      {leafTop && (
        <g>
          <path
            d="M9 84C3.5 78 0.5 71 3 66C8.5 68 11.5 75 9 84Z"
            fill="#5f9442"
            stroke="#0e2619"
            strokeWidth="0.6"
          />
          <path
            d="M9 116C14.5 110 17.5 103 15 98C9.5 100 6.5 107 9 116Z"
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
 * Interactive photorealistic capuchin monkey hanging cleanly BELOW the navbar
 * on a longer two-rope braided jungle swing perch. Supports hover, click, tap,
 * cursor look-tracking, 6 playful reactions, and spam cooldown protection.
 */
function InteractiveRopeMonkey({ reducedMotion, isActive }) {
  const [reaction, setReaction] = useState(null);
  const [lastId, setLastId] = useState(null);
  const [sparkleKey, setSparkleKey] = useState(0);
  const isReactingRef = useRef(false);
  const timerRef = useRef(null);
  const monkeyBoxRef = useRef(null);

  // Subtle cursor look-tracking (zero React re-renders)
  const lookRaw = useMotionValue(0);
  const lookRotate = useSpring(lookRaw, { stiffness: 120, damping: 18, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion || !isActive || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const handleMove = (e) => {
      const box = monkeyBoxRef.current;
      if (!box || isReactingRef.current) return;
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

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const triggerReaction = useCallback(() => {
    if (isReactingRef.current || !isActive) return;
    const pool = REACTIONS.filter((r) => r.id !== lastId);
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    isReactingRef.current = true;
    setLastId(chosen.id);
    setReaction(chosen);
    setSparkleKey((k) => k + 1);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setReaction(null);
      isReactingRef.current = false;
    }, chosen.duration);
  }, [lastId, isActive]);

  const swingAnimate = () => {
    if (reducedMotion) return { rotate: 0 };
    switch (reaction?.id) {
      case 'swing':
        return {
          rotate: [0, -17, 15, -11, 7, -3.5, 0],
          transition: { duration: 1.5, ease: 'easeInOut' },
        };
      case 'bounce':
        return {
          y: [0, -15, 4, -8, 2, 0],
          rotate: [0, -5, 4, -2, 0],
          transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
        };
      case 'peek':
        return {
          rotate: [0, -10, -12, -7, 0],
          x: [0, -6, -6, -3, 0],
          transition: { duration: 1.2, ease: 'easeInOut' },
        };
      case 'wave':
        return {
          rotate: [0, 6, -5, 5, -3, 0],
          y: [0, -4, 0, -3, 0],
          transition: { duration: 1.3, ease: 'easeInOut' },
        };
      case 'spin':
        return {
          rotate: [0, -7, 7, 0],
          transition: { duration: 1.2, ease: 'easeInOut' },
        };
      case 'tilt':
        return {
          rotate: [0, 9, -8, 5, 0],
          transition: { duration: 1.2, ease: 'easeInOut' },
        };
      default:
        return {
          rotate: [-2.8, 2.8, -2.8],
          transition: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  const bodyAnimate = () => {
    if (reducedMotion) return { scaleY: 1, scaleX: 1 };
    switch (reaction?.id) {
      case 'wave':
        return {
          scaleY: [1, 1.05, 0.96, 1.04, 1],
          rotate: [0, -8, 9, -6, 0],
          transition: { duration: 1.2, ease: 'easeInOut' },
        };
      case 'peek':
        return {
          scale: [1, 1.08, 1.08, 1],
          rotate: [0, -10, -10, 0],
          transition: { duration: 1.15, ease: 'easeInOut' },
        };
      case 'bounce':
        return {
          scaleY: [1, 0.88, 1.1, 0.95, 1],
          scaleX: [1, 1.08, 0.94, 1.03, 1],
          transition: { duration: 1.0, ease: 'easeInOut' },
        };
      case 'spin':
        return {
          scaleX: [1, 0.14, -1, 0.14, 1],
          transition: { duration: 1.05, ease: 'easeInOut' },
        };
      case 'tilt':
        return {
          rotate: [0, 14, -12, 8, 0],
          y: [0, -3, 0, -2, 0],
          transition: { duration: 1.15, ease: 'easeInOut' },
        };
      case 'swing':
        return {
          rotate: [0, -6, 6, -4, 0],
          scaleY: [1, 1.03, 0.98, 1.02, 1],
          transition: { duration: 1.4, ease: 'easeInOut' },
        };
      default:
        return {
          scaleY: [1, 1.02, 0.99, 1],
          y: [0, -1.5, 0],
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
        animate={swingAnimate()}
        style={{ transformOrigin: 'top center' }}
        className="relative flex flex-col items-center will-change-transform"
      >
        {/* Longer braided jungle ropes dropping cleanly past the navbar (head starts ~126px mobile, ~142px sm, ~160px lg!) */}
        <div className="relative h-[208px] w-[74px] sm:h-[248px] sm:w-[96px] lg:h-[286px] lg:w-[114px]">
          <BraidedRope
            leafTop
            className="absolute top-0 left-[6%] h-[calc(100%-10px)] w-[11px] drop-shadow-[2px_4px_6px_rgba(3,10,6,0.78)] sm:w-[13px]"
          />
          <BraidedRope
            className="absolute top-0 right-[12%] h-[calc(100%-10px)] w-[9px] opacity-92 drop-shadow-[2px_4px_6px_rgba(3,10,6,0.78)] sm:w-[11px]"
          />

          {/* Natural sprouting vine leaves visibly clinging on the rope below navbar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[102px] left-[2%] h-3 w-4 -rotate-[26deg] rounded-full bg-gradient-to-br from-[#8baf55] to-[#245c34] shadow-sm sm:top-[116px] lg:top-[128px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[112px] right-[8%] h-2.5 w-3.5 rotate-[28deg] rounded-full bg-gradient-to-br from-[#a3c965] to-[#2e683b] shadow-sm sm:top-[126px] lg:top-[138px]"
          />

          {/* Interactive Monkey Hitbox */}
          <motion.button
            type="button"
            onClick={triggerReaction}
            onMouseEnter={triggerReaction}
            aria-label="Play with the hanging jungle monkey"
            title="Hover or tap me!"
            data-cursor="pointer"
            style={{ rotate: lookRotate, pointerEvents: isActive ? 'auto' : 'none' }}
            whileTap={{ scale: 0.94 }}
            className="group absolute bottom-[2px] left-1/2 w-[74px] -translate-x-1/2 cursor-pointer focus:outline-none sm:w-[96px] lg:w-[114px]"
          >
            {/* Playful greeting bubble */}
            <AnimatePresence>
              {reaction && (
                <motion.div
                  key={sparkleKey}
                  initial={{ opacity: 0, y: 8, scale: 0.8 }}
                  animate={{ opacity: 1, y: -4, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.85 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -top-7 right-0 z-30 flex items-center gap-1 whitespace-nowrap rounded-full border border-[#8baf55]/60 bg-[#0a1d13]/94 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#e9f5d2] shadow-[0_6px_16px_rgba(2,9,5,0.82)] sm:-top-8 sm:text-[11px]"
                >
                  <span>{reaction.emoji}</span>
                  <span>{reaction.label}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sparkle dots on interaction */}
            {sparkleKey > 0 && (
              <span key={`sp-${sparkleKey}`} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
                {[
                  { x: '12%', y: '18%', dx: -16, dy: -14 },
                  { x: '78%', y: '20%', dx: 16, dy: -16 },
                  { x: '8%', y: '62%', dx: -18, dy: 6 },
                  { x: '86%', y: '56%', dx: 18, dy: 4 },
                ].map((s, idx) => (
                  <span
                    key={idx}
                    className="hero-sparkle absolute h-2 w-2 rounded-full bg-[#b9e67a]"
                    style={{
                      left: s.x,
                      top: s.y,
                      '--sx': `${s.dx}px`,
                      '--sy': `${s.dy}px`,
                      boxShadow: '0 0 8px rgba(139,175,85,0.9)',
                    }}
                  />
                ))}
              </span>
            )}

            {/* Photorealistic Capuchin Monkey */}
            <motion.div
              animate={bodyAnimate()}
              style={{ transformOrigin: '50% 80%' }}
              className="relative z-10 w-full"
            >
              <SafeAssetImg
                src={ASSETS.monkeySitting}
                className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(3,10,6,0.8)] transition-all duration-300 group-hover:brightness-110 group-hover:drop-shadow-[0_12px_22px_rgba(110,168,72,0.35)]"
              />
            </motion.div>

            {/* Rustic mossy wooden trapeze perch bar beneath paws & feet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] bottom-[9%] left-[2%] z-20 h-[7px] rounded-full border border-[#2c1c0f] shadow-[0_6px_12px_rgba(2,8,4,0.85)] sm:h-[9px]"
              style={{
                background: 'linear-gradient(180deg, #8b6940 0%, #5b4027 52%, #342314 100%)',
              }}
            >
              <span className="absolute -top-[3px] left-[3%] h-[13px] w-[7px] rounded-sm bg-[#b08955] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              <span className="absolute -top-[3px] right-[4%] h-[13px] w-[7px] rounded-sm bg-[#a17a49] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              <span className="absolute -top-2 left-[1%] h-2.5 w-3.5 -rotate-12 rounded-full bg-[#5c8d3f]/90" />
              <span className="absolute -top-1.5 right-[2%] h-2 w-3 rotate-12 rounded-full bg-[#7aa64e]/85" />
            </div>

            {!reaction && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[8.5px] tracking-[0.18em] text-[#b9e67a]/85 uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block"
              >
                Play with me
              </span>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Single photorealistic parrot gliding gently between canopy branches.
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
        }, 800 + Math.random() * 450);
      }, 2200 + Math.random() * 900);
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
          `${flight.yStart + flight.arc * 0.4}vh`,
          `${flight.yEnd}vh`,
        ],
        opacity: [0, 0.94, 0.94, 0],
      }}
      transition={{
        x: { duration: flight.duration, delay: flight.delay, ease: 'linear' },
        y: { duration: flight.duration, delay: flight.delay, ease: 'easeInOut' },
        opacity: {
          duration: flight.duration,
          delay: flight.delay,
          times: [0, 0.08, 0.9, 1],
        },
      }}
      style={{ width: `${flight.size}px` }}
      className="absolute top-0 left-0 will-change-transform"
    >
      <motion.div
        animate={
          gliding
            ? { scaleY: 0.92, y: 2, rotateZ: -3 }
            : { scaleY: [1, 0.58, 1.04, 0.64, 1], y: [0, 4, -2, 3, 0], rotateZ: [-5, -1, -6, -2, -5] }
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
    const isPair = Math.random() > 0.4;
    const baseY = 12 + Math.random() * 14;
    const baseDuration = 8.4 + Math.random() * 3.2;
    const baseSize = 68 + Math.random() * 22;
    const group = [];

    const firstId = idRef.current++;
    group.push({
      id: firstId,
      direction: dir,
      yStart: baseY,
      yEnd: Math.max(8, baseY + (Math.random() * 7 - 3.5)),
      arc: 2.6 + Math.random() * 2.2,
      duration: baseDuration,
      delay: 0,
      size: baseSize,
      flapCycleSec: 0.54 + Math.random() * 0.14,
    });

    if (isPair) {
      const secondId = idRef.current++;
      group.push({
        id: secondId,
        direction: dir,
        yStart: baseY + 3.4,
        yEnd: Math.max(10, baseY + 3.8 + (Math.random() * 4 - 2)),
        arc: 2.2 + Math.random() * 1.8,
        duration: baseDuration + 0.5,
        delay: 0.6,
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
    }, 2200);

    let loopTimer;
    let cancelled = false;
    const scheduleNext = () => {
      loopTimer = window.setTimeout(() => {
        if (!cancelled && !document.hidden) spawnGroup();
        if (!cancelled) scheduleNext();
      }, 12500 + Math.random() * 7000);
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
 * Preserved perched tropical bird on side foliage with idle tilts, hops & occasional flight departures.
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
      const wait = 14500 + Math.random() * 9500;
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
      }, wait);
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
                  y: [0, 0, -5, 0, -2, 0],
                  x: [0, 0, faceDir === 'right' ? 4 : -4, 0, 0, 0],
                  rotate:
                    faceDir === 'right' ? [0, 2.5, -4, 0, 3, 0] : [0, -2.5, 4, 0, -3, 0],
                }
          }
          transition={{
            opacity: { duration: 0.6 },
            y: { duration: 6.4, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            x: { duration: 6.4, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            rotate: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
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
            x: side === 'left' ? ['0vw', '12vw', '26vw'] : ['0vw', '-12vw', '-26vw'],
            y: ['0vh', '-11vh', '-26vh'],
            rotate: side === 'left' ? [0, -14, -20] : [0, 14, 20],
            opacity: [0.92, 0.92, 0],
            scale: [0.96, 1.02, 0.7],
          }}
          transition={{ duration: 2.4, ease: [0.32, 0.08, 0.3, 1] }}
          className="w-10 lg:w-12"
        >
          <motion.div
            animate={{ scaleY: [1, 0.72, 1], y: [0, 3, -2] }}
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
 * Preserved drifting butterfly fluttering naturally around leaves & foliage.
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
              rotate: [-8, 6, -4, 10, -8],
              opacity: [0.85, 0.96, 0.9, 0.95, 0.85],
            }
      }
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { scaleX: [1, 0.42, 0.96, 0.52, 1, 0.95, 0.95] }
        }
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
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
 * Preserved iridescent hovering dragonfly darting gracefully near lower-right foliage.
 */
function HoverDragonfly({ reducedMotion }) {
  return (
    <motion.div
      className="absolute right-[8%] bottom-[17%] hidden sm:block"
      animate={
        reducedMotion
          ? { opacity: 0.8 }
          : {
              x: [0, 0, -48, -48, -14, -14, 16, 0],
              y: [0, 0, -28, -28, -6, -6, -34, 0],
              rotate: [-6, -6, -18, -12, 8, 8, -10, -6],
              opacity: [0.78, 0.86, 0.9, 0.86, 0.9, 0.84, 0.88, 0.78],
            }
      }
      transition={{
        duration: 12.5,
        repeat: Infinity,
        times: [0, 0.16, 0.25, 0.46, 0.54, 0.72, 0.82, 1],
        ease: 'easeInOut',
      }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -1.5, 0.8, 0] }}
        transition={{ duration: 0.36, repeat: Infinity, ease: 'easeInOut' }}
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

  const monkeyOpacity = useTransform(scrollYProgress, [0, 0.14, 0.28], [1, 0.85, 0]);
  const canopyWildlifeOpacity = useTransform(scrollYProgress, [0, 0.22, 0.45], [1, 0.7, 0.22]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const shouldBeActive = v < 0.24;
      setMonkeyActive((prev) => (prev === shouldBeActive ? prev : shouldBeActive));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Interactive Hanging Rope Monkey — cleanly BELOW navbar (z-20, below z-50 Navbar) */}
      <motion.div
        style={{ opacity: monkeyOpacity }}
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
      >
        <InteractiveRopeMonkey reducedMotion={reducedMotion} isActive={monkeyActive} />
      </motion.div>

      {/* ALL Preserved Ambient Jungle Wildlife — strictly non-blocking */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
        aria-hidden="true"
      >
        <motion.div style={{ opacity: canopyWildlifeOpacity }} className="absolute inset-0">
          <ParrotFlocks reducedMotion={reducedMotion} />
        </motion.div>

        {/* Both Perched Tropical Birds */}
        <PerchedTropicalBird side="left" topClass="top-[62%]" reducedMotion={reducedMotion} />
        <PerchedTropicalBird
          side="right"
          topClass="top-[54%]"
          desktopOnly
          reducedMotion={reducedMotion}
        />

        {/* All Three Edge-Drifting Butterflies */}
        <DriftingButterfly
          src={ASSETS.butterflyMorpho}
          sizeClass="w-8 sm:w-10 lg:w-11"
          positionClass="left-[4%] bottom-[24%] sm:left-[7%] sm:bottom-[26%]"
          pathX={[0, 26, 12, 38, 16, 0]}
          pathY={[0, -34, -52, -20, 12, 0]}
          duration={15}
          delay={0}
          reducedMotion={reducedMotion}
        />
        <DriftingButterfly
          src={ASSETS.butterflyGold}
          sizeClass="w-7 sm:w-9 lg:w-10"
          positionClass="right-[5%] bottom-[34%] sm:right-[8%] sm:bottom-[30%]"
          pathX={[0, -28, -42, -16, -34, 0]}
          pathY={[0, -22, 10, -40, -14, 0]}
          duration={18}
          delay={2.5}
          reducedMotion={reducedMotion}
        />
        <DriftingButterfly
          src={ASSETS.butterflyMorpho}
          sizeClass="w-7 lg:w-8"
          positionClass="left-[11%] top-[34%]"
          pathX={[0, 18, 4, -14, 10, 0]}
          pathY={[0, 20, -16, -28, 8, 0]}
          duration={21}
          delay={5}
          desktopOnly
          reducedMotion={reducedMotion}
        />

        {/* Iridescent Hovering Dragonfly */}
        <HoverDragonfly reducedMotion={reducedMotion} />
      </div>
    </>
  );
}
