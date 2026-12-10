/**
 * Configurable Facilities & Amenities for Hotel Blue Heaven.
 *
 * IMPORTANT — OWNER VERIFICATION REQUIRED BEFORE PUBLISHING:
 * Items marked `verified: false` are placeholder entries included for layout
 * completeness and should be confirmed or removed by the hotel management
 * prior to going live. Items marked `verified: true` appear on the hotel's
 * provided promotional banner.
 */
export const facilitiesData = {
  heading: 'Everything You Need for a Comfortable Stay',
  subtitle: 'Thoughtful amenities arranged to support both business and leisure visits.',
  verificationNote:
    'Facility availability may vary by room category or season. Please confirm specific requirements directly with our front desk.',
  items: [
    {
      id: 'free-wifi',
      title: 'Free Wi-Fi',
      description:
        'Stay connected for business correspondence, video calls, and personal browsing throughout your visit.',
      icon: 'Wifi',
      verified: true,
    },
    {
      id: 'restaurant',
      title: 'Restaurant',
      description:
        'Dining facility placeholder — please confirm menu offerings and dining hours with the hotel before publishing.',
      icon: 'Utensils',
      verified: false, // Placeholder: verify availability with hotel owner
    },
    {
      id: 'parking',
      title: 'Parking',
      description:
        'Dedicated parking convenience for guests arriving with personal or chauffeured vehicles.',
      icon: 'Car',
      verified: true,
    },
    {
      id: 'room-service',
      title: 'Room Service',
      description:
        'In-room assistance placeholder — please confirm service timings and availability with hotel management.',
      icon: 'ConciergeBell',
      verified: false, // Placeholder: verify availability with hotel owner
    },
    {
      id: 'air-conditioning',
      title: 'Air Conditioning',
      description:
        'Climate-controlled guest spaces designed to keep your stay comfortable across every season in Saharsa.',
      icon: 'Wind',
      verified: true,
    },
    {
      id: 'front-desk',
      title: '24/7 Front Desk',
      description:
        'Round-the-clock reception support for check-in assistance, local guidance, and guest enquiries.',
      icon: 'Clock',
      verified: true,
    },
  ],
};
