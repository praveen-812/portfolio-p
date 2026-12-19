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
    wash: 'from-[#176b45]/28 via-[#102a1d]/12 to-transparent',
    iconWrap: 'border-[#8baf55]/35 bg-[#176b45]/25 text-[#8baf55]',
    accentLine: 'bg-[#8baf55]/55',
  },
  learning: {
    wash: 'from-[#607d3b]/25 via-[#102a1d]/10 to-transparent',
    iconWrap: 'border-[#d6a84f]/35 bg-[#d6a84f]/12 text-[#e8cb88]',
    accentLine: 'bg-[#d6a84f]/60',
  },
  goals: {
    wash: 'from-[#d6a84f]/16 via-[#176b45]/10 to-transparent',
    iconWrap: 'border-[#d6a84f]/40 bg-[#654a32]/28 text-[#d6a84f]',
    accentLine: 'bg-[#e8cb88]/55',
  },
  teamwork: {
    wash: 'from-[#654a32]/32 via-[#102a1d]/10 to-transparent',
    iconWrap: 'border-[#a47c54]/40 bg-[#654a32]/35 text-[#e8cb88]',
    accentLine: 'bg-[#a47c54]/60',
  },
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
            className="jungle-glass relative overflow-hidden rounded-3xl border-[#8baf55]/20 bg-[#0d2218]/68 p-7 sm:p-10 lg:col-span-6"
          >
            {/* Soft sunlit canopy warmth */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-[#d6a84f]/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#176b45]/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8baf55]/30 bg-[#176b45]/22 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#c5d99d]">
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
                <div>
                  <p className="font-display text-2xl font-medium text-[#f2efe6] sm:text-3xl">
                    10+
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9b89]">
                    Core Skills
                  </p>
                </div>
                <div className="border-l border-[#8baf55]/15 pl-4">
                  <p className="font-display text-2xl font-medium text-[#e8cb88] sm:text-3xl">
                    2nd
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9b89]">
                    Startup Empire
                  </p>
                </div>
                <div className="border-l border-[#8baf55]/15 pl-4">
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
                  className="jungle-glass jungle-glass-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl border-[#8baf55]/18 bg-[#0e2419]/65 p-6"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.wash} opacity-75 transition-opacity duration-500 group-hover:opacity-100`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${theme.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#8d9b89]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-medium text-[#f2efe6] transition-colors group-hover:text-[#e8cb88]">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b6c0b2]">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`relative z-10 mt-5 h-px w-10 ${theme.accentLine} transition-all duration-300 group-hover:w-20`}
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
