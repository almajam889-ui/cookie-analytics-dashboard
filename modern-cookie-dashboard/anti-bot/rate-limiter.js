const rateLimit = require('express-rate-limit');
const redis = require('redis');

class RateLimiter {
  constructor() {
    this.redisClient = redis.createClient({
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT || 6379
    });
    
    this.redisClient.on('error', (err) => {
      console.error('Redis Client Error:', err);
    });
  }
  
  // IP-based rate limiting
  createIPRateLimiter(maxRequests = 100, windowMinutes = 15) {
    return rateLimit({
      windowMs: windowMinutes * 60 * 1000,
      max: maxRequests,
      message: 'Too many requests from this IP',
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req) => {
        return req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
      }
    });
  }
  
  // User-based rate limiting
  createUserRateLimiter(maxRequests = 50, windowMinutes = 15) {
    return rateLimit({
      windowMs: windowMinutes * 60 * 1000,
      max: maxRequests,
      message: 'Too many requests from this user',
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req) => {
        return req.session.userId || req.ip;
      }
    });
  }
  
  // Fingerprint-based rate limiting
  createFingerprintRateLimiter(maxRequests = 30, windowMinutes = 10) {
    return rateLimit({
      windowMs: windowMinutes * 60 * 1000,
      max: maxRequests,
      message: 'Suspicious activity detected',
      standardHeaders: true,
      legacyHeaders: false,
      keyGenerator: (req) => {
        const fingerprint = req.headers['x-fingerprint'] || req.ip;
        return fingerprint;
      }
    });
  }
  
  // Dynamic rate limiting based on risk score
  async dynamicRateLimit(req, res, next) {
    try {
      const fingerprint = req.headers['x-fingerprint'] || req.ip;
      const riskScore = await this.calculateRiskScore(req);
      
      // Adjust rate limits based on risk score
      let maxRequests = 100;
      let windowMinutes = 15;
      
      if (riskScore > 80) {
        maxRequests = 10;
        windowMinutes = 5;
      } else if (riskScore > 50) {
        maxRequests = 30;
        windowMinutes = 10;
      }
      
      const dynamicLimiter = rateLimit({
        windowMs: windowMinutes * 60 * 1000,
        max: maxRequests,
        message: 'High risk activity detected',
        standardHeaders: true,
        legacyHeaders: false,
        keyGenerator: () => fingerprint
      });
      
      return dynamicLimiter(req, res, next);
    } catch (error) {
      console.error('Dynamic rate limiting error:', error);
      next();
    }
  }
  
  async calculateRiskScore(req) {
    let score = 0;
    
    // Check for suspicious headers
    const suspiciousHeaders = ['x-forwarded-for', 'x-real-ip', 'x-client-ip'];
    suspiciousHeaders.forEach(header => {
      if (req.headers[header]) score += 5;
    });
    
    // Check user agent patterns
    const userAgent = req.headers['user-agent'] || '';
    if (userAgent.includes('curl') || userAgent.includes('wget')) score += 10;
    if (userAgent.includes('bot') || userAgent.includes('spider')) score += 15;
    
    // Check request frequency
    const ip = req.ip || req.connection.remoteAddress;
    const recentRequests = await this.getRecentRequests(ip);
    if (recentRequests > 50) score += 20;
    
    // Check for unusual patterns
    if (req.method === 'POST' && !req.is('json')) score += 5;
    
    return Math.min(score, 100);
  }
  
  async getRecentRequests(ip) {
    try {
      const key = `requests:${ip}`;
      const count = await this.redisClient.incr(key);
      await this.redisClient.expire(key, 300); // 5 minutes expiry
      return count;
    } catch (error) {
      return 0;
    }
  }
}

module.exports = new RateLimiter();