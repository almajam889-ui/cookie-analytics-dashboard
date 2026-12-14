# PRODUCTION SETUP GUIDE - PART 1

## 1. SYSTEM REQUIREMENTS

### Minimum Specifications:
- **CPU**: 2 vCPU cores
- **RAM**: 4GB RAM (8GB recommended)
- **Storage**: 10GB SSD (20GB recommended)
- **OS**: Linux (Ubuntu 20.04+) or Windows Server 2019+
- **Network**: 100Mbps minimum bandwidth

### Software Requirements:
- Docker 20.10+
- Docker Compose 1.28+
- Node.js 16+
- Git

## 2. ENVIRONMENT CONFIGURATION

### Create Production Environment File:
```bash
# Copy example environment file
cp .env.example .env

# Edit .env with production settings
nano .env
```

### Sample Production .env Configuration:
```env
NODE_ENV=production
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://mongo_user:password@mongodb:27017/cookie-dashboard
MONGO_USER=cookieuser
MONGO_PASSWORD=secure_password_here

# Redis Configuration
REDIS_HOST=redis
REDIS_PORT=6379

# Session Configuration
SESSION_SECRET=very_secure_session_secret_here_32_characters_long

# Application Settings
APP_NAME=CookieAnalyticsDashboard
APP_VERSION=1.0.0
```

## 3. SECURITY SETUP

### 1. Generate Strong Secrets:
```bash
# Generate session secret
openssl rand -base64 32

# Generate MongoDB passwords
openssl rand -base64 32
```

### 2. Configure Firewall:
```bash
# Allow only necessary ports
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw allow 27017/tcp # MongoDB
ufw allow 6379/tcp  # Redis
ufw enable
```

### 3. SSL Certificate (Optional but Recommended):
```bash
# Using Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```