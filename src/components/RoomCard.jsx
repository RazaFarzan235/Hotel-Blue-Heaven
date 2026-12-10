import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Armchair,
  BedDouble,
  ConciergeBell,
  Tv,
  Wifi,
  Wind,
} from 'lucide-react';

const iconMap = {
  BedDouble,
  Wifi,
  Tv,
  Wind,
  Armchair,
  ConciergeBell,
};

export default function RoomCard({ room, index, onEnquire }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden border border-navy/10 bg-white transition-colors duration-300 hover:border-gold/60"
    >
      {/* Room Photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-dark">
        {!imgError ? (
          <img
            src={room.image}
            alt={room.imageAlt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-navy/5 text-sm text-muted">
            {room.title}
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
          aria-hidden="true"
        />
        <span className="absolute top-4 left-4 bg-navy/85 px-3 py-1 text-[11px] font-medium tracking-[0.16em] uppercase text-gold-light backdrop-blur-xs">
          {room.categoryLabel}
        </span>
      </div>

      {/* Room Details */}
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-2xl font-medium text-navy">
          {room.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {room.description}
        </p>

        {/* Room Highlights */}
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 border-y border-navy/10 py-4">
          {room.highlights.map((item) => {
            const Icon = iconMap[item.icon] || BedDouble;
            return (
              <div
                key={item.label}
                className="inline-flex items-center gap-2 text-xs text-charcoal/85"
              >
                <Icon className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Enquire CTA */}
        <div className="mt-6">
          <a
            href="#contact"
            onClick={() => onEnquire?.(room.title)}
            className="inline-flex w-full items-center justify-center border border-navy bg-navy px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </motion.article>
  );
}
