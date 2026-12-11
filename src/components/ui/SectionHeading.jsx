import { motion } from 'motion/react';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-gold ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCenter && <span className="h-px w-8 bg-gold/60" aria-hidden="true" />}
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-ivory sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
