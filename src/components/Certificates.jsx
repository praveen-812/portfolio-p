import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  X,
  FilePlus2,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CERTIFICATES } from '../data/portfolioData';

const BADGE_STYLE = {
  blue: 'border-blue-500/35 bg-blue-500/10 text-blue-300',
  purple: 'border-purple-500/35 bg-purple-500/10 text-purple-300',
  cyan: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300',
};

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null);
  const [zoom, setZoom] = useState(1);

  const openModal = (cert) => {
    if (!cert.image) return;
    setZoom(1);
    setActiveCert(cert);
  };

  const closeModal = () => {
    setActiveCert(null);
    setZoom(1);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!activeCert) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      if (e.key === '-') setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section id="certificates" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          badge="Credentials 🏆"
          title="Certificates &"
          highlight="Achievements"
          subtitle="Verified credentials from IBM Developer Skills Network and SLA Institute. Click any certificate to inspect and zoom."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => {
            const hasImage = Boolean(cert.image);
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Certificate Thumbnail or Dedicated Upload Placeholder */}
                {hasImage ? (
                  <button
                    type="button"
                    onClick={() => openModal(cert)}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0b0d19] text-left"
                    aria-label={`Preview and zoom ${cert.title}`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#090a15]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                        <ZoomIn className="h-4 w-4 text-cyan-300" />
                        Click to Preview &amp; Zoom
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-dashed border-white/15 bg-gradient-to-br from-cyan-500/10 via-[#090b16] to-purple-500/10 p-6 text-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                      <FilePlus2 className="h-6 w-6" />
                    </div>
                    <p className="font-display text-sm font-semibold text-white">
                      SLA Certificate #2 Slot
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                      Add image to: {cert.expectedPath}
                    </p>
                  </div>
                )}

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          BADGE_STYLE[cert.accent] || BADGE_STYLE.purple
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {cert.badge}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                    </div>

                    <h3 className="font-display mt-3 text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-purple-300/90">{cert.issuer}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    {hasImage ? (
                      <button
                        type="button"
                        onClick={() => openModal(cert)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600/90 to-blue-600/90 px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Inspect Certificate</span>
                      </button>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-2 font-mono text-[11px] text-slate-400">
                        Ready for Your Image
                      </span>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                        title="Verify Official Certificate"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Zoom Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[80] flex flex-col bg-black/90 p-3 backdrop-blur-lg sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} preview`}
          >
            {/* Top Toolbar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mb-3 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0b0d19]/95 px-4 py-3"
            >
              <div>
                <h3 className="font-display text-sm font-bold text-white sm:text-base">
                  {activeCert.title}
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {activeCert.issuer} • {activeCert.date}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
                  }
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-purple-400/50 disabled:opacity-40"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>

                <span className="min-w-[3.2rem] text-center font-mono text-xs text-cyan-300">
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
                  }
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-purple-400/50 disabled:opacity-40"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-purple-400/50"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Online
                  </a>
                )}

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-rose-500/20 hover:border-rose-400/50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Zoom Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center overflow-auto rounded-2xl border border-white/10 bg-[#05060c] p-4"
            >
              <motion.img
                src={activeCert.image}
                alt={activeCert.title}
                onClick={() => setZoom((z) => (z === 1 ? 1.75 : 1))}
                animate={{ scale: zoom }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                style={{ transformOrigin: 'center center' }}
                className="max-h-[74vh] cursor-zoom-in rounded-xl object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
