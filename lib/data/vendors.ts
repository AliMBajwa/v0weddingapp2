export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration?: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$' | '$$$$$';
  priceFrom: number;
  image: string;
  location: string;
  verified: boolean;
  responseTime: string;
  availability: string[];
  tags: string[];
  description: string;
  gallery: string[];
  services: Service[];
};

export const vendors: Vendor[] = [
  {
    id: '1',
    name: 'Elegant Exposures',
    category: 'Photography',
    rating: 4.9,
    reviews: 120,
    priceRange: '$$$',
    priceFrom: 500,
    image: '/photographer.jpg',
    location: 'New York, NY',
    verified: true,
    responseTime: 'Within 24 hours',
    availability: ['weekends', 'evenings'],
    tags: ['Fine Art', 'Natural Light', 'Portraits'],
    description: 'Capturing timeless moments with a creative and artistic approach. We specialize in wedding and engagement photography, ensuring every detail of your special day is beautifully preserved.',
    gallery: ['/gallery/photo1.jpg', '/gallery/photo2.jpg', '/gallery/photo3.jpg'],
    services: [
      { id: 's1-1', name: 'Full-Day Wedding Coverage', description: 'Complete coverage of your wedding day, from getting ready to the final dance.', price: 3500 },
      { id: 's1-2', name: 'Engagement Session', description: 'A one-hour photo session at a location of your choice.', price: 500 },
      { id: 's1-3', name: 'Photo Album', description: 'A beautifully crafted photo album of your wedding photos.', price: 800 },
    ],
  },
  {
    id: '2',
    name: 'Gourmet Gatherings',
    category: 'Catering',
    rating: 4.8,
    reviews: 95,
    priceRange: '$$$$',
    priceFrom: 50,
    image: '/catering.jpg',
    location: 'Los Angeles, CA',
    verified: false,
    responseTime: 'Within 48 hours',
    availability: ['weekdays'],
    tags: ['Farm-to-table', 'Organic', 'Custom Menus'],
    description: 'Exquisite culinary experiences tailored to your tastes. Our team of chefs uses the finest ingredients to create unforgettable meals for your wedding or event.',
    gallery: ['/gallery/catering1.jpg', '/gallery/catering2.jpg', '/gallery/catering3.jpg'],
    services: [
      { id: 's2-1', name: 'Buffet-Style Dinner', description: 'A wide selection of dishes served buffet-style for your guests.', price: 150 },
      { id: 's2-2', name: 'Plated Dinner', description: 'A formal, multi-course plated dinner experience.', price: 200 },
      { id: 's2-3', name: 'Cocktail Hour Appetizers', description: 'A selection of delicious appetizers for your cocktail hour.', price: 50 },
    ],
  },
  {
    id: '3',
    name: 'Blooms & Bouquets',
    category: 'Florist',
    rating: 4.9,
    reviews: 200,
    priceRange: '$$',
    priceFrom: 250,
    image: '/florist.jpg',
    location: 'Chicago, IL',
    verified: true,
    responseTime: 'Within 24 hours',
    availability: ['weekdays', 'weekends'],
    tags: ['Modern', 'Romantic', 'Seasonal'],
    description: 'Stunning floral arrangements to bring your wedding vision to life. From bouquets to centerpieces, we create beautiful designs that reflect your personal style.',
    gallery: ['/gallery/florist1.jpg', '/gallery/florist2.jpg', '/gallery/florist3.jpg'],
    services: [
      { id: 's3-1', name: 'Bridal Bouquet', description: 'A beautiful, custom-designed bouquet for the bride.', price: 250 },
      { id: 's3-2', name: 'Ceremony Arrangements', description: 'Floral arrangements for the ceremony space.', price: 600 },
      { id: 's3-3', name: 'Reception Centerpieces', description: 'Stunning centerpieces for your reception tables.', price: 150 },
    ],
  },
  {
    id: '4',
    name: 'Rhythmic Beats',
    category: 'Music',
    rating: 4.7,
    reviews: 80,
    priceRange: '$$$',
    priceFrom: 1200,
    image: '/music.jpg',
    location: 'Miami, FL',
    verified: true,
    responseTime: 'Within 12 hours',
    availability: ['weekends'],
    tags: ['DJ', 'Live Band', 'Top 40'],
    description: 'Keeping the party alive with a diverse selection of music. Our experienced DJs and live bands know how to read the crowd and create an unforgettable atmosphere.',
    gallery: ['/gallery/music1.jpg', '/gallery/music2.jpg', '/gallery/music3.jpg'],
    services: [
      { id: 's4-1', name: 'DJ Services', description: 'Professional DJ services for your reception, including a sound system and lighting.', price: 1200, duration: '4 hours' },
      { id: 's4-2', name: 'Live Band', description: 'A 5-piece live band to entertain your guests.', price: 4000, duration: '3 hours' },
      { id: 's4-3', name: 'Ceremony Music', description: 'A solo musician (e.g., guitarist, violinist) for your ceremony.', price: 400, duration: '1 hour' },
    ],
  },
  {
    id: '5',
    name: 'The Grand Hall',
    category: 'Venue',
    rating: 4.9,
    reviews: 150,
    priceRange: '$$$$$',
    priceFrom: 15000,
    image: '/venue.jpg',
    location: 'San Francisco, CA',
    verified: true,
    responseTime: 'Within 72 hours',
    availability: ['weekends'],
    tags: ['Historic', 'Elegant', 'Ballroom'],
    description: 'An elegant and historic venue in the heart of the city. With its stunning architecture and versatile spaces, The Grand Hall is the perfect setting for your dream wedding.',
    gallery: ['/gallery/venue1.jpg', '/gallery/venue2.jpg', '/gallery/venue3.jpg'],
    services: [
      { id: 's5-1', name: 'Full-Day Venue Rental', description: 'Exclusive use of the entire venue for your wedding day.', price: 15000 },
      { id: 's5-2', name: 'In-House Catering Package', description: 'A complete catering package provided by our exclusive culinary partner.', price: 250 },
      { id: 's5-3', name: 'Event Planning Services', description: 'Professional event planning services to help you with every detail.', price: 5000 },
    ],
  },
];