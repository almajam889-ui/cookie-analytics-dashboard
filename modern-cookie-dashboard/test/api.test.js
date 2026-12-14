const request = require('supertest');
const app = require('../backend/server');
const mongoose = require('mongoose');

describe('API Tests', () => {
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

  describe('GET /', () => {
    it('should return welcome message', async () => {
      const response = await request(app)
        .get('/')
        .expect(200)
        .expect('Content-Type', /json/);
      
      expect(response.body.message).toBe('Modern Cookie Analytics Dashboard API');
      expect(response.body.version).toBe('1.0.0');
    });
  });

  describe('POST /api/cookies/generate', () => {
    it('should generate cookie file with valid email', async () => {
      const response = await request(app)
        .post('/api/cookies/generate')
        .send({ email: 'test@example.com' })
        .expect(200)
        .expect('Content-Type', /json/);
      
      expect(response.body.success).toBe(true);
      expect(response.body.filename).toBeDefined();
      expect(response.body.downloadUrl).toBeDefined();
    });

    it('should return error for invalid email', async () => {
      const response = await request(app)
        .post('/api/cookies/generate')
        .send({ email: 'invalid-email' })
        .expect(400);
      
      expect(response.body.error).toBeDefined();
    });
  });

  describe('POST /api/billing/generate', () => {
    it('should generate billing file with valid data', async () => {
      const response = await request(app)
        .post('/api/billing/generate')
        .send({ userId: 'user123', userEmail: 'billing@example.com' })
        .expect(200)
        .expect('Content-Type', /json/);
      
      expect(response.body.success).toBe(true);
      expect(response.body.filename).toBeDefined();
      expect(response.body.downloadUrl).toBeDefined();
    });

    it('should return error for missing data', async () => {
      const response = await request(app)
        .post('/api/billing/generate')
        .send({ userId: 'user123' })
        .expect(400);
      
      expect(response.body.error).toBeDefined();
    });
  });

  describe('GET /api/analytics/traffic', () => {
    it('should return traffic statistics', async () => {
      const response = await request(app)
        .get('/api/analytics/traffic')
        .expect(200)
        .expect('Content-Type', /json/);
      
      expect(response.body.totalVisits).toBeDefined();
      expect(response.body.uniqueIPs).toBeDefined();
      expect(response.body.todayVisits).toBeDefined();
    });
  });
});