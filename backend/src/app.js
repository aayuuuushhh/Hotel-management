const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const env = require('./config/env');
const { generalRateLimit } = require('./middleware/rateLimit');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const roomsRoutes = require('./routes/rooms.routes');
const bookingsRoutes = require('./routes/bookings.routes');

const app = express();

// Security headers
app.use(helmet());

// CORS — allow frontend origin
app.use(
  cors({
    origin: [env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Request logging
if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// Body parsers
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));

// General rate limit
app.use('/api', generalRateLimit);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Himalayan Grand API is running.',
    timestamp: new Date().toISOString(),
    env: env.NODE_ENV,
  });
});

// Routes
app.use('/api/rooms', roomsRoutes);
app.use('/api/bookings', bookingsRoutes);

// 404 and error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
