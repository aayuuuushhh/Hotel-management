const Booking = require('../models/Booking');

/**
 * Check if a room is available for the given date range.
 * Uses overlap rule: existing.checkIn < new.checkOut && existing.checkOut > new.checkIn
 *
 * @param {string} roomId
 * @param {Date} checkIn
 * @param {Date} checkOut
 * @param {string|null} excludeBookingId - Booking to exclude (for updates)
 * @returns {Promise<{ available: boolean, conflictingBooking: object|null }>}
 */
async function checkAvailability(roomId, checkIn, checkOut, excludeBookingId = null) {
  const query = {
    room: roomId,
    status: 'confirmed',
    checkInDate: { $lt: checkOut },
    checkOutDate: { $gt: checkIn },
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  const conflicting = await Booking.findOne(query).lean();
  return {
    available: !conflicting,
    conflictingBooking: conflicting || null,
  };
}

/**
 * Get all booked dates for a room (for the date picker).
 * Returns an array of { checkIn, checkOut } objects.
 *
 * @param {string} roomId
 * @returns {Promise<Array<{ checkInDate: Date, checkOutDate: Date }>>}
 */
async function getBookedRanges(roomId) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const bookings = await Booking.find(
    {
      room: roomId,
      status: 'confirmed',
      checkOutDate: { $gte: today },
    },
    { checkInDate: 1, checkOutDate: 1 }
  ).lean();

  return bookings.map((b) => ({
    checkInDate: b.checkInDate,
    checkOutDate: b.checkOutDate,
  }));
}

/**
 * Calculate nights between two dates.
 * @param {Date} checkIn
 * @param {Date} checkOut
 * @returns {number}
 */
function calculateNights(checkIn, checkOut) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((checkOut - checkIn) / msPerDay);
}

module.exports = { checkAvailability, getBookedRanges, calculateNights };
