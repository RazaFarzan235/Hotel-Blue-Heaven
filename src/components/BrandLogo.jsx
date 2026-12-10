import { useState } from 'react';
import { hotelData } from '../data/hotelData';

export default function BrandLogo({ variant = 'light', compact = false }) {
  const [imgError, setImgError] = useState(false);

  const titleColor = variant === 'light' ? 'text-white' : 'text-navy';
  const subtitleColor = variant === 'light' ? 'text-gold-light' : 'text-gold-dark';

  return (
    <a
      href="#home"
      aria-label="Hotel Blue Heaven — Home"
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
    >
      {/* Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-sm border border-gold/40 bg-navy/80 transition-colors duration-300 group-hover:border-gold ${
          compact ? 'h-9 w-9 p-1 sm:h-10 sm:w-10' : 'h-10 w-10 p-1 sm:h-12 sm:w-12 sm:p-1.5'
        }`}
      >
        {!imgError ? (
          <img
            src={hotelData.branding.logoGold}
            alt="Hotel Blue Heaven crest"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full text-gold"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M11 13L15 17L20 10L25 17L29 13L27.5 20H12.5L11 13Z"
              fill="currentColor"
            />
            <text
              x="20"
              y="32"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="11"
              fontWeight="600"
            >
              HBH
            </text>
          </svg>
        )}
      </div>

      {/* Wordmark */}
      <div className="flex min-w-0 flex-col leading-none">
        <span
          className={`truncate font-serif font-semibold tracking-[0.1em] transition-colors duration-300 sm:tracking-[0.14em] ${titleColor} ${
            compact ? 'text-sm sm:text-lg' : 'text-base sm:text-xl'
          }`}
        >
          {hotelData.name}
        </span>
        <span
          className={`mt-1 text-[9px] font-medium tracking-[0.2em] sm:text-[10px] sm:tracking-[0.26em] ${subtitleColor}`}
        >
          {hotelData.shortLocation}
        </span>
      </div>
    </a>
  );
}
