import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { hotelData } from '../data/hotelData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const { hero } = hotelData;

  return (
    <section
      id="home"
      className="relative flex w-full flex-col justify-center overflow-hidden bg-navy md:min-h-[100svh] md:items-center"
    >
      {/* Desktop / Laptop Full-Screen Background Photograph */}
      <div className="absolute inset-0 hidden overflow-hidden md:block">
        {!imgError ? (
          <img
            src={hero.image}
            alt={hero.imageAlt}
            onError={() => setImgError(true)}
            className="animate-hero-zoom h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-navy" />
        )}

        {/* Editorial Midnight Navy Scrim for High Readability */}
        <div className="absolute inset-0 bg-navy/65" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy-deep/75 via-navy/40 to-navy-deep/85"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Full-Image Showcase (shows complete uncropped reception photo centered) */}
      <div className="relative mt-[68px] w-full overflow-hidden bg-navy-deep md:hidden">
        {!imgError ? (
          <img
            src={hero.image}
            alt={hero.imageAlt}
            onError={() => setImgError(true)}
            className="block h-auto w-full object-contain object-center"
          />
        ) : (
          <div className="aspect-video w-full bg-navy" />
        )}
        {/* Subtle bottom fade into the navy hero text band */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy via-navy/50 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-7 pb-14 text-center sm:px-8 md:pt-32 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.22em] uppercase text-gold-light sm:mb-6 sm:gap-3 sm:text-xs sm:tracking-[0.28em]">
            <span className="h-px w-6 bg-gold/80 sm:w-8" aria-hidden="true" />
            <span>{hero.subtitle}</span>
            <span className="h-px w-6 bg-gold/80 sm:w-8" aria-hidden="true" />
          </div>

          <h1 className="font-serif text-[2.15rem] font-medium leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
            {hero.heading}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-10 sm:flex-row sm:gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex min-h-[48px] w-full items-center justify-center border border-gold bg-gold px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-navy transition-all duration-300 hover:border-gold-light hover:bg-gold-light sm:w-auto sm:px-8"
            >
              {hero.primaryCta.label}
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-[48px] w-full items-center justify-center border border-white/50 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-navy/50 hover:text-gold-light sm:w-auto sm:px-8"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Quiet Scroll Indicator (desktop/tablet landscape) */}
      <a
        href="#about"
        aria-label="Scroll to About Hotel Blue Heaven"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-white/70 transition-colors hover:text-gold-light md:flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 text-gold-light" />
      </a>
    </section>
  );
}
