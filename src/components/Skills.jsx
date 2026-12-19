import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Code2,
  Database,
  HardDrive,
  Layers,
  LayoutGrid,
  Palette,
  Server,
  Wind,
  Workflow,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  HTML: Code2,
  CSS: Palette,
  JavaScript: Braces,
  'React JS': Atom,
  'Tailwind CSS': Wind,
  Bootstrap: LayoutGrid,
  'Node.js': Server,
  'Express.js': Workflow,
  MySQL: Database,
  MongoDB: HardDrive,
};

// Earthy moss / emerald / sunlit gold mastery cues (no neon rainbow bars)
const SKILL_AESTHETIC = {
  HTML: { icon: 'text-[#e8cb88]', ring: 'border-[#d6a84f]/30 bg-[#654a32]/22', pips: 4 },
  CSS: { icon: 'text-[#9cc26e]', ring: 'border-[#8baf55]/30 bg-[#176b45]/22', pips: 4 },
  JavaScript: { icon: 'text-[#d6a84f]', ring: 'border-[#d6a84f]/35 bg-[#d6a84f]/12', pips: 4 },
  'React JS': { icon: 'text-[#8baf55]', ring: 'border-[#8baf55]/35 bg-[#176b45]/28', pips: 4 },
  'Tailwind CSS': { icon: 'text-[#b5d182]', ring: 'border-[#607d3b]/35 bg-[#176b45]/22', pips: 4 },
  Bootstrap: { icon: 'text-[#c9b07a]', ring: 'border-[#654a32]/40 bg-[#654a32]/20', pips: 3 },
  'Node.js': { icon: 'text-[#8baf55]', ring: 'border-[#176b45]/45 bg-[#176b45]/25', pips: 3 },
  'Express.js': { icon: 'text-[#e8cb88]', ring: 'border-[#d6a84f]/28 bg-[#102a1d]/55', pips: 3 },
  MySQL: { icon: 'text-[#d6a84f]', ring: 'border-[#a47c54]/35 bg-[#654a32]/24', pips: 3 },
  MongoDB: { icon: 'text-[#9ac46b]', ring: 'border-[#607d3b]/40 bg-[#176b45]/25', pips: 3 },
};

const CATEGORY_META = {
  frontend: {
    pill: 'border-[#8baf55]/30 bg-[#176b45]/20 text-[#b7d687]',
    rule: 'from-[#8baf55]/45 via-[#d6a84f]/20 to-transparent',
  },
  backend: {
    pill: 'border-[#d6a84f]/30 bg-[#d6a84f]/10 text-[#e8cb88]',
    rule: 'from-[#d6a84f]/45 via-[#607d3b]/20 to-transparent',
  },
  database: {
    pill: 'border-[#a47c54]/35 bg-[#654a32]/24 text-[#e2cba0]',
    rule: 'from-[#a47c54]/50 via-[#8baf55]/18 to-transparent',
  },
};

export default function Skills() {
  const [selectedTab, setSelectedTab] = useState('all');

  const visibleCategories =
    selectedTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedTab);

  const tabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
  ];

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          icon={Layers}
          badge="Technical Canopy"
          title="Skills &"
          highlight="Tech Stack"
          subtitle="Full-stack capabilities rooted in frontend craft, server-side APIs, and structured & document data systems."
        />

        {/* Interactive Filter Tabs */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {tabs.map((tab) => {
            const active = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTab(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? 'text-[#f2efe6]'
                    : 'border border-[#8baf55]/20 bg-[#0d2218]/55 text-[#b6c0b2] hover:border-[#d6a84f]/40 hover:text-[#f2efe6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="jungle-btn-primary absolute inset-0 -z-10 rounded-full"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Sections */}
        <div className="space-y-14">
          {visibleCategories.map((category) => {
            const meta = CATEGORY_META[category.id] || CATEGORY_META.frontend;
            return (
              <div key={category.id} className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-3 pb-3">
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#f2efe6] sm:text-2xl">
                      {category.label}{' '}
                      <span className="font-normal italic text-[#e8cb88]">Development</span>
                    </h3>
                    <p className="mt-1 text-xs text-[#b6c0b2] sm:text-sm">{category.subtitle}</p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] ${meta.pill}`}
                  >
                    {category.skills.length}{' '}
                    {category.skills.length === 1 ? 'Tech' : 'Technologies'}
                  </span>
                </div>

                {/* Organic hairline divider */}
                <div
                  className={`h-px w-full bg-gradient-to-r ${meta.rule}`}
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill, idx) => {
                    const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                    const aesthetic = SKILL_AESTHETIC[skill.name] || {
                      icon: 'text-[#8baf55]',
                      ring: 'border-[#8baf55]/30 bg-[#176b45]/20',
                      pips: 3,
                    };
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        data-cursor="card"
                        className="jungle-glass jungle-glass-hover group relative overflow-hidden rounded-2xl border-[#8baf55]/18 bg-[#0e2318]/66 p-5"
                      >
                        {/* Gentle sunlit leaf sheen on hover */}
                        <div
                          className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#d6a84f]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                          aria-hidden="true"
                        />

                        <div className="relative z-10 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${aesthetic.ring}`}
                            >
                              <Icon className={`h-5 w-5 ${aesthetic.icon}`} strokeWidth={1.75} />
                            </div>
                            <div>
                              <h4 className="font-display text-base font-medium text-[#f2efe6] transition-colors group-hover:text-[#e8cb88]">
                                {skill.name}
                              </h4>
                              <p className="font-mono text-[11px] text-[#8d9b89]">{skill.level}</p>
                            </div>
                          </div>

                          <span className="rounded-full border border-[#d6a84f]/20 bg-[#08160f]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#e8cb88]/90">
                            {skill.badge}
                          </span>
                        </div>

                        <p className="relative z-10 mt-4 text-xs leading-relaxed text-[#b6c0b2] sm:text-sm">
                          {skill.description}
                        </p>

                        {/* Natural mossy-to-gold mastery indicator (no rainbow bars) */}
                        <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#8baf55]/12 pt-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d9b89]">
                            {skill.short}
                          </span>
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            {[1, 2, 3, 4, 5].map((pip) => (
                              <span
                                key={pip}
                                className={`h-1.5 w-4 rounded-full transition-colors ${
                                  pip <= aesthetic.pips
                                    ? 'bg-gradient-to-r from-[#607d3b] via-[#8baf55] to-[#d6a84f]/85'
                                    : 'bg-[#f2efe6]/10'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
