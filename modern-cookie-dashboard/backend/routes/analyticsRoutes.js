const express = require('express');
const router = express.Router();
const {
  getTrafficStats,
  getDetailedAnalytics,
  recordVisit,
  getCookieAnalytics,
  getBillingAnalytics
} = require('../controllers/analyticsController');

// Get traffic statistics
router.get('/traffic', getTrafficStats);

// Get detailed analytics
router.get('/analytics', getDetailedAnalytics);

// Record visit
router.post('/visit', recordVisit);

// Get cookie analytics
router.get('/cookies', getCookieAnalytics);

// Get billing analytics
router.get('/billing', getBillingAnalytics);

module.exports = router;