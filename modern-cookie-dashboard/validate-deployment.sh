#!/bin/bash

# Deployment validation script for Modern Cookie Analytics Dashboard

echo "=== Deployment Validation Script ==="

# Check if docker is installed
echo "Checking Docker installation..."
if command -v docker &> /dev/null; then
    echo "✓ Docker is installed"
    docker --version
else
    echo "✗ Docker is not installed"
    exit 1
fi

# Check if docker-compose is installed
echo "Checking Docker Compose installation..."
if command -v docker-compose &> /dev/null; then
    echo "✓ Docker Compose is installed"
    docker-compose --version
else
    echo "✗ Docker Compose is not installed"
    exit 1
fi

# Check if required directories exist
echo "Checking required directories..."
if [ -d "backend" ] && [ -d "frontend" ] && [ -d "anti-bot" ]; then
    echo "✓ Project directories are present"
else
    echo "✗ Missing project directories"
    exit 1
fi

# Check if required files exist
echo "Checking required files..."
if [ -f "package.json" ] && [ -f "Dockerfile" ] && [ -f "docker-compose.prod.yml" ]; then
    echo "✓ Required configuration files are present"
else
    echo "✗ Missing required configuration files"
    exit 1
fi

# Test API endpoint accessibility
echo "Testing API endpoint accessibility..."
if curl -f -s http://localhost:5000/ > /dev/null; then
    echo "✓ API endpoint is accessible"
else
    echo "✗ API endpoint is not accessible"
    echo "Note: Make sure the service is running with 'docker-compose -f docker-compose.prod.yml up -d'"
fi

# Test database connectivity (if running)
echo "Testing database connectivity..."
if docker ps | grep -q mongodb; then
    echo "✓ MongoDB container is running"
    # Test basic connectivity would require more complex setup
    echo "  (Database connectivity test requires additional configuration)"
else
    echo "ℹ MongoDB container is not running (expected in test environment)"
fi

# Test Redis connectivity (if running)
echo "Testing Redis connectivity..."
if docker ps | grep -q redis; then
    echo "✓ Redis container is running"
    # Test basic connectivity would require more complex setup
    echo "  (Redis connectivity test requires additional configuration)"
else
    echo "ℹ Redis container is not running (expected in test environment)"
fi

# Display running containers
echo "Current running containers:"
docker ps --format "table {{.Names}}\t{{.Ports}}\t{{.Status}}"

echo ""
echo "=== Validation Complete ==="
echo "If all checks passed, the deployment environment is ready."
echo "To start the service: docker-compose -f docker-compose.prod.yml up -d"