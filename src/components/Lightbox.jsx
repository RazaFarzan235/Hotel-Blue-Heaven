import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ images, activeIndex, onClose, onPrev, onNext }) {
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) onPrev();
      else onNext();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${current.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-navy/80 text-white transition-colors hover:border-gold hover:text-gold-light"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-navy/80 text-white transition-colors hover:border-gold hover:text-gold-light sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Active Image Container (supports touch swipe on mobile/tablet) */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex max-h-[85vh] max-w-5xl flex-col items-center"
          >
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[75vh] w-auto max-w-full border border-gold/25 object-contain"
            />
            <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-white/90">
              <div>
                <p className="font-serif text-xl font-medium text-white">
                  {current.title}
                </p>
                <p className="text-xs tracking-[0.14em] uppercase text-gold-light">
                  {current.category}
                </p>
              </div>
              <span className="shrink-0 text-xs tracking-[0.16em] text-white/70">
                {activeIndex + 1} / {images.length}
              </span>
            </div>
          </motion.div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-navy/80 text-white transition-colors hover:border-gold hover:text-gold-light sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
