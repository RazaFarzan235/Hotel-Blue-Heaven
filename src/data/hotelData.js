import logoGold from '../assets/images/logo-gold.png';
import logo3d from '../assets/images/logo-3d.jpg';
import receptionHero from '../assets/images/reception-hero.jpg';
import lobbyLounge from '../assets/images/lobby-lounge.jpg';

/**
 * Central configuration for Hotel Blue Heaven.
 * Update contact details, map URLs, social links, or images here
 * to reflect changes across the entire website.
 */
export const hotelData = {
  name: 'HOTEL BLUE HEAVEN',
  displayName: 'Hotel Blue Heaven',
  shortLocation: 'SAHARSA • BIHAR',
  fullLocation: 'Saharsa, Bihar, India',
  tagline: 'Where Comfort Meets Elegance',

  branding: {
    logoGold,
    logo3d,
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    subtitle: 'WELCOME TO HOTEL BLUE HEAVEN',
    heading: 'Experience Comfort. Discover Luxury.',
    description:
      'Your perfect destination for comfort, hospitality and memorable stays in Saharsa, Bihar.',
    primaryCta: {
      label: 'EXPLORE OUR HOTEL',
      href: '#about',
    },
    secondaryCta: {
      label: 'CONTACT US',
      href: '#contact',
    },
    image: receptionHero,
    imageAlt: 'Hotel Blue Heaven marble and warm wood reception desk in Saharsa, Bihar',
  },

  about: {
    heading: 'Welcome to Hotel Blue Heaven',
    subtitle: 'Where Comfort Meets Elegance',
    description:
      'Hotel Blue Heaven welcomes you to experience comfort, convenience and warm hospitality in Saharsa, Bihar. Designed to offer a pleasant stay for business travellers, families and visitors, our hotel aims to make every guest feel at home.',
    secondaryNote:
      'From our welcoming reception and serene lounge to thoughtfully appointed guest rooms, every detail is arranged to ensure a restful, unhurried visit.',
    ctaLabel: 'Discover More',
    ctaHref: '#rooms',
    mainImage: lobbyLounge,
    mainImageAlt: 'Hotel Blue Heaven guest lounge with royal blue seating and warm wood paneling',
    accentImage: logo3d,
    accentImageAlt: 'Hotel Blue Heaven gold crest emblem on dark wood',
  },

  whyChooseUs: {
    heading: 'Your Comfort Is Our Priority',
    subtitle: 'Thoughtful hospitality tailored for every guest visiting Saharsa.',
    pillars: [
      {
        id: 'accommodation',
        title: 'Comfortable Accommodation',
        description:
          'Clean, restful rooms designed to help business travellers and families unwind after a long day.',
        icon: 'BedDouble',
      },
      {
        id: 'hospitality',
        title: 'Warm Hospitality',
        description:
          'A courteous, attentive team committed to making your arrival and stay smooth and welcoming.',
        icon: 'HeartHandshake',
      },
      {
        id: 'location',
        title: 'Convenient Location',
        description:
          'Situated on DB Road near PNB Bank in Saharsa, offering practical access across the city.',
        icon: 'MapPin',
      },
      {
        id: 'service',
        title: 'Guest-Focused Service',
        description:
          'Round-the-clock assistance and a calm, secure environment centered around your peace of mind.',
        icon: 'ShieldCheck',
      },
    ],
  },

  // Contact information for Hotel Blue Heaven, Saharsa.
  contact: {
    addressLine: 'Shop 201, Landmark - PNB Bank, DB Rd, near PNB Gali, Naya Bazar',
    cityRegion: 'Saharsa, Bihar 852201, India',
    fullAddress:
      'Shop 201, Landmark - PNB Bank, DB Rd, near PNB Gali, Naya Bazar, Saharsa, Bihar 852201',
    phoneDisplay: '+91 98528 73171',
    phoneHref: 'tel:+919852873171',
    secondaryPhoneDisplay: '+91 92636 66076',
    secondaryPhoneHref: 'tel:+919263666076',
    landlineDisplay: '06478-222010',
    landlineHref: 'tel:06478222010',
    whatsappNumber: '919852873171', // Country code + 10-digit number without '+' or spaces
    email: 'hotelblueheaven94@gmail.com',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Hotel+Blue+Heaven,+Shop+201,+Landmark+PNB+BANK,+DB+Rd,+near+Pnb+Gali,+Naya+Bazar,+Saharsa,+Bihar+852201&output=embed',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Hotel+Blue+Heaven+Shop+201+Landmark+PNB+BANK+DB+Rd+near+Pnb+Gali+Naya+Bazar+Saharsa+Bihar+852201',
  },

  // Placeholder social media URLs — replace with official hotel profile links
  socialLinks: [
    { name: 'Instagram', href: '#contact', isPlaceholder: true },
    { name: 'Facebook', href: '#contact', isPlaceholder: true },
    { name: 'YouTube', href: '#contact', isPlaceholder: true },
  ],

  footer: {
    description:
      'A welcoming business and family hotel in Saharsa, Bihar, dedicated to quiet comfort, attentive service, and memorable stays.',
    copyright: '© 2026 Hotel Blue Heaven. All Rights Reserved.',
  },
};
