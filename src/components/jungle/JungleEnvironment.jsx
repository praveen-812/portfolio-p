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

function shouldEnableVideo() {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth < 768) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || (conn.effectiveType && /2g|slow-2g/.test(conn.effectiveType)))) {
    return false;
  }
  return true;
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

  // Lazy-mount rainforest video only on capable desktop/tablet screens AFTER initial paint
  useEffect(() => {
    if (!shouldEnableVideo()) return undefined;
    let idleId;
    let timerId;

    const enable = () => setMountVideo(true);
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(enable, { timeout: 1400 });
    } else {
      timerId = window.setTimeout(enable, 700);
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
  const heroBgOpacity = useTransform(smoothScroll, [0, 0.22, 0.62], [1, 0.85, 0.14]);
  const twilightOpacity = useTransform(smoothScroll, [0.06, 0.45, 0.9], [0, 0.72, 1]);
  const twilightY = useTransform(smoothScroll, [0, 1], ['3%', '-5%']);

  const sunbeamOpacity = useTransform(smoothScroll, [0, 0.18, 0.5], [0.9, 0.5, 0.05]);
  const branchOpacity = useTransform(smoothScroll, [0, 0.2, 0.46], [0.92, 0.48, 0.1]);
  const branchY = useTransform(smoothScroll, [0, 0.48], ['0%', '-28%']);

  const foliageOpacity = useTransform(smoothScroll, [0, 0.25, 0.75], [0.92, 0.7, 0.44]);
  const readabilityTintOpacity = useTransform(smoothScroll, [0, 0.2, 0.6, 1], [0.18, 0.44, 0.68, 0.8]);

  // Subtle mouse-driven parallax for foreground framing foliage (desktop only)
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
          0%, 100% { transform: scale(1.015) translate3d(0%, 0%, 0); }
          50% { transform: scale(1.035) translate3d(-0.6%, -0.4%, 0); }
        }
        @keyframes jungle-env-ray {
          0%, 100% { opacity: 0.36; transform: rotate(-23deg); }
          50% { opacity: 0.64; transform: rotate(-21deg); }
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
        .jungle-env-poster-drift { animation: jungle-env-drift 28s ease-in-out infinite; }
        .jungle-env-ray-a { animation: jungle-env-ray 14s ease-in-out infinite; }
        .jungle-env-ray-b { animation: jungle-env-ray 19s ease-in-out -6s infinite; }
        .jungle-env-sway-l { animation: jungle-env-sway-left 11s ease-in-out infinite; transform-origin: left bottom; }
        .jungle-env-sway-r { animation: jungle-env-sway-right 13s ease-in-out -4s infinite; transform-origin: right bottom; }
        .jungle-env-branch { animation: jungle-env-branch-sway 15s ease-in-out infinite; transform-origin: top right; }
        @media (prefers-reduced-motion: reduce) {
          .jungle-env-poster-drift,
          .jungle-env-ray-a,
          .jungle-env-ray-b,
          .jungle-env-sway-l,
          .jungle-env-sway-r,
          .jungle-env-branch {
            animation: none !important;
          }
        }
      `}</style>

      {/* Layer 1: Sunlit Golden Morning Canopy Clearing (Responsive Poster + Desktop Lazy Video) */}
      <motion.div
        style={{ y: heroBgY, opacity: heroBgOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="relative h-full w-full">
          {/* Atmospheric emerald fallback */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 50% 24%, rgba(56, 98, 52, 0.72) 0%, rgba(16, 42, 29, 0.94) 54%, #07140d 100%)',
            }}
          />

          {/* Photorealistic Responsive Hero Canopy Poster (WebP, ultra-fast LCP) */}
          {!missingAssets.poster && (
            <picture className={reducedMotion || videoReady ? '' : 'jungle-env-poster-drift block h-full w-full'}>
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

          {/* Desktop-only lazy-loaded rainforest video at native crisp 1:1 scale (no zoom blur!) */}
          {mountVideo && !videoFailed && !reducedMotion && (
            <video
              src={CANOPY_VIDEO}
              poster={CANOPY_POSTER_DESKTOP}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? 'opacity-90' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Warm morning sunlight clearing tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 46% at 50% 26%, rgba(232, 203, 136, 0.2) 0%, rgba(214, 168, 79, 0.06) 44%, transparent 74%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Deep Emerald-to-Twilight Undergrowth (crossfades on scroll, lazy loaded) */}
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
            className="absolute inset-0 h-full w-full object-cover object-center opacity-82"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 85%, rgba(23, 107, 69, 0.16) 0%, rgba(8, 22, 15, 0.58) 60%, rgba(7, 20, 13, 0.88) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Scroll-deepening atmospheric readability scrim */}
      <motion.div style={{ opacity: readabilityTintOpacity }} className="absolute inset-0">
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 20, 13, 0.6) 0%, rgba(9, 24, 17, 0.74) 50%, rgba(7, 20, 13, 0.92) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 4: Static edge vignette & readability gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 74% 66% at 50% 44%, transparent 0%, rgba(7, 20, 13, 0.36) 68%, rgba(5, 14, 9, 0.8) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 20, 13, 0.66) 0%, rgba(7, 20, 13, 0.24) 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            'linear-gradient(0deg, rgba(7, 20, 13, 0.88) 0%, rgba(7, 20, 13, 0.28) 60%, transparent 100%)',
        }}
      />

      {/* Layer 5: Lightweight Volumetric Golden Sunbeams (zero GPU blur filter passes!) */}
      <motion.div
        style={{ opacity: sunbeamOpacity }}
        className="absolute inset-0 hidden overflow-hidden sm:block"
      >
        <div
          className="jungle-env-ray-a absolute -top-[28%] left-[8%] h-[135vh] w-[26vw] max-w-[380px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(242, 214, 138, 0.14) 50%, transparent 100%)',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, transparent 88%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, transparent 88%)',
            transformOrigin: 'top center',
          }}
        />
        <div
          className="jungle-env-ray-b absolute -top-[30%] left-[32%] h-[145vh] w-[30vw] max-w-[440px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(248, 226, 162, 0.12) 50%, transparent 100%)',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 52%, transparent 86%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 52%, transparent 86%)',
            transformOrigin: 'top center',
          }}
        />
      </motion.div>

      {/* Layer 6: Midground Gnarled Mossy Top Canopy Branch (subtle so monkey stays clearly visible) */}
      {!missingAssets.branch && (
        <motion.div
          style={{ opacity: branchOpacity, y: branchY, x: branchMouseX }}
          className="absolute -top-4 inset-x-0 flex justify-end will-change-transform sm:-top-6"
        >
          <div className="jungle-env-branch relative w-[108%] max-w-[1920px] min-w-[600px]">
            <img
              src={BRANCH_TOP}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('branch')}
              className="h-auto max-h-[16vh] w-full object-contain object-right-top opacity-88 sm:max-h-[20vh]"
            />
          </div>
        </motion.div>
      )}

      {/* Layer 7: Foreground Left & Right Lush Framing Foliage */}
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
              className="jungle-env-sway-l h-auto w-full object-contain object-left-bottom opacity-88"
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
              className="jungle-env-sway-r h-auto w-full object-contain object-right-bottom opacity-88"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
