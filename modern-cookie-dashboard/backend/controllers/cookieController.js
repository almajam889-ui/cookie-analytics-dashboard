const fs = require('fs').promises;
const path = require('path');
const uuid = require('uuid');
const Cookie = require('../models/CookieModel');

// Generate mock cookie data similar to the example
const generateCookieData = (email, date) => {
  const cookies = [
    {
      "domain": ".login.live.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "MSCC",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "198.46.85.60-US"
    },
    {
      "domain": ".login.microsoftonline.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "fpc",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "AvmSmBFlC0JPhXagDo2dO428Ae7AAQAAABS5v-EOAAAA"
    },
    {
      "domain": ".login.microsoftonline.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "x-ms-gateway-slice",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "estsfd"
    },
    {
      "domain": ".login.microsoftonline.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "stsservicecookie",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "estsfd"
    },
    {
      "domain": ".www.office.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": ".AspNetCore.Correlation.fKyS7AEnVd9M5jt69XRJdHp0gzRvcTfepg-pjokTlV0",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "N"
    },
    {
      "domain": ".login.microsoftonline.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "buid",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "1.AVkAMe_N-B6jSkuT5F9XHpElWltEZUfGMrBJg-Ydk3ZSdsoAAABZAA.AQABGgEAAAAdDD7nC9b5Q7JPd_okEQRFRXZvU3RzQXJ0aWZhY3RzAwAAAAAARIiMKlAHd6PXMf2CJ-VUCnNn_FTE6fGDZqAyhgniP-bUjf-M1PGBwgRrhYGohjISIYqdhHEXxJWc2GEabs9UBizYLfn_eHW0NQgefskMeJQgAA"
    },
    {
      "domain": ".login.live.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": "MSPRequ",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "id=N\\u0026lt=1781383715\\u0026co=0"
    },
    {
      "domain": ".www.office.com",
      "expirationDate": 1812919814,
      "hostOnly": false,
      "httpOnly": true,
      "name": ".AspNetCore.OpenIdConnect.Nonce.KqapiGOpIM-J8o3MI_ngLbAOKbkgzmudqxdUFYR4nHtYdkALiv_sDuRl_u7YTBLN4uTwIOcq381uqWT-Rft5FLS4ID1jJsfqz0y4NR7FtHhY0V5Orv9ztjtwvf6RXu_he-Ttm1vJHm-2jzjtNp-Am6u3kRMg9XTY6UKL2Wrd3G6YPtwkaDGhNpAgy05sDZWj6UN9tnkqAvZ5DBvQLKEWtMSje1jXcJ-9osHz5rIjN7hnNyBsL7anrv9eP3PcP0sv",
      "path": "/",
      "secure": true,
      "session": false,
      "value": "N"
    }
  ];

  // Modify for specific user
  const modifiedCookies = cookies.map(cookie => ({
    ...cookie,
    name: `${cookie.name}_${email.replace('@', '_').replace('.', '_')}_${date}`
  }));

  return modifiedCookies;
};

// Generate cookie file
const generateCookieFile = async (email, date) => {
  const cookieData = generateCookieData(email, date);
  const filename = `cookies_${email.replace('@', '_').replace('.', '_')}_${date}.json`;
  
  try {
    const filePath = path.join(__dirname, '..', '..', 'public', 'cookies', filename);
    
    // Create directory if not exists
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    
    // Write file
    await fs.writeFile(filePath, JSON.stringify(cookieData, null, 2));
    
    // Save to database
    const cookieRecord = new Cookie({
      fileName: filename,
      userEmail: email,
      cookieData: cookieData,
      fileSize: JSON.stringify(cookieData).length
    });
    
    await cookieRecord.save();
    
    return {
      success: true,
      filename,
      data: cookieData,
      downloadUrl: `/api/cookies/download/${filename}`
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};

// Get cookie download
const downloadCookie = async (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(__dirname, '..', '..', 'public', 'cookies', filename);
    
    // Update download count
    await Cookie.findOneAndUpdate(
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

// Get all generated cookies
const getAllCookies = async (req, res) => {
  try {
    const cookies = await Cookie.find({ isDeleted: false })
      .sort({ generatedAt: -1 })
      .limit(50);
    
    res.json(cookies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  generateCookieFile,
  downloadCookie,
  getAllCookies
};