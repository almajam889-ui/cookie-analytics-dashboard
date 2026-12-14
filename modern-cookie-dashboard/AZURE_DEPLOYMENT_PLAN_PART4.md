# AZURE DEPLOYMENT PLAN - PART 4

## 11. ACCESS INFORMATION

### 11.1. Dashboard Access
- **URL**: http://YOUR_PUBLIC_IP
- **HTTPS**: https://YOUR_PUBLIC_IP (if SSL configured)
- **API Endpoints**: http://YOUR_PUBLIC_IP/api/

### 11.2. Monitoring Access
- **Application Logs**: http://YOUR_PUBLIC_IP/logs
- **Health Check**: http://YOUR_PUBLIC_IP/health
- **Metrics**: http://YOUR_PUBLIC_IP/metrics

### 11.3. Administration
- **SSH Access**: ssh azureuser@YOUR_PUBLIC_IP
- **Database Access**: MongoDB via Azure Cosmos DB
- **Cache Access**: Redis via Azure Redis Cache

## 12. MAINTENANCE PROCEDURES

### 12.1. Regular Maintenance
```bash
# Update services
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d

# Check logs
docker-compose -f docker-compose.prod.yml logs --tail=100

# Monitor resources
docker stats
```

### 12.2. Backup Schedule
```bash
# Add to crontab
0 2 * * * /home/azureuser/backup.sh
```

## 13. COST OPTIMIZATION

### 13.1. Reserved Instances
```bash
# Consider reserved instances for cost savings
az vm list-skus --location southeastasia --output table
```

### 13.2. Auto-Shutdown
```bash
# Set auto-shutdown for development VMs
az vm auto-shutdown set \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-vm \
  --time 1800 \
  --timezone Asia/Jakarta
```

## 14. SUPPORT AND DOCUMENTATION

### 14.1. Documentation Location
- **Setup Guide**: /home/azureuser/modern-cookie-dashboard/PRODUCTION_SETUP.md
- **API Docs**: /home/azureuser/modern-cookie-dashboard/API_DOCS.md
- **Troubleshooting**: /home/azureuser/modern-cookie-dashboard/TROUBLESHOOTING.md

### 14.2. Support Contact
- **Primary Contact**: [Your Contact Info]
- **Response Time**: 24 hours
- **Support Hours**: 24/7

## 15. DEPLOYMENT CHECKLIST

### Before Deployment:
- [ ] Azure account with proper permissions
- [ ] Resource group created
- [ ] VM size selected appropriately
- [ ] Network configuration complete
- [ ] Security rules configured
- [ ] Environment variables ready
- [ ] SSL certificates obtained (if needed)

### After Deployment:
- [ ] VM is running and accessible
- [ ] All containers are healthy
- [ ] Database connections established
- [ ] API endpoints responding
- [ ] Dashboard is accessible
- [ ] Monitoring is configured
- [ ] Backup procedures tested
- [ ] Security measures in place

## 16. TROUBLESHOOTING GUIDE

### Common Issues and Solutions:

#### Issue 1: VM Not Accessible
- Check if VM is running in Azure portal
- Verify public IP is assigned
- Check NSG rules allow SSH access
- Verify firewall on VM allows connections

#### Issue 2: Services Not Starting
- Check container logs: `docker-compose logs`
- Verify environment variables are correct
- Check port conflicts
- Verify database connectivity

#### Issue 3: Dashboard Not Loading
- Check if API is responding: `curl http://localhost:5000/`
- Verify frontend build (if applicable)
- Check browser console for JavaScript errors
- Verify CORS settings

#### Issue 4: Performance Issues
- Monitor resource usage: `docker stats`
- Check database performance
- Verify Redis cache is working
- Check network latency

## 17. SECURITY BEST PRACTICES

### 17.1. VM Security
- Keep system updated regularly
- Use strong SSH keys (never passwords)
- Disable root login via SSH
- Regular security audits
- Monitor login attempts

### 17.2. Application Security
- Implement proper input validation
- Use HTTPS for all communications
- Regular security scanning
- Principle of least privilege
- Regular vulnerability assessments

### 17.3. Data Security
- Encrypt sensitive data at rest
- Regular backup rotation
- Access logging and monitoring
- Data retention policies
- Regular security patches