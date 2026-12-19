import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Pause, Play, Sparkles } from 'lucide-react';

const MOVIE_ACTS = [
  {
    act: 'SCENE 01',
    caption: 'Sketching UI concepts & cosmic layouts...',
    badge: '🎨 HTML • CSS • Tailwind',
  },
  {
    act: 'SCENE 02',
    caption: 'Building interactive React components...',
    badge: '⚛️ React JS • Framer Motion',
  },
  {
    act: 'SCENE 03',
    caption: 'Connecting Node.js, Express & Databases...',
    badge: '🗄️ MySQL • MongoDB • APIs',
  },
  {
    act: 'SCENE 04',
    caption: 'Shipping live builds to the web!',
    badge: '🚀 Production Ready',
  },
];

const GALAXY_GADGET_EMOJIS = ['🌌', '💻', '⚛️', '🚀', '🛰️', '🛠️'];

function CartoonDevBot({ primary, accent, playing }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
      animate={playing ? { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] } : { y: 0, rotate: 0 }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Headphones Band */}
      <path
        d="M24 54 C24 26, 96 26, 96 54"
        fill="none"
        stroke={accent}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="16" y="46" width="11" height="22" rx="5" fill={primary} />
      <rect x="93" y="46" width="11" height="22" rx="5" fill={primary} />

      {/* Antenna */}
      <line x1="60" y1="16" x2="60" y2="27" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
      <motion.circle
        cx="60"
        cy="13"
        r="5"
        fill={accent}
        animate={playing ? { opacity: [0.5, 1, 0.5], scale: [0.9, 1.15, 0.9] } : {}}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Robot Head */}
      <rect
        x="26"
        y="27"
        width="68"
        height="52"
        rx="16"
        fill="#141422"
        stroke={primary}
        strokeWidth="3"
      />
      {/* Visor Screen */}
      <rect x="34" y="37" width="52" height="28" rx="9" fill="#070914" stroke="rgba(255,255,255,0.14)" />

      {/* Cute Blinking Eyes */}
      <motion.ellipse
        cx="48"
        cy="50"
        rx="4.5"
        ry="5.5"
        fill={accent}
        animate={playing ? { scaleY: [1, 1, 0.15, 1, 1] } : {}}
        transition={{ duration: 3.2, repeat: Infinity }}
      />
      <motion.ellipse
        cx="72"
        cy="50"
        rx="4.5"
        ry="5.5"
        fill={accent}
        animate={playing ? { scaleY: [1, 1, 0.15, 1, 1] } : {}}
        transition={{ duration: 3.2, repeat: Infinity }}
      />
      {/* Smile */}
      <path
        d="M53 58 Q60 63 67 58"
        fill="none"
        stroke={primary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Mini Laptop */}
      <rect x="32" y="83" width="56" height="26" rx="6" fill="#16192c" stroke={primary} strokeWidth="2.5" />
      <rect x="38" y="88" width="44" height="14" rx="3" fill="#070914" />
      <motion.rect
        x="42"
        y="92"
        width="16"
        height="2.5"
        rx="1.2"
        fill={accent}
        animate={playing ? { width: [10, 26, 14] } : {}}
        transition={{ duration: 1.3, repeat: Infinity }}
      />
      <motion.rect
        x="42"
        y="97"
        width="24"
        height="2.5"
        rx="1.2"
        fill={primary}
        animate={playing ? { width: [24, 12, 28] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.svg>
  );
}

function GadgetNode({ emoji, label, sub, delay, primary, playing }) {
  return (
    <motion.div
      animate={playing ? { y: [0, -7, 0] } : { y: 0 }}
      transition={{ duration: 2.6, delay, repeat: Infinity, ease: 'easeInOut' }}
      className="glass-card relative flex flex-col items-center rounded-2xl border border-white/15 px-3 py-3 text-center"
      style={{ boxShadow: `0 10px 30px -14px ${primary}` }}
    >
      <span className="text-2xl sm:text-3xl" role="img" aria-label={label}>
        {emoji}
      </span>
      <span className="font-display mt-1.5 text-xs font-bold text-white">{label}</span>
      <span className="font-mono text-[10px] text-slate-400">{sub}</span>
    </motion.div>
  );
}

export default function DevCinemaScene() {
  const [actIdx, setActIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const primary = 'var(--galaxy-primary)';
  const secondary = 'var(--galaxy-secondary)';
  const accent = 'var(--galaxy-accent)';

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setActIdx((prev) => (prev + 1) % MOVIE_ACTS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [playing]);

  const currentAct = MOVIE_ACTS[actIdx];

  return (
    <section className="relative py-8 sm:py-12" aria-label="Developer Cinema Showcase">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-3xl border border-white/15 p-4 sm:p-6"
          style={{ boxShadow: '0 20px 60px -20px var(--galaxy-glow)' }}
        >
          {/* Cinema Top Frame Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-rose-200">
                <span className={`h-2 w-2 rounded-full bg-rose-400 ${playing ? 'animate-ping' : ''}`} />
                LIVE REEL
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <Film className="h-3.5 w-3.5 text-cyan-300" />
                <span>dev_workflow_movie.jsx</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 sm:flex">
                {GALAXY_GADGET_EMOJIS.map((em, i) => (
                  <motion.span
                    key={`${em}-${i}`}
                    animate={playing ? { y: [0, -4, 0] } : { y: 0 }}
                    transition={{ duration: 1.6, delay: i * 0.15, repeat: Infinity }}
                    className="text-sm"
                  >
                    {em}
                  </motion.span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white transition hover:border-white/30"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Animated Cartoon Movie Stage */}
          <div className="relative grid items-center gap-6 lg:grid-cols-12">
            {/* Mascot Director */}
            <div className="flex items-center justify-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 lg:col-span-4">
              <CartoonDevBot primary={primary} accent={accent} playing={playing} />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  {currentAct.act}
                </span>
                <p className="font-display mt-1 text-sm font-bold text-white sm:text-base">
                  {currentAct.caption}
                </p>
                <span className="mt-2 inline-block rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                  {currentAct.badge}
                </span>
              </div>
            </div>

            {/* Moving IT Gadget Pipeline */}
            <div className="relative lg:col-span-8">
              {/* Animated Signal Beam behind gadgets */}
              <div className="pointer-events-none absolute top-1/2 right-4 left-4 hidden h-0.5 -translate-y-1/2 overflow-hidden bg-white/10 sm:block">
                <motion.div
                  animate={playing ? { x: ['-30%', '120%'] } : {}}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  style={{ background: 'var(--galaxy-button-gradient)' }}
                  className="h-full w-1/3 rounded-full"
                />
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <GadgetNode
                  emoji="💻"
                  label="Frontend UI"
                  sub="React + Tailwind"
                  delay={0}
                  primary={primary}
                  playing={playing}
                />
                <GadgetNode
                  emoji="⚙️"
                  label="Backend API"
                  sub="Node + Express"
                  delay={0.35}
                  primary={secondary}
                  playing={playing}
                />
                <GadgetNode
                  emoji="🗄️"
                  label="Data Layer"
                  sub="MySQL + MongoDB"
                  delay={0.7}
                  primary={accent}
                  playing={playing}
                />
                <GadgetNode
                  emoji="📱"
                  label="Responsive"
                  sub="Mobile + Web 🚀"
                  delay={1.05}
                  primary={primary}
                  playing={playing}
                />
              </div>
            </div>
          </div>

          {/* Scene Timeline Dots */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2">
              {MOVIE_ACTS.map((item, idx) => (
                <button
                  key={item.act}
                  type="button"
                  onClick={() => setActIdx(idx)}
                  aria-label={`Jump to ${item.act}`}
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: idx === actIdx ? '26px' : '8px',
                    background:
                      idx === actIdx
                        ? 'var(--galaxy-button-gradient)'
                        : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              🪐 Cosmic Workflow Pipeline
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
