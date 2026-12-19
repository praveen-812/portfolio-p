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
  { id: 'swing', label: 'Wheee!', emoji: '🌿', duration: 1500 },
  { id: 'wave', label: 'Hi there!', emoji: '👋', duration: 1350 },
  { id: 'peek', label: 'Ooh ooh!', emoji: '👀', duration: 1200 },
  { id: 'bounce', label: 'Hehe!', emoji: '✨', duration: 1150 },
  { id: 'spin', label: 'Boo!', emoji: '🍃', duration: 1250 },
];

/**
 * Braided natural hemp rope SVG segment with subtle vine leaves.
 */
function BraidedRope({ className = '', leafTop = false }) {
  return (
    <svg
      viewBox="0 0 18 140"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="rope-base" x1="0" y1="0" x2="18" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f3721" />
          <stop offset="32%" stopColor="#8f6c43" />
          <stop offset="58%" stopColor="#b08955" />
          <stop offset="100%" stopColor="#3e2b19" />
        </linearGradient>
      </defs>
      {/* Core vertical braided hemp line */}
      <path d="M9 0V140" stroke="url(#rope-base)" strokeWidth="6" strokeLinecap="round" />
      {/* Subtle diagonal rope twist marks */}
      {Array.from({ length: 16 }, (_, i) => {
        const y = i * 9 + 4;
        return (
          <path
            key={i}
            d={`M5.5 ${y}L12.5 ${y + 4.5}`}
            stroke="#2f1f10"
            strokeOpacity="0.48"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        );
      })}
      {/* Tiny natural sunlit fiber highlight */}
      <path d="M7.5 0V140" stroke="#e2c38f" strokeOpacity="0.22" strokeWidth="1" />
      {leafTop && (
        <g>
          <path
            d="M9 36C4 31 1 25 3 21C8 22 11 28 9 36Z"
            fill="#5f9142"
            stroke="#102a1d"
            strokeWidth="0.6"
          />
          <path
            d="M9 78C14 73 17 67 15 63C10 64 7 70 9 78Z"
            fill="#7da64e"
            stroke="#102a1d"
            strokeWidth="0.6"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * Photorealistic interactive capuchin monkey hanging below the navbar on a
 * natural two-rope braided jungle swing perch. Supports hover, click, tap,
 * subtle cursor look-tracking, multiple playful reactions, and cooldown protection.
 */
function InteractiveRopeMonkey({ reducedMotion, isActive }) {
  const [reaction, setReaction] = useState(null); // active reaction object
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
      lookRaw.set(dx * 5.5 + dy * 1.5);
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

  // Swing pendulum animation based on active reaction
  const swingAnimate = () => {
    if (reducedMotion) return { rotate: 0 };
    switch (reaction?.id) {
      case 'swing':
        return {
          rotate: [0, -18, 16, -12, 8, -4, 0],
          transition: { duration: 1.45, ease: 'easeInOut' },
        };
      case 'bounce':
        return {
          y: [0, -14, 4, -8, 2, 0],
          rotate: [0, -5, 4, -2, 0],
          transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
        };
      case 'peek':
        return {
          rotate: [0, -11, -13, -8, 0],
          x: [0, -6, -6, -3, 0],
          transition: { duration: 1.15, ease: 'easeInOut' },
        };
      case 'wave':
        return {
          rotate: [0, 6, -5, 5, -3, 0],
          y: [0, -4, 0, -3, 0],
          transition: { duration: 1.25, ease: 'easeInOut' },
        };
      case 'spin':
        return {
          rotate: [0, -8, 8, 0],
          transition: { duration: 1.15, ease: 'easeInOut' },
        };
      default:
        return {
          rotate: [-2.8, 2.8, -2.8],
          transition: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  // Monkey character inner animation based on active reaction
  const bodyAnimate = () => {
    if (reducedMotion) return { scaleY: 1, scaleX: 1 };
    switch (reaction?.id) {
      case 'wave':
        return {
          scaleY: [1, 1.05, 0.96, 1.04, 1],
          rotate: [0, -7, 8, -6, 0],
          transition: { duration: 1.15, ease: 'easeInOut' },
        };
      case 'peek':
        return {
          scale: [1, 1.08, 1.08, 1],
          rotate: [0, -9, -9, 0],
          transition: { duration: 1.1, ease: 'easeInOut' },
        };
      case 'bounce':
        return {
          scaleY: [1, 0.88, 1.1, 0.95, 1],
          scaleX: [1, 1.08, 0.94, 1.03, 1],
          transition: { duration: 0.95, ease: 'easeInOut' },
        };
      case 'spin':
        return {
          scaleX: [1, 0.15, -1, 0.15, 1],
          transition: { duration: 1.0, ease: 'easeInOut' },
        };
      case 'swing':
        return {
          rotate: [0, -6, 6, -4, 0],
          scaleY: [1, 1.03, 0.98, 1.02, 1],
          transition: { duration: 1.35, ease: 'easeInOut' },
        };
      default:
        return {
          scaleY: [1, 1.02, 0.99, 1],
          y: [0, -1.5, 0],
          transition: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  return (
    <div
      ref={monkeyBoxRef}
      className="pointer-events-none absolute top-0 right-[2.5%] z-20 flex flex-col items-center sm:right-[4.5%] lg:right-[6%] xl:right-[8.5%]"
      style={{ transformOrigin: 'top center' }}
    >
      {/* Entire rope + wooden swing + monkey swings as one physical pendulum from behind the navbar */}
      <motion.div
        animate={swingAnimate()}
        style={{ transformOrigin: 'top center' }}
        className="relative flex flex-col items-center will-change-transform"
      >
        {/* Two braided jungle ropes dropping cleanly past the navbar (visible starting right below navbar) */}
        <div className="relative h-[126px] w-[72px] sm:h-[146px] sm:w-[98px] lg:h-[158px] lg:w-[120px]">
          {/* Left main rope (connects to front left of wooden perch near monkey paws) */}
          <BraidedRope
            leafTop
            className="absolute top-0 left-[6%] h-full w-[11px] drop-shadow-[2px_4px_6px_rgba(3,10,6,0.72)] sm:w-[13px]"
          />
          {/* Right supporting rope (connects behind monkey's shoulder/back to right perch end) */}
          <BraidedRope
            className="absolute top-0 right-[12%] h-full w-[9px] opacity-90 drop-shadow-[2px_4px_6px_rgba(3,10,6,0.72)] sm:w-[11px]"
          />

          {/* Interactive Monkey Hitbox — positioned clearly BELOW navbar */}
          <motion.button
            type="button"
            onClick={triggerReaction}
            onMouseEnter={triggerReaction}
            aria-label="Play with the hanging jungle monkey"
            title="Hover or tap me!"
            data-cursor="pointer"
            style={{ rotate: lookRotate, pointerEvents: isActive ? 'auto' : 'none' }}
            whileTap={{ scale: 0.94 }}
            className="group absolute bottom-[2px] left-1/2 w-[72px] -translate-x-1/2 cursor-pointer focus:outline-none sm:w-[98px] lg:w-[120px]"
          >
            {/* Playful micro greeting bubble */}
            <AnimatePresence>
              {reaction && (
                <motion.div
                  key={sparkleKey}
                  initial={{ opacity: 0, y: 8, scale: 0.8 }}
                  animate={{ opacity: 1, y: -4, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.85 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -top-7 right-1 z-30 flex items-center gap-1 whitespace-nowrap rounded-full border border-[#d6a84f]/55 bg-[#0a1d13]/92 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#f3e3b2] shadow-[0_6px_16px_rgba(2,9,5,0.8)] sm:-top-8 sm:text-[11px]"
                >
                  <span>{reaction.emoji}</span>
                  <span>{reaction.label}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tiny golden sparkle dots bursting playfully on reaction */}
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
                    className="hero-sparkle absolute h-2 w-2 rounded-full bg-[#f3dc9a]"
                    style={{
                      left: s.x,
                      top: s.y,
                      '--sx': `${s.dx}px`,
                      '--sy': `${s.dy}px`,
                      boxShadow: '0 0 8px rgba(232,203,136,0.9)',
                    }}
                  />
                ))}
              </span>
            )}

            {/* Photorealistic Capuchin Monkey holding/perched naturally on the swing bar */}
            <motion.div
              animate={bodyAnimate()}
              style={{ transformOrigin: '50% 80%' }}
              className="relative z-10 w-full"
            >
              <SafeAssetImg
                src={ASSETS.monkeySitting}
                className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(3,10,6,0.78)] transition-all duration-300 group-hover:brightness-110"
              />
            </motion.div>

            {/* Rustic mossy wooden trapeze perch bar sitting cleanly beneath paws & feet */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] bottom-[9%] left-[2%] z-20 h-[7px] rounded-full border border-[#2c1c0f] shadow-[0_6px_12px_rgba(2,8,4,0.85)] sm:h-[9px]"
              style={{
                background:
                  'linear-gradient(180deg, #8b6940 0%, #5b4027 52%, #342314 100%)',
              }}
            >
              {/* Tiny left & right rope wrap knots */}
              <span className="absolute -top-[3px] left-[3%] h-[13px] w-[7px] rounded-sm bg-[#b08955] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              <span className="absolute -top-[3px] right-[4%] h-[13px] w-[7px] rounded-sm bg-[#a17a49] shadow-sm sm:-top-[4px] sm:h-[16px] sm:w-[9px]" />
              {/* Tiny green moss leaf tufts on the knots */}
              <span className="absolute -top-2 left-[1%] h-2.5 w-3.5 -rotate-12 rounded-full bg-[#5c8d3f]/90" />
              <span className="absolute -top-1.5 right-[2%] h-2 w-3 rotate-12 rounded-full bg-[#7aa64e]/85" />
            </div>

            {/* Subtle interactive affordance pulse on idle */}
            {!reaction && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3.5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[8.5px] tracking-[0.18em] text-[#e8cb88]/70 uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block"
              >
                Tap me
              </span>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Single photorealistic parrot gliding gently across the upper canopy (desktop/tablet only).
 */
function FlyingParrot({ flight }) {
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
        opacity: [0, 0.92, 0.92, 0],
      }}
      transition={{
        x: { duration: flight.duration, delay: flight.delay, ease: 'linear' },
        y: { duration: flight.duration, delay: flight.delay, ease: 'easeInOut' },
        opacity: {
          duration: flight.duration,
          delay: flight.delay,
          times: [0, 0.1, 0.88, 1],
        },
      }}
      style={{ width: `${flight.size}px` }}
      className="absolute top-0 left-0 will-change-transform"
    >
      <motion.div
        animate={{ scaleY: [1, 0.62, 1.04, 0.68, 1], y: [0, 4, -2, 3, 0] }}
        transition={{ duration: flight.flapCycleSec, repeat: Infinity, ease: 'easeInOut' }}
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
    const baseY = 12 + Math.random() * 14;
    const baseDuration = 9 + Math.random() * 3.5;
    const baseSize = 68 + Math.random() * 20;
    const id = idRef.current++;
    const item = {
      id,
      direction: dir,
      yStart: baseY,
      yEnd: Math.max(8, baseY + (Math.random() * 6 - 3)),
      arc: 2.6 + Math.random() * 2,
      duration: baseDuration,
      delay: 0,
      size: baseSize,
      flapCycleSec: 0.56 + Math.random() * 0.14,
    };

    setFlights((prev) => [...prev.slice(-2), item]);
    window.setTimeout(() => {
      setFlights((prev) => prev.filter((f) => f.id !== id));
    }, (baseDuration + 2) * 1000);
  }, []);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || window.innerWidth < 768) return undefined;
    const firstTimer = window.setTimeout(() => {
      if (!document.hidden) spawnGroup();
    }, 3200);

    let loopTimer;
    let cancelled = false;
    const scheduleNext = () => {
      loopTimer = window.setTimeout(() => {
        if (!cancelled && !document.hidden) spawnGroup();
        if (!cancelled) scheduleNext();
      }, 15000 + Math.random() * 8000);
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
    <div className="hidden overflow-hidden md:block">
      {flights.map((flight) => (
        <FlyingParrot key={flight.id} flight={flight} />
      ))}
    </div>
  );
}

/**
 * Calm delicate butterfly fluttering gently near the outer edges (desktop/tablet only).
 */
function DriftingButterfly({ src, sizeClass, positionClass, pathX, pathY, duration, delay, reducedMotion }) {
  return (
    <motion.div
      className={`absolute hidden md:block ${positionClass}`}
      initial={{ opacity: 0.85 }}
      animate={
        reducedMotion
          ? { opacity: 0.8 }
          : { x: pathX, y: pathY, rotate: [-6, 6, -4, 8, -6], opacity: [0.85, 0.94, 0.88, 0.85] }
      }
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { scaleX: [1, 0.45, 0.96, 0.55, 1] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        className={sizeClass}
      >
        <SafeAssetImg
          src={src}
          className="h-auto w-full object-contain drop-shadow-[0_6px_10px_rgba(4,12,8,0.45)]"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Small tropical bird perched quietly on left foliage edge (desktop/tablet only).
 */
function PerchedBird({ reducedMotion }) {
  return (
    <motion.div
      className="absolute top-[60%] left-[2.8%] hidden w-10 md:block lg:w-12"
      animate={reducedMotion ? undefined : { y: [0, -4, 0, -2, 0], rotate: [0, 2.5, -3, 0] }}
      transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <SafeAssetImg
        src={ASSETS.birdPerched}
        className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(4,12,8,0.52)]"
        style={{ transform: `scaleX(${flipScaleX(NATIVE_FACING.birdPerched, 'right')})` }}
      />
    </motion.div>
  );
}

export default function JungleWildlife() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const [monkeyActive, setMonkeyActive] = useState(true);

  // Fade monkey & canopy wildlife gracefully once scrolled below the Hero
  const monkeyOpacity = useTransform(scrollYProgress, [0, 0.14, 0.28], [1, 0.85, 0]);
  const canopyWildlifeOpacity = useTransform(scrollYProgress, [0, 0.22, 0.45], [1, 0.65, 0.18]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const shouldBeActive = v < 0.24;
      setMonkeyActive((prev) => (prev === shouldBeActive ? prev : shouldBeActive));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Interactive Hanging Rope Monkey — z-20 (above Hero main scrim, below z-50 Navbar) */}
      <motion.div
        style={{ opacity: monkeyOpacity }}
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
      >
        <InteractiveRopeMonkey reducedMotion={reducedMotion} isActive={monkeyActive} />
      </motion.div>

      {/* Ambient Canopy Wildlife — z-[5] strictly decorative & non-blocking */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
        aria-hidden="true"
      >
        <motion.div style={{ opacity: canopyWildlifeOpacity }} className="absolute inset-0">
          <ParrotFlocks reducedMotion={reducedMotion} />
        </motion.div>

        <PerchedBird reducedMotion={reducedMotion} />

        <DriftingButterfly
          src={ASSETS.butterflyMorpho}
          sizeClass="w-8 lg:w-10"
          positionClass="left-[6%] bottom-[25%]"
          pathX={[0, 22, 10, 30, 0]}
          pathY={[0, -28, -42, -14, 0]}
          duration={16}
          delay={0}
          reducedMotion={reducedMotion}
        />
        <DriftingButterfly
          src={ASSETS.butterflyGold}
          sizeClass="w-8 lg:w-9"
          positionClass="right-[7%] bottom-[28%]"
          pathX={[0, -24, -34, -12, 0]}
          pathY={[0, -18, 12, -26, 0]}
          duration={19}
          delay={2.5}
          reducedMotion={reducedMotion}
        />
      </div>
    </>
  );
}
