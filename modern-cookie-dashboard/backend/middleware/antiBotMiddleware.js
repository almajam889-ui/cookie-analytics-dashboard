const FingerprintGenerator = require('../../anti-bot/fingerprint.js');
const threatDetector = require('../../anti-bot/threat-detection.js');
const rateLimiter = require('../../anti-bot/rate-limiter.js');

const antiBotMiddleware = async (req, res, next) => {
  try {
    // Generate and attach fingerprint
    const fingerprint = FingerprintGenerator.generateFingerprint(req);
    req.headers['x-fingerprint'] = fingerprint;
    
    // Detect potential threats
    const threatDetection = threatDetector.detectThreat(req);
    
    if (threatDetection.isThreat) {
      await threatDetector.logThreat(threatDetection);
      
      // For demonstration, we'll still allow the request but log it
      // In production, you would block the request
      console.warn('Potential threat detected:', threatDetection);
    }
    
    // Apply rate limiting
    await rateLimiter.dynamicRateLimit(req, res, next);
    
  } catch (error) {
    console.error('Anti-bot middleware error:', error);
    next();
  }
};

module.exports = antiBotMiddleware;