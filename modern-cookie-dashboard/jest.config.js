module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/test/**/*.test.js'
  ],
  testTimeout: 10000,
  collectCoverageFrom: [
    'backend/**/*.{js,jsx}',
    '!backend/server.js',
    '!backend/**/*.test.js'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  verbose: true,
  setupFilesAfterEnv: ['<rootDir>/test/setup.js']
};