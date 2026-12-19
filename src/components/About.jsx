import { motion } from 'framer-motion';
import { Code2, Compass, Layers, Sprout, Target, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const ICON_MAP = {
  passion: Code2,
  learning: Layers,
  goals: Target,
  teamwork: Trophy,
};

const HIGHLIGHT_THEME = {
  passion: {
    wash: 'from-[#176b45]/30 via-[#102a1d]/12 to-transparent',
    iconWrap: 'border-[#8baf55]/40 bg-[#176b45]/28 text-[#9bd36a]',
    accentLine: 'bg-[#8baf55]/65',
  },
  learning: {
    wash: 'from-[#607d3b]/28 via-[#102a1d]/10 to-transparent',
    iconWrap: 'border-[#d6a84f]/38 bg-[#d6a84f]/14 text-[#e8cb88]',
    accentLine: 'bg-[#d6a84f]/65',
  },
  goals: {
    wash: 'from-[#d6a84f]/18 via-[#176b45]/10 to-transparent',
    iconWrap: 'border-[#d6a84f]/42 bg-[#654a32]/30 text-[#e8cb88]',
    accentLine: 'bg-[#e8cb88]/60',
  },
  teamwork: {
    wash: 'from-[#654a32]/34 via-[#102a1d]/10 to-transparent',
    iconWrap: 'border-[#a47c54]/42 bg-[#654a32]/36 text-[#e8cb88]',
    accentLine: 'bg-[#a47c54]/65',
  },
};

const FLOATING_LEAVES = [
  { id: 'af-1', cls: 'top-10 left-[3%] w-6 opacity-55', delay: '0s', dur: '8.5s' },
  { id: 'af-2', cls: 'top-36 right-[4%] w-5 opacity-45', delay: '1.8s', dur: '10s' },
  { id: 'af-3', cls: 'bottom-20 left-[6%] w-5 opacity-50', delay: '3.2s', dur: '9.2s' },
  { id: 'af-4', cls: 'bottom-12 right-[7%] w-6 opacity-45', delay: '0.9s', dur: '11s' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-20 sm:py-28">
      {/* Third-section environmental light rays & subtle botanical depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-12 left-[18%] h-[110%] w-[24vw] max-w-[320px] -rotate-[18deg] opacity-55"
          style={{
            background:
              'linear-gradient(180deg, rgba(168, 214, 118, 0.12) 0%, rgba(214, 168, 79, 0.06) 45%, transparent 80%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 50%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 50%, transparent 100%)',
          }}
        />
        <div
          className="absolute -top-10 right-[14%] h-[105%] w-[20vw] max-w-[280px] rotate-[16deg] opacity-40"
          style={{
            background:
              'linear-gradient(180deg, rgba(232, 203, 136, 0.1) 0%, rgba(23, 107, 69, 0.08) 50%, transparent 82%)',
            maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 50%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 50%, transparent 100%)',
          }}
        />

        {/* Natural gently floating jungle leaves around the third section */}
        {FLOATING_LEAVES.map((leaf) => (
          <img
            key={leaf.id}
            src="/images/jungle/leaf-1.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className={`about-float-leaf absolute hidden h-auto select-none sm:block ${leaf.cls}`}
            style={{ animationDelay: leaf.delay, animationDuration: leaf.dur }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          icon={Sprout}
          badge="About Me"
          title="Turning Ideas Into"
          highlight="Full Stack Reality"
          subtitle="A driven developer cultivating a strong foundation across modern frontends, server-side APIs, and relational & NoSQL databases."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Upper Canopy Narrative Glass Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="card"
            className="jungle-glass jungle-card-glow group relative overflow-hidden rounded-3xl border-[#8baf55]/24 bg-[#0d2218]/72 p-7 sm:p-10 lg:col-span-6"
          >
            {/* Soft sunlit canopy warmth (radial gradient — zero heavy blur pass) */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 168, 79, 0.16) 0%, rgba(139, 175, 85, 0.08) 45%, transparent 72%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full opacity-75"
              style={{
                background:
                  'radial-gradient(circle, rgba(23, 107, 69, 0.28) 0%, rgba(23, 107, 69, 0.06) 50%, transparent 74%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8baf55]/35 bg-[#176b45]/25 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#c5d99d] transition-colors group-hover:border-[#a5d669]/55">
                <Compass className="h-3.5 w-3.5 text-[#d6a84f]" strokeWidth={1.75} />
                <span>Currently Learning Full Stack Development</span>
              </div>

              <h3 className="font-display text-2xl font-medium leading-snug text-[#f2efe6] sm:text-3xl">
                Hi, I&apos;m Praveen G —{' '}
                <span className="text-gold-gradient font-normal italic">builder at heart.</span>
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#b6c0b2] sm:text-base">
                <p>
                  I&apos;m an{' '}
                  <strong className="font-semibold text-[#f2efe6]">
                    Aspiring Full Stack Developer
                  </strong>{' '}
                  with a deep passion for crafting responsive, thoughtfully structured web
                  applications. What excites me most about software development is guiding an idea
                  from a blank editor into a calm, fast, and memorable experience people genuinely
                  enjoy using.
                </p>
                <p>
                  My journey began with core web foundations —{' '}
                  <span className="font-medium text-[#e8cb88]">HTML, CSS, and JavaScript</span> —
                  which earned me an IBM Developer Skills Network certification via SLA Institute.
                  From there, I expanded into modern interface craft with{' '}
                  <span className="font-medium text-[#a3c56d]">
                    React JS, Tailwind CSS, and Bootstrap
                  </span>
                  , and I&apos;m actively deepening my backend engineering practice with{' '}
                  <span className="font-medium text-[#e8cb88]">
                    Node.js, Express.js, MySQL, and MongoDB
                  </span>
                  .
                </p>
                <p>
                  My goal is to contribute to forward-thinking engineering teams, ship real-world
                  full-stack products, and continuously sharpen my architecture, performance, and
                  UI/UX craft.
                </p>
              </div>

              {/* Quick Editorial Stats Strip */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#d6a84f]/15 pt-6">
                <div className="transition-transform duration-300 hover:-translate-y-0.5">
                  <p className="font-display text-2xl font-medium text-[#f2efe6] sm:text-3xl">
                    10+
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9b89]">
                    Core Skills
                  </p>
                </div>
                <div className="border-l border-[#8baf55]/18 pl-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <p className="font-display text-2xl font-medium text-[#e8cb88] sm:text-3xl">
                    2nd
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9b89]">
                    Startup Empire
                  </p>
                </div>
                <div className="border-l border-[#8baf55]/18 pl-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <p className="font-display text-2xl font-medium text-[#8baf55] sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9b89]">
                    Growth Driven
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Highlight Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.id] || Code2;
              const theme = HIGHLIGHT_THEME[item.id] || HIGHLIGHT_THEME.passion;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  data-cursor="card"
                  className="jungle-glass jungle-card-glow jungle-glass-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl border-[#8baf55]/20 bg-[#0e2419]/70 p-6"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.wash} opacity-75 transition-opacity duration-500 group-hover:opacity-100`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${theme.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#8d9b89]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-medium text-[#f2efe6] transition-colors group-hover:text-[#d9f0a8]">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b6c0b2]">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`relative z-10 mt-5 h-px w-10 ${theme.accentLine} transition-all duration-300 group-hover:w-24`}
                    aria-hidden="true"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
