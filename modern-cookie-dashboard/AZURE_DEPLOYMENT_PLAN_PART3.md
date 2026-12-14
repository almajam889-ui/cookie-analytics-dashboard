# AZURE DEPLOYMENT PLAN - PART 3

## 7. MONITORING AND LOGGING

### 7.1. Azure Monitor Setup
```bash
# Create Log Analytics workspace
az monitor log-analytics workspace create \
  --resource-group cookie-dashboard-rg \
  --workspace-name cookie-dashboard-loganalytics

# Enable monitoring
az vm monitor enable \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-vm
```

### 7.2. Application Monitoring
```bash
# Setup Prometheus and Grafana (optional)
docker-compose -f docker-compose.monitoring.yml up -d
```

## 8. BACKUP AND DISASTER RECOVERY

### 8.1. Automated Backups
```bash
# Create backup script
cat > backup.sh << EOF
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
mkdir -p $BACKUP_DIR

# Backup MongoDB
docker exec cookie-dashboard-mongodb mongodump \
  --out=$BACKUP_DIR/mongodb_backup_$DATE \
  --gzip

# Backup application files
tar -czf $BACKUP_DIR/app_backup_$DATE.tar.gz /home/azureuser/modern-cookie-dashboard

# Keep last 7 days
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
find $BACKUP_DIR -name "mongodb_backup_*" -mtime +7 -delete
EOF

chmod +x backup.sh
```

### 8.2. Azure Backup Setup
```bash
# Create backup vault
az backup vault create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-backup-vault \
  --location southeastasia

# Configure backup policy
az backup protection policy create \
  --resource-group cookie-dashboard-rg \
  --vault-name cookie-dashboard-backup-vault \
  --name daily-backup-policy \
  --backup-management-type AzureCompute \
  --workload-type VirtualMachine \
  --retention-daily-retention-count 7
```

## 9. AUTOMATION AND CI/CD

### 9.1. GitHub Actions Setup
```yaml
# .github/workflows/deploy.yml
name: Deploy to Azure VM

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Azure VM
      uses: appleboy/ssh-action@v0.1.5
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.PRIVATE_KEY }}
        script: |
          cd modern-cookie-dashboard
          git pull origin main
          docker-compose -f docker-compose.prod.yml pull
          docker-compose -f docker-compose.prod.yml up -d
```

## 10. FINAL SETUP COMMANDS

### 10.1. Complete Deployment Script
```bash
#!/bin/bash
# deploy-to-azure.sh

echo "Starting Azure VM deployment..."

# 1. Create resource group
az group create \
  --name cookie-dashboard-rg \
  --location southeastasia

# 2. Create VM
az vm create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-vm \
  --image UbuntuLTS \
  --size Standard_B2s \
  --admin-username azureuser \
  --generate-ssh-keys \
  --vnet-name cookie-dashboard-vnet \
  --subnet cookie-dashboard-subnet \
  --nsg cookie-dashboard-nsg \
  --public-ip-address cookie-dashboard-pip

echo "VM created successfully!"
echo "Public IP: $(az network public-ip show --resource-group cookie-dashboard-rg --name cookie-dashboard-pip --query ipAddress -o tsv)"
```

### 10.2. Post-Deployment Configuration
```bash
# After VM is created, SSH and configure:
# 1. Install dependencies
sudo apt update && sudo apt install -y docker.io docker-compose git

# 2. Clone and deploy
git clone <your-repository-url>
cd modern-cookie-dashboard

# 3. Configure environment
cp .env.example .env
# Edit .env with your production settings

# 4. Start services
docker-compose -f docker-compose.prod.yml up -d

# 5. Verify deployment
curl -f http://localhost:5000/health
```