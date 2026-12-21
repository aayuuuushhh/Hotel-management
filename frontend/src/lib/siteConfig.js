import heroImage from '../assets/himalayan-grand-hotel.webp';

/**
 * siteConfig.js
 * Single source of truth for hotel branding and contact details.
 * Change values here to rebrand the entire site.
 */
const siteConfig = {
  hotelName: 'Himalayan Grand Hotel Kathmandu',
  navbarName: 'Himalayan Grand',
  tagline: 'A Himalayan Sanctuary in Kathmandu',
  shortTagline: 'Rooted in Nepal · Made for discovery',
  heroImage,
  address: 'Kathmandu, Nepal',
  phone: '+977 9820064964',
  email: 'reservations@himalayangrand.com',
  conciergeEmail: 'concierge@himalayangrand.com',
  socialHandles: {
    instagram: '@himalayangrand',
    twitter: '@himalayangrand',
  },
  checkInTime: '14:00',
  checkOutTime: '12:00',
  currency: 'USD',
  locale: 'en-US',
  year: new Date().getFullYear(),
};

export default siteConfig;
