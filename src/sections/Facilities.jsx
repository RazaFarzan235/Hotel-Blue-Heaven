import { facilitiesData } from '../data/facilitiesData';
import SectionTitle from '../components/SectionTitle';
import FacilityCard from '../components/FacilityCard';

export default function Facilities() {
  return (
    <section id="facilities" className="scroll-mt-20 bg-ivory py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Facilities & Amenities"
          heading={facilitiesData.heading}
          subtitle={facilitiesData.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilitiesData.items.map((facility, index) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              index={index}
            />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted">
          {facilitiesData.verificationNote}
        </p>
      </div>
    </section>
  );
}
