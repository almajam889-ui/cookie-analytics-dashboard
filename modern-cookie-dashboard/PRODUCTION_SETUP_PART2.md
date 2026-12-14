# PRODUCTION SETUP GUIDE - PART 2

## 4. DEPLOYMENT STEPS

### Step 1: Prepare Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-linux-x86_64" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Step 2: Clone and Configure Project
```bash
# Clone repository
git clone <your-repository-url>
cd modern-cookie-dashboard

# Create production environment
cp .env.example .env
# Edit .env with production values
```

### Step 3: Deploy Services
```bash
# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Verify services are running
docker ps
```

### Step 4: Health Check
```bash
# Check service health
curl -f http://localhost:5000/health
curl -f http://localhost:5000/

# Check database connectivity
docker exec -it cookie-dashboard-mongodb mongosh
```

## 5. MONITORING SETUP

### 1. Log Management:
```bash
# View application logs
docker-compose -f docker-compose.prod.yml logs -f

# View specific service logs
docker logs cookie-dashboard-backend
```

### 2. Health Monitoring:
```bash
# Health check endpoint
curl http://localhost:5000/health
```

### 3. Resource Monitoring:
```bash
# Monitor container resources
docker stats

# Monitor system resources
htop
```

## 6. BACKUP STRATEGY

### Database Backup Script:
```bash
#!/bin/bash
# backup-mongodb.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/mongodb"
mkdir -p $BACKUP_DIR

docker exec cookie-dashboard-mongodb mongodump \
  --out=$BACKUP_DIR/backup_$DATE \
  --gzip

# Keep last 7 days of backups
find $BACKUP_DIR -name "backup_*" -mtime +7 -delete
```

### Automated Backup Cron Job:
```bash
# Add to crontab
crontab -e

# Daily backup at 2 AM
0 2 * * * /path/to/backup-mongodb.sh
```