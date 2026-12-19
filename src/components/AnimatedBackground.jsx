import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/themeConfig';
import universeVideo from '../assets/video/Untitled design (1).mp4';

/* ============================================================================
   Crisp SVG Developer / Tech / ID Logos rendered INSIDE Small 3D Sticker Buttons
   ============================================================================ */
function HtmlLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" fill="#f97316" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#fb923c" />
      <path d="M7.5 8h9l-.3 2.5H10l.2 2h5.7l-.5 5-3.4 1-3.4-1-.2-2.2h2.2l.1 1 1.3.4 1.3-.4.2-1.8H8.1L7.5 8z" fill="#fff" />
    </svg>
  );
}

function CssLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" fill="#0284c7" />
      <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#38bdf8" />
      <path d="M7.5 8h9l-.3 2.2H11l.2 2h4.7l-.5 5-3.4 1-3.4-1-.2-2h2.2l.1.9 1.3.4 1.3-.4.2-1.7H8.5L7.5 8z" fill="#fff" />
    </svg>
  );
}

function JsLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#facc15" />
      <path d="M10.5 16.8c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8V11h1.5v5.8zm4.9 2.1c-1.4 0-2.4-.7-2.9-1.6l1.2-.8c.4.6.9 1 1.7 1 .7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.2.9-2.1 2.4-2.1 1.1 0 1.9.4 2.4 1.3l-1.2.8c-.3-.5-.7-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.1 1.2 2.1 2.5 0 1.4-1.1 2.3-2.7 2.3z" fill="#0f172a" />
    </svg>
  );
}

function ReactLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#22d3ee" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#38bdf8" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#818cf8" strokeWidth="1.6" transform="rotate(-60 12 12)" />
      <circle cx="12" cy="12" r="2" fill="#67e8f9" />
    </svg>
  );
}

function NodeLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#166534" stroke="#4ade80" strokeWidth="1.5" />
      <text x="12" y="14.5" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#bbf7d0" fontFamily="monospace">
        JS
      </text>
    </svg>
  );
}

function DbLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="6.5" ry="2.6" fill="#34d399" />
      <path d="M5.5 6.5v11c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6v-11" fill="#065f46" stroke="#34d399" strokeWidth="1.4" />
      <path d="M5.5 12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5" fill="none" stroke="#6ee7b7" strokeWidth="1.3" />
    </svg>
  );
}

function GitLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
      <circle cx="9" cy="8" r="1.8" fill="#f472b6" />
      <circle cx="9" cy="16" r="1.8" fill="#38bdf8" />
      <circle cx="15.5" cy="11" r="1.8" fill="#fde68a" />
      <path d="M9 9.8v4.4M9 12c3.5 0 4.8-.8 5.8-1.5" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DevIdCardSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.5" />
      <circle cx="7.5" cy="11" r="2.2" fill="#a855f7" />
      <path d="M5 16c.5-1.6 4.5-1.6 5 0" fill="#38bdf8" />
      <rect x="12" y="9" width="7" height="1.8" rx="0.9" fill="#67e8f9" />
      <rect x="12" y="13" width="5" height="1.6" rx="0.8" fill="#c084fc" />
    </svg>
  );
}

function TerminalLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#090d1f" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M6.5 9.5l3.5 2.5-3.5 2.5M11.5 14.5h5" fill="none" stroke="#67e8f9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ApiCloudLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M7 17.5h10.5a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 9.4 3.8 3.8 0 0 0 7 17.5z" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
      <circle cx="10.5" cy="13.5" r="1.1" fill="#fde68a" />
      <circle cx="14.5" cy="13.5" r="1.1" fill="#4ade80" />
    </svg>
  );
}

function TailwindLogoSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
        fill="#38bdf8"
      />
    </svg>
  );
}

/* Moving 3D Sticker Button definitions spanning the entire website background */
const MOVING_STICKERS = [
  {
    id: 'stk-react',
    label: 'React',
    emoji: '⚛️',
    Logo: ReactLogoSvg,
    tint: 'from-cyan-500/25 via-sky-500/20 to-indigo-600/25',
    top: '11%',
    left: '4%',
    driftX: [0, 42, -18, 0],
    driftY: [0, -24, 14, 0],
    rotZ: [-6, 4, -3, -6],
    duration: 14,
  },
  {
    id: 'stk-html',
    label: '</> HTML5',
    emoji: '🏷️',
    Logo: HtmlLogoSvg,
    tint: 'from-orange-500/25 via-amber-500/20 to-rose-500/20',
    top: '16%',
    left: '78%',
    driftX: [0, -36, 16, 0],
    driftY: [0, 22, -12, 0],
    rotZ: [5, -4, 6, 5],
    duration: 16,
  },
  {
    id: 'stk-devid',
    label: 'DEV ID',
    emoji: '🪪',
    Logo: DevIdCardSvg,
    tint: 'from-purple-500/30 via-fuchsia-500/20 to-cyan-500/25',
    top: '28%',
    left: '14%',
    driftX: [0, 52, 12, 0],
    driftY: [0, 18, -22, 0],
    rotZ: [-4, 6, -5, -4],
    duration: 17,
  },
  {
    id: 'stk-js',
    label: 'ES6+',
    emoji: '⚡',
    Logo: JsLogoSvg,
    tint: 'from-yellow-400/25 via-amber-500/20 to-orange-500/20',
    top: '34%',
    left: '84%',
    driftX: [0, -45, -10, 0],
    driftY: [0, -26, 18, 0],
    rotZ: [7, -5, 4, 7],
    duration: 15,
  },
  {
    id: 'stk-css',
    label: 'CSS3',
    emoji: '🎨',
    Logo: CssLogoSvg,
    tint: 'from-sky-500/25 via-blue-500/20 to-purple-500/25',
    top: '48%',
    left: '5%',
    driftX: [0, 46, -12, 0],
    driftY: [0, -20, 24, 0],
    rotZ: [-5, 5, -2, -5],
    duration: 18,
  },
  {
    id: 'stk-node',
    label: 'Node.js',
    emoji: '🚀',
    Logo: NodeLogoSvg,
    tint: 'from-emerald-500/25 via-green-500/20 to-teal-500/25',
    top: '55%',
    left: '82%',
    driftX: [0, -48, 18, 0],
    driftY: [0, 26, -16, 0],
    rotZ: [4, -7, 3, 4],
    duration: 16,
  },
  {
    id: 'stk-db',
    label: 'MongoDB',
    emoji: '🗄️',
    Logo: DbLogoSvg,
    tint: 'from-emerald-400/25 via-teal-500/20 to-cyan-500/25',
    top: '68%',
    left: '11%',
    driftX: [0, 38, -22, 0],
    driftY: [0, -28, 14, 0],
    rotZ: [-7, 4, -5, -7],
    duration: 19,
  },
  {
    id: 'stk-term',
    label: 'CLI >_',
    emoji: '💻',
    Logo: TerminalLogoSvg,
    tint: 'from-indigo-500/25 via-blue-500/20 to-cyan-500/25',
    top: '74%',
    left: '76%',
    driftX: [0, -40, 20, 0],
    driftY: [0, -22, 20, 0],
    rotZ: [5, -6, 5, 5],
    duration: 15,
  },
  {
    id: 'stk-git',
    label: 'GitHub',
    emoji: '🐙',
    Logo: GitLogoSvg,
    tint: 'from-fuchsia-500/25 via-purple-500/20 to-indigo-500/25',
    top: '85%',
    left: '19%',
    driftX: [0, 44, -15, 0],
    driftY: [0, -18, 16, 0],
    rotZ: [-4, 6, -3, -4],
    duration: 17,
  },
  {
    id: 'stk-tailwind',
    label: 'Tailwind',
    emoji: '🌊',
    Logo: TailwindLogoSvg,
    tint: 'from-cyan-400/25 via-sky-500/20 to-blue-600/25',
    top: '21%',
    left: '44%',
    driftX: [0, 35, -35, 0],
    driftY: [0, 22, -16, 0],
    rotZ: [3, -5, 4, 3],
    duration: 20,
  },
  {
    id: 'stk-api',
    label: 'REST API',
    emoji: '🔌',
    Logo: ApiCloudLogoSvg,
    tint: 'from-violet-500/25 via-purple-500/20 to-cyan-500/25',
    top: '62%',
    left: '48%',
    driftX: [0, -38, 32, 0],
    driftY: [0, -24, 18, 0],
    rotZ: [-5, 4, -6, -5],
    duration: 21,
  },
  {
    id: 'stk-build',
    label: 'Vite 3D',
    emoji: '📦',
    Logo: DevIdCardSvg,
    tint: 'from-pink-500/25 via-purple-500/20 to-amber-500/20',
    top: '88%',
    left: '68%',
    driftX: [0, -34, 24, 0],
    driftY: [0, -20, 12, 0],
    rotZ: [6, -4, 5, 6],
    duration: 18,
  },
];

/* Custom-created floating 3D die-cut Emoji Stickers */
const FLOATING_EMOJI_STICKERS = [
  { id: 'em-1', emoji: '🚀', top: '9%', left: '56%', dx: [0, 26, -18, 0], dy: [0, -18, 12, 0], dur: 11 },
  { id: 'em-2', emoji: '💻', top: '24%', left: '91%', dx: [0, -28, 10, 0], dy: [0, 20, -14, 0], dur: 13 },
  { id: 'em-3', emoji: '⚛️', top: '42%', left: '28%', dx: [0, 22, -24, 0], dy: [0, -22, 16, 0], dur: 14 },
  { id: 'em-4', emoji: '🎨', top: '58%', left: '63%', dx: [0, -25, 18, 0], dy: [0, 16, -20, 0], dur: 12 },
  { id: 'em-5', emoji: '⚡', top: '76%', left: '42%', dx: [0, 30, -16, 0], dy: [0, -24, 14, 0], dur: 15 },
  { id: 'em-6', emoji: '🛠️', top: '89%', left: '8%', dx: [0, 24, -12, 0], dy: [0, -16, 10, 0], dur: 13 },
  { id: 'em-7', emoji: '🌐', top: '14%', left: '24%', dx: [0, -20, 22, 0], dy: [0, 18, -14, 0], dur: 16 },
];

function MovingStickersLayer({ parallax }) {
  return (
    <div
      className="perspective-stage pointer-events-none absolute inset-0 overflow-hidden transition-transform duration-300 ease-out"
      style={{
        transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 12}px, 0)`,
      }}
    >
      {MOVING_STICKERS.map((sticker, idx) => {
        const { Logo } = sticker;
        return (
          <motion.div
            key={sticker.id}
            style={{
              top: sticker.top,
              left: sticker.left,
            }}
            animate={{
              x: sticker.driftX,
              y: sticker.driftY,
              rotateZ: sticker.rotZ,
              rotateX: [4, -8, 6, 4],
              rotateY: [-8, 10, -6, -8],
            }}
            transition={{
              duration: sticker.duration,
              delay: idx * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute ${idx % 3 === 2 ? 'hidden sm:block' : 'block'}`}
          >
            <div
              className={`sticker-3d inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-br ${sticker.tint} px-2.5 py-1.5 opacity-85 backdrop-blur-md sm:px-3 sm:py-1.5`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-xl border border-white/25 bg-[#070b1d]/85 shadow-inner">
                <Logo />
              </span>
              <span className="text-sm leading-none">{sticker.emoji}</span>
              <span className="font-mono text-[10px] font-bold tracking-tight text-white/95 sm:text-[11px]">
                {sticker.label}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Custom-Created 3D Floating Emoji Stickers */}
      {FLOATING_EMOJI_STICKERS.map((item, idx) => (
        <motion.div
          key={item.id}
          style={{ top: item.top, left: item.left }}
          animate={{
            x: item.dx,
            y: item.dy,
            rotateZ: [-8, 8, -8],
            rotateY: [-12, 12, -12],
          }}
          transition={{
            duration: item.dur,
            delay: idx * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute hidden md:block"
        >
          <span className="sticker-3d flex h-10 w-10 items-center justify-center rounded-2xl bg-[#090d22]/75 text-lg backdrop-blur-md">
            {item.emoji}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* 3D Rotating Wireframe Cube placed in background depth */
function FloatingCube3D({ size = 84, className = '' }) {
  const half = size / 2;
  const faceStyle = (transform) => ({ transform });

  return (
    <div
      className={`perspective-stage pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="cube-3d relative h-full w-full">
        <div className="cube-3d-face rounded-xl" style={faceStyle(`translateZ(${half}px)`)} />
        <div className="cube-3d-face rounded-xl" style={faceStyle(`rotateY(180deg) translateZ(${half}px)`)} />
        <div className="cube-3d-face rounded-xl" style={faceStyle(`rotateY(90deg) translateZ(${half}px)`)} />
        <div className="cube-3d-face rounded-xl" style={faceStyle(`rotateY(-90deg) translateZ(${half}px)`)} />
        <div className="cube-3d-face rounded-xl" style={faceStyle(`rotateX(90deg) translateZ(${half}px)`)} />
        <div className="cube-3d-face rounded-xl" style={faceStyle(`rotateX(-90deg) translateZ(${half}px)`)} />
      </div>
    </div>
  );
}

export default function AnimatedBackground() {
  const { universeMode } = useTheme();
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Subtle 3D mouse parallax for depth layers across both background modes
  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Ensure universe video plays smoothly whenever activated
  useEffect(() => {
    if (universeMode && videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }, [universeMode]);

  // Twinkling starfield & shooting stars canvas (active ONLY in normal background mode)
  useEffect(() => {
    if (universeMode) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId;

    const starPalette = ['#ffffff', '#e0f2fe', '#ddd6fe', '#bae6fd', '#fde68a', '#fbcfe8'];

    const createStars = () => {
      const stars = [];
      for (let i = 0; i < 190; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.45 + 0.45,
          alpha: Math.random() * 0.65 + 0.25,
          twinkleSpeed: Math.random() * 0.018 + 0.005,
          phase: Math.random() * Math.PI * 2,
          color: starPalette[Math.floor(Math.random() * starPalette.length)],
          crossFlare: Math.random() > 0.92,
        });
      }
      return stars;
    };

    let stars = [];
    const meteors = [];
    let lastMeteorAt = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars();
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const pulse = reducedMotion
          ? 1
          : 0.6 + 0.4 * Math.sin(time * s.twinkleSpeed * 0.06 + s.phase);
        const alpha = Math.max(0.1, Math.min(1, s.alpha * pulse));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.crossFlare && s.r > 1.2) {
          ctx.globalAlpha = alpha * 0.42;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 3.2, s.y);
          ctx.lineTo(s.x + s.r * 3.2, s.y);
          ctx.moveTo(s.x, s.y - s.r * 3.2);
          ctx.lineTo(s.x, s.y + s.r * 3.2);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        if (time - lastMeteorAt > 4400 && meteors.length < 2) {
          lastMeteorAt = time;
          meteors.push({
            x: Math.random() * width * 0.8 + width * 0.1,
            y: Math.random() * height * 0.35,
            vx: -(5.5 + Math.random() * 3.2),
            vy: 2.8 + Math.random() * 1.8,
            len: 95 + Math.random() * 60,
            life: 0,
            maxLife: 48,
          });
        }

        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;

          const progress = m.life / m.maxLife;
          const opacity =
            progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);

          const mag = Math.hypot(m.vx, m.vy);
          const tailX = m.x - (m.vx / mag) * m.len;
          const tailY = m.y - (m.vy / mag) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
          grad.addColorStop(0.35, `rgba(103, 232, 249, ${opacity * 0.7})`);
          grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [universeMode]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: 'var(--galaxy-bg)' }}
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        {universeMode ? (
          /* ================================================================
             MODE 1: AUTOPLAY UNIVERSE VIDEO + 3D MOVING STICKERS & EMOJIS
             ================================================================ */
          <motion.div
            key="universe-video-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={universeVideo}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            {/* Subtle gradient mood tint from active Gradient Theme */}
            <div
              className="absolute inset-0 opacity-45 mix-blend-screen transition-all duration-700"
              style={{
                background:
                  'radial-gradient(ellipse at 20% 20%, var(--galaxy-orb-1) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, var(--galaxy-orb-2) 0%, transparent 55%)',
              }}
            />
            {/* 3D Rotating Wireframe Cubes in depth over video */}
            <div
              className="perspective-stage absolute inset-0 opacity-45 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x * -12}px, ${parallax.y * -8}px, 0)`,
              }}
            >
              <FloatingCube3D
                size={70}
                className="absolute top-[18%] left-[7%] hidden sm:block"
              />
              <FloatingCube3D
                size={58}
                className="absolute bottom-[18%] right-[8%] hidden md:block"
              />
            </div>

            {/* Custom-created 3D Moving Stickers & Emojis floating over Autoplay Video */}
            <MovingStickersLayer parallax={parallax} />

            {/* Balanced cosmic readability scrim so foreground UI stays crisp */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(3,4,12,0.16) 0%, rgba(3,4,12,0.44) 100%)',
              }}
            />
          </motion.div>
        ) : (
          /* ================================================================
             MODE 2: NORMAL 3D GRADIENT + MOVING WEB-DEV STICKER BACKGROUND
             ================================================================ */
          <motion.div
            key="normal-3d-sticker-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {/* 1. User-Selected Dynamic Gradient Base */}
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{ background: 'var(--galaxy-bg-radial)' }}
            />

            {/* 2. Animated 3D Gradient Nebula Orbs */}
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 -left-24 h-[46vh] w-[46vh] rounded-full blur-[90px]"
              style={{ background: 'var(--galaxy-orb-1)' }}
            />
            <motion.div
              animate={{ scale: [1.05, 0.92, 1.05], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-[-6rem] bottom-[8%] h-[44vh] w-[44vh] rounded-full blur-[95px]"
              style={{ background: 'var(--galaxy-orb-2)' }}
            />
            <motion.div
              animate={{ y: [0, -25, 0], opacity: [0.45, 0.72, 0.45] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[38%] left-[35%] h-[36vh] w-[42vw] rounded-full blur-[110px]"
              style={{ background: 'var(--galaxy-orb-3)' }}
            />

            {/* 3. Twinkling Starfield & Shooting Meteors */}
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

            {/* 4. Mandatory 3D Perspective Receding Cyber Floor Grid */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden opacity-55">
              <div
                className="grid-3d-floor absolute -inset-x-[35%] bottom-0 h-[135%]"
                style={{
                  maskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.35) 55%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.35) 55%, transparent 100%)',
                }}
              />
            </div>

            {/* 5. 3D Parallax Stage: Rotating 3D Cubes + 3D Gyroscope Rings + 3D Planets */}
            <div
              className="perspective-stage absolute inset-0 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0)`,
              }}
            >
              {/* 3D Rotating Wireframe Cubes in depth */}
              <FloatingCube3D
                size={76}
                className="absolute top-[19%] left-[7%] opacity-60 hidden sm:block"
              />
              <FloatingCube3D
                size={62}
                className="absolute bottom-[20%] right-[8%] opacity-55 hidden md:block"
              />

              {/* 3D Tilted Gyroscope Orbital Rings */}
              <div className="preserve-3d absolute inset-0 flex items-center justify-center opacity-50">
                <motion.div
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  style={{
                    transform: 'rotateX(68deg) rotateY(-18deg)',
                    borderColor: 'var(--galaxy-border-accent)',
                    boxShadow: '0 0 40px -10px var(--galaxy-glow)',
                  }}
                  className="h-[520px] w-[520px] rounded-full border-2 border-dashed sm:h-[760px] sm:w-[760px]"
                />
                <motion.div
                  animate={{ rotateZ: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{
                    transform: 'rotateX(72deg) rotateY(22deg)',
                    borderColor: 'var(--galaxy-primary)',
                  }}
                  className="absolute h-[360px] w-[360px] rounded-full border opacity-45 sm:h-[540px] sm:w-[540px]"
                />
              </div>

              {/* 3D Shaded Ringed Planet (Upper Right) */}
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[8%] right-[-2.5rem] h-40 w-48 opacity-75 sm:right-[4%] sm:h-52 sm:w-60"
              >
                <svg viewBox="0 0 260 220" className="h-full w-full overflow-visible">
                  <defs>
                    <radialGradient id="saturn3d" cx="32%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="32%" stopColor="#c084fc" />
                      <stop offset="72%" stopColor="#312e81" />
                      <stop offset="100%" stopColor="#050714" />
                    </radialGradient>
                    <linearGradient id="ring3d" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(103,232,249,0.1)" />
                      <stop offset="45%" stopColor="rgba(196,181,253,0.72)" />
                      <stop offset="100%" stopColor="rgba(56,189,248,0.12)" />
                    </linearGradient>
                    <clipPath id="ringFront">
                      <rect x="0" y="110" width="260" height="110" />
                    </clipPath>
                    <clipPath id="ringBack">
                      <rect x="0" y="0" width="260" height="110" />
                    </clipPath>
                  </defs>
                  <g transform="rotate(-18 130 110)" clipPath="url(#ringBack)">
                    <ellipse cx="130" cy="110" rx="106" ry="26" fill="none" stroke="url(#ring3d)" strokeWidth="7" opacity="0.7" />
                  </g>
                  <circle cx="130" cy="110" r="46" fill="url(#saturn3d)" />
                  <g transform="rotate(-18 130 110)" clipPath="url(#ringFront)">
                    <ellipse cx="130" cy="110" rx="106" ry="26" fill="none" stroke="url(#ring3d)" strokeWidth="8" opacity="0.9" />
                  </g>
                </svg>
              </motion.div>
            </div>

            {/* 6. MOVING 3D WEB-DEVELOPMENT STICKER BUTTONS & EMOJIS (Mainly Stickers!) */}
            <MovingStickersLayer parallax={parallax} />

            {/* Subtle top/bottom vignette keeping cards & hero super readable */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(3,4,12,0.16) 0%, rgba(3,4,12,0.12) 55%, rgba(3,4,12,0.68) 100%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
