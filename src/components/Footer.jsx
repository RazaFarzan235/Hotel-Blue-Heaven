import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { hotelData } from '../data/hotelData';
import BrandLogo from './BrandLogo';

const socialIcons = {
  Instagram,
  Facebook,
  YouTube: Youtube,
};

export default function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
              {hotelData.footer.description}
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-7 flex items-center gap-3">
              {hotelData.socialLinks.map((social) => {
                const Icon = socialIcons[social.name] || Instagram;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={`${social.name} (configure link in hotelData.js)`}
                    title={
                      social.isPlaceholder
                        ? `${social.name} — Update profile link`
                        : social.name
                    }
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 transition-colors duration-200 hover:border-gold hover:text-gold-light"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium tracking-wide text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {hotelData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-medium tracking-wide text-gold-light">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{hotelData.contact.fullAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a
                    href={hotelData.contact.phoneHref}
                    className="transition-colors hover:text-gold-light"
                  >
                    {hotelData.contact.phoneDisplay}
                  </a>
                  <a
                    href={hotelData.contact.secondaryPhoneHref}
                    className="transition-colors hover:text-gold-light"
                  >
                    {hotelData.contact.secondaryPhoneDisplay}
                  </a>
                  <a
                    href={hotelData.contact.landlineHref}
                    className="transition-colors hover:text-gold-light"
                  >
                    {hotelData.contact.landlineDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${hotelData.contact.email}`}
                  className="break-all transition-colors hover:text-gold-light"
                >
                  {hotelData.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>{hotelData.footer.copyright}</p>
          <p className="tracking-[0.16em] uppercase text-gold-light/80">
            {hotelData.shortLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
