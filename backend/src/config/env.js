require('dotenv').config();

const smtpUser = process.env.SMTP_USER || '';

const env = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aurelian_grand',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: smtpUser,
  SMTP_PASS: process.env.SMTP_PASS || '',
  MAIL_FROM: process.env.MAIL_FROM || (
    smtpUser
      ? `Himalayan Grand <${smtpUser}>`
      : 'Himalayan Grand <reservations@himalayangrand.com>'
  ),
  HOTEL_NAME: process.env.HOTEL_NAME || 'Himalayan Grand',
  NODE_ENV: process.env.NODE_ENV || 'development',
};

module.exports = env;
