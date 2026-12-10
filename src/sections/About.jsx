import { useState } from 'react';
import { motion } from 'framer-motion';
import { hotelData } from '../data/hotelData';
import SectionTitle from '../components/SectionTitle';

export default function About() {
  const [mainErr, setMainErr] = useState(false);
  const { about } = hotelData;

  return (
    <section id="about" className="scroll-mt-20 bg-ivory py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph with Gold Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-2.5 pt-2.5 sm:pl-4 sm:pt-4 lg:col-span-6"
          >
            {/* Gold Offset Frame */}
            <div
              className="pointer-events-none absolute top-0 left-0 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] border border-gold/60 sm:h-[calc(100%-1rem)] sm:w-[calc(100%-1rem)]"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden bg-ivory-dark">
              {!mainErr ? (
                <img
                  src={about.mainImage}
                  alt={about.mainImageAlt}
                  loading="lazy"
                  onError={() => setMainErr(true)}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-navy/10 text-sm text-muted">
                  Hotel Blue Heaven Lounge
                </div>
              )}
            </div>

            {/* Quiet Location Caption Strip */}
            <div className="relative z-10 -mt-6 ml-auto w-fit border border-gold/40 bg-navy px-5 py-3 text-xs tracking-[0.2em] uppercase text-gold-light">
              {hotelData.shortLocation}
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SectionTitle
              align="left"
              eyebrow={about.subtitle}
              heading={about.heading}
            />

            <div className="my-7 h-px w-16 bg-gold" aria-hidden="true" />

            <p className="max-w-[60ch] text-base leading-relaxed text-charcoal sm:text-[1.0625rem]">
              {about.description}
            </p>

            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-muted sm:text-base">
              {about.secondaryNote}
            </p>

            <div className="mt-9">
              <a
                href={about.ctaHref}
                className="inline-flex items-center justify-center border border-navy bg-navy px-8 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
              >
                {about.ctaLabel}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
