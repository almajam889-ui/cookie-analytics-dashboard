const express = require('express');
const router = express.Router();
const { generateCookieFile, downloadCookie, getAllCookies } = require('../controllers/cookieController');

// Generate cookie file endpoint
router.post('/generate', async (req, res) => {
  try {
    const { email } = req.body;
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const result = await generateCookieFile(email, date);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Cookie file generated successfully',
        filename: result.filename,
        downloadUrl: result.downloadUrl,
        data: result.data
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Download cookie file
router.get('/download/:filename', downloadCookie);

// Get all generated cookies
router.get('/all', getAllCookies);

module.exports = router;