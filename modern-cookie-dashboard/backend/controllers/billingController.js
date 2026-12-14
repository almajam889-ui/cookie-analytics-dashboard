const fs = require('fs').promises;
const path = require('path');
const uuid = require('uuid');
const Billing = require('../models/BillingModel');

// Generate mock billing data similar to cookie structure but for billing
const generateBillingData = (userId, userEmail, date) => {
  const billingData = {
    "customerId": `cust_${uuid.v4().slice(0, 8)}`,
    "email": userEmail,
    "subscription": {
      "id": `sub_${uuid.v4().slice(0, 8)}`,
      "type": "premium",
      "status": "active",
      "startDate": "2024-01-15T00:00:00Z",
      "endDate": "2025-01-15T00:00:00Z",
      "amount": 29.99,
      "currency": "USD",
      "billingCycle": "monthly"
    },
    "payment": {
      "method": "credit_card",
      "lastFour": "1234",
      "expiryMonth": 12,
      "expiryYear": 2025,
      "provider": "visa"
    },
    "invoices": [
      {
        "id": `inv_${uuid.v4().slice(0, 8)}`,
        "date": "2024-01-15T00:00:00Z",
        "amount": 29.99,
        "currency": "USD",
        "status": "paid",
        "dueDate": "2024-02-15T00:00:00Z"
      },
      {
        "id": `inv_${uuid.v4().slice(0, 8)}`,
        "date": "2024-02-15T00:00:00Z",
        "amount": 29.99,
        "currency": "USD",
        "status": "paid",
        "dueDate": "2024-03-15T00:00:00Z"
      }
    ],
    "usage": {
      "storage": {
        "used": 1024,
        "limit": 10240,
        "unit": "MB"
      },
      "bandwidth": {
        "used": 5120,
        "limit": 51200,
        "unit": "MB"
      }
    },
    "lastUpdated": new Date().toISOString(),
    "version": "1.0"
  };

  return billingData;
};

// Generate billing file
const generateBillingFile = async (userId, userEmail, date) => {
  const billingData = generateBillingData(userId, userEmail, date);
  const filename = `billing_${userEmail.replace('@', '_').replace('.', '_')}_${date}.json`;
  
  try {
    const filePath = path.join(__dirname, '..', '..', 'public', 'billing', filename);
    
    // Create directory if not exists
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    
    // Write file
    await fs.writeFile(filePath, JSON.stringify(billingData, null, 2));
    
    // Save to database
    const billingRecord = new Billing({
      fileName: filename,
      userEmail: userEmail,
      userId: userId,
      billingData: billingData,
      fileSize: JSON.stringify(billingData).length
    });
    
    await billingRecord.save();
    
    return {
      success: true,
      filename,
      data: billingData,
      downloadUrl: `/api/billing/download/${filename}`
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};

// Get billing download
const downloadBilling = async (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(__dirname, '..', '..', 'public', 'billing', filename);
    
    // Update download count
    await Billing.findOneAndUpdate(
      { fileName: filename },
      { $inc: { downloadCount: 1 } }
    );
    
    res.download(filePath, (err) => {
      if (err) {
        res.status(404).json({ error: 'File not found' });
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all generated billing files
const getAllBillingFiles = async (req, res) => {
  try {
    const billingFiles = await Billing.find({ isDeleted: false })
      .sort({ generatedAt: -1 })
      .limit(50);
    
    res.json(billingFiles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Generate billing file with login authentication
const generateBillingWithAuth = async (req, res) => {
  try {
    const { userId, userEmail } = req.body;
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    
    if (!userId || !userEmail) {
      return res.status(400).json({ error: 'User ID and Email are required' });
    }

    const result = await generateBillingFile(userId, userEmail, date);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Billing file generated successfully',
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
};

module.exports = {
  generateBillingFile,
  downloadBilling,
  getAllBillingFiles,
  generateBillingWithAuth
};