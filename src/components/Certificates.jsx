import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ExternalLink,
  FilePlus2,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CERTIFICATES } from '../data/portfolioData';

// Museum brass, moss, and bark archive accents (ignores legacy neon accents)
const CERT_BADGE_STYLE = {
  'ibm-wd0102en': 'border-[#8baf55]/35 bg-[#176b45]/25 text-[#c7de9a]',
  'sla-startup-empire': 'border-[#d6a84f]/45 bg-[#654a32]/30 text-[#e8cb88]',
  'sla-certificate-2': 'border-[#a47c54]/35 bg-[#654a32]/20 text-[#d4bc93]',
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
    if (!activeCert) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === '+' || e.key === '=')
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      if (e.key === '-') setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  return (
    <section id="certificates" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          icon={Award}
          badge="Archive & Credentials"
          title="Certificates &"
          highlight="Achievements"
          subtitle="Verified credentials from IBM Developer Skills Network and SLA Institute. Select any plate to inspect and zoom."
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => {
            const hasImage = Boolean(cert.image);
            const badgeStyle =
              CERT_BADGE_STYLE[cert.id] || 'border-[#d6a84f]/35 bg-[#654a32]/25 text-[#e8cb88]';

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="card"
                className="jungle-glass jungle-glass-hover group flex flex-col overflow-hidden rounded-3xl border-[#d6a84f]/22 bg-[#0d1f16]/76"
              >
                {/* Museum-grade framed brass/bark mat around certificate */}
                <div className="p-3 pb-0">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#d6a84f]/35 bg-[#07130d] p-1.5 text-left shadow-[inset_0_0_0_1px_rgba(101,74,50,0.45)]"
                      aria-label={`Preview and zoom ${cert.title}`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-xl">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#06120c]/55 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6a84f]/50 bg-[#08160f]/92 px-4 py-2 text-xs font-medium tracking-wide text-[#f2efe6] shadow-lg">
                            <ZoomIn className="h-4 w-4 text-[#d6a84f]" />
                            Inspect &amp; Zoom
                          </span>
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#d6a84f]/35 bg-gradient-to-br from-[#102a1d]/75 via-[#0b1b13]/90 to-[#1f1a11]/65 p-6 text-center">
                      {/* Subtle brass corner brackets */}
                      <span
                        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#d6a84f]/55"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#d6a84f]/55"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#d6a84f]/55"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#d6a84f]/55"
                        aria-hidden="true"
                      />

                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d6a84f]/35 bg-[#654a32]/25 text-[#e8cb88]">
                        <FilePlus2 className="h-5 w-5" strokeWidth={1.65} />
                      </div>
                      <p className="font-display text-sm font-medium text-[#f2efe6]">
                        SLA Certificate #2 Slot
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-[#8d9b89]">
                        {cert.expectedPath}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${badgeStyle}`}
                      >
                        <Award className="h-3 w-3" />
                        {cert.badge}
                      </span>
                      <span className="font-mono text-[10px] text-[#8d9b89]">{cert.date}</span>
                    </div>

                    <h3 className="font-display mt-3.5 text-lg font-medium leading-snug text-[#f2efe6] transition-colors group-hover:text-[#e8cb88]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#d6a84f]/90">{cert.issuer}</p>
                    <p className="mt-3 text-xs leading-relaxed text-[#b6c0b2] sm:text-sm">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#d6a84f]/15 pt-4">
                    {hasImage ? (
                      <button
                        type="button"
                        onClick={() => openModal(cert)}
                        className="jungle-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#f2efe6]"
                      >
                        <ZoomIn className="h-3.5 w-3.5 text-[#e8cb88]" />
                        <span>Inspect Plate</span>
                      </button>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#d6a84f]/25 bg-[#08160f]/50 px-3.5 py-2.5 font-mono text-[11px] text-[#8d9b89]">
                        Reserved Archive Slot
                      </span>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#8baf55]/35 bg-[#176b45]/22 px-3.5 py-2.5 text-xs font-medium text-[#c5dc99] transition hover:border-[#8baf55]/60 hover:bg-[#176b45]/35"
                        title="Verify Official Certificate"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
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
            className="fixed inset-0 z-[80] flex flex-col bg-[#040c08]/92 p-3 backdrop-blur-lg sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} preview`}
          >
            {/* Top Toolbar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mb-3 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6a84f]/28 bg-[#0b1c13]/95 px-4 py-3"
            >
              <div>
                <h3 className="font-display text-sm font-medium text-[#f2efe6] sm:text-base">
                  {activeCert.title}
                </h3>
                <p className="font-mono text-[11px] text-[#b6c0b2]">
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#08160f]/75 text-[#f2efe6] transition hover:border-[#d6a84f]/60 disabled:opacity-35"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>

                <span className="min-w-[3.2rem] text-center font-mono text-xs text-[#e8cb88]">
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
                  }
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#08160f]/75 text-[#f2efe6] transition hover:border-[#d6a84f]/60 disabled:opacity-35"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#08160f]/75 text-[#f2efe6] transition hover:border-[#d6a84f]/60"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-xl border border-[#8baf55]/40 bg-[#176b45]/25 px-3 py-2 text-xs font-medium text-[#c5dc99] transition hover:bg-[#176b45]/40 sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify Online
                  </a>
                )}

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#654a32]/30 text-[#f2efe6] transition hover:border-[#d6a84f]/65 hover:bg-[#654a32]/50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Zoom Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center overflow-auto rounded-2xl border border-[#d6a84f]/22 bg-[#06120c] p-4"
            >
              <motion.img
                src={activeCert.image}
                alt={activeCert.title}
                onClick={() => setZoom((z) => (z === 1 ? 1.75 : 1))}
                animate={{ scale: zoom }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                style={{ transformOrigin: 'center center' }}
                className="max-h-[74vh] cursor-zoom-in rounded-xl border border-[#d6a84f]/30 object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
