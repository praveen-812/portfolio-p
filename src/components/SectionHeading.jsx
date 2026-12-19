import { motion } from 'framer-motion';

export default function SectionHeading({ badge, title, highlight, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 flex flex-col gap-3 sm:mb-14 ${alignment}`}
    >
      <span
        className="inline-flex items-center gap-2 rounded-full border bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-slate-200 sm:text-xs"
        style={{ borderColor: 'var(--galaxy-border-accent)' }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: 'var(--galaxy-accent)',
            boxShadow: '0 0 10px var(--galaxy-accent)',
          }}
        />
        <span>{`// ${badge}`}</span>
      </span>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-neon-gradient">{highlight}</span>}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
