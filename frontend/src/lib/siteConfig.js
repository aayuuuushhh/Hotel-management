import hotelExteriorImage from '../assets/hotel-facade-night.webp';

/**
 * siteConfig.js
 * Single source of truth for hotel branding and contact details.
 * Change values here to rebrand the entire site.
 */
const siteConfig = {
  hotelName: 'Aurelian Grand',
  tagline: 'An Address Above the Ordinary',
  shortTagline: 'Reserve · Arrive · Ascend',
  hotelExteriorImage,
  address: 'Kathmandu, Nepal',
  phone: '+977 9820064964',
  email: 'reservations@aureliangrand.com',
  conciergeEmail: 'concierge@aureliangrand.com',
  socialHandles: {
    instagram: '@aureliangrand',
    twitter: '@aureliangrand',
  },
  checkInTime: '14:00',
  checkOutTime: '12:00',
  currency: 'USD',
  locale: 'en-US',
  year: new Date().getFullYear(),
};

export default siteConfig;
