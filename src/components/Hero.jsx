import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Tiny natural jungle-themed crown perched gracefully above the "P" in "Praveen G".
 * Uses small leaves, braided vine base, and subtle sunlit emerald/gold accents.
 */
function JungleCrown() {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-[0.38em] -left-[0.06em] h-[0.46em] w-[0.72em] -rotate-[12deg] drop-shadow-[0_2px_6px_rgba(3,10,6,0.85)]"
    >
      <defs>
        <linearGradient id="jc-leaf-dark" x1="8" y1="36" x2="52" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#145c3b" />
          <stop offset="55%" stopColor="#4c8c42" />
          <stop offset="100%" stopColor="#9cc45e" />
        </linearGradient>
        <linearGradient id="jc-leaf-gold" x1="20" y1="32" x2="44" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2f7543" />
          <stop offset="65%" stopColor="#9cc45e" />
          <stop offset="100%" stopColor="#e8cb88" />
        </linearGradient>
        <linearGradient id="jc-vine-band" x1="10" y1="35" x2="54" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1a4e31" />
          <stop offset="50%" stopColor="#6c8e3d" />
          <stop offset="100%" stopColor="#1a4e31" />
        </linearGradient>
      </defs>

      {/* Center tall leaf peak */}
      <path
        d="M32 4C27 13 24 22 25 32H39C40 22 37 13 32 4Z"
        fill="url(#jc-leaf-gold)"
        stroke="#0c2618"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M32 7V31" stroke="#e8cb88" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />

      {/* Left angled leaf tip */}
      <path
        d="M11 14C11 22 15 28 21 32L27 29C25 22 20 17 11 14Z"
        fill="url(#jc-leaf-dark)"
        stroke="#0c2618"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M13 16C17 20 20 24 23 30" stroke="#c8e094" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" />

      {/* Right angled leaf tip */}
      <path
        d="M53 14C53 22 49 28 43 32L37 29C39 22 44 17 53 14Z"
        fill="url(#jc-leaf-dark)"
        stroke="#0c2618"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M51 16C47 20 44 24 41 30" stroke="#c8e094" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" />

      {/* Tiny side curling vine tendrils */}
      <path
        d="M11 32C6 31 5 26 8 24"
        stroke="#7fa94e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M53 32C58 31 59 26 56 24"
        stroke="#7fa94e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Braided natural vine crown band */}
      <path
        d="M11 32C20 35 44 35 53 32L51 37C42 39.5 22 39.5 13 37L11 32Z"
        fill="url(#jc-vine-band)"
        stroke="#0c2618"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 34.5C24 36.2 40 36.2 48 34.5"
        stroke="#d6a84f"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Tiny sunlit dewdrop jewels on leaf tips */}
      <circle cx="32" cy="18" r="2.1" fill="#f3dc9a" stroke="#16472c" strokeWidth="0.8" />
      <circle cx="19" cy="24" r="1.4" fill="#d9eeab" />
      <circle cx="45" cy="24" r="1.4" fill="#d9eeab" />
    </svg>
  );
}

/**
 * Small crisp botanical SVG leaf sprite for surrounding the portrait frame.
 */
function SmallLeaf({ variant = 0, className = '', style }) {
  const fills = [
    ['#155b38', '#4e8d44', '#9bc25f'],
    ['#104328', '#337542', '#7da850'],
    ['#22522d', '#628a3d', '#c6d687'],
  ];
  const [c0, c1, c2] = fills[variant % fills.length];
  const gradId = `hero-sl-${variant}`;

  return (
    <svg viewBox="0 0 36 52" fill="none" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="6" y1="48" x2="30" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c0} />
          <stop offset="55%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <path
        d="M18 2C7 13 3 27 8 40C11 46 15 49 18 50C21 49 25 46 28 40C33 27 29 13 18 2Z"
        fill={`url(#${gradId})`}
        stroke="#0a2115"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path
        d="M18 5V48"
        stroke="#e6eab8"
        strokeOpacity="0.48"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M18 18L11 13M18 26L25 20M18 33L11 28M18 39L24 34"
        stroke="#dce8b5"
        strokeOpacity="0.28"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Curated small, elegant leaves ringing the portrait frame (most tiny & delicate)
const SURROUND_LEAVES = [
  // Top-left cluster
  { id: 'tl-1', className: '-top-2 left-1 w-6 sm:w-7', rot: -42, variant: 0, side: 'l', delay: '0s' },
  { id: 'tl-2', className: 'top-3 -left-2.5 w-4 sm:w-5', rot: -74, variant: 1, side: 'l', delay: '0.7s' },
  // Left edge
  { id: 'l-1', className: 'top-[40%] -left-3.5 w-5 sm:w-6', rot: -96, variant: 2, side: 'l', delay: '1.2s' },
  // Bottom-left cluster
  { id: 'bl-1', className: 'bottom-2 -left-2 w-6 sm:w-7', rot: -132, variant: 0, side: 'l', delay: '0.4s' },
  { id: 'bl-2', className: '-bottom-2.5 left-5 w-4 sm:w-5', rot: -158, variant: 1, side: 'l', delay: '1.8s' },
  // Top-right cluster
  { id: 'tr-1', className: '-top-2 right-1 w-6 sm:w-7', rot: 42, variant: 1, side: 'r', delay: '0.3s' },
  { id: 'tr-2', className: 'top-3.5 -right-2.5 w-4 sm:w-5', rot: 74, variant: 2, side: 'r', delay: '1.1s' },
  // Right edge
  { id: 'r-1', className: 'top-[42%] -right-3.5 w-5 sm:w-6', rot: 98, variant: 0, side: 'r', delay: '1.5s' },
  // Bottom-right cluster
  { id: 'br-1', className: 'bottom-2 -right-2 w-6 sm:w-7', rot: 132, variant: 2, side: 'r', delay: '0.9s' },
  { id: 'br-2', className: '-bottom-2.5 right-5 w-4 sm:w-5', rot: 158, variant: 0, side: 'r', delay: '2s' },
];

// Sparkle vectors bursting outward gently around the leaf ring
const SPARKLE_POSITIONS = [
  { x: '8%', y: '14%', dx: -22, dy: -20, size: 7, color: '#f3dc9a' },
  { x: '88%', y: '12%', dx: 24, dy: -18, size: 6, color: '#d7efaa' },
  { x: '-2%', y: '48%', dx: -28, dy: -4, size: 5.5, color: '#e8cb88' },
  { x: '102%', y: '46%', dx: 26, dy: -6, size: 6.5, color: '#f3dc9a' },
  { x: '12%', y: '86%', dx: -20, dy: 20, size: 6, color: '#c4e692' },
  { x: '88%', y: '88%', dx: 20, dy: 20, size: 7, color: '#f3dc9a' },
  { x: '50%', y: '0%', dx: 2, dy: -24, size: 5, color: '#d7efaa' },
  { x: '50%', y: '100%', dx: -4, dy: 22, size: 5, color: '#e8cb88' },
  { x: '26%', y: '6%', dx: -14, dy: -22, size: 4.5, color: '#f3dc9a' },
  { x: '76%', y: '94%', dx: 12, dy: 24, size: 4.5, color: '#c4e692' },
];

export default function Hero() {
  const [burstKey, setBurstKey] = useState(0);
  const [isRustling, setIsRustling] = useState(false);
  const cooldownRef = useRef(false);
  const timerRef = useRef(null);

  const triggerLeafMagic = useCallback(() => {
    if (cooldownRef.current) return;
    cooldownRef.current = true;
    setIsRustling(true);
    setBurstKey((k) => k + 1);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsRustling(false);
      cooldownRef.current = false;
    }, 820);
  }, []);

  const scrollToBasecamp = () => {
    const el = document.getElementById('basecamp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Split "Praveen G" so the tiny jungle crown perches precisely over "P"
  const firstLetter = PROFILE.name.charAt(0);
  const restOfName = PROFILE.name.slice(1);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pt-24 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-20"
    >
      {/* Subtle atmospheric center scrim for crisp serif legibility over sunlit canopy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 66% 54% at 50% 48%, rgba(7, 20, 13, 0.62) 0%, rgba(7, 20, 13, 0.28) 55%, transparent 100%)',
        }}
      />

      {/* Editorial Jungle Clearing Stack */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Compact Personal Photo Framed with Delicate Jungle Leaves & Natural Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-5 sm:mb-7"
        >
          <button
            type="button"
            onClick={triggerLeafMagic}
            onMouseEnter={triggerLeafMagic}
            onTouchStart={triggerLeafMagic}
            onFocus={triggerLeafMagic}
            aria-label={`${PROFILE.name} portrait — hover or tap leaves for sparkle effect`}
            data-cursor="card"
            className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8cb88]/70 sm:h-32 sm:w-32 md:h-36 md:w-36 lg:h-40 lg:w-40"
          >
            {/* Lightweight natural emerald-and-sunlight aura (radial gradient, no heavy blur) */}
            <span
              aria-hidden="true"
              className="hero-aura pointer-events-none absolute -inset-6 rounded-full sm:-inset-8"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 168, 79, 0.28) 0%, rgba(92, 152, 74, 0.24) 38%, rgba(23, 107, 69, 0.12) 60%, transparent 74%)',
              }}
            />

            {/* Real photographic delicate trailing vine sprigs flanking sides */}
            <img
              src="/images/jungle/sprig-left.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              className={`pointer-events-none absolute -top-2 -left-5 z-0 h-[82%] w-auto select-none object-contain opacity-85 transition-transform duration-500 sm:-left-7 ${
                isRustling ? 'hero-leaf-rustle-l' : ''
              }`}
            />
            <img
              src="/images/jungle/sprig-right.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              className={`pointer-events-none absolute -top-2 -right-5 z-0 h-[80%] w-auto select-none object-contain opacity-85 transition-transform duration-500 sm:-right-7 ${
                isRustling ? 'hero-leaf-rustle-r' : ''
              }`}
            />

            {/* Delicate small jungle leaves ringing the circular portrait */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
              {SURROUND_LEAVES.map((leaf) => (
                <span
                  key={leaf.id}
                  className={`absolute ${leaf.className} origin-bottom transition-transform duration-300`}
                  style={{ '--lr': `${leaf.rot}deg`, transform: `rotate(${leaf.rot}deg)` }}
                >
                  <span
                    className={`block ${
                      isRustling
                        ? leaf.side === 'l'
                          ? 'hero-leaf-rustle-l'
                          : 'hero-leaf-rustle-r'
                        : 'hero-leaf-idle'
                    }`}
                    style={{
                      '--lr': '0deg',
                      animationDelay: isRustling ? '0s' : leaf.delay,
                    }}
                  >
                    <SmallLeaf
                      variant={leaf.variant}
                      className="h-auto w-full drop-shadow-[0_2px_5px_rgba(3,10,6,0.72)]"
                    />
                  </span>
                </span>
              ))}
            </span>

            {/* Thin golden-emerald botanical border ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[3px] z-10 rounded-full transition-all duration-500 group-hover:scale-[1.03]"
              style={{
                background:
                  'conic-gradient(from 210deg, rgba(232,203,136,0.75), rgba(139,175,85,0.65), rgba(23,107,69,0.55), rgba(214,168,79,0.7), rgba(232,203,136,0.75))',
              }}
            />

            {/* Actual Personal Photo (1:1 aspect ratio, zero distortion) */}
            <span className="relative z-10 block h-full w-full overflow-hidden rounded-full border-2 border-[#08160f] bg-[#0b1f15] shadow-[0_12px_30px_-10px_rgba(2,9,5,0.92)]">
              <img
                src={PROFILE.profileHeroImage}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                width={420}
                height={420}
                fetchPriority="high"
                decoding="async"
                className="aspect-square h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
            </span>

            {/* Golden-Emerald Leaf Sparkle Burst on Hover / Touch */}
            {burstKey > 0 && (
              <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
                {SPARKLE_POSITIONS.map((sp, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 16 16"
                    className="hero-sparkle absolute"
                    style={{
                      left: sp.x,
                      top: sp.y,
                      width: sp.size * 2,
                      height: sp.size * 2,
                      '--sx': `${sp.dx}px`,
                      '--sy': `${sp.dy}px`,
                      animationDelay: `${i * 0.03}s`,
                      filter: `drop-shadow(0 0 4px ${sp.color})`,
                    }}
                  >
                    <path
                      d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
                      fill={sp.color}
                    />
                  </svg>
                ))}
              </span>
            )}
          </button>
        </motion.div>

        {/* Minimal Eyebrow with Hairline Golden Dividers */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3.5 flex items-center gap-3 sm:mb-4 sm:gap-5"
        >
          <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#d6a84f]/75 sm:w-12" />
          <span className="font-mono text-[10px] font-medium tracking-[0.28em] text-[#e8cb88] uppercase drop-shadow-[0_1px_6px_rgba(4,12,8,0.85)] sm:text-xs">
            Portfolio &bull; {PROFILE.location}
          </span>
          <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#d6a84f]/75 sm:w-12" />
        </motion.div>

        {/* Monumental Editorial Serif Name with Small Jungle Crown Above "P" */}
        <h1 className="font-display pt-[0.24em] text-[2.75rem] leading-[1.08] font-semibold tracking-[-0.02em] text-[#f2efe6] drop-shadow-[0_6px_24px_rgba(3,10,6,0.78)] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          <span className="relative inline-block">
            <JungleCrown />
            <span className="text-gold-gradient">{firstLetter}</span>
          </span>
          <span className="text-gold-gradient">{restOfName}</span>
        </h1>

        {/* Role Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-display text-lg font-normal tracking-wide text-[#f2efe6]/95 drop-shadow-[0_3px_14px_rgba(3,10,6,0.82)] sm:mt-4 sm:text-2xl lg:text-[1.65rem]"
        >
          {PROFILE.role}
        </motion.p>

        {/* Restrained One-line Craft Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="mt-2 font-mono text-[10.5px] tracking-[0.2em] text-[#b6c0b2] uppercase drop-shadow-[0_2px_8px_rgba(3,10,6,0.85)] sm:text-xs"
        >
          React &bull; Node.js &bull; Databases
        </motion.p>

        {/* Primary Cinematic Scroll CTA */}
        <motion.button
          type="button"
          onClick={scrollToBasecamp}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          data-cursor="pointer"
          className="jungle-btn-primary group mt-7 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-wide sm:mt-8 sm:px-8 sm:py-3.5"
        >
          <span>Enter the Jungle</span>
          <ArrowDown className="h-4 w-4 text-[#e8cb88] transition-transform duration-300 group-hover:translate-y-1" />
        </motion.button>
      </motion.div>

      {/* Subtle Bottom Scroll Thread Cue */}
      <motion.button
        type="button"
        onClick={scrollToBasecamp}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.65 }}
        aria-label="Scroll into Basecamp"
        data-cursor="pointer"
        className="group absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#e8cb88]/80 transition-colors hover:text-[#f8eed2] sm:bottom-6"
      >
        <span className="font-mono text-[9px] tracking-[0.32em] uppercase drop-shadow-[0_1px_6px_rgba(3,10,6,0.9)]">
          Scroll
        </span>
        <span className="relative h-8 w-px overflow-hidden bg-[#f2efe6]/15 sm:h-10">
          <span className="animate-scroll-thread absolute inset-0 bg-gradient-to-b from-[#e8cb88] via-[#d6a84f] to-transparent" />
        </span>
      </motion.button>
    </section>
  );
}
