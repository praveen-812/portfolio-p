import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ASSETS = {
  monkeySitting: '/images/jungle/monkey-sitting.png',
  parrotUp: '/images/jungle/parrot-wings-up.png',
  birdPerched: '/images/jungle/bird-perched.png',
  butterflyMorpho: '/images/jungle/butterfly-morpho.png',
  butterflyGold: '/images/jungle/butterfly-gold.png',
  dragonfly: '/images/jungle/dragonfly.png',
};

/**
 * Verified native facing orientations from @coordinator (#8).
 * Flip logic compares travel/look direction against these defaults so wildlife
 * always faces forward naturally.
 */
const NATIVE_FACING = {
  monkeySitting: 'left',
  parrot: 'right',
  birdPerched: 'right',
  dragonfly: 'right',
};

function flipScaleX(nativeDir, desiredDir) {
  return nativeDir === desiredDir ? 1 : -1;
}

function SafeAssetImg({ src, className = '', style, onMissing }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      onError={() => {
        setHidden(true);
        onMissing?.();
      }}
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

/**
 * Realistic canopy monkey using our single matched photorealistic sprite
 * (`monkey-sitting.png`, facing LEFT natively): rests calmly on the upper-right
 * or upper-left canopy branch with gentle breathing/head sway, and periodically
 * performs a natural crouch -> parabolic branch-hop -> settle across the canopy.
 */
function CanopyMonkey({ reducedMotion }) {
  const [perchSide, setPerchSide] = useState('right');
  const [hop, setHop] = useState(null); // { id, from, to }

  useEffect(() => {
    if (reducedMotion) return undefined;
    let timer;
    let settleTimer;
    let cancelled = false;

    const scheduleHop = () => {
      const wait = 14000 + Math.random() * 8500;
      timer = window.setTimeout(() => {
        if (cancelled || document.hidden) {
          scheduleHop();
          return;
        }
        setPerchSide((current) => {
          const next = current === 'right' ? 'left' : 'right';
          setHop({ id: Date.now(), from: current, to: next });
          settleTimer = window.setTimeout(() => {
            if (!cancelled) setHop(null);
          }, 1680);
          return next;
        });
        scheduleHop();
      }, wait);
    };

    scheduleHop();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(settleTimer);
    };
  }, [reducedMotion]);

  const perchLeft = '13%';
  const perchRight = '83%';
  // Facing direction: when perched on right, look LEFT inward; on left, look RIGHT inward
  const lookDir = perchSide === 'right' ? 'left' : 'right';
  const hopping = Boolean(hop);

  return (
    <div className="absolute inset-x-0 top-0 h-[38vh] overflow-hidden">
      {/* Seated Canopy Monkey */}
      {!hopping && (
        <motion.div
          key={`sit-${perchSide}`}
          initial={{ opacity: 0.9, scaleY: 0.88, scaleX: 1.06 }}
          animate={
            reducedMotion
              ? { opacity: 0.92, scaleY: 1, scaleX: 1 }
              : {
                  opacity: 0.94,
                  scaleY: [1, 1.018, 0.99, 1],
                  scaleX: [1, 0.995, 1.005, 1],
                  y: [0, -2.5, 0, 1.2, 0],
                  rotate: perchSide === 'right' ? [0, -1.6, 0.6, 0] : [0, 1.6, -0.6, 0],
                }
          }
          transition={{
            opacity: { duration: 0.25 },
            scaleY: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
            scaleX: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 7.4, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{
            left: perchSide === 'right' ? perchRight : perchLeft,
            top: perchSide === 'right' ? '11%' : '14%',
            transformOrigin: 'center bottom',
          }}
          className="absolute w-14 -translate-x-1/2 sm:w-20 lg:w-24"
        >
          <SafeAssetImg
            src={ASSETS.monkeySitting}
            className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(4,12,8,0.65)]"
            style={{
              transform: `scaleX(${flipScaleX(NATIVE_FACING.monkeySitting, lookDir)})`,
            }}
          />
        </motion.div>
      )}

      {/* Smooth Parabolic Branch-Hop with crouch / stretch / land squash */}
      {hop && (
        <motion.div
          key={hop.id}
          initial={{
            left: hop.from === 'right' ? perchRight : perchLeft,
            top: hop.from === 'right' ? '11%' : '14%',
            opacity: 0.94,
          }}
          animate={{
            left: [
              hop.from === 'right' ? perchRight : perchLeft,
              hop.from === 'right' ? perchRight : perchLeft,
              '50%',
              hop.to === 'right' ? perchRight : perchLeft,
              hop.to === 'right' ? perchRight : perchLeft,
            ],
            top: [
              hop.from === 'right' ? '11%' : '14%',
              hop.from === 'right' ? '13.2%' : '16.2%',
              '2.5%',
              hop.to === 'right' ? '12.5%' : '15.5%',
              hop.to === 'right' ? '11%' : '14%',
            ],
            scaleX: [1, 1.08, 1.04, 1.06, 1],
            scaleY: [1, 0.84, 1.08, 0.9, 1],
            rotate:
              hop.from === 'right'
                ? [0, -8, -22, 10, 0]
                : [0, 8, 22, -10, 0],
            opacity: [0.94, 0.94, 0.96, 0.94, 0.92],
          }}
          transition={{
            duration: 1.62,
            times: [0, 0.14, 0.5, 0.88, 1],
            ease: [0.34, 0.08, 0.28, 1],
          }}
          style={{ transformOrigin: 'center bottom' }}
          className="absolute w-14 -translate-x-1/2 sm:w-20 lg:w-24"
        >
          <SafeAssetImg
            src={ASSETS.monkeySitting}
            className="h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(4,12,8,0.62)]"
            style={{
              transform: `scaleX(${flipScaleX(
                NATIVE_FACING.monkeySitting,
                hop.to === 'right' ? 'right' : 'left'
              )})`,
            }}
          />
        </motion.div>
      )}
    </div>
  );
}

/**
 * Single photorealistic parrot (`parrot-wings-up.png`, facing RIGHT natively)
 * crossing the upper canopy with rhythmic 3D perspective wing-stroke compression,
 * subtle flight lift bobbing, and natural brief gliding pauses.
 */
function FlyingParrot({ flight }) {
  const [gliding, setGliding] = useState(false);

  useEffect(() => {
    let timer;
    let cancelled = false;
    const cycle = () => {
      // Alternate rhythmic flapping (~2.2s–3.0s) with short soaring glides (~0.8s–1.2s)
      const flapDur = 2100 + Math.random() * 900;
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setGliding(true);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setGliding(false);
          cycle();
        }, 780 + Math.random() * 480);
      }, flapDur);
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
        opacity: [0, 0.94, 0.96, 0.94, 0],
      }}
      transition={{
        x: { duration: flight.duration, delay: flight.delay, ease: 'linear' },
        y: { duration: flight.duration, delay: flight.delay, ease: 'easeInOut' },
        opacity: {
          duration: flight.duration,
          delay: flight.delay,
          times: [0, 0.08, 0.5, 0.92, 1],
        },
      }}
      style={{ width: `${flight.size}px`, perspective: 520 }}
      className="absolute top-0 left-0 will-change-transform"
    >
      <motion.div
        animate={
          gliding
            ? {
                scaleY: 0.92,
                rotateX: 18,
                y: 2,
                rotateZ: -3,
              }
            : {
                scaleY: [1, 0.56, 1.04, 0.62, 1],
                rotateX: [0, 44, -6, 38, 0],
                y: [0, 5, -3, 4, 0],
                rotateZ: [-5, -1, -6, -2, -5],
              }
        }
        transition={
          gliding
            ? { duration: 0.45, ease: 'easeOut' }
            : {
                duration: flight.flapCycleSec,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="w-full"
        style={{ transformOrigin: '52% 62%' }}
      >
        <SafeAssetImg
          src={ASSETS.parrotUp}
          className="h-auto w-full object-contain drop-shadow-[0_10px_14px_rgba(4,12,8,0.45)]"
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
    const baseY = 10 + Math.random() * 14;
    const baseDuration = 7.8 + Math.random() * 3.4;
    const baseSize = 72 + Math.random() * 26;
    const group = [];

    const firstId = idRef.current++;
    group.push({
      id: firstId,
      direction: dir,
      yStart: baseY,
      yEnd: Math.max(7, baseY + (Math.random() * 8 - 4)),
      arc: 2.8 + Math.random() * 2.5,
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
        yStart: baseY + 3.6,
        yEnd: Math.max(9, baseY + 4 + (Math.random() * 5 - 2.5)),
        arc: 2.2 + Math.random() * 2,
        duration: baseDuration + 0.55,
        delay: 0.65,
        size: baseSize * 0.82,
        flapCycleSec: 0.58 + Math.random() * 0.16,
      });
    }

    setFlights((prev) => [...prev.slice(-4), ...group]);

    const removeAfter = (baseDuration + 2.4) * 1000;
    const ids = new Set(group.map((g) => g.id));
    window.setTimeout(() => {
      setFlights((prev) => prev.filter((item) => !ids.has(item.id)));
    }, removeAfter);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const firstTimer = window.setTimeout(() => {
      if (!document.hidden) spawnGroup();
    }, 2800);

    let loopTimer;
    let cancelled = false;
    const scheduleNext = () => {
      loopTimer = window.setTimeout(() => {
        if (!cancelled && !document.hidden) {
          spawnGroup();
        }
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
 * Calm small tropical bird (`bird-perched.png`, facing RIGHT natively) tucked
 * on side foliage with subtle idle tilts, occasional quick hops, and graceful
 * upward flutter departures before quietly returning later.
 */
function PerchedTropicalBird({ side, topClass, desktopOnly = false, reducedMotion }) {
  const [state, setState] = useState('perched'); // 'perched' | 'departing' | 'away'
  const [flightKey, setFlightKey] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    let timer;
    let t1;
    let t2;
    let cancelled = false;

    const scheduleFlight = () => {
      const wait = 14500 + Math.random() * 10500;
      timer = window.setTimeout(() => {
        if (cancelled || document.hidden) {
          scheduleFlight();
          return;
        }
        setState('departing');
        setFlightKey((k) => k + 1);
        t1 = window.setTimeout(() => {
          if (!cancelled) setState('away');
        }, 2600);
        t2 = window.setTimeout(() => {
          if (!cancelled) setState('perched');
          if (!cancelled) scheduleFlight();
        }, 7200);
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
    side === 'left'
      ? 'left-[2.2%] sm:left-[3.6%]'
      : 'right-[2.2%] sm:right-[3.6%]';

  return (
    <div
      className={`absolute ${topClass} ${anchorClass} ${
        desktopOnly ? 'hidden md:block' : 'hidden sm:block'
      }`}
    >
      {state === 'perched' && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={
            reducedMotion
              ? { opacity: 0.9, y: 0 }
              : {
                  opacity: 0.92,
                  y: [0, 0, -5, 0, -2, 0],
                  x: [0, 0, faceDir === 'right' ? 4 : -4, 0, 0, 0],
                  rotate:
                    faceDir === 'right'
                      ? [0, 2.5, -4, 0, 3, 0]
                      : [0, -2.5, 4, 0, -3, 0],
                }
          }
          transition={{
            opacity: { duration: 0.65 },
            y: { duration: 6.4, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            x: { duration: 6.4, repeat: Infinity, times: [0, 0.55, 0.62, 0.7, 0.85, 1], ease: 'easeInOut' },
            rotate: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-10 lg:w-12"
        >
          <SafeAssetImg
            src={ASSETS.birdPerched}
            className="h-auto w-full object-contain drop-shadow-[0_8px_12px_rgba(4,12,8,0.55)]"
            style={{
              transform: `scaleX(${flipScaleX(NATIVE_FACING.birdPerched, faceDir)})`,
            }}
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
          transition={{ duration: 2.5, ease: [0.32, 0.08, 0.3, 1] }}
          className="w-10 lg:w-12"
        >
          <motion.div
            animate={{ scaleY: [1, 0.72, 1], y: [0, 3, -2] }}
            transition={{ duration: 0.22, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SafeAssetImg
              src={ASSETS.birdPerched}
              className="h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(4,12,8,0.5)]"
              style={{
                transform: `scaleX(${flipScaleX(NATIVE_FACING.birdPerched, faceDir)})`,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/**
 * Delicate drifting butterfly fluttering along smooth curved edge paths
 * near the foliage flowers — never covering central copy.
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
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ perspective: 400 }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                scaleX: [1, 0.42, 0.96, 0.52, 1, 0.95, 0.95],
                rotateY: [0, 32, -8, 26, 0, 0, 0],
              }
        }
        transition={{
          duration: 1.9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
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
 * Single iridescent dragonfly darting gracefully near lower-right foliage
 * with crisp natural stop-and-hover pauses.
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
          style={{
            transform: `scaleX(${flipScaleX(NATIVE_FACING.dragonfly, 'left')})`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function JungleWildlife() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();

  // Keep wildlife crisp in the Hero clearing & gently subdued over reading sections
  const canopyWildlifeOpacity = useTransform(scrollYProgress, [0, 0.22, 0.45], [1, 0.72, 0.26]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Upper Canopy Wildlife (Monkey + Parrots) */}
      <motion.div style={{ opacity: canopyWildlifeOpacity }} className="absolute inset-0">
        <CanopyMonkey reducedMotion={reducedMotion} />
        <ParrotFlocks reducedMotion={reducedMotion} />
      </motion.div>

      {/* Side Foliage Perched Birds */}
      <PerchedTropicalBird
        side="left"
        topClass="top-[62%]"
        reducedMotion={reducedMotion}
      />
      <PerchedTropicalBird
        side="right"
        topClass="top-[54%]"
        desktopOnly
        reducedMotion={reducedMotion}
      />

      {/* Edge-Drifting Butterflies */}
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
  );
}
