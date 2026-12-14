# AZURE DEPLOYMENT PLAN - PART 1

## 1. AZURE RESOURCES SETUP

### 1.1. Resource Group Creation
```bash
# Create resource group
az group create \
  --name cookie-dashboard-rg \
  --location southeastasia
```

### 1.2. Virtual Network Setup
```bash
# Create virtual network
az network vnet create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-vnet \
  --address-prefix 10.0.0.0/16 \
  --subnet-name cookie-dashboard-subnet \
  --subnet-prefix 10.0.1.0/24
```

### 1.3. Network Security Group
```bash
# Create NSG
az network nsg create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-nsg

# Add security rules
az network nsg rule create \
  --resource-group cookie-dashboard-rg \
  --nsg-name cookie-dashboard-nsg \
  --name ssh-rule \
  --protocol Tcp \
  --priority 1000 \
  --direction Inbound \
  --source-address-prefixes YOUR_IP_ADDRESS \
  --source-port-ranges * \
  --destination-address-prefixes * \
  --destination-port-ranges 22 \
  --access Allow

az network nsg rule create \
  --resource-group cookie-dashboard-rg \
  --nsg-name cookie-dashboard-nsg \
  --name http-rule \
  --protocol Tcp \
  --priority 1001 \
  --direction Inbound \
  --source-address-prefixes '*' \
  --source-port-ranges * \
  --destination-address-prefixes * \
  --destination-port-ranges 80 \
  --access Allow

az network nsg rule create \
  --resource-group cookie-dashboard-rg \
  --nsg-name cookie-dashboard-nsg \
  --name https-rule \
  --protocol Tcp \
  --priority 1002 \
  --direction Inbound \
  --source-address-prefixes '*' \
  --source-port-ranges * \
  --destination-address-prefixes * \
  --destination-port-ranges 443 \
  --access Allow
```

### 1.4. Public IP Address
```bash
# Create public IP
az network public-ip create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-pip \
  --allocation-method Static \
  --sku Standard
```

### 1.5. Load Balancer (Optional for HA)
```bash
# Create load balancer
az network lb create \
  --resource-group cookie-dashboard-rg \
  --name cookie-dashboard-lb \
  --sku Standard \
  --frontend-ip-name lbfrontend \
  --backend-pool-name lbbackend \
  --public-ip-address cookie-dashboard-pip
```

## 2. VIRTUAL MACHINE CREATION

### 2.1. Create VM with Ubuntu
```bash
# Create VM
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
  --public-ip-address cookie-dashboard-pip \
  --assign-identity
```

### 2.2. Configure VM Extensions
```bash
# Install Docker extension
az vm extension set \
  --publisher Microsoft.Azure.Extensions \
  --name DockerExtension \
  --version 1.0 \
  --resource-group cookie-dashboard-rg \
  --vm-name cookie-dashboard-vm
```