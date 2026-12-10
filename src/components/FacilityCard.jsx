import { motion } from 'framer-motion';
import {
  Car,
  Clock,
  ConciergeBell,
  Utensils,
  Wifi,
  Wind,
} from 'lucide-react';

const iconMap = {
  Wifi,
  Utensils,
  Car,
  ConciergeBell,
  Wind,
  Clock,
};

export default function FacilityCard({ facility, index }) {
  const Icon = iconMap[facility.icon] || Clock;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group border border-navy/10 bg-white p-7 transition-all duration-300 hover:border-gold/70"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-ivory text-gold-dark transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold-light">
          <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
        </div>

        {!facility.verified && (
          <span className="border border-navy/15 bg-ivory px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase text-muted">
            On Enquiry
          </span>
        )}
      </div>

      <h3 className="mt-6 font-serif text-2xl font-medium text-navy">
        {facility.title}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        {facility.description}
      </p>
    </motion.div>
  );
}
