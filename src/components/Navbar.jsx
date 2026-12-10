import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { hotelData } from '../data/hotelData';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold/20 bg-navy/95 py-3 shadow-sm backdrop-blur-md'
          : 'border-b border-white/10 bg-navy/25 py-4 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="light" compact={scrolled} />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {hotelData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13px] font-medium tracking-[0.12em] uppercase text-white/90 transition-colors duration-200 hover:text-gold-light after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="ml-2 inline-flex items-center justify-center border border-gold bg-gold px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-navy transition-all duration-300 hover:bg-transparent hover:text-gold-light"
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile & Tablet Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={hotelData.contact.phoneHref}
            aria-label={`Call Hotel Blue Heaven at ${hotelData.contact.phoneDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center border border-gold/60 bg-navy/60 text-gold-light transition-colors hover:bg-gold hover:text-navy"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold-light"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-gold/20 bg-navy lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col space-y-1 px-5 py-5 sm:px-6">
              {hotelData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="border-b border-white/10 py-3.5 text-sm font-medium tracking-[0.14em] uppercase text-white/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </a>
              ))}

              <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex min-h-[46px] w-full items-center justify-center border border-gold bg-gold px-5 py-3 text-xs font-medium tracking-[0.18em] uppercase text-navy transition-colors hover:bg-gold-light"
                >
                  Contact Us
                </a>
                <a
                  href={hotelData.contact.phoneHref}
                  onClick={handleLinkClick}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-white/30 px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Reception</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
