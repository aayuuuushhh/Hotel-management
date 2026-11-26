/**
 * Simple alphanumeric ID generator (no external dependency).
 * Generates an 8-char uppercase reference suffix.
 */
function nanoid(size = 8) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < size; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

/**
 * Generate a booking reference in the format AG-YYYY-XXXXXXXX
 */
function generateBookingRef() {
  const year = new Date().getFullYear();
  return `AG-${year}-${nanoid(6)}`;
}

module.exports = { nanoid, generateBookingRef };
