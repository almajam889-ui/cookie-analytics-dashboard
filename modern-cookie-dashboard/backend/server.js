const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const MongoStore = require('connect-mongo');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(mongoSanitize());
app.use(xss());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/cookie-dashboard'
  }),
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Anti-bot middleware
const antiBotMiddleware = require('./middleware/antiBotMiddleware');

// Auth middleware
const { authenticate } = require('./middleware/authMiddleware');

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Modern Cookie Analytics Dashboard API',
    version: '1.0.0',
    endpoints: [
      '/api/auth/login',
      '/api/auth/logout',
      '/api/cookies/generate',
      '/api/billing/generate',
      '/api/analytics/traffic',
      '/api/analytics/users',
      '/api/anti-bot/status'
    ]
  });
});

// Protected routes with anti-bot
app.use('/api', antiBotMiddleware);
app.use('/api/cookies', require('./routes/cookieRoutes'));
app.use('/api/billing', require('./routes/billingRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/anti-bot', require('./routes/antiBotRoutes'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;