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

function SmallBotanicalLeaf({ className = '', variant = 0 }) {
  const palettes = [
    ['#155b38', '#4e8d44', '#9bc25f'],
    ['#104328', '#337542', '#7da850'],
    ['#22522d', '#628a3d', '#c6d687'],
  ];
  const [c0, c1, c2] = palettes[variant % palettes.length];
  const id = `bc-leaf-${variant}`;
  return (
    <svg viewBox="0 0 36 52" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="6" y1="48" x2="30" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c0} />
          <stop offset="55%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <path
        d="M18 2C7 13 3 27 8 40C11 46 15 49 18 50C21 49 25 46 28 40C33 27 29 13 18 2Z"
        fill={`url(#${id})`}
        stroke="#0a2115"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path d="M18 5V48" stroke="#e6eab8" strokeOpacity="0.45" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

const BASECAMP_LEAVES = [
  { id: 'bc-tl', cls: '-top-3 left-5 w-6 sm:w-7', rot: -32, variant: 0, delay: '0s' },
  { id: 'bc-tr', cls: '-top-3 right-6 w-5 sm:w-6', rot: 36, variant: 1, delay: '0.9s' },
  { id: 'bc-l', cls: 'top-[42%] -left-4 w-5 sm:w-6', rot: -88, variant: 2, delay: '1.4s' },
  { id: 'bc-r', cls: 'top-[38%] -right-4 w-5 sm:w-6', rot: 88, variant: 0, delay: '0.6s' },
  { id: 'bc-bl', cls: '-bottom-3 left-8 w-5 sm:w-6', rot: -142, variant: 1, delay: '1.8s' },
  { id: 'bc-br', cls: '-bottom-2.5 right-7 w-6 sm:w-7', rot: 140, variant: 2, delay: '1.1s' },
];

export default function Basecamp() {
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(() => (prefersReduced ? TYPED_ROLES[0] : ''));
  const [isDeleting, setIsDeleting] = useState(false);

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
      {/* Dedicated Basecamp Rainforest Stream & Mossy Boulders Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,0.92) 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.92) 14%, rgba(0,0,0,0.92) 86%, transparent 100%)',
        }}
      >
        <img
          src="/images/jungle/canopy-twilight.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,22,15,0.68) 0%, rgba(10,28,19,0.52) 48%, rgba(8,22,15,0.82) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 24% 38%, rgba(108, 176, 88, 0.14) 0%, transparent 65%)',
          }}
        />
      </div>

      {/* Seamless canopy-to-mossy-depth transition veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent via-[#08160f]/35 to-transparent"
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
          {/* DISTINCT Basecamp Rainforest Foliage & Timber Shelf Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="group relative w-full max-w-[295px] sm:max-w-[332px]" data-cursor="card">
              {/* Angled deep emerald-and-moss slate sanctuary backdrop behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -rotate-3 rounded-[1.8rem] border border-[#7cb554]/30 shadow-[0_24px_48px_-14px_rgba(2,10,5,0.9)] transition-all duration-500 group-hover:-rotate-1 group-hover:border-[#b0e274]/52"
                style={{
                  backgroundImage:
                    'linear-gradient(150deg, rgba(22, 62, 36, 0.78) 0%, rgba(10, 26, 18, 0.92) 60%, rgba(7, 19, 12, 0.96) 100%), url(/images/jungle/stone-moss-texture.webp)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundBlendMode: 'overlay',
                }}
              />

              {/* Subtle green radial canopy illumination */}
              <div
                aria-hidden="true"
                className="hero-aura pointer-events-none absolute -inset-10 rounded-[2.8rem]"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 60% at 32% 28%, rgba(110, 196, 94, 0.24) 0%, rgba(23, 107, 69, 0.16) 44%, transparent 74%)',
                }}
              />

              {/* Real photographic tropical foliage peeking naturally behind left & right edges */}
              <img
                src="/images/jungle/foliage-left.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute -bottom-7 -left-10 z-0 h-[58%] w-auto select-none object-contain opacity-88 drop-shadow-[0_10px_18px_rgba(2,9,5,0.8)] transition-transform duration-700 group-hover:-translate-x-1 group-hover:-rotate-2 sm:-left-12"
              />
              <img
                src="/images/jungle/foliage-right.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute -right-10 -bottom-6 z-0 h-[54%] w-auto select-none object-contain opacity-86 drop-shadow-[0_10px_18px_rgba(2,9,5,0.8)] transition-transform duration-700 group-hover:translate-x-1 group-hover:rotate-2 sm:-right-12"
              />

              {/* Natural hanging bark/branch lintel across the top edge with delicate moss buds */}
              <svg
                viewBox="0 0 360 36"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-5 -left-5 z-20 h-9 w-[calc(100%+2.5rem)] drop-shadow-[0_6px_10px_rgba(2,9,5,0.82)]"
              >
                <path
                  d="M6 22C74 10 176 28 258 14C296 8 330 14 354 20"
                  stroke="#503923"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 20C76 9 174 26 256 13C296 7 328 13 348 18"
                  stroke="#8b6940"
                  strokeWidth="2.2"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
                {/* Tiny fern/moss leaf sprouts perched along the branch */}
                <path d="M46 14C42 4 50 0 56 8C54 14 50 15 46 14Z" fill="#68ab48" />
                <path d="M122 18C128 9 138 11 134 20C129 22 124 20 122 18Z" fill="#85c455" />
                <path d="M276 11C284 2 294 6 288 15C282 16 278 14 276 11Z" fill="#6fb04b" />
              </svg>

              {/* Small botanical leaves around outer sides */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
                {BASECAMP_LEAVES.map((leaf) => (
                  <span
                    key={leaf.id}
                    className={`absolute ${leaf.cls} origin-bottom`}
                    style={{ transform: `rotate(${leaf.rot}deg)` }}
                  >
                    <span
                      className="hero-leaf-idle block transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6"
                      style={{ '--lr': '0deg', animationDelay: leaf.delay }}
                    >
                      <SmallBotanicalLeaf
                        variant={leaf.variant}
                        className="h-auto w-full drop-shadow-[0_3px_6px_rgba(3,10,6,0.72)]"
                      />
                    </span>
                  </span>
                ))}
              </div>

              {/* Distinct Rectangular-Arch Gallery Frame (clearly different from Hero organic drop shape) */}
              <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-[#7eb855]/45 bg-[#091810]/94 p-2 shadow-[0_24px_52px_-18px_rgba(2,9,5,0.94)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-[#d6a84f]/70 group-hover:shadow-[0_28px_60px_-16px_rgba(2,9,5,0.96),0_0_28px_-8px_rgba(124,204,92,0.34)]">
                {/* Rustic bronze-moss corner brackets */}
                <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 z-20 h-4 w-4 border-t-2 border-l-2 border-[#d6a84f]/70" />
                <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 z-20 h-4 w-4 border-t-2 border-r-2 border-[#d6a84f]/70" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b-2 border-l-2 border-[#d6a84f]/70" />
                <span aria-hidden="true" className="pointer-events-none absolute right-2 bottom-2 z-20 h-4 w-4 border-r-2 border-b-2 border-[#d6a84f]/70" />

                <div className="relative aspect-square overflow-hidden rounded-xl bg-[#08160f]">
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
