# Modern Cookie Analytics Dashboard

A modern web application for generating cookie JSON files with advanced anti-bot protection and comprehensive analytics.

## Features

### Cookie Generation
- Generate cookie JSON files with realistic structure
- Support for multiple cookie types (MSCC, fpc, x-ms-gateway-slice, etc.)
- Automatic file naming based on email and date
- Download tracking and analytics

### Advanced Anti-Bot Protection
- Fingerprinting based on browser and device characteristics
- Dynamic rate limiting based on risk scoring
- Threat detection for XSS, SQL injection, and bot activity
- IP reputation monitoring
- Behavioral analysis

### Analytics Dashboard
- Real-time traffic statistics
- Cookie generation analytics
- Security threat monitoring
- Detailed visit logs
- Interactive charts and graphs

## Architecture

```
modern-cookie-dashboard/
├── backend/              # Node.js/Express API
│   ├── controllers/      # Request handlers
│   ├── models/           # MongoDB schemas
│   ├── middleware/       # Security and validation
│   ├── routes/           # API endpoints
│   ├── utils/            # Utility functions
│   └── config/           # Configuration files
├── anti-bot/             # Advanced security components
│   ├── fingerprint.js    # Device fingerprinting
│   ├── rate-limiter.js   # Rate limiting system
│   └── threat-detection.js # Threat detection
├── frontend/             # React.js frontend (coming soon)
├── docker/               # Containerization
└── package.json          # Dependencies and scripts
```

## Installation

### Prerequisites
- Node.js 16+
- MongoDB
- Redis (for rate limiting)

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd modern-cookie-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### Docker Setup
```bash
# Build and start with Docker Compose
docker-compose up --build
```

## API Endpoints

### Cookie Management
- `POST /api/cookies/generate` - Generate cookie file
- `GET /api/cookies/download/:filename` - Download cookie file
- `GET /api/cookies/all` - Get all generated cookies

### Analytics
- `GET /api/analytics/traffic` - Traffic statistics
- `GET /api/analytics/analytics` - Detailed analytics
- `POST /api/analytics/visit` - Record visit
- `GET /api/analytics/cookies` - Cookie analytics

### Security
- `GET /api/anti-bot/status` - Security status
- `GET /api/anti-bot/threats` - Threat logs

## Security Features

1. **Fingerprinting**: Unique device/browser identification
2. **Rate Limiting**: Dynamic rate limiting based on risk
3. **Threat Detection**: Real-time detection of malicious activities
4. **Input Sanitization**: Protection against injection attacks
5. **Security Headers**: Helmet.js protection
6. **Session Management**: Secure session handling

## Development

### Running Locally
```bash
# Development server
npm run dev

# Production server
npm start
```

### Environment Variables
Create a `.env` file in the root directory:
```env
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/cookie-dashboard
REDIS_HOST=localhost
REDIS_PORT=6379
SESSION_SECRET=your-secret-key
```

## Deployment

### Docker Deployment (Recommended)
The easiest way to deploy is using Docker:

1. **Prepare environment**:
```bash
# Copy example environment file
cp .env.example .env
# Edit .env with your configuration
```

2. **Run with Docker Compose**:
```bash
# For development
docker-compose up --build

# For production
docker-compose -f docker-compose.prod.yml up -d --build
```

3. **Using deployment script**:
```bash
# On Linux/Mac
chmod +x deploy.sh
./deploy.sh

# On Windows
deploy.bat
```

### Manual Deployment
If you prefer manual deployment:

1. **Install dependencies**:
```bash
npm install --production
```

2. **Set environment variables**:
```bash
export NODE_ENV=production
export MONGODB_URI=mongodb://localhost:27017/cookie-dashboard
export REDIS_HOST=localhost
export SESSION_SECRET=your-super-secret-key
```

3. **Start the server**:
```bash
npm start
```

### Production Considerations

#### Security Hardening
- Use HTTPS with SSL certificates
- Configure proper firewall rules
- Implement proper backup strategies
- Set up monitoring and alerting

#### Performance Optimization
- Use load balancer for multiple instances
- Configure Redis clustering
- Optimize MongoDB indexes
- Implement proper caching strategies

#### Monitoring
The application includes health checks and can be integrated with:
- Prometheus for metrics
- Grafana for dashboards
- ELK stack for logging
- Sentry for error tracking

### Required Services
- MongoDB 6.0+
- Redis 7.0+
- Node.js 16+

### Ports
- **5000**: Main API server
- **27017**: MongoDB database
- **6379**: Redis cache
- **80/443**: HTTP/HTTPS (when using Nginx)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License