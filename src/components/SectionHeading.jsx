import { motion } from 'framer-motion';

export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
  icon: Icon,
  index,
}) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex flex-col gap-3.5 sm:mb-16 ${alignment}`}
    >
      {/* Editorial botanical eyebrow */}
      <div className="inline-flex items-center gap-3">
        <span
          className="h-px w-8 bg-gradient-to-r from-transparent to-[#d6a84f]/70 sm:w-10"
          aria-hidden="true"
        />
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#e8cb88] sm:text-xs">
          {index && <span className="text-[#8baf55]/85">{index}</span>}
          {Icon && <Icon className="h-3.5 w-3.5 text-[#d6a84f]" strokeWidth={1.75} />}
          <span>{badge}</span>
        </span>
        {align !== 'left' && (
          <span
            className="h-px w-8 bg-gradient-to-l from-transparent to-[#d6a84f]/70 sm:w-10"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Editorial serif display heading */}
      <h2 className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-[#f2efe6] sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && (
          <span className="text-gold-gradient font-normal italic">{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-[#b6c0b2] sm:text-base">
          {subtitle}
        </p>
      )}

      {/* Subtle gold botanical divider */}
      <div
        className={`mt-1 flex items-center gap-2 ${align === 'left' ? '' : 'justify-center'}`}
        aria-hidden="true"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent via-[#607d3b]/60 to-[#d6a84f]/50" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#d6a84f]/60 bg-[#d6a84f]/25" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent via-[#607d3b]/60 to-[#d6a84f]/50" />
      </div>
    </motion.div>
  );
}
