import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const CANOPY_POSTER_DESKTOP = '/images/jungle/canopy-hero-poster.webp';
const CANOPY_POSTER_MOBILE = '/images/jungle/canopy-hero-mobile.webp';
const CANOPY_TWILIGHT = '/images/jungle/canopy-twilight.webp';
const CANOPY_VIDEO = '/video/jungle-rainforest.mp4';
const BRANCH_TOP = '/images/jungle/branch-canopy-top.webp';
const FOLIAGE_LEFT = '/images/jungle/foliage-left.webp';
const FOLIAGE_RIGHT = '/images/jungle/foliage-right.webp';
const STONE_MOSS_TEX = '/images/jungle/stone-moss-texture.webp';

function shouldEnableVideo() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || (conn.effectiveType && /2g|slow-2g/.test(conn.effectiveType)))) {
    return false;
  }
  return true;
}

/**
 * Photorealistic mossy stone boulders crafted with our real stone-moss texture
 * + natural wet directional lighting and soft contact shadows.
 */
function MossyRockFormation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] overflow-hidden sm:h-[38vh]"
    >
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-full w-full opacity-92"
      >
        <defs>
          <pattern id="rock-moss-pat" patternUnits="userSpaceOnUse" width="520" height="300">
            <image
              href={STONE_MOSS_TEX}
              x="0"
              y="0"
              width="520"
              height="300"
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
          <linearGradient id="rock-shade-left" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="rgba(76, 108, 62, 0.36)" />
            <stop offset="35%" stopColor="rgba(22, 36, 26, 0.48)" />
            <stop offset="100%" stopColor="rgba(5, 13, 8, 0.94)" />
          </linearGradient>
          <linearGradient id="rock-shade-right" x1="0.8" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stopColor="rgba(96, 128, 72, 0.34)" />
            <stop offset="40%" stopColor="rgba(18, 32, 23, 0.56)" />
            <stop offset="100%" stopColor="rgba(5, 12, 8, 0.94)" />
          </linearGradient>
          <linearGradient id="moss-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(116, 152, 68, 0.72)" />
            <stop offset="65%" stopColor="rgba(48, 86, 40, 0.55)" />
            <stop offset="100%" stopColor="rgba(18, 38, 22, 0)" />
          </linearGradient>
          <radialGradient id="pool-glow" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="rgba(155, 206, 178, 0.22)" />
            <stop offset="50%" stopColor="rgba(26, 76, 62, 0.28)" />
            <stop offset="100%" stopColor="rgba(6, 18, 12, 0)" />
          </radialGradient>
        </defs>

        {/* Soft dark emerald forest water pool reflecting canopy light */}
        <ellipse cx="720" cy="316" rx="460" ry="74" fill="url(#pool-glow)" />

        {/* Left distant ledge rock */}
        <path
          d="M-20 340 L-20 220 Q40 198 118 214 Q176 184 252 212 Q314 232 346 276 L390 340 Z"
          fill="url(#rock-moss-pat)"
        />
        <path
          d="M-20 340 L-20 220 Q40 198 118 214 Q176 184 252 212 Q314 232 346 276 L390 340 Z"
          fill="url(#rock-shade-left)"
        />
        {/* Moss cap along left boulder ridge */}
        <path
          d="M18 220 Q85 198 136 212 Q196 184 248 214 Q190 224 128 232 Q62 224 18 220 Z"
          fill="url(#moss-cap)"
        />

        {/* Left foreground stepping stone */}
        <path
          d="M150 340 Q188 268 274 260 Q358 254 416 294 L452 340 Z"
          fill="url(#rock-moss-pat)"
        />
        <path
          d="M150 340 Q188 268 274 260 Q358 254 416 294 L452 340 Z"
          fill="url(#rock-shade-left)"
        />
        <path
          d="M196 272 Q272 254 352 268 Q298 282 228 286 Z"
          fill="url(#moss-cap)"
        />

        {/* Center-left submerged river stone */}
        <path
          d="M480 340 Q518 296 588 292 Q646 290 676 322 L690 340 Z"
          fill="url(#rock-moss-pat)"
          opacity="0.88"
        />
        <path
          d="M480 340 Q518 296 588 292 Q646 290 676 322 L690 340 Z"
          fill="url(#rock-shade-left)"
          opacity="0.9"
        />

        {/* Right waterfall cliff boulder */}
        <path
          d="M1040 340 L1086 244 Q1142 184 1226 196 Q1312 172 1384 202 L1460 218 L1460 340 Z"
          fill="url(#rock-moss-pat)"
        />
        <path
          d="M1040 340 L1086 244 Q1142 184 1226 196 Q1312 172 1384 202 L1460 218 L1460 340 Z"
          fill="url(#rock-shade-right)"
        />
        <path
          d="M1110 214 Q1196 184 1272 198 Q1338 176 1404 208 Q1322 222 1218 228 Q1152 224 1110 214 Z"
          fill="url(#moss-cap)"
        />

        {/* Right foreground mossy rock */}
        <path
          d="M936 340 Q978 272 1068 266 Q1162 258 1222 308 L1254 340 Z"
          fill="url(#rock-moss-pat)"
        />
        <path
          d="M936 340 Q978 272 1068 266 Q1162 258 1222 308 L1254 340 Z"
          fill="url(#rock-shade-right)"
        />
        <path
          d="M998 274 Q1074 256 1158 274 Q1086 290 1018 288 Z"
          fill="url(#moss-cap)"
        />
      </svg>
    </div>
  );
}

/**
 * Realistic translucent cascading tropical waterfall blending naturally into the
 * misty jungle backdrop above the mossy rocks & forest stream pool.
 */
function TropicalWaterfall({ reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[20%] left-[8%] h-[58vh] w-[180px] overflow-hidden opacity-72 sm:left-[12%] sm:w-[230px] md:left-[15%] lg:w-[260px]"
    >
      {/* Subtle dark mossy cliff backdrop recess behind the waterfall */}
      <div
        className="absolute inset-x-[12%] top-0 bottom-[14%] rounded-b-3xl"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(7, 22, 16, 0.52) 18%, rgba(8, 24, 18, 0.68) 65%, transparent 100%)',
        }}
      />

      {/* Primary cascading translucent water sheet */}
      <div
        className="absolute inset-x-[24%] top-[8%] bottom-[12%] overflow-hidden rounded-t-lg opacity-82"
        style={{
          background:
            'linear-gradient(90deg, rgba(160,214,200,0.06) 0%, rgba(208,242,232,0.34) 24%, rgba(235,252,248,0.52) 50%, rgba(190,232,222,0.3) 76%, rgba(150,206,192,0.05) 100%)',
          maskImage:
            'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 10%, rgba(0,0,0,0.92) 84%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 10%, rgba(0,0,0,0.92) 84%, transparent 100%)',
        }}
      >
        {/* Fast vertical falling water filaments (GPU transform only) */}
        <div className={reducedMotion ? 'absolute inset-0' : 'wf-stream-fast absolute -inset-y-full inset-x-0'}>
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0px, transparent 5px, rgba(236,252,248,0.42) 7px, rgba(188,234,224,0.12) 11px, transparent 17px), repeating-linear-gradient(180deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.06) 44px, rgba(220,248,242,0.38) 88px, rgba(255,255,255,0.08) 140px)',
            }}
          />
        </div>
        {/* Slower deeper water sheen */}
        <div className={reducedMotion ? 'absolute inset-0' : 'wf-stream-slow absolute -inset-y-full inset-x-0'}>
          <div
            className="h-full w-full opacity-75"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0px, rgba(214,244,236,0.32) 3px, transparent 9px, rgba(242,255,252,0.3) 14px, transparent 22px)',
            }}
          />
        </div>
      </div>

      {/* Narrow secondary side trickle falling off upper mossy ledge */}
      <div
        className="absolute top-[22%] bottom-[16%] left-[12%] w-[14%] overflow-hidden opacity-65"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(214,246,238,0.32) 16%, rgba(190,232,222,0.22) 82%, transparent 100%)',
        }}
      >
        <div
          className={reducedMotion ? 'h-full w-full' : 'wf-stream-mid absolute -inset-y-full inset-x-0'}
          style={{
            backgroundImage:
              'repeating-linear-gradient(180deg, rgba(242,255,252,0.5) 0px, rgba(242,255,252,0.08) 38px, rgba(220,248,240,0.42) 76px)',
          }}
        />
      </div>

      {/* Sunlit foam crest where water spills over upper rock */}
      <div
        className="absolute top-[7.5%] right-[22%] left-[22%] h-3 rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 50% 50%, rgba(240,253,249,0.75) 0%, rgba(196,234,224,0.3) 55%, transparent 100%)',
        }}
      />

      {/* Subtle splash mist clouds rising at waterfall base */}
      <div
        className={reducedMotion ? 'absolute inset-x-[4%] bottom-[6%] h-20' : 'wf-mist absolute inset-x-[4%] bottom-[6%] h-20'}
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 50% 62%, rgba(224,248,242,0.44) 0%, rgba(154,210,192,0.22) 48%, transparent 78%)',
        }}
      />
      {/* Gentle water ripple rings at bottom pool */}
      <div
        className={reducedMotion ? 'absolute right-[10%] bottom-[5%] left-[10%] h-6' : 'wf-ripple absolute right-[10%] bottom-[5%] left-[10%] h-6 rounded-full border border-[#d6f4ec]/28'}
      />
    </div>
  );
}

export default function JungleEnvironment() {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [missingAssets, setMissingAssets] = useState({});

  const markMissing = (key) => {
    setMissingAssets((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Preserve & load the original rainforest video smoothly after initial paint
  useEffect(() => {
    if (!shouldEnableVideo()) return undefined;
    let idleId;
    let timerId;

    const enable = () => setMountVideo(true);
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(enable, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(enable, 450);
    }

    return () => {
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  // Scroll-driven sunlit-to-twilight journey
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  const heroBgY = useTransform(smoothScroll, [0, 1], ['0%', '8%']);
  const heroBgOpacity = useTransform(smoothScroll, [0, 0.24, 0.62], [1, 0.86, 0.16]);
  const twilightOpacity = useTransform(smoothScroll, [0.06, 0.45, 0.9], [0, 0.72, 1]);
  const twilightY = useTransform(smoothScroll, [0, 1], ['3%', '-5%']);

  const sunbeamOpacity = useTransform(smoothScroll, [0, 0.2, 0.52], [0.92, 0.52, 0.08]);
  const branchOpacity = useTransform(smoothScroll, [0, 0.22, 0.48], [0.95, 0.52, 0.14]);
  const branchY = useTransform(smoothScroll, [0, 0.48], ['0%', '-26%']);
  const scenicOpacity = useTransform(smoothScroll, [0, 0.22, 0.58], [0.92, 0.68, 0.24]);

  const foliageOpacity = useTransform(smoothScroll, [0, 0.25, 0.75], [0.94, 0.72, 0.46]);
  const readabilityTintOpacity = useTransform(smoothScroll, [0, 0.2, 0.6, 1], [0.16, 0.42, 0.66, 0.78]);

  // Subtle mouse-driven parallax for foreground framing foliage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 45, damping: 18, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 45, damping: 18, mass: 0.6 });

  const leftFoliageX = useTransform(smoothPointerX, [-1, 1], [-8, 6]);
  const leftFoliageY = useTransform(smoothPointerY, [-1, 1], [-6, 6]);
  const rightFoliageX = useTransform(smoothPointerX, [-1, 1], [6, -8]);
  const rightFoliageY = useTransform(smoothPointerY, [-1, 1], [-5, 8]);
  const branchMouseX = useTransform(smoothPointerX, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const handleMove = (e) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [pointerX, pointerY, reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
      style={{ backgroundColor: '#07140d' }}
    >
      <style>{`
        @keyframes jungle-env-drift {
          0%, 100% { transform: scale(1.01) translate3d(0%, 0%, 0); }
          50% { transform: scale(1.03) translate3d(-0.6%, -0.4%, 0); }
        }
        @keyframes jungle-env-ray {
          0%, 100% { opacity: 0.36; transform: rotate(-23deg); }
          50% { opacity: 0.66; transform: rotate(-21deg); }
        }
        @keyframes jungle-env-sway-left {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(1.1deg) translate3d(3px, -2px, 0); }
        }
        @keyframes jungle-env-sway-right {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-1.1deg) translate3d(-3px, -2px, 0); }
        }
        @keyframes jungle-env-branch-sway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(0.45deg) translate3d(0, 2px, 0); }
        }
        @keyframes wf-fall {
          0% { transform: translate3d(0, 0%, 0); }
          100% { transform: translate3d(0, 50%, 0); }
        }
        @keyframes wf-mist-rise {
          0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0) scale(1); }
          50% { opacity: 0.85; transform: translate3d(0, -6px, 0) scale(1.08); }
        }
        @keyframes wf-ripple-expand {
          0% { opacity: 0.48; transform: scaleX(0.65) scaleY(0.75); }
          100% { opacity: 0; transform: scaleX(1.3) scaleY(1.25); }
        }
        .jungle-env-poster-drift { animation: jungle-env-drift 28s ease-in-out infinite; }
        .jungle-env-ray-a { animation: jungle-env-ray 14s ease-in-out infinite; }
        .jungle-env-ray-b { animation: jungle-env-ray 19s ease-in-out -6s infinite; }
        .jungle-env-sway-l { animation: jungle-env-sway-left 11s ease-in-out infinite; transform-origin: left bottom; }
        .jungle-env-sway-r { animation: jungle-env-sway-right 13s ease-in-out -4s infinite; transform-origin: right bottom; }
        .jungle-env-branch { animation: jungle-env-branch-sway 15s ease-in-out infinite; transform-origin: top right; }
        .wf-stream-fast { animation: wf-fall 1.7s linear infinite; }
        .wf-stream-mid { animation: wf-fall 2.4s linear infinite; }
        .wf-stream-slow { animation: wf-fall 3.1s linear infinite; }
        .wf-mist { animation: wf-mist-rise 4.6s ease-in-out infinite; }
        .wf-ripple { animation: wf-ripple-expand 2.6s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .jungle-env-poster-drift,
          .jungle-env-ray-a,
          .jungle-env-ray-b,
          .jungle-env-sway-l,
          .jungle-env-sway-r,
          .jungle-env-branch,
          .wf-stream-fast,
          .wf-stream-mid,
          .wf-stream-slow,
          .wf-mist,
          .wf-ripple {
            animation: none !important;
          }
        }
      `}</style>

      {/* Layer 1: Original Sunlit Rainforest Canopy (Responsive Poster + Original Video) */}
      <motion.div
        style={{ y: heroBgY, opacity: heroBgOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="relative h-full w-full">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 50% 24%, rgba(56, 98, 52, 0.72) 0%, rgba(16, 42, 29, 0.94) 54%, #07140d 100%)',
            }}
          />

          {/* Photorealistic Canopy Poster */}
          {!missingAssets.poster && (
            <picture
              className={
                reducedMotion || videoReady ? '' : 'jungle-env-poster-drift block h-full w-full'
              }
            >
              <source media="(max-width: 767px)" srcSet={CANOPY_POSTER_MOBILE} type="image/webp" />
              <source media="(min-width: 768px)" srcSet={CANOPY_POSTER_DESKTOP} type="image/webp" />
              <img
                src={CANOPY_POSTER_DESKTOP}
                alt=""
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => markMissing('poster')}
                className="h-full w-full object-cover object-center"
              />
            </picture>
          )}

          {/* Preserved ORIGINAL Jungle Rainforest Video — smooth lazy-loaded playback */}
          {mountVideo && !videoFailed && !reducedMotion && (
            <video
              src={CANOPY_VIDEO}
              poster={CANOPY_POSTER_DESKTOP}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? 'opacity-95' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 46% at 50% 26%, rgba(232, 203, 136, 0.2) 0%, rgba(214, 168, 79, 0.06) 44%, transparent 74%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Deep Emerald-to-Twilight Undergrowth with real stream & mossy boulders */}
      <motion.div
        style={{ y: twilightY, opacity: twilightOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #0b1f15 0%, #091a12 45%, #07140d 100%)',
          }}
        />
        {!missingAssets.twilight && (
          <img
            src={CANOPY_TWILIGHT}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => markMissing('twilight')}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 85%, rgba(23, 107, 69, 0.16) 0%, rgba(8, 22, 15, 0.54) 60%, rgba(7, 20, 13, 0.86) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Scroll-deepening atmospheric readability scrim */}
      <motion.div style={{ opacity: readabilityTintOpacity }} className="absolute inset-0">
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 20, 13, 0.56) 0%, rgba(9, 24, 17, 0.72) 50%, rgba(7, 20, 13, 0.9) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 4: Static edge vignette & readability gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 74% 66% at 50% 44%, transparent 0%, rgba(7, 20, 13, 0.32) 68%, rgba(5, 14, 9, 0.76) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 20, 13, 0.62) 0%, rgba(7, 20, 13, 0.2) 55%, transparent 100%)',
        }}
      />

      {/* Layer 5: Restored Cascading Tropical Waterfall & Mossy Rock Formations */}
      <motion.div style={{ opacity: scenicOpacity }} className="absolute inset-0">
        <TropicalWaterfall reducedMotion={reducedMotion} />
        <MossyRockFormation />
      </motion.div>

      {/* Layer 6: Lightweight Volumetric Golden Sunbeams */}
      <motion.div
        style={{ opacity: sunbeamOpacity }}
        className="absolute inset-0 hidden overflow-hidden sm:block"
      >
        <div
          className="jungle-env-ray-a absolute -top-[28%] left-[8%] h-[135vh] w-[26vw] max-w-[380px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(242, 214, 138, 0.14) 50%, transparent 100%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, transparent 88%)',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, transparent 88%)',
            transformOrigin: 'top center',
          }}
        />
        <div
          className="jungle-env-ray-b absolute -top-[30%] left-[32%] h-[145vh] w-[30vw] max-w-[440px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(248, 226, 162, 0.12) 50%, transparent 100%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 52%, transparent 86%)',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 52%, transparent 86%)',
            transformOrigin: 'top center',
          }}
        />
      </motion.div>

      {/* Layer 7: Preserved Midground Gnarled Mossy Top Canopy Branch */}
      {!missingAssets.branch && (
        <motion.div
          style={{ opacity: branchOpacity, y: branchY, x: branchMouseX }}
          className="absolute -top-3 inset-x-0 flex justify-end will-change-transform sm:-top-5"
        >
          <div className="jungle-env-branch relative w-[108%] max-w-[1920px] min-w-[600px]">
            <img
              src={BRANCH_TOP}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('branch')}
              className="h-auto max-h-[20vh] w-full object-contain object-right-top opacity-92 sm:max-h-[24vh]"
            />
          </div>
        </motion.div>
      )}

      {/* Layer 8: Preserved Foreground Left & Right Lush Framing Foliage */}
      <motion.div style={{ opacity: foliageOpacity }} className="absolute inset-0 overflow-hidden">
        {!missingAssets.foliageLeft && (
          <motion.div
            style={{ x: leftFoliageX, y: leftFoliageY }}
            className="absolute -bottom-6 -left-8 w-[38vw] max-w-[380px] min-w-[120px] will-change-transform sm:-bottom-8 sm:-left-10 sm:w-[27vw] lg:w-[23vw]"
          >
            <img
              src={FOLIAGE_LEFT}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('foliageLeft')}
              className="jungle-env-sway-l h-auto w-full object-contain object-left-bottom opacity-90"
            />
          </motion.div>
        )}

        {!missingAssets.foliageRight && (
          <motion.div
            style={{ x: rightFoliageX, y: rightFoliageY }}
            className="absolute -right-8 -bottom-6 w-[38vw] max-w-[380px] min-w-[120px] will-change-transform sm:-right-10 sm:-bottom-8 sm:w-[27vw] lg:w-[23vw]"
          >
            <img
              src={FOLIAGE_RIGHT}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('foliageRight')}
              className="jungle-env-sway-r h-auto w-full object-contain object-right-bottom opacity-90"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
