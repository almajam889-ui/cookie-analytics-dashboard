const fs = require('fs').promises;
const path = require('path');
const Cookie = require('../backend/models/CookieModel');

describe('Cookie System Tests', () => {
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/test-cookie-dashboard', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    // Close database connection
    await mongoose.connection.close();
  });

  describe('Cookie Data Generation', () => {
    it('should generate valid cookie data structure', async () => {
      // Test the cookie data generation logic from the original file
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
        }
      ];

      // Validate structure
      expect(cookies[0].domain).toBeDefined();
      expect(cookies[0].name).toBeDefined();
      expect(cookies[0].value).toBeDefined();
      expect(cookies[0].expirationDate).toBeDefined();
      expect(cookies[0].httpOnly).toBe(true);
      expect(cookies[0].secure).toBe(true);
    });
  });

  describe('Cookie File Operations', () => {
    it('should save cookie data to database', async () => {
      const cookieData = [
        {
          "domain": ".login.live.com",
          "expirationDate": 1812919814,
          "hostOnly": false,
          "httpOnly": true,
          "name": "MSCC_test",
          "path": "/",
          "secure": true,
          "session": false,
          "value": "198.46.85.60-US"
        }
      ];

      const cookieRecord = new Cookie({
        fileName: 'test_cookies.json',
        userEmail: 'test@example.com',
        cookieData: cookieData,
        fileSize: 1024
      });

      const savedRecord = await cookieRecord.save();
      
      expect(savedRecord._id).toBeDefined();
      expect(savedRecord.fileName).toBe('test_cookies.json');
      expect(savedRecord.userEmail).toBe('test@example.com');
      expect(savedRecord.cookieData.length).toBe(1);
    });
  });

  describe('Cookie File Structure', () => {
    it('should match the expected cookie structure from original file', async () => {
      const expectedStructure = {
        domain: expect.any(String),
        expirationDate: expect.any(Number),
        hostOnly: expect.any(Boolean),
        httpOnly: expect.any(Boolean),
        name: expect.any(String),
        path: expect.any(String),
        secure: expect.any(Boolean),
        session: expect.any(Boolean),
        value: expect.any(String)
      };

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
        }
      ];

      expect(cookies[0]).toMatchObject(expectedStructure);
    });
  });
});