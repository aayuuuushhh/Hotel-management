const rateLimit = require('express-rate-limit');

/**
 * Strict rate limiter for the POST /api/bookings endpoint.
 * Max 10 booking attempts per IP per 15 minutes.
 */
const bookingRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many booking requests from this address. Please try again after 15 minutes.',
  },
});

/**
 * General API rate limiter.
 * Max 200 requests per IP per 15 minutes.
 */
const generalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please slow down.',
  },
});

module.exports = { bookingRateLimit, generalRateLimit };
