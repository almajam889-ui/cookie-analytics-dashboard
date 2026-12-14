# PRODUCTION SETUP GUIDE - PART 3

## 7. MAINTENANCE PROCEDURES

### 1. Regular Updates:
```bash
# Update Docker images
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d

# Update system packages
sudo apt update && sudo apt upgrade -y
```

### 2. Log Rotation:
```bash
# Configure logrotate
sudo nano /etc/logrotate.d/cookie-dashboard
```

### 3. Performance Monitoring:
```bash
# Monitor database performance
docker exec cookie-dashboard-mongodb mongostat

# Monitor Redis performance
docker exec cookie-dashboard-redis redis-cli info
```

## 8. TROUBLESHOOTING

### Common Issues and Solutions:

#### Issue 1: Containers won't start
```bash
# Check container logs
docker-compose -f docker-compose.prod.yml logs

# Check port conflicts
netstat -tulpn | grep :5000
```

#### Issue 2: Database connection failure
```bash
# Test database connectivity
docker exec -it cookie-dashboard-mongodb mongosh
# Test connection in MongoDB shell
```

#### Issue 3: Permission denied errors
```bash
# Fix file permissions
sudo chown -R 1001:1001 ./public
```

## 9. DEPLOYMENT CHECKLIST

### Before Deployment:
- [ ] All environment variables configured
- [ ] Database services running
- [ ] Firewall rules configured
- [ ] SSL certificates installed (if applicable)
- [ ] Backup procedures tested
- [ ] Monitoring tools configured

### After Deployment:
- [ ] All containers are running
- [ ] Health checks passing
- [ ] API endpoints accessible
- [ ] File generation working
- [ ] Database connections established
- [ ] Security measures in place

## 10. PERFORMANCE OPTIMIZATION

### 1. Database Optimization:
```bash
# Create indexes for frequently queried fields
docker exec cookie-dashboard-mongodb mongosh
db.Analytics.createIndex({"timestamp": 1})
db.Analytics.createIndex({"ipAddress": 1})
db.Cookie.createIndex({"generatedAt": -1})
db.Billing.createIndex({"generatedAt": -1})
```

### 2. Redis Configuration:
```bash
# Increase Redis memory limit in docker-compose
redis:
  # ... other config
  command: redis-server --maxmemory 512mb --maxmemory-policy allkeys-lru
```

### 3. Nginx Optimization:
```nginx
# Add to nginx.conf
worker_processes auto;
worker_connections 2048;
keepalive_timeout 65;
gzip on;
```