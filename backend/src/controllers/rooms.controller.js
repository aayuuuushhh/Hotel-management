const Room = require('../models/Room');
const { getBookedRanges } = require('../services/availability.service');

/**
 * GET /api/rooms
 * List all active rooms, with optional category filter and sorting.
 */
async function listRooms(req, res, next) {
  try {
    const { category, sort } = req.query;
    const filter = { isActive: true };
    if (category && ['Deluxe', 'Executive', 'Suite', 'Presidential'].includes(category)) {
      filter.category = category;
    }

    let sortOption = { pricePerNight: 1 };
    if (sort === 'price_desc') sortOption = { pricePerNight: -1 };
    if (sort === 'guests') sortOption = { maxGuests: -1 };

    const rooms = await Room.find(filter).sort(sortOption).lean();
    res.json({ success: true, data: rooms });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/rooms/:slug
 * Get a single room by its slug.
 */
async function getRoomBySlug(req, res, next) {
  try {
    const room = await Room.findOne({ slug: req.params.slug, isActive: true }).lean();
    if (!room) {
      const err = new Error('Room not found');
      err.status = 404;
      return next(err);
    }
    res.json({ success: true, data: room });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/rooms/:id/availability?checkIn=&checkOut=
 * Check if a room is available for the requested dates.
 * Also returns all booked ranges for the calendar.
 */
async function checkRoomAvailability(req, res, next) {
  try {
    const { id } = req.params;
    const { checkIn, checkOut } = req.query;

    // Get all booked ranges for the calendar picker
    const bookedRanges = await getBookedRanges(id);

    // If dates are provided, check availability for that specific range
    if (checkIn && checkOut) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      if (isNaN(checkInDate) || isNaN(checkOutDate)) {
        const err = new Error('Invalid date format. Use ISO 8601 (YYYY-MM-DD).');
        err.status = 400;
        return next(err);
      }

      if (checkInDate >= checkOutDate) {
        const err = new Error('Check-out must be after check-in.');
        err.status = 400;
        return next(err);
      }

      const { checkAvailability } = require('../services/availability.service');
      const { available } = await checkAvailability(id, checkInDate, checkOutDate);

      return res.json({
        success: true,
        data: { available, bookedRanges },
      });
    }

    res.json({ success: true, data: { bookedRanges } });
  } catch (err) {
    next(err);
  }
}

module.exports = { listRooms, getRoomBySlug, checkRoomAvailability };
