import { format, differenceInDays, parseISO } from 'date-fns';

/**
 * Format a date to display format: "Monday, 15 January 2025"
 */
export const formatDisplayDate = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'EEEE, d MMMM yyyy');

/**
 * Format a date to short format: "15 Jan 2025"
 */
export const formatShortDate = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'd MMM yyyy');

/**
 * Format a date for input value: "YYYY-MM-DD"
 */
export const formatInputDate = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'yyyy-MM-dd');

/**
 * Calculate number of nights between two dates.
 */
export const calculateNights = (checkIn, checkOut) => {
  const a = typeof checkIn === 'string' ? parseISO(checkIn) : checkIn;
  const b = typeof checkOut === 'string' ? parseISO(checkOut) : checkOut;
  return differenceInDays(b, a);
};

/**
 * Format a currency amount.
 */
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);

/**
 * Check if a date is in the past.
 */
export const isPast = (date) => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
};

/**
 * Check if a date falls within any of the booked ranges.
 */
export const isDateBooked = (date, bookedRanges = []) => {
  return bookedRanges.some(({ checkInDate, checkOutDate }) => {
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    return date >= start && date < end;
  });
};
