# Testing Documentation

## Overview
This document describes the testing strategy and procedures for the Modern Cookie Analytics Dashboard.

## Test Structure
The project uses Jest for testing with the following test files:
- `test/api.test.js` - API endpoint testing
- `test/billing.test.js` - Billing system testing
- `test/cookie.test.js` - Cookie generation testing

## Running Tests

### All Tests
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:coverage
```

## Test Categories

### 1. API Tests
Tests the REST API endpoints:
- GET / - Welcome endpoint
- POST /api/cookies/generate - Cookie generation
- POST /api/billing/generate - Billing generation
- GET /api/analytics/traffic - Analytics endpoint

### 2. Cookie Tests
Tests cookie generation functionality:
- Valid cookie data structure
- Database storage of cookie data
- File naming conventions
- Cookie file validation

### 3. Billing Tests
Tests billing generation functionality:
- Valid billing data structure
- Database storage of billing data
- File naming conventions
- Billing file validation

## Test Coverage
The testing covers:
- API endpoint responses
- Data validation
- Database operations
- Error handling
- File generation and storage
- Security headers and middleware

## Continuous Integration
Tests are designed to run in CI/CD pipelines:
- Unit tests for each component
- Integration tests for API endpoints
- Database cleanup between tests
- Coverage reporting

## Performance Testing
The system should be tested for:
- Response times under load
- Database query performance
- Memory usage
- Concurrent request handling

## Security Testing
Key security areas to test:
- Input validation
- Rate limiting effectiveness
- Anti-bot protection
- Session management
- XSS prevention
- SQL injection protection