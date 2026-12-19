import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundColor: 'var(--galaxy-bg)' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-4"
          aria-label="Loading portfolio"
        >
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[110px]"
            style={{ backgroundColor: 'var(--galaxy-orb-1)' }}
          />
          <div
            className="pointer-events-none absolute h-64 w-64 translate-x-12 translate-y-8 rounded-full blur-[100px]"
            style={{ backgroundColor: 'var(--galaxy-orb-3)' }}
          />

          {/* Monogram Core */}
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              style={{
                borderColor: 'rgba(255,255,255,0.1)',
                borderTopColor: 'var(--galaxy-primary)',
                borderRightColor: 'var(--galaxy-accent)',
              }}
              className="h-24 w-24 rounded-full border-2"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{
                borderColor: 'rgba(255,255,255,0.06)',
                borderBottomColor: 'var(--galaxy-secondary)',
              }}
              className="absolute h-16 w-16 rounded-full border"
            />
            <span className="font-display absolute text-2xl font-bold tracking-wider text-neon-gradient">
              PG
            </span>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-400">
              {'> booting dev.portfolio()'}
            </p>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: 'var(--galaxy-button-gradient)',
                }}
              />
            </div>
            <span className="font-mono text-[11px] text-slate-300">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
