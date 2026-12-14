const express = require('express');
const router = express.Router();
const { 
  generateBillingWithAuth, 
  downloadBilling, 
  getAllBillingFiles 
} = require('../controllers/billingController');

// Generate billing file endpoint (with authentication)
router.post('/generate', generateBillingWithAuth);

// Download billing file
router.get('/download/:filename', downloadBilling);

// Get all generated billing files
router.get('/all', getAllBillingFiles);

// Get specific billing file by ID
router.get('/:id', async (req, res) => {
  try {
    const billing = await Billing.findById(req.params.id);
    if (!billing) {
      return res.status(404).json({ error: 'Billing file not found' });
    }
    res.json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get billing analytics
router.get('/analytics', async (req, res) => {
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
});

module.exports = router;