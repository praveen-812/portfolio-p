import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SEEN_KEY = 'pg_jungle_preloader_seen';

export default function JunglePreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 120 : 380;
    const start = performance.now();
    let rafId;
    let closeTimer;

    const tick = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          try {
            window.sessionStorage.setItem(SEEN_KEY, '1');
          } catch {
            // ignore storage errors
          }
          setVisible(false);
          onComplete?.();
        }, 60);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(28, 72, 46, 0.45) 0%, #07140d 72%)',
          }}
          aria-label="Opening rainforest portfolio"
        >
          {/* Refined PG Monogram framed by sleek gold leaf arc */}
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="preloader-gold-arc" x1="16" y1="16" x2="104" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F2EFE6" />
                  <stop offset="50%" stopColor="#D6A84F" />
                  <stop offset="100%" stopColor="#607D3B" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="50" stroke="rgba(214, 168, 79, 0.14)" strokeWidth="1" />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                stroke="url(#preloader-gold-arc)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
              />
              <path
                d="M90 24C97 19 103 20 105 24C102 31 95 33 90 24Z"
                fill="rgba(139, 175, 85, 0.5)"
                stroke="#D6A84F"
                strokeWidth="0.9"
              />
            </svg>

            <span className="font-display text-2xl font-medium tracking-[0.12em] text-gold-gradient">
              PG
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="h-[1.5px] w-36 overflow-hidden rounded-full bg-[#f2efe6]/12">
              <div
                className="h-full"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, rgba(139,175,85,0.7) 0%, #D6A84F 70%, #F2EFE6 100%)',
                }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#b6c0b2]/85 uppercase">
              Entering the Canopy
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
