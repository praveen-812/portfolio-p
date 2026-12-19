import { motion } from 'framer-motion';

function StreetLampPost({ side, isOn, onToggle }) {
  const isLeft = side === 'left';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={
        isOn
          ? 'Turn off modern street lights and switch to normal 3D background'
          : 'Turn on modern street lights and play universe video background'
      }
      aria-pressed={isOn}
      className={`group relative flex cursor-pointer flex-col focus:outline-none ${
        isLeft ? 'items-start' : 'items-end'
      }`}
    >
      {/* Volumetric 3D Light Cone shining strictly OUTSIDE the portrait image */}
      <motion.div
        initial={false}
        animate={{
          opacity: isOn ? 0.92 : 0,
          scaleY: isOn ? 1 : 0.72,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: 'top center',
          clipPath: 'polygon(34% 0%, 66% 0%, 100% 100%, 0% 100%)',
          background:
            'linear-gradient(to bottom, rgba(103, 232, 249, 0.42) 0%, rgba(168, 85, 247, 0.16) 52%, transparent 100%)',
        }}
        className={`pointer-events-none absolute top-[22px] -z-10 h-[250px] w-[108px] blur-[2px] sm:h-[305px] sm:w-[130px] ${
          isLeft ? '-left-[42px] rotate-[10deg]' : '-right-[42px] -rotate-[10deg]'
        }`}
        aria-hidden="true"
      />

      {/* Soft Outer Ambient Halo around Lamp Head (outside image) */}
      <motion.div
        initial={false}
        animate={{ opacity: isOn ? 0.75 : 0, scale: isOn ? 1 : 0.6 }}
        transition={{ duration: 0.35 }}
        className={`pointer-events-none absolute top-0 -z-10 h-16 w-16 rounded-full bg-cyan-300/35 blur-xl ${
          isLeft ? '-left-3' : '-right-3'
        }`}
        aria-hidden="true"
      />

      {/* Modern Architectural Street Light SVG (outward-facing arm, pole & 3D stepped base) */}
      <svg
        viewBox="0 0 92 310"
        className={`h-[240px] w-[70px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] sm:h-[300px] sm:w-[86px] ${
          isLeft ? '-scale-x-100' : ''
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`poleGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="48%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={`baseGrad-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d1a" />
          </linearGradient>
          <linearGradient id={`ledGlow-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isOn ? '#67e8f9' : '#334155'} />
            <stop offset="50%" stopColor={isOn ? '#ffffff' : '#475569'} />
            <stop offset="100%" stopColor={isOn ? '#a855f7' : '#334155'} />
          </linearGradient>
        </defs>

        {/* Sleek Curved Modern Street Lamp Arm pointing outward (away from image) */}
        <path
          d="M24 268 L24 44 C24 22, 34 14, 58 14 L74 14"
          fill="none"
          stroke={`url(#poleGrad-${side})`}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Neon Accent Strip along Pole */}
        <path
          d="M24 260 L24 52"
          fill="none"
          stroke={isOn ? '#67e8f9' : 'rgba(148,163,184,0.22)'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Modern Slim Rectangular LED Street-Light Fixture Head */}
        <rect
          x="50"
          y="9"
          width="34"
          height="11"
          rx="5"
          fill="#0f172a"
          stroke={isOn ? '#67e8f9' : 'rgba(148,163,184,0.4)'}
          strokeWidth="1.5"
        />
        {/* Glowing LED Diffuser Strip under Street Light Head */}
        <rect
          x="54"
          y="18"
          width="26"
          height="4.5"
          rx="2.2"
          fill={`url(#ledGlow-${side})`}
        />

        {/* Grounded 3D Modern Street-Light Pedestal & Base */}
        <rect
          x="15"
          y="258"
          width="18"
          height="24"
          rx="4"
          fill={`url(#baseGrad-${side})`}
          stroke={isOn ? '#67e8f9' : 'rgba(255,255,255,0.18)'}
          strokeWidth="1.2"
        />
        {/* Wide Heavy 3D Stepped Base Plate */}
        <path
          d="M6 282 L42 282 L46 296 L2 296 Z"
          fill={`url(#baseGrad-${side})`}
          stroke={isOn ? '#67e8f9' : 'rgba(255,255,255,0.2)'}
          strokeWidth="1.4"
        />
        {/* Base LED Indicator Ring */}
        <rect
          x="10"
          y="287"
          width="28"
          height="3.2"
          rx="1.6"
          fill={isOn ? '#22d3ee' : '#334155'}
        />
      </svg>
    </motion.button>
  );
}

export default function ModernStreetLights({ isOn, onToggle }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex flex-col justify-end">
      {/* Left & Right Corner Modern Street Lights anchored OUTSIDE bottom corners of image */}
      <div className="pointer-events-auto flex w-full items-end justify-between">
        <div className="-ml-11 sm:-ml-16">
          <StreetLampPost side="left" isOn={isOn} onToggle={onToggle} />
        </div>
        <div className="-mr-11 sm:-mr-16">
          <StreetLampPost side="right" isOn={isOn} onToggle={onToggle} />
        </div>
      </div>

      {/* Bottom 3D Street-Light Base Platform & Interactive Trigger below Image */}
      <div className="pointer-events-auto relative z-20 mx-auto -mt-3 flex w-full max-w-[260px] flex-col items-center sm:max-w-[320px]">
        <div
          className="h-2.5 w-full rounded-full border transition-all duration-500"
          style={{
            borderColor: isOn ? 'rgba(103, 232, 249, 0.65)' : 'rgba(255, 255, 255, 0.16)',
            background: isOn
              ? 'linear-gradient(90deg, rgba(34,211,238,0.35) 0%, rgba(168,85,247,0.45) 50%, rgba(34,211,238,0.35) 100%)'
              : 'linear-gradient(90deg, rgba(30,41,59,0.9), rgba(51,65,85,0.9), rgba(30,41,59,0.9))',
            boxShadow: isOn ? '0 0 24px rgba(34, 211, 238, 0.55)' : '0 8px 20px rgba(0,0,0,0.65)',
          }}
        />

        <motion.button
          type="button"
          onClick={onToggle}
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.96, y: 1 }}
          aria-pressed={isOn}
          className="sticker-3d mt-2 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2 font-mono text-[11px] font-bold text-white transition-all duration-300"
          style={{
            background: isOn
              ? 'var(--galaxy-button-gradient)'
              : 'linear-gradient(145deg, rgba(15,23,42,0.95), rgba(30,41,59,0.9))',
            borderColor: isOn ? 'rgba(103, 232, 249, 0.85)' : 'rgba(255, 255, 255, 0.25)',
          }}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              isOn ? 'bg-cyan-200 shadow-[0_0_12px_#67e8f9]' : 'bg-slate-400'
            }`}
          />
          <span>
            {isOn ? '🌌 Universe Autoplay: ON' : '⚡ Street Light: Play Universe'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
