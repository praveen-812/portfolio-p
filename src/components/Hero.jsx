import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const scrollToBasecamp = () => {
    const el = document.getElementById('basecamp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 pt-24 pb-20 text-center"
    >
      {/* Subtle atmospheric center scrim strictly for crisp serif legibility over sunlit mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 50% 50%, rgba(7, 20, 13, 0.56) 0%, rgba(7, 20, 13, 0.24) 55%, transparent 100%)',
        }}
      />

      {/* Editorial Jungle Clearing Title Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Minimal Eyebrow with Hairline Golden Dividers */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex items-center gap-3.5 sm:mb-7 sm:gap-5"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d6a84f]/75 sm:w-14" />
          <span className="font-mono text-[10px] font-medium tracking-[0.32em] text-[#e8cb88] uppercase drop-shadow-[0_1px_8px_rgba(4,12,8,0.85)] sm:text-xs">
            Portfolio &bull; {PROFILE.location}
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d6a84f]/75 sm:w-14" />
        </motion.div>

        {/* Monumental Editorial Serif Name */}
        <h1 className="font-display text-5xl font-semibold tracking-[-0.02em] text-[#f2efe6] drop-shadow-[0_8px_32px_rgba(3,10,6,0.78)] sm:text-7xl lg:text-8xl">
          <span className="text-gold-gradient">{PROFILE.name}</span>
        </h1>

        {/* Role Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-xl font-normal tracking-wide text-[#f2efe6]/95 drop-shadow-[0_4px_18px_rgba(3,10,6,0.8)] sm:mt-5 sm:text-2xl lg:text-[1.75rem]"
        >
          {PROFILE.role}
        </motion.p>

        {/* Restrained One-line Craft Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[#b6c0b2] uppercase drop-shadow-[0_2px_10px_rgba(3,10,6,0.85)] sm:text-xs"
        >
          React &bull; Node.js &bull; Databases
        </motion.p>

        {/* Primary Cinematic Scroll CTA */}
        <motion.button
          type="button"
          onClick={scrollToBasecamp}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-cursor="pointer"
          className="jungle-btn-primary group mt-9 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide sm:mt-11 sm:px-8 sm:py-4"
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
        transition={{ duration: 0.9, delay: 1.05 }}
        aria-label="Scroll into Basecamp"
        data-cursor="pointer"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5 text-[#e8cb88]/80 transition-colors hover:text-[#f8eed2] sm:bottom-8"
      >
        <span className="font-mono text-[9.5px] tracking-[0.34em] uppercase drop-shadow-[0_1px_6px_rgba(3,10,6,0.9)]">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-[#f2efe6]/15 sm:h-12">
          <span className="animate-scroll-thread absolute inset-0 bg-gradient-to-b from-[#e8cb88] via-[#d6a84f] to-transparent" />
        </span>
      </motion.button>
    </section>
  );
}
