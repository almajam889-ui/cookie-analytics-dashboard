# AZURE DEPLOYMENT PLAN - PART 2

## 3. DATABASE SETUP

### 3.1. MongoDB Atlas (Recommended for Production)
```bash
# Create MongoDB Atlas cluster (via Azure portal or directly)
# Or use Azure Cosmos DB for MongoDB API
az cosmosdb mongodb database create \
  --resource-group cookie-dashboard-rg \
  --account-name cookie-dashboard-cosmos \
  --name cookie-dashboard-db
```

### 3.2. Redis Cache
```bash
# Create Redis Cache
az redis create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-redis \
  --location southeastasia \
  --sku Basic --capacity 1 \
  --enable-non-ssl-port
```

## 4. APPLICATION DEPLOYMENT

### 4.1. SSH to VM
```bash
# Connect to VM
ssh azureuser@YOUR_PUBLIC_IP
```

### 4.2. Install Required Software
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker azureuser

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-linux-x86_64" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 4.3. Deploy Application
```bash
# Clone repository
git clone <your-repository-url>
cd modern-cookie-dashboard

# Copy and configure environment
cp .env.example .env
# Edit .env with production values

# Start services
docker-compose -f docker-compose.prod.yml up -d
```

## 5. DASHBOARD PANEL SETUP

### 5.1. Frontend Integration (if needed)
```bash
# Create frontend directory structure
mkdir -p frontend/src/{components,pages,services,assets}
```

### 5.2. Dashboard Components
```javascript
// frontend/src/components/Dashboard.js
import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/analytics/traffic');
      const data = await response.json();
      setAnalytics(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <h1>Cookie Analytics Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Visits</h3>
          <p className="stat-value">{analytics.totalVisits}</p>
        </div>
        <div className="stat-card">
          <h3>Unique IPs</h3>
          <p className="stat-value">{analytics.uniqueIPs}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Visits</h3>
          <p className="stat-value">{analytics.todayVisits}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
```

## 6. SECURITY CONFIGURATION

### 6.1. SSL Certificate Setup
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain SSL certificate
sudo certbot --nginx -d yourdomain.com
```

### 6.2. Firewall Configuration
```bash
# Configure UFW
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```