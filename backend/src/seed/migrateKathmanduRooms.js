const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Room = require('../models/Room');

const roomUpdates = [
  {
    slug: 'deluxe-city-view',
    fields: {
      description:
        'The Deluxe City View room is a study in refined restraint. Floor-to-ceiling windows frame an ever-changing tableau of Kathmandu\'s skyline, while hand-stitched linen panels filter the morning light into something warm and unhurried. The room is appointed with a bespoke walnut writing desk, a deep-soaking marble bath, and a Molton Brown amenity collection. A curated minibar, Nespresso station, and 24-hour in-room dining complete the experience.',
    },
  },
  {
    slug: 'executive-lake-view',
    fields: {
      name: 'Executive Himalayan View',
      shortDescription: 'Elevated living with sweeping Kathmandu Valley views, private lounge access, and curated art.',
      description:
        'Positioned on the upper floors, the Executive Himalayan View room commands an unobstructed panorama of Kathmandu Valley and the distant Himalayas. Interiors are anchored by a statement piece from the hotel\'s private art collection — rotated quarterly in collaboration with Kathmandu\'s leading contemporary galleries. Guests enjoy exclusive access to the Executive Lounge, where a rotating selection of Champagne, canapes, and international newspapers is available from 07:00 to 22:00.',
      view: 'Kathmandu Valley & Himalayas',
      amenities: [
        'Kathmandu Valley panorama', 'Executive Lounge access', 'Free Wi-Fi', 'Marble bathroom',
        'Separate rain shower & soaking tub', 'Nespresso & leaf tea station', 'Premium minibar',
        '24-hour butler service', 'In-room safe', 'Twice-daily housekeeping',
        'Complimentary pressing (3 items/day)', 'Smart TV & Bang & Olufsen audio',
      ],
    },
  },
  {
    slug: 'executive-corner-studio',
    fields: {
      shortDescription: 'A dual-aspect corner room with a generous living zone and wraparound city and Himalayan views.',
      description:
        'The Executive Corner Studio wraps two facades of the building, delivering a dual-aspect perspective that encompasses Kathmandu\'s luminous roofline and the distant Himalayan foothills. A distinct living zone furnished with a curved velvet sofa and a hand-poured concrete coffee table separates the sleeping area from a workspace worthy of serious productivity. Complimentary access to the Executive Lounge and a dedicated check-in desk on the floor complete the elevated experience.',
      view: 'Kathmandu & Himalayas',
    },
  },
  {
    slug: 'aurelian-suite',
    fields: {
      view: 'Kathmandu Valley & Himalayas',
      amenities: [
        'Kathmandu Valley & Himalayan panorama', 'Venetian glass chandelier', 'Dedicated 24-hour butler',
        'Free Wi-Fi', 'Double marble bathroom', 'Copper freestanding bath',
        'Steam shower with chromotherapy', 'Double vanity', 'Full dining table (seats 4)',
        'Premium curated minibar & wine selection', 'In-room safe', 'Smart TV in living room & bedroom',
        'Rivolta Carmignani linens', 'Complimentary airport transfer',
      ],
    },
  },
  {
    slug: 'lac-bleu-suite',
    fields: {
      name: 'Himalayan Panorama Suite',
      shortDescription: 'A valley-facing suite with a wraparound terrace, private plunge pool, and Himalayan horizon.',
      description:
        'The Himalayan Panorama Suite occupies an entire corner of the eighth floor, its panoramic windows framing Kathmandu Valley and the Himalayan range. The wraparound terrace — heated underfoot — holds a private plunge pool, two reclining sun beds, and a table for alfresco dining served directly from our two-Michelin-starred kitchen. Interiors pair pale blue lacquer, bleached linen, and polished travertine. The bedroom and living room are separated by a hand-etched glass partition that can be frosted at will.',
      view: 'Full Kathmandu Valley & Himalayas',
    },
  },
  {
    slug: 'alpine-junior-suite',
    fields: {
      name: 'Himalayan Junior Suite',
      shortDescription: 'A cosy yet grand suite framing an unobstructed Himalayan panorama through picture windows.',
      description:
        'Where the Aurelian Suite speaks in grandeur, the Himalayan Junior Suite speaks in intimacy. Conceived for the discerning traveller who prefers a bedroom that feels like a mountain refuge rather than a ballroom, this suite offers one generous living and sleeping space — the two zones delineated by a low bookshelf lined with art monographs and a hand-loomed Berber rug. The view is the room\'s defining feature: a full-width Himalayan panorama that turns rose at dawn and silver at dusk. The bathroom is clad entirely in Calacatta marble with an oversized shower and a Japanese-style soaking tub.',
      view: 'Himalayan',
      amenities: [
        'Full Himalayan panorama', 'Japanese soaking tub', 'Calacatta marble bathroom',
        'Oversized rain shower', 'Dedicated 24-hour butler', 'Free Wi-Fi',
        'Nespresso & leaf tea station', 'Premium minibar', 'In-room safe',
        'Twice-daily housekeeping', 'Evening turndown with handmade chocolates',
        'Smart TV', 'Rivolta Carmignani linens',
      ],
    },
  },
];

async function migrateKathmanduRooms() {
  try {
    await connectDB();
    let matchedCount = 0;
    let modifiedCount = 0;

    for (const { slug, fields } of roomUpdates) {
      const result = await Room.updateOne({ slug }, { $set: fields });
      matchedCount += result.matchedCount;
      modifiedCount += result.modifiedCount;
    }

    console.log(`[Migration] Updated ${modifiedCount} of ${matchedCount} matched room records for Kathmandu.`);
  } catch (error) {
    console.error('[Migration] Failed to update room location details:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrateKathmanduRooms();
