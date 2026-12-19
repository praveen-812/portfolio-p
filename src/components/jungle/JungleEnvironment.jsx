import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const CANOPY_POSTER = '/images/jungle/canopy-hero-poster.png';
const CANOPY_TWILIGHT = '/images/jungle/canopy-twilight.png';
const CANOPY_VIDEO = '/video/jungle-rainforest.mp4';
const BRANCH_TOP = '/images/jungle/branch-canopy-top.png';
const FOLIAGE_LEFT = '/images/jungle/foliage-left.png';
const FOLIAGE_RIGHT = '/images/jungle/foliage-right.png';

export default function JungleEnvironment() {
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

  // Scroll-driven sunlit-to-twilight journey
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  // Crossfade & parallax transforms
  const heroBgY = useTransform(smoothScroll, [0, 1], ['0%', '10%']);
  const heroBgOpacity = useTransform(smoothScroll, [0, 0.2, 0.62], [1, 0.85, 0.14]);
  const twilightOpacity = useTransform(smoothScroll, [0.06, 0.45, 0.9], [0, 0.72, 1]);
  const twilightY = useTransform(smoothScroll, [0, 1], ['4%', '-6%']);

  const sunbeamOpacity = useTransform(smoothScroll, [0, 0.18, 0.52], [0.95, 0.55, 0.06]);
  const mistOpacity = useTransform(smoothScroll, [0, 0.25, 0.85], [0.7, 0.5, 0.28]);
  const branchOpacity = useTransform(smoothScroll, [0, 0.22, 0.48], [0.96, 0.52, 0.14]);
  const branchY = useTransform(smoothScroll, [0, 0.5], ['0%', '-28%']);

  const foliageOpacity = useTransform(smoothScroll, [0, 0.25, 0.75], [0.95, 0.72, 0.48]);
  const readabilityTintOpacity = useTransform(smoothScroll, [0, 0.2, 0.6, 1], [0.18, 0.42, 0.66, 0.78]);

  // Subtle mouse-driven parallax for foreground framing foliage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 45, damping: 18, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 45, damping: 18, mass: 0.6 });

  const leftFoliageX = useTransform(smoothPointerX, [-1, 1], [-10, 8]);
  const leftFoliageY = useTransform(smoothPointerY, [-1, 1], [-8, 8]);
  const rightFoliageX = useTransform(smoothPointerX, [-1, 1], [8, -10]);
  const rightFoliageY = useTransform(smoothPointerY, [-1, 1], [-6, 10]);
  const branchMouseX = useTransform(smoothPointerX, [-1, 1], [-6, 6]);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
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
        @keyframes jungle-env-kenburns {
          0%, 100% { transform: scale(1.04) translate3d(0%, 0%, 0); }
          50% { transform: scale(1.1) translate3d(-1.4%, -1%, 0); }
        }
        @keyframes jungle-env-ray {
          0%, 100% { opacity: 0.42; transform: translate3d(0, 0, 0) rotate(-24deg); }
          50% { opacity: 0.72; transform: translate3d(2.5%, 1%, 0) rotate(-21.5deg); }
        }
        @keyframes jungle-env-mist-a {
          0%, 100% { transform: translate3d(-4%, 0, 0); opacity: 0.24; }
          50% { transform: translate3d(4%, -1.5%, 0); opacity: 0.42; }
        }
        @keyframes jungle-env-mist-b {
          0%, 100% { transform: translate3d(5%, 0, 0); opacity: 0.18; }
          50% { transform: translate3d(-4%, 2%, 0); opacity: 0.34; }
        }
        @keyframes jungle-env-sway-left {
          0%, 100% { transform: rotate(0deg) translate3d(0, 0, 0); }
          35% { transform: rotate(1.15deg) translate3d(4px, -2px, 0); }
          70% { transform: rotate(-0.85deg) translate3d(-2px, 3px, 0); }
        }
        @keyframes jungle-env-sway-right {
          0%, 100% { transform: rotate(0deg) translate3d(0, 0, 0); }
          40% { transform: rotate(-1.2deg) translate3d(-4px, -2px, 0); }
          75% { transform: rotate(0.9deg) translate3d(2px, 3px, 0); }
        }
        @keyframes jungle-env-branch-sway {
          0%, 100% { transform: rotate(0deg) translate3d(0, 0, 0); }
          50% { transform: rotate(0.55deg) translate3d(0, 3px, 0); }
        }
        .jungle-env-kb { animation: jungle-env-kenburns 32s ease-in-out infinite; }
        .jungle-env-ray-a { animation: jungle-env-ray 14s ease-in-out infinite; }
        .jungle-env-ray-b { animation: jungle-env-ray 19s ease-in-out -6s infinite; }
        .jungle-env-mist-a { animation: jungle-env-mist-a 26s ease-in-out infinite; }
        .jungle-env-mist-b { animation: jungle-env-mist-b 34s ease-in-out -12s infinite; }
        .jungle-env-sway-l { animation: jungle-env-sway-left 11s ease-in-out infinite; transform-origin: left bottom; }
        .jungle-env-sway-r { animation: jungle-env-sway-right 13s ease-in-out -4s infinite; transform-origin: right bottom; }
        .jungle-env-branch { animation: jungle-env-branch-sway 15s ease-in-out infinite; transform-origin: top right; }
        @media (prefers-reduced-motion: reduce) {
          .jungle-env-kb,
          .jungle-env-ray-a,
          .jungle-env-ray-b,
          .jungle-env-mist-a,
          .jungle-env-mist-b,
          .jungle-env-sway-l,
          .jungle-env-sway-r,
          .jungle-env-branch {
            animation: none !important;
          }
        }
      `}</style>

      {/* Layer 1: Sunlit Golden Morning Canopy Clearing (Video + Poster Fallback) */}
      <motion.div
        style={{ y: heroBgY, opacity: heroBgOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div className={`relative h-full w-full ${reducedMotion ? '' : 'jungle-env-kb'}`}>
          {/* Fallback atmospheric emerald gradient underneath in case plate is still loading */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 50% 24%, rgba(56, 98, 52, 0.72) 0%, rgba(16, 42, 29, 0.94) 54%, #07140d 100%)',
            }}
          />

          {/* Photorealistic Hero Canopy Poster */}
          {!missingAssets.poster && (
            <img
              src={CANOPY_POSTER}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('poster')}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}

          {/* Optional Live Rainforest Video — seamlessly fades in when ready */}
          {!videoFailed && !reducedMotion && (
            <video
              src={CANOPY_VIDEO}
              poster={CANOPY_POSTER}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Warm morning glow behind clearing center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 46% at 50% 26%, rgba(232, 203, 136, 0.24) 0%, rgba(214, 168, 79, 0.08) 42%, transparent 74%)',
          }}
        />
      </motion.div>

      {/* Layer 2: Deep Emerald-to-Twilight Undergrowth (crossfades in on scroll) */}
      <motion.div
        style={{ y: twilightY, opacity: twilightOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0b1f15 0%, #091a12 45%, #07140d 100%)',
          }}
        />
        {!missingAssets.twilight && (
          <img
            src={CANOPY_TWILIGHT}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => markMissing('twilight')}
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-85"
          />
        )}
        {/* Subtle twilight indigo-emerald shadow tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 85%, rgba(23, 107, 69, 0.16) 0%, rgba(8, 22, 15, 0.56) 60%, rgba(7, 20, 13, 0.88) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Scroll-deepening atmospheric readability scrim */}
      <motion.div
        style={{ opacity: readabilityTintOpacity }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 20, 13, 0.58) 0%, rgba(9, 24, 17, 0.72) 50%, rgba(7, 20, 13, 0.9) 100%)',
          }}
        />
      </motion.div>

      {/* Layer 4: Static edge vignette & subtle hero top/bottom readability gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 74% 66% at 50% 44%, transparent 0%, rgba(7, 20, 13, 0.34) 68%, rgba(5, 14, 9, 0.78) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-44"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 20, 13, 0.62) 0%, rgba(7, 20, 13, 0.22) 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background:
            'linear-gradient(0deg, rgba(7, 20, 13, 0.86) 0%, rgba(7, 20, 13, 0.28) 60%, transparent 100%)',
        }}
      />

      {/* Layer 5: Volumetric Golden Sunbeams */}
      <motion.div
        style={{ opacity: sunbeamOpacity }}
        className="absolute inset-0 overflow-hidden will-change-opacity"
      >
        <div
          className="jungle-env-ray-a absolute -top-[28%] left-[4%] h-[135vh] w-[20vw] min-w-[140px] max-w-[320px] blur-[28px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(242, 214, 138, 0.34) 0%, rgba(214, 168, 79, 0.14) 48%, transparent 82%)',
            transformOrigin: 'top center',
          }}
        />
        <div
          className="jungle-env-ray-b absolute -top-[30%] left-[26%] h-[145vh] w-[26vw] min-w-[180px] max-w-[420px] blur-[36px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(248, 226, 162, 0.28) 0%, rgba(214, 168, 79, 0.11) 52%, transparent 86%)',
            transformOrigin: 'top center',
          }}
        />
        <div
          className="jungle-env-ray-a absolute -top-[24%] left-[52%] h-[130vh] w-[14vw] min-w-[100px] max-w-[240px] blur-[24px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(232, 203, 136, 0.24) 0%, rgba(139, 175, 85, 0.08) 44%, transparent 78%)',
            transformOrigin: 'top center',
            animationDelay: '-9s',
          }}
        />
        <div
          className="jungle-env-ray-b absolute -top-[26%] right-[10%] h-[125vh] w-[16vw] min-w-[120px] max-w-[280px] blur-[32px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(214, 168, 79, 0.2) 0%, rgba(23, 107, 69, 0.06) 50%, transparent 82%)',
            transformOrigin: 'top center',
            animationDelay: '-3s',
          }}
        />
      </motion.div>

      {/* Layer 6: Soft Drifting Misty Canopy Haze Bands */}
      <motion.div
        style={{ opacity: mistOpacity }}
        className="absolute inset-0 overflow-hidden"
      >
        <div
          className="jungle-env-mist-a absolute inset-x-[-10%] bottom-[16%] h-[34vh] blur-[44px]"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 32% 55%, rgba(196, 220, 198, 0.14) 0%, rgba(139, 175, 85, 0.06) 45%, transparent 75%)',
          }}
        />
        <div
          className="jungle-env-mist-b absolute inset-x-[-12%] top-[34%] h-[28vh] blur-[48px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 68% 50%, rgba(232, 203, 136, 0.12) 0%, rgba(23, 107, 69, 0.05) 48%, transparent 76%)',
          }}
        />
      </motion.div>

      {/* Layer 7: Midground Gnarled Mossy Top Canopy Branch */}
      {!missingAssets.branch && (
        <motion.div
          style={{ opacity: branchOpacity, y: branchY, x: branchMouseX }}
          className="absolute -top-3 inset-x-0 flex justify-end will-change-transform sm:-top-5"
        >
          <div className="jungle-env-branch relative w-[108%] max-w-[1920px] min-w-[680px]">
            <img
              src={BRANCH_TOP}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('branch')}
              className="h-auto max-h-[26vh] w-full object-contain object-right-top opacity-95 drop-shadow-[0_14px_26px_rgba(4,12,8,0.65)] sm:max-h-[30vh]"
            />
          </div>
        </motion.div>
      )}

      {/* Layer 8: Foreground Left & Right Lush Framing Foliage */}
      <motion.div
        style={{ opacity: foliageOpacity }}
        className="absolute inset-0 overflow-hidden"
      >
        {!missingAssets.foliageLeft && (
          <motion.div
            style={{ x: leftFoliageX, y: leftFoliageY }}
            className="absolute -bottom-6 -left-8 w-[42vw] max-w-[440px] min-w-[140px] will-change-transform sm:-bottom-8 sm:-left-10 sm:w-[30vw] lg:w-[25vw]"
          >
            <img
              src={FOLIAGE_LEFT}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('foliageLeft')}
              className="jungle-env-sway-l h-auto w-full object-contain object-left-bottom opacity-90 drop-shadow-[12px_10px_28px_rgba(4,12,8,0.72)]"
            />
          </motion.div>
        )}

        {!missingAssets.foliageRight && (
          <motion.div
            style={{ x: rightFoliageX, y: rightFoliageY }}
            className="absolute -right-8 -bottom-6 w-[42vw] max-w-[440px] min-w-[140px] will-change-transform sm:-right-10 sm:-bottom-8 sm:w-[30vw] lg:w-[25vw]"
          >
            <img
              src={FOLIAGE_RIGHT}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => markMissing('foliageRight')}
              className="jungle-env-sway-r h-auto w-full object-contain object-right-bottom opacity-90 drop-shadow-[-12px_10px_28px_rgba(4,12,8,0.72)]"
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
