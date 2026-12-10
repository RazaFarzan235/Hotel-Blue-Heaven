import { motion } from 'framer-motion';

export default function SectionTitle({
  eyebrow,
  heading,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const headingColor = theme === 'dark' ? 'text-white' : 'text-navy';
  const subtitleColor = theme === 'dark' ? 'text-white/75' : 'text-muted';
  const eyebrowColor = theme === 'dark' ? 'text-gold-light' : 'text-gold-dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase ${eyebrowColor}`}
        >
          <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
          <span>{eyebrow}</span>
          {isCenter && <span className="h-px w-7 bg-gold/80" aria-hidden="true" />}
        </div>
      )}

      <h2
        className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${headingColor}`}
      >
        {heading}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
