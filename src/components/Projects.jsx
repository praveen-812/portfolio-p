import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  FolderKanban,
  ImagePlus,
  Layers,
  Leaf,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';

// Curated rainforest architectural preview palettes (ignores legacy neon theme strings)
const PROJECT_PREVIEW_PALETTE = {
  'project-talara': {
    bg: 'from-[#143324] via-[#0d2218] to-[#1a1811]',
    accentLine: 'from-[#d6a84f]/80 via-[#8baf55]/70 to-[#176b45]/60',
    tag: 'border-[#d6a84f]/30 bg-[#d6a84f]/12 text-[#e8cb88]',
  },
  'devflow-dashboard': {
    bg: 'from-[#0f2b1f] via-[#0a1d14] to-[#1c2116]',
    accentLine: 'from-[#8baf55]/85 via-[#607d3b]/70 to-[#d6a84f]/55',
    tag: 'border-[#8baf55]/30 bg-[#176b45]/25 text-[#c3db96]',
  },
  'campus-inventory-sql': {
    bg: 'from-[#1e1d15] via-[#102218] to-[#0a1912]',
    accentLine: 'from-[#a47c54]/80 via-[#d6a84f]/65 to-[#607d3b]/60',
    tag: 'border-[#a47c54]/35 bg-[#654a32]/28 text-[#e5cfa6]',
  },
  'refined-ui-kit': {
    bg: 'from-[#122e22] via-[#0b1c14] to-[#1a1610]',
    accentLine: 'from-[#e8cb88]/75 via-[#8baf55]/65 to-[#176b45]/60',
    tag: 'border-[#d6a84f]/28 bg-[#102a1d]/55 text-[#e8cb88]',
  },
};

const DEFAULT_PREVIEW = PROJECT_PREVIEW_PALETTE['project-talara'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedProject]);

  const handleLiveLink = (e, url) => {
    if (url.startsWith('#')) {
      e.preventDefault();
      setSelectedProject(null);
      const target = document.getElementById(url.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          icon={FolderKanban}
          badge="Featured Work"
          title="Projects &"
          highlight="Builds"
          subtitle="Interactive web applications and full-stack concepts crafted with React, Tailwind CSS, Node.js, Express, MySQL, and MongoDB."
        />

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition sm:text-sm ${
                  active
                    ? 'text-[#f2efe6]'
                    : 'border border-[#654a32]/40 bg-[#0d1f16]/65 text-[#b6c0b2] hover:border-[#d6a84f]/45 hover:text-[#f2efe6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="jungle-btn-primary absolute inset-0 -z-10 rounded-full"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid — Middle Canopy Gallery */}
        <div className="grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const palette = PROJECT_PREVIEW_PALETTE[project.id] || DEFAULT_PREVIEW;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  data-cursor="card"
                  className="jungle-glass jungle-glass-hover group flex flex-col overflow-hidden rounded-3xl border-[#654a32]/40 bg-[#0d1f16]/75"
                >
                  {/* Screenshot or Botanical Architectural Fallback Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#d6a84f]/15 bg-[#08160f] text-left"
                    aria-label={`Open details for ${project.title}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${palette.bg} p-5`}
                      >
                        {/* Subtle botanical grid & arch SVG backdrop */}
                        <svg
                          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
                          viewBox="0 0 400 250"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <defs>
                            <pattern
                              id={`grid-${project.id}`}
                              width="32"
                              height="32"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                d="M 32 0 L 0 0 0 32"
                                fill="none"
                                stroke="#d6a84f"
                                strokeWidth="0.4"
                              />
                            </pattern>
                          </defs>
                          <rect width="400" height="250" fill={`url(#grid-${project.id})`} />
                          <circle
                            cx="340"
                            cy="60"
                            r="96"
                            fill="none"
                            stroke="#8baf55"
                            strokeWidth="0.7"
                          />
                          <circle
                            cx="340"
                            cy="60"
                            r="64"
                            fill="none"
                            stroke="#d6a84f"
                            strokeWidth="0.5"
                            strokeDasharray="3 5"
                          />
                          <path
                            d="M 30 220 Q 120 140 210 190 T 390 120"
                            fill="none"
                            stroke="#8baf55"
                            strokeWidth="0.9"
                          />
                        </svg>

                        {/* Editorial top bar */}
                        <div className="relative z-10 flex items-center justify-between rounded-xl border border-[#d6a84f]/20 bg-[#08160f]/75 px-3.5 py-2 backdrop-blur-md">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#654a32]" />
                            <span className="h-2 w-2 rounded-full bg-[#d6a84f]/75" />
                            <span className="h-2 w-2 rounded-full bg-[#8baf55]/85" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#b6c0b2]">
                            Plate {String(idx + 1).padStart(2, '0')} • {project.year}
                          </span>
                        </div>

                        {/* Minimal architectural preview cards */}
                        <div className="relative z-10 my-auto grid grid-cols-3 gap-3 py-3">
                          <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#8baf55]/20 bg-[#06120c]/75 p-4 backdrop-blur-sm">
                            <div
                              className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${palette.accentLine}`}
                            />
                            <div className="mt-3 space-y-2">
                              <div className="h-1.5 w-full rounded-full bg-[#f2efe6]/14" />
                              <div className="h-1.5 w-3/4 rounded-full bg-[#f2efe6]/10" />
                            </div>
                            <div className="mt-4 flex items-center gap-2">
                              <span className="h-5 w-16 rounded-md border border-[#d6a84f]/25 bg-[#d6a84f]/10" />
                              <span className="h-5 w-12 rounded-md border border-[#8baf55]/25 bg-[#176b45]/22" />
                            </div>
                          </div>

                          <div className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#654a32]/40 bg-[#06120c]/75 p-3 text-center backdrop-blur-sm">
                            <Layers className="h-5 w-5 text-[#d6a84f]" strokeWidth={1.6} />
                            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8d9b89]">
                              Preview
                            </span>
                          </div>
                        </div>

                        {/* Subtle screenshot slot note */}
                        <div className="relative z-10 flex items-center justify-between rounded-xl border border-dashed border-[#d6a84f]/25 bg-[#06120c]/75 px-3 py-1.5">
                          <span className="inline-flex items-center gap-1.5 truncate font-mono text-[10px] text-[#b6c0b2]">
                            <ImagePlus className="h-3.5 w-3.5 shrink-0 text-[#d6a84f]" />
                            <span className="truncate">{project.expectedPath}</span>
                          </span>
                          <span className="ml-2 shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#e8cb88]">
                            Details
                          </span>
                        </div>
                      </div>
                    )}

                    {project.featured && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#d6a84f]/45 bg-[#08160f]/88 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#e8cb88] backdrop-blur-md">
                        <Leaf className="h-3 w-3 text-[#8baf55]" />
                        Featured
                      </span>
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${palette.tag}`}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#8d9b89]">{project.year}</span>
                      </div>

                      <h3 className="font-display mt-3.5 text-xl font-medium text-[#f2efe6] transition-colors group-hover:text-[#e8cb88] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#b6c0b2]">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[#8baf55]/18 bg-[#08160f]/60 px-2.5 py-1 font-mono text-[11px] text-[#c8d0c4]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#d6a84f]/15 pt-5">
                      <a
                        href={project.liveUrl}
                        onClick={(e) => handleLiveLink(e, project.liveUrl)}
                        target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="jungle-btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium tracking-wide text-[#f2efe6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-[#e8cb88]" />
                        <span>
                          {project.liveUrl.startsWith('#') ? 'Request Demo' : 'Live Demo'}
                        </span>
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jungle-btn-secondary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium tracking-wide text-[#f2efe6]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 text-[#d6a84f]" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040c08]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="jungle-glass relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[#d6a84f]/28 bg-[#0b1c13]/96 p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#d6a84f]/25 bg-[#08160f]/75 text-[#b6c0b2] transition hover:border-[#d6a84f]/60 hover:text-[#f2efe6]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e8cb88]">
                <Compass className="h-3.5 w-3.5 text-[#8baf55]" />
                {selectedProject.category} • {selectedProject.year}
              </span>
              <h3 className="font-display mt-2.5 pr-10 text-2xl font-medium text-[#f2efe6] sm:text-3xl">
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#b6c0b2] sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#8baf55]/18 bg-[#08160f]/55 p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6a84f]">
                  Key Highlights
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#d4dbd1]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8baf55]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#d6a84f]/20 bg-[#102a1d]/65 px-3 py-1 font-mono text-xs text-[#e8cb88]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#d6a84f]/15 pt-5">
                <a
                  href={selectedProject.liveUrl}
                  onClick={(e) => handleLiveLink(e, selectedProject.liveUrl)}
                  target={selectedProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={
                    selectedProject.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined
                  }
                  className="jungle-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-[#f2efe6]"
                >
                  <ExternalLink className="h-4 w-4 text-[#e8cb88]" />
                  <span>
                    {selectedProject.liveUrl.startsWith('#')
                      ? 'Request Live Walkthrough'
                      : 'Live Demo'}
                  </span>
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jungle-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-[#f2efe6]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#d6a84f]" />
                  <span>View Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
