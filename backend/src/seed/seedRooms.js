require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Room = require('../models/Room');

const rooms = [
  {
    name: 'Deluxe City View',
    slug: 'deluxe-city-view',
    category: 'Deluxe',
    shortDescription: 'An intimate retreat with sweeping city vistas and bespoke handcrafted furnishings.',
    description:
      'The Deluxe City View room is a study in refined restraint. Floor-to-ceiling windows frame an ever-changing tableau of Kathmandu\'s skyline, while hand-stitched linen panels filter the morning light into something warm and unhurried. The room is appointed with a bespoke walnut writing desk, a deep-soaking marble bath, and a Molton Brown amenity collection. A curated minibar, Nespresso station, and 24-hour in-room dining complete the experience.',
    pricePerNight: 420,
    maxGuests: 2,
    sizeSqm: 42,
    bedType: 'King',
    view: 'City',
    amenities: [
      'Free Wi-Fi', 'Marble bathroom', 'Deep soaking tub', 'Nespresso station',
      'Curated minibar', '24-hour room service', 'In-room safe', 'Twice-daily housekeeping',
      'Molton Brown amenities', 'Blackout drapery', 'Climate control', 'Smart TV',
    ],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=85',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Deluxe Garden Terrace',
    slug: 'deluxe-garden-terrace',
    category: 'Deluxe',
    shortDescription: 'A serene garden-level sanctuary with a private furnished terrace and botanical outlook.',
    description:
      'Step directly from your room onto a private stone terrace bordered by clipped boxwood and seasonal blooms tended by our in-house horticulturalist. The Deluxe Garden Terrace room pairs the tranquillity of the outdoors with interiors of brushed brass, natural linen, and artisan ceramics. A roll-top bath positioned to face the garden creates a moment of rare privacy. Perfect for couples seeking quiet mornings over freshly pressed juice and the Financial Times.',
    pricePerNight: 480,
    maxGuests: 2,
    sizeSqm: 48,
    bedType: 'King',
    view: 'Garden',
    amenities: [
      'Private furnished terrace', 'Free Wi-Fi', 'Roll-top bath', 'Rainfall shower',
      'Nespresso station', 'Curated minibar', '24-hour room service', 'In-room safe',
      'Molton Brown amenities', 'Twice-daily housekeeping', 'Climate control', 'Smart TV',
    ],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Executive Himalayan View',
    slug: 'executive-lake-view',
    category: 'Executive',
    shortDescription: 'Elevated living with sweeping Kathmandu Valley views, private lounge access, and curated art.',
    description:
      'Positioned on the upper floors, the Executive Himalayan View room commands an unobstructed panorama of Kathmandu Valley and the distant Himalayas. Interiors are anchored by a statement piece from the hotel\'s private art collection — rotated quarterly in collaboration with Kathmandu\'s leading contemporary galleries. Guests enjoy exclusive access to the Executive Lounge, where a rotating selection of Champagne, canapes, and international newspapers is available from 07:00 to 22:00.',
    pricePerNight: 680,
    maxGuests: 2,
    sizeSqm: 56,
    bedType: 'King',
    view: 'Kathmandu Valley & Himalayas',
    amenities: [
      'Kathmandu Valley panorama', 'Executive Lounge access', 'Free Wi-Fi', 'Marble bathroom',
      'Separate rain shower & soaking tub', 'Nespresso & leaf tea station', 'Premium minibar',
      '24-hour butler service', 'In-room safe', 'Twice-daily housekeeping',
      'Complimentary pressing (3 items/day)', 'Smart TV & Bang & Olufsen audio',
    ],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=85',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Executive Corner Studio',
    slug: 'executive-corner-studio',
    category: 'Executive',
    shortDescription: 'A dual-aspect corner room with a generous living zone and wraparound city and Himalayan views.',
    description:
      'The Executive Corner Studio wraps two facades of the building, delivering a dual-aspect perspective that encompasses Kathmandu\'s luminous roofline and the distant Himalayan foothills. A distinct living zone furnished with a curved velvet sofa and a hand-poured concrete coffee table separates the sleeping area from a workspace worthy of serious productivity. Complimentary access to the Executive Lounge and a dedicated check-in desk on the floor complete the elevated experience.',
    pricePerNight: 740,
    maxGuests: 3,
    sizeSqm: 65,
    bedType: 'King',
    view: 'Kathmandu & Himalayas',
    amenities: [
      'Dual-aspect corner views', 'Separate living zone', 'Executive Lounge access',
      'Free Wi-Fi', 'Marble bathroom', 'Walk-in rain shower', 'Deep soaking tub',
      'Premium minibar', '24-hour butler service', 'In-room safe',
      'Dedicated floor check-in', 'Smart TV & Bang & Olufsen audio',
    ],
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=85',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&q=85',
      'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Aurelian Suite',
    slug: 'aurelian-suite',
    category: 'Suite',
    shortDescription: 'The signature suite — an expansive sanctuary of aged oak, burnished gold, and silk.',
    description:
      'Named for the hotel itself, the Aurelian Suite is the definitive expression of our philosophy: craft over spectacle, presence over pretence. Aged oak panels line the entrance gallery, leading to a double-height living room anchored by a bespoke chandelier of hand-blown Venetian glass. The master bedroom is dressed in Rivolta Carmignani linens and surveyed by a gallery of original oils. The marble bathroom features a freestanding copper bath, a double vanity, and a steam shower with chromotherapy. A dedicated butler is on call around the clock.',
    pricePerNight: 1400,
    maxGuests: 3,
    sizeSqm: 110,
    bedType: 'King',
    view: 'Kathmandu Valley & Himalayas',
    amenities: [
      'Kathmandu Valley & Himalayan panorama', 'Venetian glass chandelier', 'Dedicated 24-hour butler',
      'Free Wi-Fi', 'Double marble bathroom', 'Copper freestanding bath',
      'Steam shower with chromotherapy', 'Double vanity', 'Full dining table (seats 4)',
      'Premium curated minibar & wine selection', 'In-room safe', 'Smart TV in living room & bedroom',
      'Rivolta Carmignani linens', 'Complimentary airport transfer',
    ],
    images: [
      'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=1200&q=85',
      'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=1200&q=85',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Himalayan Panorama Suite',
    slug: 'lac-bleu-suite',
    category: 'Suite',
    shortDescription: 'A valley-facing suite with a wraparound terrace, private plunge pool, and Himalayan horizon.',
    description:
      'The Himalayan Panorama Suite occupies an entire corner of the eighth floor, its panoramic windows framing Kathmandu Valley and the Himalayan range. The wraparound terrace — heated underfoot — holds a private plunge pool, two reclining sun beds, and a table for alfresco dining served directly from our two-Michelin-starred kitchen. Interiors pair pale blue lacquer, bleached linen, and polished travertine. The bedroom and living room are separated by a hand-etched glass partition that can be frosted at will.',
    pricePerNight: 1850,
    maxGuests: 4,
    sizeSqm: 135,
    bedType: 'King',
    view: 'Full Kathmandu Valley & Himalayas',
    amenities: [
      'Private wraparound terrace', 'Private heated plunge pool', 'Alfresco dining service',
      'Dedicated 24-hour butler', 'Free Wi-Fi', 'Travertine bathroom',
      'Freestanding bath', 'Walk-in steam shower', 'Hand-etched glass partition',
      'Full kitchen', 'Premium wine cellar access', 'In-room safe',
      'Complimentary airport transfer', 'Rivolta Carmignani linens',
    ],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85',
      'https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=1200&q=85',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Presidential Residence',
    slug: 'presidential-residence',
    category: 'Presidential',
    shortDescription: 'The pinnacle of Aurelian Grand — a full floor of private residence with a personal chef.',
    description:
      'The Presidential Residence commands the entire top floor of Aurelian Grand. Arrive by a private lift that opens directly into a 240-square-metre space conceived as a home rather than a hotel room. Three bedrooms, each with an en-suite marble bath, surround a great room of soaring ceilings, a grand piano, and a dining table that seats twelve. The kitchen is staffed by a personal chef on request; the wine cellar is stocked with three hundred labels. On the terrace, a heated infinity edge pool cantilevered over the roofline transforms evening into spectacle. For the guest who accepts nothing short of everything.',
    pricePerNight: 5500,
    maxGuests: 6,
    sizeSqm: 240,
    bedType: '3 Kings',
    view: 'Full 360-degree Panorama',
    amenities: [
      'Private floor via dedicated lift', 'Infinity edge pool', 'Grand piano',
      'Personal chef on request', 'Wine cellar (300 labels)', 'Dining room (seats 12)',
      '3 en-suite marble bathrooms', '24-hour private butler team', 'Free Wi-Fi',
      'Private gym', 'Media room', 'In-room safe (dual)',
      'Complimentary airport limousine', 'Helicopter transfer on request',
      'Rivolta Carmignani linens', 'Full concierge service',
    ],
    images: [
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=1200&q=85',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=85',
      'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&q=85',
    ],
    isActive: true,
  },
  {
    name: 'Himalayan Junior Suite',
    slug: 'alpine-junior-suite',
    category: 'Suite',
    shortDescription: 'A cosy yet grand suite framing an unobstructed Himalayan panorama through picture windows.',
    description:
      'Where the Aurelian Suite speaks in grandeur, the Himalayan Junior Suite speaks in intimacy. Conceived for the discerning traveller who prefers a bedroom that feels like a mountain refuge rather than a ballroom, this suite offers one generous living and sleeping space — the two zones delineated by a low bookshelf lined with art monographs and a hand-loomed Berber rug. The view is the room\'s defining feature: a full-width Himalayan panorama that turns rose at dawn and silver at dusk. The bathroom is clad entirely in Calacatta marble with an oversized shower and a Japanese-style soaking tub.',
    pricePerNight: 980,
    maxGuests: 3,
    sizeSqm: 78,
    bedType: 'King',
    view: 'Himalayan',
    amenities: [
      'Full Himalayan panorama', 'Japanese soaking tub', 'Calacatta marble bathroom',
      'Oversized rain shower', 'Dedicated 24-hour butler', 'Free Wi-Fi',
      'Nespresso & leaf tea station', 'Premium minibar', 'In-room safe',
      'Twice-daily housekeeping', 'Evening turndown with handmade chocolates',
      'Smart TV', 'Rivolta Carmignani linens',
    ],
    images: [
      'https://images.unsplash.com/photo-1529290130-4ca3753253ae?w=1200&q=85',
      'https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=1200&q=85',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?w=1200&q=85',
    ],
    isActive: true,
  },
];

async function seed() {
  try {
    await connectDB();
    console.log('[Seed] Connected to database.');

    await Room.deleteMany({});
    console.log('[Seed] Cleared existing rooms.');

    const created = await Room.insertMany(rooms);
    console.log(`[Seed] Created ${created.length} rooms:`);
    created.forEach((r) => console.log(`  - ${r.name} (${r.category}) @ $${r.pricePerNight}/night`));

    console.log('\n[Seed] Done. The hotel is open.\n');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Error:', err.message);
    process.exit(1);
  }
}

seed();
