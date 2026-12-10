import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { galleryData } from '../data/galleryData';
import SectionTitle from './SectionTitle';
import Lightbox from './Lightbox';

function GalleryTile({ item, index, onOpen }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
      className={`group relative aspect-[4/3] w-full overflow-hidden border border-navy/10 bg-ivory-dark text-left focus-visible:outline-none ${item.span || ''}`}
      aria-label={`Open ${item.title} in full view`}
    >
      {!imgError ? (
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-navy/5 text-sm text-muted">
          {item.title}
        </div>
      )}

      {/* Subtle Hover Overlay (caption visible on mobile/touch, hover-enhanced on desktop) */}
      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-navy/75 via-navy/10 to-transparent p-4 transition-colors duration-300 sm:bg-navy/0 sm:bg-none sm:p-5 sm:group-hover:bg-navy/55">
        <div className="flex justify-end opacity-90 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
          <span className="inline-flex h-8 w-8 items-center justify-center border border-gold/70 bg-navy/80 text-gold-light sm:h-9 sm:w-9">
            <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-gold-light sm:text-[11px]">
            {item.category}
          </p>
          <p className="mt-0.5 font-serif text-lg font-medium text-white sm:mt-1 sm:text-xl">
            {item.title}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return galleryData.images;
    return galleryData.images.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  };

  return (
    <section id="gallery" className="scroll-mt-20 bg-ivory py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Photo Gallery"
          heading={galleryData.heading}
          subtitle={galleryData.subtitle}
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {galleryData.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`border px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'border-navy bg-navy text-gold-light'
                    : 'border-navy/15 bg-white text-charcoal hover:border-gold hover:text-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={
                activeCategory === 'All'
                  ? item
                  : { ...item, span: '' }
              }
              index={idx}
              onOpen={setLightboxIndex}
            />
          ))}
        </div>
      </div>

      <Lightbox
        images={filteredImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
