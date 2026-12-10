import roomStandard from '../assets/images/room-standard.jpg';
import roomSeating from '../assets/images/room-seating.jpg';
import roomPremium from '../assets/images/room-premium.jpg';

/**
 * Room categories for Hotel Blue Heaven.
 *
 * NOTE FOR HOTEL OWNER:
 * Room descriptions and category assignments below are placeholders.
 * No room sizes, tariffs, or occupancy limits have been assumed.
 * Please verify and update each category's copy and photograph before publishing.
 */
export const roomsData = {
  heading: 'Comfortable Spaces. Memorable Stays.',
  subtitle: 'Discover rooms designed for relaxation and convenience.',
  disclaimer:
    'Room configurations and in-room features may vary. Please contact our front desk for current details and availability.',
  rooms: [
    {
      id: 'standard-room',
      title: 'Standard Room',
      categoryLabel: 'Essential Comfort',
      description:
        'A calm, neatly appointed room offering a restful double bed, practical seating, and essential conveniences for solo travellers or short business visits. Contact us for exact room specifications.',
      image: roomStandard,
      imageAlt: 'Standard Room at Hotel Blue Heaven featuring double bed and seating area',
      highlights: [
        { icon: 'BedDouble', label: 'Double Bed' },
        { icon: 'Wifi', label: 'Wi-Fi Access' },
        { icon: 'Tv', label: 'Television' },
      ],
    },
    {
      id: 'deluxe-room',
      title: 'Deluxe Room',
      categoryLabel: 'Spacious Retreat',
      description:
        'Thoughtfully arranged for extended comfort with warm wall paneling, a dedicated seating corner, climate control, and an attached private bathroom. Enquire with our team for full room details.',
      image: roomSeating,
      imageAlt: 'Deluxe Room at Hotel Blue Heaven with double bed, air conditioning, and upholstered seating',
      highlights: [
        { icon: 'Wind', label: 'Air Conditioning' },
        { icon: 'Tv', label: 'Flat-Screen TV' },
        { icon: 'Armchair', label: 'Seating Area' },
      ],
    },
    {
      id: 'premium-room',
      title: 'Premium Room',
      categoryLabel: 'Elevated Stay',
      description:
        'Our refined accommodation option tailored for guests seeking added calm, privacy, and attentive hospitality during their stay in Saharsa. Please reach out directly for room details and availability.',
      image: roomPremium,
      imageAlt: 'Premium Room interior at Hotel Blue Heaven with wood-paneled accent wall',
      highlights: [
        { icon: 'BedDouble', label: 'Refined Interiors' },
        { icon: 'Wind', label: 'Climate Control' },
        { icon: 'ConciergeBell', label: '24/7 Assistance' },
      ],
    },
  ],
};
