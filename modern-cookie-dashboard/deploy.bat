@echo off
REM Deployment script for Modern Cookie Analytics Dashboard

echo Starting deployment of Modern Cookie Analytics Dashboard...

REM Check if docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker is not installed. Please install Docker first.
    pause
    exit /b 1
)

REM Check if docker-compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

REM Create necessary directories
mkdir ssl 2>nul
mkdir logs 2>nul

REM Copy example env file if .env doesn't exist
if not exist ".env" (
    echo Creating .env file from example...
    copy .env.example .env >nul
    echo Please update the .env file with your actual configuration!
)

REM Build and start containers
echo Building and starting containers...
docker-compose -f docker-compose.prod.yml up -d --build

REM Check if containers are running
echo Checking container status...
docker ps

REM Wait a moment for services to start
timeout /t 5 /nobreak >nul

REM Show container logs
echo Showing container logs...
docker-compose -f docker-compose.prod.yml logs --tail=50

echo.
echo Deployment completed successfully!
echo.
echo Services started:
echo - Backend API: http://localhost:5000
echo - MongoDB: http://localhost:27017
echo - Redis: http://localhost:6379
echo.
echo To stop services: docker-compose -f docker-compose.prod.yml down
echo To view logs: docker-compose -f docker-compose.prod.yml logs -f
pause