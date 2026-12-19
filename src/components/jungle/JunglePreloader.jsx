import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JunglePreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 280 : 960;
    const start = performance.now();
    let rafId;
    let closeTimer;

    const tick = (now) => {
      const elapsed = now - start;
      // Gentle ease-out progress feel
      const raw = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.035 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4"
          style={{ backgroundColor: '#07140d' }}
          aria-label="Opening rainforest portfolio"
        >
          {/* Soft golden sunlight filtering through canopy mist */}
          <motion.div
            initial={{ opacity: 0.25, scale: 0.92 }}
            animate={{ opacity: [0.25, 0.55, 0.42], scale: [0.92, 1.06, 1] }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-24 h-[520px] w-[520px] rounded-full blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(214, 168, 79, 0.26) 0%, rgba(23, 107, 69, 0.14) 48%, transparent 74%)',
            }}
          />
          <div
            className="pointer-events-none absolute right-[18%] bottom-[12%] h-72 w-72 rounded-full blur-[100px]"
            style={{ backgroundColor: 'rgba(23, 107, 69, 0.22)' }}
          />

          {/* Subtle parting mist bands on exit */}
          <motion.div
            initial={{ opacity: 0.24, x: 0 }}
            exit={{ opacity: 0, x: '-14%' }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
            style={{
              background:
                'linear-gradient(90deg, rgba(11, 28, 19, 0.8) 0%, transparent 100%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0.24, x: 0 }}
            exit={{ opacity: 0, x: '14%' }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
            style={{
              background:
                'linear-gradient(270deg, rgba(11, 28, 19, 0.8) 0%, transparent 100%)',
            }}
          />

          {/* Refined PG Monogram framed by self-drawing SVG leaf arc */}
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="preloader-gold-arc" x1="16" y1="16" x2="104" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F2EFE6" />
                  <stop offset="50%" stopColor="#D6A84F" />
                  <stop offset="100%" stopColor="#607D3B" />
                </linearGradient>
              </defs>
              {/* Thin recessed ring */}
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="rgba(214, 168, 79, 0.14)"
                strokeWidth="1"
              />
              {/* Drawn golden arc */}
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                stroke="url(#preloader-gold-arc)"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
              />
              {/* Delicate botanical leaf sprout accent at top-right */}
              <motion.path
                d="M90 24C97 19 103 20 105 24C102 31 95 33 90 24Z"
                fill="rgba(139, 175, 85, 0.45)"
                stroke="#D6A84F"
                strokeWidth="0.9"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.45 }}
                style={{ transformOrigin: '90px 24px' }}
              />
              {/* Tiny mirror leaf accent bottom-left */}
              <motion.path
                d="M30 96C23 101 17 100 15 96C18 89 25 87 30 96Z"
                fill="rgba(139, 175, 85, 0.35)"
                stroke="#D6A84F"
                strokeWidth="0.85"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.45 }}
                style={{ transformOrigin: '30px 96px' }}
              />
            </svg>

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-medium tracking-[0.12em]"
              style={{
                background:
                  'linear-gradient(135deg, #F2EFE6 0%, #E8CB88 52%, #D6A84F 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              PG
            </motion.span>
          </div>

          {/* Minimal golden progress hairline */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="h-[1px] w-44 overflow-hidden bg-[#f2efe6]/10">
              <div
                className="h-full transition-[width] duration-75 ease-out"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, rgba(139,175,85,0.6) 0%, #D6A84F 65%, #F2EFE6 100%)',
                  boxShadow: '0 0 10px rgba(214, 168, 79, 0.45)',
                }}
              />
            </div>
            <div className="flex items-center gap-2.5 text-[10px] tracking-[0.26em] uppercase text-[#b6c0b2]/80">
              <span>Entering the Canopy</span>
              <span className="font-mono text-[#e8cb88]">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
