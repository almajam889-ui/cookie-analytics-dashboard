const crypto = require('crypto');

class FingerprintGenerator {
  static generateFingerprint(req) {
    const userAgent = req.headers['user-agent'] || '';
    const acceptLanguage = req.headers['accept-language'] || '';
    const acceptEncoding = req.headers['accept-encoding'] || '';
    const screenResolution = req.headers['screen-resolution'] || '';
    const timezone = req.headers['timezone'] || '';
    const platform = req.headers['platform'] || '';
    const cookieEnabled = req.headers['cookie-enabled'] || '';
    const javaEnabled = req.headers['java-enabled'] || '';
    
    // Get IP address
    const ip = this.getClientIP(req);
    
    // Create fingerprint hash
    const fingerprintString = [
      userAgent,
      acceptLanguage,
      acceptEncoding,
      screenResolution,
      timezone,
      platform,
      cookieEnabled,
      javaEnabled,
      ip
    ].join('|');
    
    return crypto.createHash('sha256').update(fingerprintString).digest('hex');
  }
  
  static getClientIP(req) {
    return req.headers['x-forwarded-for'] ||
           req.headers['x-real-ip'] ||
           req.connection.remoteAddress ||
           req.socket.remoteAddress ||
           (req.connection.socket ? req.connection.socket.remoteAddress : null);
  }
  
  static getDeviceType(userAgent) {
    const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    const tabletRegex = /iPad|Android(?!.*Mobile)/i;
    
    if (tabletRegex.test(userAgent)) return 'tablet';
    if (mobileRegex.test(userAgent)) return 'mobile';
    return 'desktop';
  }
  
  static getBrowserInfo(userAgent) {
    if (!userAgent) return { name: 'Unknown', version: 'Unknown' };
    
    const browsers = [
      { name: 'Chrome', regex: /Chrome\/(\d+)/ },
      { name: 'Firefox', regex: /Firefox\/(\d+)/ },
      { name: 'Safari', regex: /Version\/\d+.*Safari\/(\d+)/ },
      { name: 'Edge', regex: /Edg\/(\d+)/ }
    ];
    
    for (let browser of browsers) {
      const match = userAgent.match(browser.regex);
      if (match) {
        return { name: browser.name, version: match[1] };
      }
    }
    
    return { name: 'Unknown', version: 'Unknown' };
  }
}

module.exports = FingerprintGenerator;