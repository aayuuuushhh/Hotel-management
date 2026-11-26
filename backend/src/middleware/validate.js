const { z } = require('zod');

const bookingSchema = z.object({
  roomId: z.string().min(1, 'Room ID is required'),
  guestName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  email: z.string().trim().email('A valid email address is required').transform((value) => value.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(7, 'Phone number must be at least 7 characters')
    .max(20, 'Phone number is too long')
    .regex(/^[+\d\s\-().]+$/, 'Phone number contains invalid characters'),
  checkInDate: z.string().refine((v) => !isNaN(Date.parse(v)), 'Invalid check-in date'),
  checkOutDate: z.string().refine((v) => !isNaN(Date.parse(v)), 'Invalid check-out date'),
  checkInTime: z.string().optional().default('14:00'),
  checkOutTime: z.string().optional().default('12:00'),
  guests: z.object({
    adults: z.number().int().min(1, 'At least 1 adult is required').max(20),
    children: z.number().int().min(0).max(20).optional().default(0),
  }),
  specialRequests: z.string().trim().max(1000).optional().default(''),
});

/**
 * Middleware: validate request body against a Zod schema.
 */
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      }));
      return res.status(422).json({ success: false, message: 'Validation failed', errors });
    }
    req.validated = result.data;
    next();
  };
}

module.exports = { validate, bookingSchema };
