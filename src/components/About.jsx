import { motion } from 'framer-motion';
import { Code2, Rocket, Target, Trophy, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const ICON_MAP = {
  passion: Code2,
  learning: Layers,
  goals: Target,
  teamwork: Trophy,
};

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          badge="About Me 💡"
          title="Turning Ideas Into"
          highlight="Full Stack Reality"
          subtitle="A driven developer building a strong foundation across modern frontends, backend APIs, and relational & NoSQL databases."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Glass Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-purple-600/20 blur-3xl" />

            <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300">
              <Rocket className="h-3.5 w-3.5" />
              <span>Currently Learning Full Stack Development</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Hi, I&apos;m Praveen G —{' '}
              <span className="text-neon-gradient">builder at heart.</span>
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I&apos;m an <strong className="font-semibold text-white">Aspiring Full Stack Developer</strong>{' '}
                with a deep passion for crafting responsive, visually engaging web applications.
                What excites me most about software development is taking an idea from a blank
                editor to a working, interactive experience people genuinely enjoy using.
              </p>
              <p>
                My learning journey began with core web technologies —{' '}
                <span className="text-purple-300">HTML, CSS, and JavaScript</span> — which earned
                me an IBM Developer Skills Network certification via SLA Institute. From there, I
                expanded into modern UI systems like{' '}
                <span className="text-cyan-300">React JS, Tailwind CSS, and Bootstrap</span>, and
                I&apos;m actively deepening my backend engineering skills with{' '}
                <span className="text-blue-300">Node.js, Express.js, MySQL, and MongoDB</span>.
              </p>
              <p>
                My goal is to contribute to forward-thinking engineering teams, build real-world
                full-stack products, and continuously sharpen my architecture, performance, and
                UI/UX craft.
              </p>
            </div>

            {/* Quick Stats Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">10+</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Core Skills
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">2nd</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Startup Empire
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-purple-300 sm:text-3xl">
                  100%
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Growth Driven
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlight Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.id] || Code2;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-40`}
                  />
                  <div className="relative z-10">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-lg font-bold text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
