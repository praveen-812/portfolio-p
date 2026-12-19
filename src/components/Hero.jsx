import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Terminal,
  Sparkles,
  ChevronDown,
  Code2,
} from 'lucide-react';
import { InstagramIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';
import ModernStreetLights from './ModernStreetLights';
import { useTheme } from '../context/themeConfig';
import { PROFILE, TYPED_ROLES } from '../data/portfolioData';

export default function Hero() {
  const { universeMode, toggleUniverseMode, activeGradient } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const current = TYPED_ROLES[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === current) {
        setTimeout(() => setIsDeleting(true), 1400);
        return;
      }
      if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length);
        return;
      }
      setTypedText((prev) =>
        isDeleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Ambient 3D Street Light Aura strictly outside the portrait image */}
      <motion.div
        initial={false}
        animate={{ opacity: universeMode ? 0.65 : 0 }}
        transition={{ duration: 0.55 }}
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            'radial-gradient(circle at 88% 72%, rgba(103, 232, 249, 0.14) 0%, transparent 40%), radial-gradient(circle at 58% 72%, rgba(168, 85, 247, 0.12) 0%, transparent 38%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          {/* Status Pill */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] font-medium text-emerald-300 sm:text-xs">
              🌌 {PROFILE.availability}
            </span>
          </div>

          <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase sm:text-sm">
            {'// Hello World, I am'}
          </p>

          {/* Name WITHOUT trailing period */}
          <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="text-neon-gradient">{PROFILE.name}</span>
          </h1>

          {/* Animated Role Line */}
          <div className="mt-4 flex min-h-[2.4rem] max-w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 backdrop-blur-md sm:px-4">
            <Terminal className="h-4 w-4 shrink-0 text-cyan-300" />
            <span className="truncate font-mono text-xs font-medium text-slate-100 sm:text-base">
              {typedText || 'Aspiring Full Stack Developer'}
            </span>
            <span className="h-4 w-0.5 shrink-0 animate-pulse bg-purple-400 sm:h-5" />
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:mt-6 sm:text-lg">
            {PROFILE.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('projects')}
              className="galaxy-btn-gradient group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl px-7 py-3.5 text-sm font-semibold text-white sm:w-auto"
            >
              <span>Explore My Work 🚀</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('contact')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-cyan-300/45 hover:bg-white/[0.08] sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <span>Contact Me</span>
            </motion.button>
          </div>

          {/* Home Page Contact-Style Instagram + Mail + GitHub Spotlight Cards */}
          <div className="mt-7 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-3">
            {/* Instagram Spotlight */}
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover group flex items-center gap-3 rounded-2xl border border-pink-500/25 p-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-[0_0_18px_rgba(236,72,153,0.4)]">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-pink-300">
                  Instagram
                </p>
                <p className="truncate font-display text-xs font-bold text-white">
                  {PROFILE.instagramHandle}
                </p>
              </div>
            </a>

            {/* Email Spotlight */}
            <a
              href={PROFILE.socials.email}
              className="glass-card glass-card-hover group flex items-center gap-3 rounded-2xl border border-white/15 p-3 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-cyan-300">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Email Me
                </p>
                <p className="truncate font-display text-xs font-bold text-white">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            {/* GitHub Spotlight */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center gap-2.5 rounded-2xl border border-white/15 p-3 text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-purple-300">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="truncate font-display text-xs font-bold text-white">Code Repos</p>
                </div>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center gap-2.5 rounded-2xl border border-white/15 p-3 text-left sm:hidden"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-blue-300">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="truncate font-display text-xs font-bold text-white">Connect</p>
                </div>
              </a>
            </div>
          </div>

          {/* Code Terminal Snippet Card */}
          <div className="glass-card mt-5 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 text-left">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  praveen.config.js
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
                <Code2 className="h-3 w-3" />
                {universeMode ? '🌌 universe.video' : `${activeGradient.emoji} ${activeGradient.name}`}
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-300 sm:text-xs">
              <code>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-white">developer</span> = {'{\n'}
                {'  '}name: <span className="text-emerald-300">&quot;Praveen G&quot;</span>,{'\n'}
                {'  '}stack: [<span className="text-cyan-300">&quot;React&quot;</span>,{' '}
                <span className="text-cyan-300">&quot;Node&quot;</span>,{' '}
                <span className="text-cyan-300">&quot;Express&quot;</span>,{' '}
                <span className="text-cyan-300">&quot;MySQL&quot;</span>,{' '}
                <span className="text-cyan-300">&quot;MongoDB&quot;</span>],{'\n'}
                {'  '}instagram: <span className="text-pink-300">&quot;{PROFILE.instagramHandle}&quot;</span>{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </motion.div>

        {/* Right Portrait Column with 3D Modern Street Lights at Bottom Corners */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-stage order-1 flex flex-col items-center lg:order-2 lg:col-span-5"
        >
          <div
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -ny * 9, ry: nx * 9 });
            }}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms ease-out',
            }}
            className="preserve-3d relative flex items-center justify-center pb-14"
          >
            {/* Multi-layer Cosmic Halo */}
            <div
              className="absolute -inset-4 bottom-10 rounded-[2.5rem] blur-2xl transition-all duration-700"
              style={{
                opacity: universeMode ? 0.78 : 0.48,
                background: universeMode
                  ? 'linear-gradient(135deg, #22d3ee 0%, #a855f7 50%, #3b82f6 100%)'
                  : 'var(--galaxy-button-gradient)',
              }}
            />

            {/* Rotating Orbit Accent Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              style={{
                borderColor: universeMode
                  ? 'rgba(103, 232, 249, 0.7)'
                  : 'var(--galaxy-border-accent)',
              }}
              className="pointer-events-none absolute -inset-4 bottom-10 rounded-[2.5rem] border border-dashed opacity-55 transition-colors duration-500 sm:-inset-5"
            />

            {/* Portrait Card (kept clean — street lights stay strictly outside the image) */}
            <div
              className="glass-card relative z-10 w-64 overflow-hidden rounded-[2rem] border border-white/15 p-2 shadow-2xl transition-all duration-500 sm:w-80 sm:p-2.5 lg:w-[22.5rem]"
              style={{
                boxShadow: '0 25px 70px -18px var(--galaxy-glow)',
                transform: 'translateZ(18px)',
              }}
            >
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.5rem] bg-[#080b18]">
                <img
                  src={PROFILE.profileImage}
                  alt="Praveen G - Aspiring Full Stack Developer"
                  className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03040c]/92 via-[#03040c]/45 to-transparent" />

                {/* Bottom Overlay Badge */}
                <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#060918]/85 px-3 py-2 backdrop-blur-xl sm:inset-x-3 sm:bottom-3 sm:px-3.5 sm:py-2.5">
                  <div>
                    <p className="font-display text-xs font-semibold text-white">Praveen G</p>
                    <p className="font-mono text-[10px] text-cyan-300">
                      React • Node.js • MongoDB
                    </p>
                  </div>
                  <span
                    className={`rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold transition-colors duration-300 ${
                      universeMode
                        ? 'border-cyan-300/55 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/20 bg-white/[0.06] text-white'
                    }`}
                  >
                    {universeMode ? '🌌 Universe' : '🎨 3D Studio'}
                  </span>
                </div>
              </div>
            </div>

            {/* Modern Left & Right Corner Street Lights + Base at Bottom of Image */}
            <ModernStreetLights isOn={universeMode} onToggle={toggleUniverseMode} />

            {/* Floating Achievement Pill */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translateZ(32px)' }}
              className="glass-card absolute -top-4 right-3 z-20 hidden rounded-2xl border border-cyan-300/35 px-3.5 py-2 shadow-xl sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                🏆 Certified
              </p>
              <p className="text-xs font-semibold text-white">IBM &amp; SLA Institute</p>
            </motion.div>

            {/* Floating Gadget Emoji Pill */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translateZ(32px)' }}
              className="glass-card absolute -top-4 left-3 z-20 hidden rounded-2xl border border-purple-400/35 px-3 py-2 shadow-xl sm:flex sm:items-center sm:gap-1.5"
            >
              <span className="text-base">💻</span>
              <span className="font-mono text-[11px] font-semibold text-white">
                Full Stack Mode
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to About section"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-slate-400 transition hover:text-white lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
