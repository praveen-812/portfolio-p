import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Palette,
  Braces,
  Atom,
  Wind,
  LayoutGrid,
  Server,
  Workflow,
  Database,
  HardDrive,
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

const CATEGORY_BADGE_COLORS = {
  purple: 'border-purple-500/35 bg-purple-500/10 text-purple-300',
  blue: 'border-blue-500/35 bg-blue-500/10 text-blue-300',
  cyan: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300',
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
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          badge="Technical Arsenal 🛠️"
          title="Skills &"
          highlight="Tech Stack"
          subtitle="Full-stack capabilities organized across frontend engineering, server-side APIs, and database systems."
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
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-purple-500/30 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="galaxy-btn-gradient absolute inset-0 -z-10 rounded-xl"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Sections */}
        <div className="space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {category.label} Development
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">{category.subtitle}</p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-xs ${
                    CATEGORY_BADGE_COLORS[category.accent]
                  }`}
                >
                  {category.skills.length} {category.skills.length === 1 ? 'Tech' : 'Technologies'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill, idx) => {
                  const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={{ y: -5 }}
                      className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-5"
                    >
                      {/* Subtle hover radial aura matching tech color */}
                      <div
                        className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
                        style={{ backgroundColor: skill.color }}
                      />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110"
                            style={{
                              boxShadow: `0 0 22px -6px ${skill.color}55`,
                            }}
                          >
                            <Icon className="h-6 w-6" style={{ color: skill.color }} />
                          </div>
                          <div>
                            <h4 className="font-display text-base font-bold text-white">
                              {skill.name}
                            </h4>
                            <p className="font-mono text-[11px] text-slate-400">{skill.level}</p>
                          </div>
                        </div>

                        <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          {skill.badge}
                        </span>
                      </div>

                      <p className="relative z-10 mt-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {skill.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
