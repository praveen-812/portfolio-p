import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Layout,
  Server,
  Database,
  Rocket,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon, InstagramIcon } from './SocialIcons';
import { PROFILE, TYPED_ROLES, FULLSTACK_TRAIL } from '../data/portfolioData';

const STAGE_ICONS = {
  'ui-frontend': Layout,
  'backend-api': Server,
  database: Database,
  deployment: Rocket,
};

const STAGE_ACCENTS = {
  emerald: {
    ring: 'border-[#8baf55]/35 bg-[#176b45]/25 text-[#b9d98c]',
    dot: 'bg-[#8baf55]',
    tag: 'border-[#8baf55]/25 bg-[#176b45]/18 text-[#dbe5cc]',
  },
  moss: {
    ring: 'border-[#607d3b]/45 bg-[#607d3b]/22 text-[#c9dc9f]',
    dot: 'bg-[#8baf55]',
    tag: 'border-[#607d3b]/30 bg-[#607d3b]/16 text-[#dbe5cc]',
  },
  bark: {
    ring: 'border-[#b08968]/40 bg-[#654a32]/28 text-[#e2c6a6]',
    dot: 'bg-[#c9a46b]',
    tag: 'border-[#654a32]/40 bg-[#654a32]/20 text-[#e8d9c5]',
  },
  gold: {
    ring: 'border-[#d6a84f]/45 bg-[#d6a84f]/16 text-[#e8cb88]',
    dot: 'bg-[#d6a84f]',
    tag: 'border-[#d6a84f]/28 bg-[#d6a84f]/12 text-[#f0dfb2]',
  },
};

function CornerLeafAccent({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
    >
      <path
        d="M8 110 C22 72, 46 38, 108 14 C82 54, 58 84, 8 110 Z"
        fill="url(#leafGradA)"
        fillOpacity="0.88"
      />
      <path
        d="M12 106 C38 78, 66 52, 106 16"
        stroke="#c9dc9f"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M16 98 C12 72, 24 44, 54 22 C44 48, 36 74, 16 98 Z"
        fill="url(#leafGradB)"
        fillOpacity="0.8"
      />
      <defs>
        <linearGradient id="leafGradA" x1="8" y1="110" x2="108" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#102a1d" />
          <stop offset="55%" stopColor="#176b45" />
          <stop offset="100%" stopColor="#8baf55" />
        </linearGradient>
        <linearGradient id="leafGradB" x1="16" y1="98" x2="54" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#102a1d" />
          <stop offset="100%" stopColor="#607d3b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Basecamp() {
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(() => (prefersReduced ? TYPED_ROLES[0] : ''));
  const [isDeleting, setIsDeleting] = useState(false);
  const [vinesLoaded, setVinesLoaded] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      return undefined;
    }

    const current = TYPED_ROLES[roleIndex];
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === current) {
      delay = 1650;
    } else if (isDeleting && typedText === '') {
      delay = 280;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === current) {
        setIsDeleting(true);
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
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, prefersReduced]);

  const socialLinks = [
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.socials.github,
      external: true,
      icon: GitHubIcon,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE.socials.linkedin,
      external: true,
      icon: LinkedInIcon,
    },
    {
      id: 'instagram',
      label: PROFILE.instagramHandle,
      href: PROFILE.socials.instagram,
      external: true,
      icon: InstagramIcon,
    },
    {
      id: 'email',
      label: 'Email',
      href: PROFILE.socials.email,
      external: false,
      icon: Mail,
    },
  ];

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="basecamp"
      className="relative overflow-x-clip px-4 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32"
    >
      {/* Seamless canopy-to-mossy-depth transition veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-transparent via-[#08160f]/45 to-transparent"
      />

      {/* Ambient dappled golden canopy warmth (radial gradient — zero heavy blur pass) */}
      <div
        aria-hidden="true"
        className="animate-sunlight-pulse pointer-events-none absolute top-10 left-1/4 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 168, 79, 0.14) 0%, rgba(139, 175, 85, 0.07) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center gap-4 sm:mb-14"
        >
          <span className="h-px w-10 bg-gradient-to-r from-[#d6a84f]/70 to-transparent" />
          <span className="font-mono text-[11px] font-medium tracking-[0.28em] text-[#e8cb88] uppercase">
            Basecamp &bull; Profile &amp; Craft
          </span>
        </motion.div>

        {/* Portrait & Developer Introduction Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Organically Framed Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="group relative w-full max-w-[330px] sm:max-w-[370px]" data-cursor="card">
              {/* Shifting dappled golden sunlight aura behind the frame */}
              <div
                aria-hidden="true"
                className="animate-sunlight-pulse pointer-events-none absolute -inset-6 rounded-[2.6rem] opacity-55 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 28% 20%, rgba(214, 168, 79, 0.28) 0%, transparent 52%), radial-gradient(circle at 80% 82%, rgba(23, 107, 69, 0.35) 0%, transparent 58%)',
                }}
              />

              {/* Subtle offset mossy botanical backplate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[2.2rem] border border-[#8baf55]/20 bg-[#102a1d]/35 transition-transform duration-500 group-hover:rotate-[1deg] group-hover:border-[#d6a84f]/35"
              />

              {/* Hanging photorealistic vine arch wrapping upper & side edges */}
              {vinesLoaded && (
                <img
                  src="/images/jungle/vines-frame.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  onError={() => setVinesLoaded(false)}
                  className="animate-vine-drift pointer-events-none absolute -top-9 -left-8 z-20 w-[calc(100%+4rem)] max-w-none select-none opacity-95 drop-shadow-[0_10px_18px_rgba(3,10,6,0.7)] sm:-top-11 sm:-left-10 sm:w-[calc(100%+5rem)]"
                />
              )}

              {/* Subtle botanical leaf accents behind outer bottom edge with gentle wind sway */}
              <CornerLeafAccent
                flip
                className="animate-canopy-sway pointer-events-none absolute -bottom-6 -left-7 z-0 h-20 w-20 rotate-90 opacity-85 drop-shadow-[0_8px_16px_rgba(3,10,6,0.65)] sm:h-24 sm:w-24"
              />
              <CornerLeafAccent className="animate-canopy-sway pointer-events-none absolute -right-7 -bottom-5 z-0 h-16 w-16 -rotate-12 opacity-75 drop-shadow-[0_8px_16px_rgba(3,10,6,0.65)] sm:h-20 sm:w-20" />

              {/* Portrait Frame */}
              <div className="relative z-10 overflow-hidden rounded-[2rem] border border-[#d6a84f]/30 bg-[#0b1b13]/85 p-2.5 shadow-[0_26px_60px_-22px_rgba(2,9,5,0.92)] backdrop-blur-md transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#e8cb88]/55 group-hover:shadow-[0_32px_70px_-20px_rgba(2,9,5,0.95),0_0_32px_-12px_rgba(214,168,79,0.28)]">
                {/* Soft dappled golden sheen strictly along the outer frame border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-45 transition-opacity duration-500 group-hover:opacity-80"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(232, 203, 136, 0.22) 0%, transparent 32%, transparent 68%, rgba(139, 175, 85, 0.18) 100%)',
                  }}
                />

                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#08160f]">
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    loading="lazy"
                    decoding="async"
                    width={720}
                    height={720}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle bottom gradient solely for clean location caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08160f]/90 via-[#08160f]/35 to-transparent" />

                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-[#f2efe6]/14 bg-[#08160f]/75 px-3.5 py-2 backdrop-blur-md">
                    <span className="font-display text-xs font-medium tracking-wide text-[#f2efe6]">
                      {PROFILE.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#e8cb88]">
                      <MapPin className="h-3 w-3 text-[#8baf55]" />
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Developer Introduction Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
          >
            {/* Availability Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#8baf55]/30 bg-[#102a1d]/75 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8baf55] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8baf55]" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#d8e3cd]">
                {PROFILE.availability}
              </span>
            </div>

            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#f2efe6] sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h2>

            <p className="mt-2 font-sans text-base font-medium text-[#e8cb88] sm:text-lg">
              {PROFILE.role}
            </p>

            {/* Smooth Typed-Text Role Line */}
            <div className="mt-5 flex min-h-[2.6rem] items-center gap-2.5 rounded-xl border border-[#d6a84f]/22 bg-[#0b1b13]/72 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6a84f]" />
              <span className="font-mono text-xs font-medium text-[#f2efe6] sm:text-sm">
                {typedText || TYPED_ROLES[0]}
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-[1.5px] shrink-0 animate-pulse bg-[#d6a84f]"
              />
            </div>

            {/* Authentic Intro Paragraph */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#b6c0b2] sm:text-[1.0625rem]">
              {PROFILE.tagline}
            </p>

            {/* Actions & Compact Working Social Links */}
            <div className="mt-8 flex w-full flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
              <button
                type="button"
                onClick={scrollToProjects}
                data-cursor="pointer"
                className="jungle-btn-primary group inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-medium"
              >
                <span>View Selected Work</span>
                <ArrowRight className="h-4 w-4 text-[#e8cb88] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#f2efe6]/14 bg-[#0b1b13]/68 px-3.5 text-xs font-medium text-[#f2efe6]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d6a84f]/48 hover:bg-[#173425]/78 hover:text-[#f8eed2]"
                    >
                      <Icon className="h-4 w-4 text-[#d6a84f]" />
                      <span className={social.id === 'instagram' ? 'inline' : 'hidden sm:inline'}>
                        {social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Four-Stage Full-Stack Development Trail */}
        <div className="mt-20 sm:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#8baf55] uppercase">
                Full-Stack Trail
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#f2efe6] sm:text-3xl">
                From Canopy Interface to <span className="text-gold-gradient">Living Deployment</span>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#b6c0b2]">
              The four disciplines I practice and connect to turn ideas into dependable web applications.
            </p>
          </motion.div>

          <div className="relative">
            {/* Desktop Horizontal Organic Trail Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[2.35rem] right-10 left-10 hidden h-px bg-gradient-to-r from-[#176b45]/40 via-[#8baf55]/55 to-[#d6a84f]/50 lg:block"
            />
            {/* Mobile / Tablet Vertical Trail Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[1.65rem] w-px bg-gradient-to-b from-[#176b45]/50 via-[#8baf55]/45 to-[#d6a84f]/45 lg:hidden"
            />

            <div className="grid gap-5 pl-12 sm:grid-cols-2 lg:grid-cols-4 lg:pl-0">
              {FULLSTACK_TRAIL.map((stage, idx) => {
                const Icon = STAGE_ICONS[stage.id] || Layout;
                const accent = STAGE_ACCENTS[stage.accent] || STAGE_ACCENTS.emerald;
                return (
                  <motion.article
                    key={stage.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    data-cursor="card"
                    className="jungle-stone group relative flex flex-col rounded-2xl p-5 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#d6a84f]/45 hover:shadow-[0_26px_54px_-20px_rgba(2,9,5,0.94),0_0_24px_-12px_rgba(214,168,79,0.22)] sm:p-6"
                  >
                    {/* Mobile vertical trail node dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[2.2rem] h-2.5 w-2.5 rounded-full ring-4 ring-[#08160f] lg:hidden ${accent.dot}`}
                    />

                    {/* Moss accent hairline along top edge */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#8baf55]/55 to-transparent opacity-70 transition-opacity duration-300 group-hover:via-[#e8cb88]/75 group-hover:opacity-100"
                    />

                    {/* Stage header: numeral + icon */}
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.ring}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#d6a84f]/85">
                        {stage.step}
                      </span>
                    </div>

                    <h4 className="font-display text-xl font-semibold text-[#f2efe6] transition-colors group-hover:text-[#f8eed2]">
                      {stage.title}
                    </h4>
                    <p className="mt-1 font-mono text-[10.5px] tracking-[0.06em] text-[#8baf55] uppercase">
                      {stage.subtitle}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#b6c0b2]">
                      {stage.description}
                    </p>

                    {/* Matte technology tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {stage.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2 py-1 font-mono text-[10px] font-medium ${accent.tag}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
