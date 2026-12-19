import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Clearly visible, detailed tropical jungle crown perched above "P" in "Praveen G".
 * Uses 5 layered leaf blades, tiny curling vines, emerald highlights, dewdrop gems,
 * and gentle floating animation.
 */
function JungleCrown() {
  return (
    <svg
      viewBox="0 0 92 60"
      fill="none"
      aria-hidden="true"
      className="crown-float pointer-events-none absolute -top-[0.68em] -left-[0.16em] h-[0.76em] w-[1.18em] -rotate-[10deg]"
      style={{
        filter:
          'drop-shadow(0 0 12px rgba(102, 206, 102, 0.65)) drop-shadow(0 4px 10px rgba(3, 10, 6, 0.88))',
      }}
    >
      <defs>
        <linearGradient id="jc-leaf-dark" x1="12" y1="52" x2="74" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f4f2f" />
          <stop offset="50%" stopColor="#388a42" />
          <stop offset="100%" stopColor="#a0db64" />
        </linearGradient>
        <linearGradient id="jc-leaf-bright" x1="28" y1="46" x2="64" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1b6b3a" />
          <stop offset="58%" stopColor="#86cc54" />
          <stop offset="100%" stopColor="#eef8ad" />
        </linearGradient>
        <linearGradient id="jc-vine-band" x1="12" y1="50" x2="80" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#144329" />
          <stop offset="50%" stopColor="#6ea847" />
          <stop offset="100%" stopColor="#144329" />
        </linearGradient>
      </defs>

      {/* Outer curling vine tendrils with tiny buds */}
      <path d="M14 45C6 43 4 36 9 31" stroke="#82ca5a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M78 45C86 43 88 36 83 31" stroke="#82ca5a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="9" cy="30" r="2.2" fill="#cef49b" />
      <circle cx="83" cy="30" r="2.2" fill="#cef49b" />

      {/* Center tall royal leaf spire */}
      <path
        d="M46 3C38 16 34 30 36 46H56C58 30 54 16 46 3Z"
        fill="url(#jc-leaf-bright)"
        stroke="#092114"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M46 7V44" stroke="#f3f9c8" strokeOpacity="0.78" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M46 20L39 14M46 27L53 21M46 35L39 30" stroke="#e4f5b2" strokeOpacity="0.52" strokeWidth="0.95" strokeLinecap="round" />

      {/* Left-mid pointed leaf blade */}
      <path
        d="M26 13C24 25 27 36 34 45L42 40C39 29 33 19 26 13Z"
        fill="url(#jc-leaf-dark)"
        stroke="#092114"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M27 16C31 25 35 33 38 41" stroke="#d5f0a2" strokeOpacity="0.62" strokeWidth="1" strokeLinecap="round" />

      {/* Right-mid pointed leaf blade */}
      <path
        d="M66 13C68 25 65 36 58 45L50 40C53 29 59 19 66 13Z"
        fill="url(#jc-leaf-dark)"
        stroke="#092114"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M65 16C61 25 57 33 54 41" stroke="#d5f0a2" strokeOpacity="0.62" strokeWidth="1" strokeLinecap="round" />

      {/* Far-left small leaf tip */}
      <path
        d="M11 25C12 34 17 41 25 45L30 41C26 33 19 27 11 25Z"
        fill="url(#jc-leaf-dark)"
        stroke="#092114"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Far-right small leaf tip */}
      <path
        d="M81 25C80 34 75 41 67 45L62 41C66 33 73 27 81 25Z"
        fill="url(#jc-leaf-dark)"
        stroke="#092114"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Braided natural vine crown band */}
      <path
        d="M13 44C26 49 66 49 79 44L76 52C63 56 29 56 16 52L13 44Z"
        fill="url(#jc-vine-band)"
        stroke="#092114"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M21 48.5C34 51.5 58 51.5 71 48.5"
        stroke="#eed28e"
        strokeOpacity="0.78"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Sunlit dewdrop emerald/gold jewels */}
      <circle cx="46" cy="24" r="3.2" fill="#f7e7aa" stroke="#134227" strokeWidth="1" />
      <circle cx="31" cy="31" r="2.1" fill="#d9f7aa" />
      <circle cx="61" cy="31" r="2.1" fill="#d9f7aa" />
      <circle cx="46" cy="50" r="2.4" fill="#e8cb88" stroke="#103620" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Tiny slender curved tropical branch & fern frond framing the Hero portrait sanctuary.
 */
function FernFrond({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 64 110"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
    >
      <defs>
        <linearGradient id="hfern-g" x1="10" y1="108" x2="54" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#124729" />
          <stop offset="55%" stopColor="#3e843f" />
          <stop offset="100%" stopColor="#94cc5e" />
        </linearGradient>
      </defs>
      {/* Curved central stem */}
      <path
        d="M32 106C28 74 28 42 36 6"
        stroke="#528238"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Paired small delicate fern leaflets */}
      {[
        { y: 90, w: 18 },
        { y: 76, w: 22 },
        { y: 62, w: 21 },
        { y: 48, w: 18 },
        { y: 34, w: 14 },
        { y: 22, w: 10 },
      ].map((pair, idx) => (
        <g key={idx}>
          <path
            d={`M31 ${pair.y}C${31 - pair.w} ${pair.y - 4} ${31 - pair.w * 1.15} ${pair.y - 12} ${31 - pair.w * 0.45} ${pair.y - 12}C${31 - pair.w * 0.1} ${pair.y - 8} 31 ${pair.y - 4} 31 ${pair.y}Z`}
            fill="url(#hfern-g)"
            fillOpacity="0.92"
          />
          <path
            d={`M31 ${pair.y - 2}C${31 + pair.w} ${pair.y - 6} ${31 + pair.w * 1.15} ${pair.y - 14} ${31 + pair.w * 0.45} ${pair.y - 14}C${31 + pair.w * 0.1} ${pair.y - 10} 31 ${pair.y - 6} 31 ${pair.y - 2}Z`}
            fill="url(#hfern-g)"
            fillOpacity="0.88"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Small crisp botanical leaf accents tucked around the sculpted jungle frame.
 */
function TropicalLeafAccent({ variant = 0, className = '' }) {
  const fills = [
    ['#145b36', '#468a42', '#9cd160'],
    ['#0f4226', '#2f723e', '#76a84c'],
    ['#1f532c', '#618f3d', '#c9de89'],
  ];
  const [c0, c1, c2] = fills[variant % fills.length];
  const gradId = `hero-tl-${variant}`;

  return (
    <svg viewBox="0 0 40 56" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="6" y1="52" x2="34" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c0} />
          <stop offset="55%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <path
        d="M20 2C7 14 2 30 8 44C12 50 16 53 20 54C24 53 28 50 32 44C38 30 33 14 20 2Z"
        fill={`url(#${gradId})`}
        stroke="#081e12"
        strokeOpacity="0.52"
        strokeWidth="1"
      />
      <path d="M20 5V51" stroke="#e4eeb6" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      <path
        d="M20 19L12 13M20 28L28 21M20 37L12 31M20 44L27 38"
        stroke="#dcf0b4"
        strokeOpacity="0.32"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Sparkle bursts radiating around the organic jungle photo composition
const SPARKLE_POSITIONS = [
  { x: '6%', y: '16%', dx: -24, dy: -22, size: 7, color: '#f3dc9a' },
  { x: '94%', y: '12%', dx: 26, dy: -20, size: 6.5, color: '#b9f084' },
  { x: '-4%', y: '48%', dx: -30, dy: -6, size: 6, color: '#d7f7a8' },
  { x: '104%', y: '46%', dx: 28, dy: -8, size: 6.5, color: '#f3dc9a' },
  { x: '12%', y: '88%', dx: -20, dy: 22, size: 6, color: '#9ee670' },
  { x: '88%', y: '86%', dx: 22, dy: 22, size: 7, color: '#f3dc9a' },
  { x: '48%', y: '-2%', dx: 0, dy: -26, size: 5.5, color: '#b9f084' },
  { x: '52%', y: '102%', dx: -2, dy: 24, size: 5.5, color: '#e8cb88' },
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
    }, 840);
  }, []);

  const scrollToBasecamp = () => {
    const el = document.getElementById('basecamp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
            'radial-gradient(ellipse 68% 56% at 50% 48%, rgba(7, 20, 13, 0.62) 0%, rgba(7, 20, 13, 0.28) 55%, transparent 100%)',
        }}
      />

      {/* Editorial Jungle Clearing Stack */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* NEW Premium Sculpted Jungle Sanctuary Composition around Personal Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 sm:mb-7"
        >
          <button
            type="button"
            onClick={triggerLeafMagic}
            onMouseEnter={triggerLeafMagic}
            onTouchStart={triggerLeafMagic}
            onFocus={triggerLeafMagic}
            aria-label={`${PROFILE.name} portrait — hover or tap leaves for sparkle effect`}
            data-cursor="card"
            className="group relative flex h-32 w-32 cursor-pointer items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a8ea6e]/75 sm:h-36 sm:w-36 md:h-40 md:w-40 lg:h-44 lg:w-44"
          >
            {/* Layered deep emerald rainforest lighting backdrop (replaces ordinary circular glow) */}
            <span
              aria-hidden="true"
              className="hero-aura pointer-events-none absolute -inset-10 rounded-[46%_54%_52%_48%/48%_44%_56%_52%] sm:-inset-12"
              style={{
                background:
                  'radial-gradient(ellipse 68% 62% at 50% 42%, rgba(92, 186, 94, 0.32) 0%, rgba(28, 96, 56, 0.3) 40%, rgba(214, 168, 79, 0.14) 60%, transparent 78%)',
              }}
            />

            {/* Organic carved mossy-stone sanctuary backplate behind photo (no plain circle!) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[2.6rem_1.2rem_2.6rem_1.2rem] border border-[#7bb556]/35 shadow-[0_22px_44px_-12px_rgba(2,10,5,0.92),inset_0_1px_0_rgba(218,244,174,0.22)] transition-all duration-500 group-hover:scale-[1.03] group-hover:rotate-[1.5deg] group-hover:border-[#b4e878]/55 sm:-inset-3.5"
              style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(22, 66, 38, 0.88) 0%, rgba(10, 30, 18, 0.94) 55%, rgba(6, 20, 12, 0.98) 100%), url(/images/jungle/stone-moss-texture.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundBlendMode: 'overlay',
              }}
            />

            {/* Curved small natural wooden branch twigs arching underneath & top */}
            <svg
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 z-0 h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-90 drop-shadow-[0_6px_10px_rgba(2,9,5,0.8)]"
            >
              <path
                d="M28 168C58 202 154 208 192 156"
                stroke="#5b4128"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M34 166C66 196 148 202 186 156"
                stroke="#85633e"
                strokeWidth="1.6"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
              <path
                d="M24 68C48 22 142 12 188 46"
                stroke="#4f3923"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Tiny sprouting emerald buds along top branch */}
              <path d="M74 28C70 19 75 13 82 17C83 24 79 28 74 28Z" fill="#6fb04b" />
              <path d="M138 24C144 16 152 17 152 24C148 28 142 28 138 24Z" fill="#88c456" />
            </svg>

            {/* Real photographic trailing jungle vine sprigs draping softly down outside */}
            <img
              src="/images/jungle/sprig-left.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              className={`pointer-events-none absolute -top-5 -left-8 z-0 h-[92%] w-auto select-none object-contain opacity-92 drop-shadow-[0_8px_14px_rgba(2,9,5,0.75)] transition-transform duration-500 sm:-left-10 ${
                isRustling ? 'hero-leaf-rustle-l' : ''
              }`}
            />
            <img
              src="/images/jungle/sprig-right.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
              className={`pointer-events-none absolute -top-4 -right-8 z-0 h-[88%] w-auto select-none object-contain opacity-92 drop-shadow-[0_8px_14px_rgba(2,9,5,0.75)] transition-transform duration-500 sm:-right-10 ${
                isRustling ? 'hero-leaf-rustle-r' : ''
              }`}
            />

            {/* Delicate small layered fern fronds flanking bottom-left & upper-right */}
            <FernFrond
              className={`pointer-events-none absolute -bottom-5 -left-7 z-20 h-16 w-auto drop-shadow-[0_4px_8px_rgba(2,9,5,0.75)] sm:-left-8 sm:h-20 ${
                isRustling ? 'hero-leaf-rustle-l' : 'hero-leaf-idle'
              }`}
            />
            <FernFrond
              flip
              className={`pointer-events-none absolute -top-5 -right-6 z-20 h-14 w-auto rotate-[28deg] drop-shadow-[0_4px_8px_rgba(2,9,5,0.75)] sm:-right-7 sm:h-16 ${
                isRustling ? 'hero-leaf-rustle-r' : 'hero-leaf-idle'
              }`}
            />

            {/* Varied small tropical leaf accents nestled tightly at frame corners */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
              <span
                className={`absolute -top-3 left-2 w-7 -rotate-[38deg] ${
                  isRustling ? 'hero-leaf-rustle-l' : 'hero-leaf-idle'
                }`}
                style={{ '--lr': '-38deg' }}
              >
                <TropicalLeafAccent variant={0} className="h-auto w-full drop-shadow-[0_3px_6px_rgba(2,9,5,0.78)]" />
              </span>
              <span
                className={`absolute top-1 -left-4 w-5 -rotate-[74deg] ${
                  isRustling ? 'hero-leaf-rustle-l' : 'hero-leaf-idle'
                }`}
                style={{ '--lr': '-74deg', animationDelay: '0.6s' }}
              >
                <TropicalLeafAccent variant={2} className="h-auto w-full drop-shadow-[0_3px_6px_rgba(2,9,5,0.78)]" />
              </span>
              <span
                className={`absolute -right-3 bottom-1 w-7 rotate-[134deg] ${
                  isRustling ? 'hero-leaf-rustle-r' : 'hero-leaf-idle'
                }`}
                style={{ '--lr': '134deg', animationDelay: '1.1s' }}
              >
                <TropicalLeafAccent variant={1} className="h-auto w-full drop-shadow-[0_3px_6px_rgba(2,9,5,0.78)]" />
              </span>
              <span
                className={`absolute right-4 -bottom-3.5 w-5 rotate-[160deg] ${
                  isRustling ? 'hero-leaf-rustle-r' : 'hero-leaf-idle'
                }`}
                style={{ '--lr': '160deg', animationDelay: '1.7s' }}
              >
                <TropicalLeafAccent variant={2} className="h-auto w-full drop-shadow-[0_3px_6px_rgba(2,9,5,0.78)]" />
              </span>
            </span>

            {/* Organic Leaf-Cutout Shaped Portrait Frame (replaces basic circle!) */}
            <span className="relative z-10 block h-full w-full overflow-hidden rounded-[2.2rem_0.95rem_2.2rem_0.95rem] border-[2.5px] border-[#8ec85c]/65 bg-[#08160f] p-[3px] shadow-[0_18px_36px_-10px_rgba(2,9,5,0.95),0_0_24px_-6px_rgba(116,196,92,0.4)] transition-all duration-500 group-hover:border-[#e8cb88]/85 group-hover:shadow-[0_22px_42px_-10px_rgba(2,9,5,0.96),0_0_30px_-4px_rgba(138,218,98,0.52)]">
              <span className="block h-full w-full overflow-hidden rounded-[1.95rem_0.75rem_1.95rem_0.75rem] bg-[#0b1f15]">
                <img
                  src={PROFILE.profileHeroImage}
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  width={420}
                  height={420}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </span>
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
                      filter: `drop-shadow(0 0 5px ${sp.color})`,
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

        {/* Monumental Editorial Serif Name with Clearly Visible Glowing Jungle Crown Above "P" */}
        <h1 className="font-display pt-[0.52em] text-[2.75rem] leading-[1.08] font-semibold tracking-[-0.02em] text-[#f2efe6] drop-shadow-[0_6px_24px_rgba(3,10,6,0.78)] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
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
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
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
