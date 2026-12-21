/**
 * Booking confirmation HTML email template.
 * Table-based, inline CSS — compatible with Gmail, Outlook, Apple Mail.
 * No emoji; typographic ornaments only.
 *
 * @param {object} booking - Booking document (populated with room)
 * @param {object} room    - Room document
 * @returns {{ html: string, text: string }}
 */
function bookingConfirmationTemplate(booking, room) {
  const HOTEL_NAME = 'Himalayan Grand';
  const HOTEL_EMAIL = 'reservations@himalayangrand.com';
  const checkIn = new Date(booking.checkInDate);
  const checkOut = new Date(booking.checkOutDate);

  const formatDate = (date) =>
    date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const totalGuests = booking.guests.adults + (booking.guests.children || 0);
  const guestLabel =
    totalGuests === 1
      ? '1 Guest'
      : `${booking.guests.adults} Adult${booking.guests.adults > 1 ? 's' : ''}${
          booking.guests.children > 0
            ? `, ${booking.guests.children} Child${booking.guests.children > 1 ? 'ren' : ''}`
            : ''
        }`;

  const totalFormatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(booking.totalPrice);

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Booking Confirmation &mdash; Himalayan Grand</title>
  <!--[if mso]>
  <xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Jost:wght@300;400&display=swap');
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; }
    * { box-sizing: border-box; }
    @keyframes confirmPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
    @keyframes mountainFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
    @keyframes goldShimmer { 0% { opacity:.55; } 50% { opacity:1; } 100% { opacity:.55; } }
    .confirm-seal { animation: confirmPulse 2.4s ease-in-out infinite; }
    .mountain-mark { animation: mountainFloat 4s ease-in-out infinite; }
    .gold-shimmer { animation: goldShimmer 3s ease-in-out infinite; }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#0E0D0B;font-family:'Jost',Arial,sans-serif;">
  <!-- Wrapper -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#0E0D0B;">
    <tr>
      <td style="padding:40px 20px;">
        <!-- Container -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" align="center" style="max-width:600px;background-color:#1A1815;border:1px solid rgba(200,169,106,0.25);">

          <!-- Header / Himalayan Mark -->
          <tr>
            <td style="padding:36px 48px 28px;text-align:center;border-bottom:1px solid rgba(200,169,106,0.2);background-color:#1A1815;background-image:linear-gradient(135deg,rgba(200,169,106,0.08),rgba(37,59,101,0.12),transparent);">
              <div class="mountain-mark" style="display:inline-block;margin-bottom:14px;">
                <svg width="112" height="54" viewBox="0 0 112 54" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Himalayan mountains">
                  <path d="M4 48L34 10L49 29L67 4L108 48Z" fill="none" stroke="#C8A96A" stroke-width="1.5"/>
                  <path d="M34 10L38 23L49 29L43 18Z" fill="#C8A96A" fill-opacity=".22"/>
                  <path d="M67 4L63 20L76 32L69 17Z" fill="#C8A96A" fill-opacity=".22"/>
                  <path d="M16 48H96" stroke="#C8A96A" stroke-width=".8" stroke-opacity=".5"/>
                </svg>
              </div>
              <h1 style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:300;color:#F6F1E7;letter-spacing:5px;text-transform:uppercase;">Himalayan Grand</h1>
              <p style="margin:8px 0 0;font-family:'Jost',Arial,sans-serif;font-size:11px;color:#C8A96A;letter-spacing:4px;text-transform:uppercase;">Where the Himalayas meet your story</p>
            </td>
          </tr>

          <!-- Gold Divider -->
          <tr>
            <td style="padding:0 48px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr><td style="height:1px;background:linear-gradient(90deg,transparent,#C8A96A,transparent);"></td></tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:40px 48px 24px;">
              <p style="margin:0 0 8px;font-family:'Cormorant Garamond',Georgia,serif;font-size:13px;font-style:italic;color:#C8A96A;letter-spacing:2px;">Dear ${booking.guestName},</p>
              <h2 style="margin:0 0 16px;font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;font-weight:300;color:#F6F1E7;line-height:1.3;">Your reservation is confirmed.</h2>
              <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:14px;color:#8A8374;line-height:1.8;">
                We are delighted to welcome you to Himalayan Grand. Every detail of your stay has been arranged with warm Nepali hospitality and care. Please find your reservation summary below.
              </p>
            </td>
          </tr>

          <!-- Reference Badge -->
          <tr>
            <td style="padding:0 48px 32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border:1px solid rgba(200,169,106,0.5);background-color:rgba(200,169,106,0.08);border-radius:2px;">
                <tr>
                  <td class="confirm-seal" style="padding:20px 24px;text-align:center;">
                    <p class="gold-shimmer" style="margin:0 0 10px;color:#C8A96A;font-size:18px;">&#10022;</p>
                    <p style="margin:0 0 4px;font-family:'Jost',Arial,sans-serif;font-size:10px;color:#8A8374;letter-spacing:3px;text-transform:uppercase;">Booking Reference</p>
                    <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:300;color:#C8A96A;letter-spacing:6px;">${booking.reference}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Ornament -->
          <tr>
            <td style="padding:0 48px 24px;text-align:center;">
              <span style="color:#C8A96A;font-size:12px;letter-spacing:8px;">&#10022; &nbsp; &#10022; &nbsp; &#10022;</span>
            </td>
          </tr>

          <!-- Booking Details Table -->
          <tr>
            <td style="padding:0 48px 40px;">
              <p style="margin:0 0 16px;font-family:'Jost',Arial,sans-serif;font-size:10px;color:#C8A96A;letter-spacing:3px;text-transform:uppercase;">Reservation Details</p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Accommodation</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;color:#F6F1E7;">${room.name}</span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Check-In</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;color:#F6F1E7;">${formatDate(checkIn)}</span><br>
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;">From ${booking.checkInTime}</span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Check-Out</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;color:#F6F1E7;">${formatDate(checkOut)}</span><br>
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;">By ${booking.checkOutTime}</span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Duration</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;color:#F6F1E7;">${booking.nights} Night${booking.nights > 1 ? 's' : ''}</span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Guests</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(200,169,106,0.12);text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;color:#F6F1E7;">${guestLabel}</span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:16px 0 0;">
                    <span style="font-family:'Jost',Arial,sans-serif;font-size:11px;color:#8A8374;letter-spacing:1px;text-transform:uppercase;">Total Amount</span>
                  </td>
                  <td style="padding:16px 0 0;text-align:right;">
                    <span style="font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;font-weight:300;color:#C8A96A;">${totalFormatted}</span>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          ${booking.specialRequests ? `
          <!-- Special Requests -->
          <tr>
            <td style="padding:0 48px 32px;">
              <p style="margin:0 0 8px;font-family:'Jost',Arial,sans-serif;font-size:10px;color:#C8A96A;letter-spacing:3px;text-transform:uppercase;">Special Requests</p>
              <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:14px;color:#8A8374;line-height:1.7;font-style:italic;">${booking.specialRequests}</p>
            </td>
          </tr>
          ` : ''}

          <!-- Arrival Notes -->
          <tr>
            <td style="padding:0 48px 40px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:rgba(200,169,106,0.05);border-left:2px solid #C8A96A;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 8px;font-family:'Jost',Arial,sans-serif;font-size:10px;color:#C8A96A;letter-spacing:3px;text-transform:uppercase;">Arrival Notes</p>
                    <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:13px;color:#8A8374;line-height:1.8;">
                      Your dedicated butler will greet you upon arrival. Valet parking is complimentary. If you require an airport transfer, please contact our concierge at least 48 hours prior to your arrival date.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hotel Details -->
          <tr>
            <td style="padding:0 48px 40px;text-align:center;">
              <p style="margin:0 0 4px;font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;font-style:italic;color:#F6F1E7;">Himalayan Grand</p>
              <p style="margin:0 0 2px;font-family:'Jost',Arial,sans-serif;font-size:12px;color:#8A8374;">Kathmandu, Nepal</p>
              <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:12px;color:#8A8374;">+977 9820064964 &nbsp;&middot;&nbsp; reservations@himalayangrand.com</p>
            </td>
          </tr>

          <!-- Cancellation Note -->
          <tr>
            <td style="padding:24px 48px;border-top:1px solid rgba(200,169,106,0.15);">
              <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:12px;color:#8A8374;line-height:1.7;text-align:center;">
                Should you need to modify or cancel your reservation, please contact us at least 72 hours before your check-in date to avoid a cancellation fee. Cancellations made within 72 hours of arrival are subject to one night&rsquo;s room charge.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 48px 40px;text-align:center;border-top:1px solid rgba(200,169,106,0.1);">
              <p style="margin:0;font-family:'Jost',Arial,sans-serif;font-size:11px;color:#5A5347;letter-spacing:1px;">
                &copy; ${new Date().getFullYear()} Himalayan Grand. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
        <!-- End Container -->
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `
HIMALAYAN GRAND
Booking Confirmation

Dear ${booking.guestName},

Your reservation is confirmed.

We are delighted to welcome you to Himalayan Grand. Please find your reservation details below.

BOOKING REFERENCE: ${booking.reference}

--- Reservation Details ---

Accommodation : ${room.name}
Check-In      : ${formatDate(checkIn)} at ${booking.checkInTime}
Check-Out     : ${formatDate(checkOut)} by ${booking.checkOutTime}
Duration      : ${booking.nights} night${booking.nights > 1 ? 's' : ''}
Guests        : ${guestLabel}
Total Amount  : ${totalFormatted}
${booking.specialRequests ? `\nSpecial Requests : ${booking.specialRequests}` : ''}

--- Arrival Notes ---

Your dedicated butler will greet you upon arrival. Valet parking is complimentary. If you require an airport transfer, please contact our concierge at least 48 hours prior to your arrival date.

--- Hotel Contact ---

Himalayan Grand
Kathmandu, Nepal
+977 9820064964
reservations@himalayangrand.com

--- Cancellation Policy ---

Should you need to modify or cancel your reservation, please contact us at least 72 hours before your check-in date to avoid a cancellation fee.

(c) ${new Date().getFullYear()} Himalayan Grand. All rights reserved.
  `.trim();

  return { html, text };
}

module.exports = { bookingConfirmationTemplate };
