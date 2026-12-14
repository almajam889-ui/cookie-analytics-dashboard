// Test setup file
const mongoose = require('mongoose');

// Connect to test database before tests
beforeAll(async () => {
  // Use a separate test database
  await mongoose.connect('mongodb://localhost:27017/test-cookie-dashboard', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

// Clear database after each test
afterEach(async () => {
  // Clear all collections
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

// Close database connection after all tests
afterAll(async () => {
  await mongoose.connection.close();
});