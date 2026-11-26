const Room = require('../models/Room');
const Booking = require('../models/Booking');
const { generateBookingRef } = require('../models/nanoid-helper');
const { checkAvailability, calculateNights } = require('../services/availability.service');
const { sendBookingConfirmation } = require('../services/email.service');

/**
 * POST /api/bookings
 * Create a new booking with full validation, availability check, and email.
 */
async function createBooking(req, res, next) {
  try {
    const data = req.validated; // set by validate middleware

    const checkIn = new Date(data.checkInDate);
    const checkOut = new Date(data.checkOutDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // --- Date validations ---
    if (checkIn < today) {
      return res.status(422).json({ success: false, message: 'Check-in date cannot be in the past.' });
    }
    if (checkOut <= checkIn) {
      return res.status(422).json({ success: false, message: 'Check-out must be after check-in.' });
    }
    const nights = calculateNights(checkIn, checkOut);
    if (nights > 30) {
      return res.status(422).json({ success: false, message: 'Maximum stay is 30 nights.' });
    }
    if (nights < 1) {
      return res.status(422).json({ success: false, message: 'Minimum stay is 1 night.' });
    }

    // --- Room validation ---
    const room = await Room.findById(data.roomId);
    if (!room || !room.isActive) {
      return res.status(404).json({ success: false, message: 'Room not found or no longer available.' });
    }

    const totalGuests = data.guests.adults + (data.guests.children || 0);
    if (totalGuests > room.maxGuests) {
      return res.status(422).json({
        success: false,
        message: `This room accommodates a maximum of ${room.maxGuests} guests.`,
      });
    }

    // --- Availability check ---
    const { available } = await checkAvailability(room._id, checkIn, checkOut);
    if (!available) {
      // Suggest alternative rooms in the same category
      const alternatives = await Room.find({
        _id: { $ne: room._id },
        isActive: true,
        maxGuests: { $gte: totalGuests },
      })
        .limit(3)
        .lean();

      return res.status(409).json({
        success: false,
        message: 'This room is no longer available for the selected dates.',
        alternatives,
      });
    }

    // --- Server-side price calculation (never trust client) ---
    const totalPrice = nights * room.pricePerNight;

    // --- Generate unique booking reference ---
    let reference;
    let isUnique = false;
    let attempts = 0;
    while (!isUnique && attempts < 10) {
      reference = generateBookingRef();
      const existing = await Booking.findOne({ reference });
      if (!existing) isUnique = true;
      attempts++;
    }
    if (!isUnique) throw new Error('Could not generate a unique booking reference. Please try again.');

    // --- Create booking ---
    const booking = await Booking.create({
      reference,
      room: room._id,
      guestName: data.guestName,
      email: data.email,
      phone: data.phone,
      guests: data.guests,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      checkInTime: data.checkInTime || '14:00',
      checkOutTime: data.checkOutTime || '12:00',
      nights,
      totalPrice,
      specialRequests: data.specialRequests || '',
      status: 'confirmed',
    });

    // --- Send confirmation email asynchronously (non-blocking) ---
    setImmediate(async () => {
      try {
        const sent = await sendBookingConfirmation(booking, room);
        if (sent) {
          await Booking.findByIdAndUpdate(booking._id, { emailSent: true });
        }
      } catch (emailErr) {
        console.error('[Email] Failed to send confirmation:', emailErr.message);
      }
    });

    // --- Respond immediately ---
    res.status(201).json({
      success: true,
      message: 'Booking confirmed. A confirmation email is on its way.',
      data: {
        reference: booking.reference,
        guestName: booking.guestName,
        email: booking.email,
        room: { name: room.name, slug: room.slug, category: room.category },
        checkInDate: booking.checkInDate,
        checkOutDate: booking.checkOutDate,
        checkInTime: booking.checkInTime,
        checkOutTime: booking.checkOutTime,
        nights: booking.nights,
        totalPrice: booking.totalPrice,
        guests: booking.guests,
        status: booking.status,
        createdAt: booking.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/bookings/:reference
 * Retrieve a booking by reference code (for the confirmation page).
 */
async function getBookingByReference(req, res, next) {
  try {
    const booking = await Booking.findOne({ reference: req.params.reference })
      .populate('room', 'name slug category images pricePerNight bedType view')
      .lean();

    if (!booking) {
      const err = new Error('Booking not found. Please check your reference number.');
      err.status = 404;
      return next(err);
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, getBookingByReference };
