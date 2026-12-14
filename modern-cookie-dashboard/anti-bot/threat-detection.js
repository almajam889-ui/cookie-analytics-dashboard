const FingerprintGenerator = require('./fingerprint.js');

class ThreatDetector {
  constructor() {
    this.suspiciousPatterns = [
      'curl',
      'wget',
      'bot',
      'spider',
      'scanner',
      'exploit',
      'sqlmap',
      'nmap'
    ];
    
    this.suspiciousIPs = new Set();
    this.suspiciousFingerprints = new Set();
  }
  
  detectThreat(req) {
    const threatDetected = {
      isThreat: false,
      threats: [],
      riskScore: 0,
      fingerprint: null
    };
    
    // Generate fingerprint
    const fingerprint = FingerprintGenerator.generateFingerprint(req);
    threatDetected.fingerprint = fingerprint;
    
    // Check user agent
    const userAgent = req.headers['user-agent'] || '';
    const userAgentLower = userAgent.toLowerCase();
    
    this.suspiciousPatterns.forEach(pattern => {
      if (userAgentLower.includes(pattern)) {
        threatDetected.isThreat = true;
        threatDetected.threats.push(`Suspicious user agent pattern: ${pattern}`);
        threatDetected.riskScore += 20;
      }
    });
    
    // Check for automated tools
    if (this.isAutomatedTool(userAgent)) {
      threatDetected.isThreat = true;
      threatDetected.threats.push('Automated tool detected');
      threatDetected.riskScore += 25;
    }
    
    // Check IP reputation (simulated)
    if (this.isSuspiciousIP(req.ip)) {
      threatDetected.isThreat = true;
      threatDetected.threats.push('Suspicious IP address');
      threatDetected.riskScore += 30;
    }
    
    // Check request patterns
    if (this.isSuspiciousRequestPattern(req)) {
      threatDetected.isThreat = true;
      threatDetected.threats.push('Suspicious request pattern');
      threatDetected.riskScore += 15;
    }
    
    // Check for XSS attempts
    if (this.hasXSSAttempts(req)) {
      threatDetected.isThreat = true;
      threatDetected.threats.push('Potential XSS attack');
      threatDetected.riskScore += 35;
    }
    
    // Check for SQL injection attempts
    if (this.hasSQLInjection(req)) {
      threatDetected.isThreat = true;
      threatDetected.threats.push('Potential SQL injection');
      threatDetected.riskScore += 40;
    }
    
    return threatDetected;
  }
  
  isAutomatedTool(userAgent) {
    const automatedTools = [
      'curl',
      'wget',
      'python-requests',
      'httpie',
      'postman',
      'insomnia',
      'bot',
      'scraper'
    ];
    
    const uaLower = userAgent.toLowerCase();
    return automatedTools.some(tool => uaLower.includes(tool));
  }
  
  isSuspiciousIP(ip) {
    // In production, this would check against IP reputation databases
    // For demo, we'll simulate some suspicious IPs
    const suspiciousIPs = [
      '192.168.1.100',
      '10.0.0.1',
      '172.16.0.1'
    ];
    
    return suspiciousIPs.includes(ip);
  }
  
  isSuspiciousRequestPattern(req) {
    // Check for rapid successive requests
    const timestamp = Date.now();
    const path = req.path;
    
    // Simple pattern detection
    if (path.includes('admin') && req.method === 'GET') {
      return true;
    }
    
    return false;
  }
  
  hasXSSAttempts(req) {
    const suspiciousInputs = [
      '<script>',
      'javascript:',
      'onload=',
      'onerror=',
      'eval('
    ];
    
    // Check query parameters
    for (let param in req.query) {
      const value = req.query[param].toLowerCase();
      if (suspiciousInputs.some(input => value.includes(input))) {
        return true;
      }
    }
    
    // Check body parameters
    if (req.body) {
      for (let key in req.body) {
        const value = req.body[key].toString().toLowerCase();
        if (suspiciousInputs.some(input => value.includes(input))) {
          return true;
        }
      }
    }
    
    return false;
  }
  
  hasSQLInjection(req) {
    const sqlPatterns = [
      /union\s+select/i,
      /drop\s+table/i,
      /delete\s+from/i,
      /insert\s+into/i,
      /update\s+set/i,
      /exec\s+/i,
      /execute\s+/i,
      /';\s*--/i,
      /'\s*or\s*1=1/i
    ];
    
    // Check query parameters
    for (let param in req.query) {
      const value = req.query[param].toString();
      if (sqlPatterns.some(pattern => pattern.test(value))) {
        return true;
      }
    }
    
    // Check body parameters
    if (req.body) {
      for (let key in req.body) {
        const value = req.body[key].toString();
        if (sqlPatterns.some(pattern => pattern.test(value))) {
          return true;
        }
      }
    }
    
    return false;
  }
  
  async logThreat(threatDetection) {
    // In production, log to database or external security system
    console.warn('Threat detected:', threatDetection);
    
    // Store suspicious fingerprints for future analysis
    if (threatDetection.isThreat) {
      this.suspiciousFingerprints.add(threatDetection.fingerprint);
    }
  }
  
  getSecurityReport() {
    return {
      suspiciousFingerprints: this.suspiciousFingerprints.size,
      totalThreatsDetected: this.suspiciousFingerprints.size
    };
  }
}

module.exports = new ThreatDetector();