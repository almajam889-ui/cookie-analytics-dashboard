const Analytics = require('../models/AnalyticsModel');
const Cookie = require('../models/CookieModel');
const Billing = require('../models/BillingModel');

// Get traffic statistics
const getTrafficStats = async (req, res) => {
  try {
    const stats = await Analytics.aggregate([
      {
        $group: {
          _id: null,
          totalVisits: { $sum: '$visitCount' },
          uniqueIPs: { $addToSet: '$ipAddress' },
          totalUniqueIPs: { $size: { $addToSet: '$ipAddress' } },
          totalCookiesGenerated: { $sum: { $cond: [{ $eq: ['$cookiesGenerated', true] }, 1, 0] } },
          recentVisits: { $push: '$timestamp' }
        }
      }
    ]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayVisits = await Analytics.countDocuments({
      timestamp: { $gte: today }
    });

    const threatStats = await Analytics.aggregate([
      {
        $match: { 'threatDetected.isThreat': true }
      },
      {
        $group: {
          _id: null,
          totalThreats: { $sum: 1 },
          uniqueThreatIPs: { $addToSet: '$ipAddress' },
          avgRiskScore: { $avg: '$threatDetected.riskScore' }
        }
      }
    ]);

    res.json({
      totalVisits: stats.length > 0 ? stats[0].totalVisits : 0,
      uniqueIPs: stats.length > 0 ? stats[0].totalUniqueIPs : 0,
      todayVisits: todayVisits,
      cookiesGenerated: stats.length > 0 ? stats[0].totalCookiesGenerated : 0,
      threatsDetected: threatStats.length > 0 ? threatStats[0].totalThreats : 0,
      uniqueThreatIPs: threatStats.length > 0 ? threatStats[0].uniqueThreatIPs.length : 0,
      averageRiskScore: threatStats.length > 0 ? threatStats[0].avgRiskScore : 0,
      lastUpdated: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get detailed analytics
const getDetailedAnalytics = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const analytics = await Analytics.find({})
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Analytics.countDocuments();

    res.json({
      data: analytics,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Record visit with enhanced tracking
const recordVisit = async (req, res) => {
  try {
    const {
      userAgent,
      ipAddress,
      referer,
      pageUrl,
      fingerprint,
      deviceType,
      browserInfo,
      country,
      city,
      region
    } = req.body;
    
    const analytics = new Analytics({
      userAgent,
      ipAddress,
      referer,
      pageUrl,
      visitCount: 1,
      fingerprint,
      deviceType,
      browserInfo,
      country,
      city,
      region
    });

    await analytics.save();
    
    res.json({
      success: true,
      message: 'Visit recorded successfully',
      data: analytics
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get cookie generation analytics
const getCookieAnalytics = async (req, res) => {
  try {
    const cookies = await Cookie.find({ isDeleted: false })
      .sort({ generatedAt: -1 })
      .limit(50);
    
    const totalGenerated = await Cookie.countDocuments({ isDeleted: false });
    const totalDownloads = await Cookie.aggregate([
      { $group: { _id: null, total: { $sum: '$downloadCount' } } }
    ]);
    
    res.json({
      totalGenerated,
      totalDownloads: totalDownloads.length > 0 ? totalDownloads[0].total : 0,
      recentCookies: cookies
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get billing analytics
const getBillingAnalytics = async (req, res) => {
  try {
    const billingFiles = await Billing.find({ isDeleted: false })
      .sort({ generatedAt: -1 })
      .limit(50);
    
    const totalGenerated = await Billing.countDocuments({ isDeleted: false });
    const totalDownloads = await Billing.aggregate([
      { $group: { _id: null, total: { $sum: '$downloadCount' } } }
    ]);
    
    res.json({
      totalGenerated,
      totalDownloads: totalDownloads.length > 0 ? totalDownloads[0].total : 0,
      recentBillingFiles: billingFiles
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getTrafficStats,
  getDetailedAnalytics,
  recordVisit,
  getCookieAnalytics,
  getBillingAnalytics
};