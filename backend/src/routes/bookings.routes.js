const express = require('express');
const router = express.Router();
const { createBooking, getBookingByReference } = require('../controllers/bookings.controller');
const { validate, bookingSchema } = require('../middleware/validate');
const { bookingRateLimit } = require('../middleware/rateLimit');

router.post('/', bookingRateLimit, validate(bookingSchema), createBooking);
router.get('/:reference', getBookingByReference);

module.exports = router;
