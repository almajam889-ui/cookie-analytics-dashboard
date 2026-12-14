const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  userAgent: String,
  ipAddress: String,
  referer: String,
  pageUrl: String,
  visitCount: { type: Number, default: 1 },
  cookiesGenerated: { type: Boolean, default: false },
  cookieData: {
    type: Map,
    of: String
  },
  fingerprint: String,
  deviceType: String,
  browserInfo: {
    name: String,
    version: String
  },
  country: String,
  city: String,
  region: String,
  userAgentParsed: {
    browser: String,
    os: String,
    device: String
  },
  threatDetected: {
    isThreat: Boolean,
    threats: [String],
    riskScore: Number
  },
  sessionToken: String
});

const Analytics = mongoose.model('Analytics', analyticsSchema);
module.exports = Analytics;