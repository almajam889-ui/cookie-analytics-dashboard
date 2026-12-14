#!/bin/bash

# Deployment script for Modern Cookie Analytics Dashboard

echo "Starting deployment of Modern Cookie Analytics Dashboard..."

# Check if docker is installed
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "Error: Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
mkdir -p ssl
mkdir -p logs

# Copy example env file if .env doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file from example..."
    cp .env.example .env
    echo "Please update the .env file with your actual configuration!"
fi

# Build and start containers
echo "Building and starting containers..."
docker-compose -f docker-compose.prod.yml up -d --build

# Check if containers are running
echo "Checking container status..."
docker ps

# Wait a moment for services to start
sleep 5

# Show container logs
echo "Showing container logs..."
docker-compose -f docker-compose.prod.yml logs --tail=50

echo "Deployment completed successfully!"
echo ""
echo "Services started:"
echo "- Backend API: http://localhost:5000"
echo "- MongoDB: http://localhost:27017"
echo "- Redis: http://localhost:6379"
echo ""
echo "To stop services: docker-compose -f docker-compose.prod.yml down"
echo "To view logs: docker-compose -f docker-compose.prod.yml logs -f"