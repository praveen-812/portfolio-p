import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, Compass, Leaf, Sprout } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

const STATUS_META = {
  Completed: {
    cls: 'border-[#8baf55]/35 bg-[#176b45]/22 text-[#c3db96]',
    icon: CheckCircle2,
  },
  Achievement: {
    cls: 'border-[#d6a84f]/45 bg-[#654a32]/32 text-[#e8cb88]',
    icon: Award,
  },
  Certified: {
    cls: 'border-[#d6a84f]/35 bg-[#d6a84f]/12 text-[#e8cb88]',
    icon: Award,
  },
  Active: {
    cls: 'border-[#607d3b]/45 bg-[#607d3b]/20 text-[#d0e2a8]',
    icon: Leaf,
  },
  'Learning Now': {
    cls: 'border-[#d6a84f]/50 bg-[#d6a84f]/14 text-[#f0d99e]',
    icon: Sprout,
  },
};

export default function Journey() {
  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          icon={Compass}
          badge="The Trail"
          title="Developer"
          highlight="Learning Timeline"
          subtitle="From writing my first HTML tag to earning IBM & SLA credentials and growing into full-stack engineering."
        />

        <div className="relative mt-10">
          {/* Organic moss-to-gold vertical trail spine */}
          <div
            className="absolute top-0 bottom-0 left-5 w-px md:left-1/2 md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, rgba(139,175,85,0.12) 0%, rgba(139,175,85,0.6) 20%, rgba(214,168,79,0.65) 55%, rgba(101,74,50,0.65) 85%, rgba(214,168,79,0.12) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const statusMeta = STATUS_META[item.status] || {
                cls: 'border-[#d6a84f]/25 bg-[#08160f]/60 text-[#b6c0b2]',
                icon: CheckCircle2,
              };
              const StatusIcon = statusMeta.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Warm firefly-inspired trail node */}
                  <div
                    className="absolute top-7 left-5 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#d6a84f]/55 bg-[#08140e] shadow-[0_0_16px_rgba(214,168,79,0.32)] md:left-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#e8cb88] to-[#8baf55]" />
                  </div>

                  {/* Milestone Card — Deeper Twilight Forest Glass */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2.25rem)] ${
                      isEven ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div
                      data-cursor="card"
                      className="jungle-glass jungle-glass-hover group rounded-3xl border-[#d6a84f]/18 bg-[#08140e]/82 p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#e8cb88]/90">
                          <Calendar className="h-3.5 w-3.5 text-[#8baf55]" />
                          {item.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusMeta.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-3.5 text-lg font-medium leading-snug text-[#f2efe6] transition-colors group-hover:text-[#e8cb88] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[#8baf55]">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#b6c0b2]">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#d6a84f]/12 pt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[#8baf55]/18 bg-[#06120c]/75 px-2.5 py-1 font-mono text-[11px] text-[#c8d0c4]"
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
