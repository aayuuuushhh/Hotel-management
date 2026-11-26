const nodemailer = require('nodemailer');
const env = require('../config/env');
const { bookingConfirmationTemplate } = require('../emails/bookingConfirmation.html');

const MAX_RETRIES = 3;

function createTransporter() {
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });
}

/**
 * Sleep for `ms` milliseconds.
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Send a booking confirmation email with up to 3 retries and exponential backoff.
 *
 * @param {object} booking - Populated booking document
 * @param {object} room    - Room document
 * @returns {Promise<boolean>} - true if sent successfully
 */
async function sendBookingConfirmation(booking, room) {
  if (!env.SMTP_USER || !env.SMTP_PASS) {
    console.error('[Email] SMTP_USER and SMTP_PASS must be configured; confirmation was not sent.');
    return false;
  }

  const { html, text } = bookingConfirmationTemplate(booking, room);

  const mailOptions = {
    from: env.MAIL_FROM,
    to: booking.email,
    subject: `Your stay is confirmed | ${env.HOTEL_NAME} | Ref ${booking.reference}`,
    html,
    text,
  };

  let attempt = 0;
  while (attempt < MAX_RETRIES) {
    try {
      const transporter = createTransporter();
      await transporter.sendMail(mailOptions);
      console.log(`[Email] Confirmation sent to ${booking.email} (ref: ${booking.reference})`);
      return true;
    } catch (error) {
      attempt++;
      const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
      console.error(`[Email] Attempt ${attempt} failed: ${error.message}. Retrying in ${delay}ms...`);
      if (attempt < MAX_RETRIES) {
        await sleep(delay);
      }
    }
  }

  console.error(`[Email] All ${MAX_RETRIES} attempts failed for ref: ${booking.reference}`);
  return false;
}

module.exports = { sendBookingConfirmation };
