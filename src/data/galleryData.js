import receptionHero from '../assets/images/reception-hero.jpg';
import lobbyLounge from '../assets/images/lobby-lounge.jpg';
import hotelCorridor from '../assets/images/hotel-corridor.jpg';
import roomStandard from '../assets/images/room-standard.jpg';
import roomPremium from '../assets/images/room-premium.jpg';
import roomSeating from '../assets/images/room-seating.jpg';
import roomBed from '../assets/images/room-bed.jpg';
import logo3d from '../assets/images/logo-3d.jpg';

/**
 * Central Gallery Image Registry.
 * Replace or add hotel photographs here (e.g., exterior facade or restaurant)
 * as new photography becomes available.
 */
export const galleryData = {
  heading: 'A Glimpse of Blue Heaven',
  subtitle: 'Explore our welcoming reception, serene guest lounge, and comfortable interiors.',
  categories: ['All', 'Reception & Lobby', 'Guest Rooms', 'Interior Details'],
  images: [
    {
      id: 'gal-reception',
      src: receptionHero,
      alt: 'Hotel Blue Heaven reception desk with backlit marble and wood slats',
      title: 'Main Reception',
      category: 'Reception & Lobby',
      span: 'lg:col-span-2',
    },
    {
      id: 'gal-lobby',
      src: lobbyLounge,
      alt: 'Guest waiting lounge with royal blue sofa and warm ambient lighting',
      title: 'Guest Lounge',
      category: 'Reception & Lobby',
      span: '',
    },
    {
      id: 'gal-corridor',
      src: hotelCorridor,
      alt: 'Hotel Blue Heaven marble entrance hallway with warm recessed ceiling lights and wood paneling',
      title: 'Entrance Corridor',
      category: 'Reception & Lobby',
      span: '',
    },
    {
      id: 'gal-room-classic',
      src: roomStandard,
      alt: 'Guest room interior with warm wood wall paneling and window curtains',
      title: 'Guest Room Interior',
      category: 'Guest Rooms',
      span: '',
    },
    {
      id: 'gal-room-media',
      src: roomPremium,
      alt: 'Guest room accent wall with flat-screen television and wood paneling',
      title: 'Room Media & Panelling',
      category: 'Interior Details',
      span: '',
    },
    {
      id: 'gal-room-seating',
      src: roomSeating,
      alt: 'Guest room bedside and upholstered seating corner',
      title: 'In-Room Seating',
      category: 'Guest Rooms',
      span: '',
    },
    {
      id: 'gal-room-bed',
      src: roomBed,
      alt: 'Neatly made white bedding with warm wood headboard and wall paneling',
      title: 'Restful Bedding',
      category: 'Interior Details',
      span: '',
    },
    {
      id: 'gal-brand-crest',
      src: logo3d,
      alt: 'Hotel Blue Heaven gold emblem mounted on dark wood',
      title: 'Hotel Blue Heaven Identity',
      category: 'Interior Details',
      span: 'lg:col-span-2',
    },
  ],
};
