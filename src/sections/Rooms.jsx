import { roomsData } from '../data/roomsData';
import SectionTitle from '../components/SectionTitle';
import RoomCard from '../components/RoomCard';

export default function Rooms({ onEnquireRoom }) {
  return (
    <section id="rooms" className="scroll-mt-20 border-y border-navy/10 bg-white py-16 sm:py-22 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Accommodations"
          heading={roomsData.heading}
          subtitle={roomsData.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {roomsData.rooms.map((room, index) => (
            <RoomCard
              key={room.id}
              room={room}
              index={index}
              onEnquire={onEnquireRoom}
            />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted">
          {roomsData.disclaimer}
        </p>
      </div>
    </section>
  );
}
