import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

const STATUS_BADGE_CLASS = {
  Completed: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  Achievement: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  Certified: 'border-blue-500/35 bg-blue-500/10 text-blue-300',
  Active: 'border-purple-500/35 bg-purple-500/10 text-purple-300',
  'Learning Now': 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300',
};

export default function Journey() {
  return (
    <section id="journey" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          badge="My Journey ⚡"
          title="Developer"
          highlight="Learning Timeline"
          subtitle="From writing my first HTML tag to earning IBM & SLA credentials and building full-stack applications."
        />

        <div className="relative mt-8">
          {/* Glowing Vertical Spine */}
          <div
            className="absolute top-0 bottom-0 left-5 w-0.5 md:left-1/2 md:-translate-x-1/2"
            style={{ background: 'var(--galaxy-button-gradient)', opacity: 0.65 }}
            aria-hidden="true"
          />

          <div className="space-y-10">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute top-6 left-5 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/60 bg-[#080914] shadow-[0_0_16px_rgba(34,211,238,0.6)] md:left-1/2">
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-300" />
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2.25rem)] ${
                      isEven ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div className="glass-card glass-card-hover rounded-3xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            STATUS_BADGE_CLASS[item.status] ||
                            'border-white/15 bg-white/5 text-slate-300'
                          }`}
                        >
                          {item.status === 'Learning Now' ? (
                            <Sparkles className="h-3 w-3" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-purple-300/90">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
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
