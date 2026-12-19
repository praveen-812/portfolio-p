import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, Sparkles, X } from 'lucide-react';
import { useTheme } from '../context/themeConfig';

export default function GradientPicker() {
  const { gradients, gradientId, setGradientId, activeGradient, universeMode, toggleUniverseMode } =
    useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-4 z-[60] sm:bottom-6 sm:left-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-72 rounded-3xl border border-white/20 bg-[#060918] p-4 shadow-2xl"
            style={{ boxShadow: '0 24px 64px -12px rgba(0,0,0,0.9), 0 0 40px -12px var(--galaxy-glow)' }}
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-cyan-300" />
                <span className="font-display text-xs font-bold tracking-wide text-white">
                  Choose Gradient Theme
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close gradient theme picker"
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 6 Gradient Presets */}
            <div className="grid grid-cols-2 gap-2">
              {gradients.map((item) => {
                const isSelected = item.id === gradientId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGradientId(item.id)}
                    className={`group flex items-center gap-2 rounded-xl border p-2 text-left transition-all ${
                      isSelected
                        ? 'border-white/55 bg-white/12 shadow-lg'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
                    }`}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/30 shadow-inner"
                      style={{ background: item.swatch }}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-[11px] font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="font-mono text-[9px] text-slate-400">{item.emoji} Theme</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Mode Status */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
              <span className="font-mono text-[10px] text-slate-300">
                {universeMode ? '🌌 Universe Video Active' : '🎨 3D Stickers Active'}
              </span>
              <button
                type="button"
                onClick={toggleUniverseMode}
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-300/35 bg-cyan-400/10 px-2 py-1 font-mono text-[10px] font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <Sparkles className="h-3 w-3" />
                <span>{universeMode ? 'Normal' : 'Universe'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact 3D Floating Gradient Switcher Trigger */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Choose website gradient color"
        aria-expanded={open}
        className="sticker-3d flex cursor-pointer items-center gap-2 rounded-2xl bg-[#070b1e]/90 px-3 py-2 text-white backdrop-blur-xl"
      >
        <span
          className="h-4 w-4 rounded-full border border-white/40 shadow-inner"
          style={{ background: activeGradient.swatch }}
        />
        <span className="font-mono text-[11px] font-semibold text-slate-100">
          {activeGradient.name}
        </span>
        <Palette className="h-3.5 w-3.5 text-cyan-300" />
      </motion.button>
    </div>
  );
}
