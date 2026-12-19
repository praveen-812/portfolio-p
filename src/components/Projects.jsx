import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  ImagePlus,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';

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

  const handleLiveLink = (e, url) => {
    if (url.startsWith('#')) {
      e.preventDefault();
      setSelectedProject(null);
      const target = document.getElementById(url.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          badge="Featured Work 🚀"
          title="Projects &"
          highlight="Builds"
          subtitle="Interactive web applications and full-stack concepts crafted with React, Tailwind CSS, Node.js, Express, MySQL, and MongoDB."
        />

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-purple-500/35 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="galaxy-btn-gradient absolute inset-0 -z-10 rounded-xl"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Screenshot or Clean Interactive Placeholder */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#090b16] text-left"
                  aria-label={`Open details for ${project.title}`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.previewTheme} p-5`}
                    >
                      {/* Mock Browser Chrome */}
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#06070f]/80 px-3 py-2 backdrop-blur-md">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">
                          {project.category}
                        </span>
                      </div>

                      {/* Stylized UI Wireframe Preview */}
                      <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
                        <div className="col-span-2 space-y-2 rounded-xl border border-white/10 bg-[#06070f]/75 p-3">
                          <div className="h-2.5 w-24 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 opacity-80" />
                          <div className="h-2 w-full rounded-full bg-white/15" />
                          <div className="h-2 w-4/5 rounded-full bg-white/10" />
                          <div className="mt-3 flex gap-1.5">
                            <span className="h-5 w-14 rounded-md bg-purple-500/30 border border-purple-400/30" />
                            <span className="h-5 w-14 rounded-md bg-blue-500/20 border border-blue-400/30" />
                          </div>
                        </div>
                        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#06070f]/75 p-3">
                          <Layers className="h-5 w-5 text-cyan-300" />
                          <div className="space-y-1.5">
                            <div className="h-2 w-full rounded-full bg-cyan-400/30" />
                            <div className="h-2 w-2/3 rounded-full bg-white/15" />
                          </div>
                        </div>
                      </div>

                      {/* Upload Slot Hint */}
                      <div className="flex items-center justify-between rounded-xl border border-dashed border-white/20 bg-[#06070f]/75 px-3 py-1.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                          <ImagePlus className="h-3.5 w-3.5 text-cyan-300" />
                          Screenshot slot: {project.expectedPath}
                        </span>
                        <span className="font-mono text-[10px] text-purple-300">Preview</span>
                      </div>
                    </div>
                  )}

                  {project.featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-purple-400/40 bg-[#080914]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-cyan-300" />
                      Featured
                    </span>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-cyan-300">{project.category}</span>
                      <span className="font-mono text-xs text-slate-500">{project.year}</span>
                    </div>

                    <h3 className="font-display mt-2 text-xl font-bold text-white transition group-hover:text-cyan-200">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={project.liveUrl}
                      onClick={(e) => handleLiveLink(e, project.liveUrl)}
                      target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="galaxy-btn-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.liveUrl.startsWith('#') ? 'Request Demo' : 'Live Demo'}</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-400/50 hover:bg-purple-500/10"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090b16] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-purple-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                {selectedProject.category} • {selectedProject.year}
              </span>
              <h3 className="font-display mt-2 pr-10 text-2xl font-bold text-white sm:text-3xl">
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-purple-300">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.liveUrl}
                  onClick={(e) => handleLiveLink(e, selectedProject.liveUrl)}
                  target={selectedProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={
                    selectedProject.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>
                    {selectedProject.liveUrl.startsWith('#') ? 'Request Live Walkthrough' : 'Live Demo'}
                  </span>
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-purple-400/50"
                >
                  <GitHubIcon className="h-4 w-4" />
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
