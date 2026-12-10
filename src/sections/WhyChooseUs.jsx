import { motion } from 'framer-motion';
import {
  BedDouble,
  HeartHandshake,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { hotelData } from '../data/hotelData';
import SectionTitle from '../components/SectionTitle';

const iconMap = {
  BedDouble,
  HeartHandshake,
  MapPin,
  ShieldCheck,
};

export default function WhyChooseUs() {
  const { whyChooseUs } = hotelData;

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-22 lg:py-32">
      {/* Subtle Architectural Gold Hairlines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold/30"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why Choose Us"
          heading={whyChooseUs.heading}
          subtitle={whyChooseUs.subtitle}
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon] || ShieldCheck;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group border border-white/10 bg-navy-soft/55 p-7 transition-colors duration-300 hover:border-gold/60"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-navy text-gold-light transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                  <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-white">
                  {pillar.title}
                </h3>

                <div className="my-4 h-px w-10 bg-gold/50" aria-hidden="true" />

                <p className="text-sm leading-relaxed text-white/75">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
