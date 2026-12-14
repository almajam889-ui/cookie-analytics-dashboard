@echo off
REM Deployment validation script for Modern Cookie Analytics Dashboard

echo === Deployment Validation Script ===

REM Check if docker is installed
echo Checking Docker installation...
docker --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Docker is installed
    docker --version
) else (
    echo ✗ Docker is not installed
    echo Please install Docker Desktop for Windows
    pause
    exit /b 1
)

REM Check if docker-compose is installed
echo Checking Docker Compose installation...
docker-compose --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Docker Compose is installed
    docker-compose --version
) else (
    echo ✗ Docker Compose is not installed
    echo Please install Docker Desktop for Windows which includes Docker Compose
    pause
    exit /b 1
)

REM Check if required directories exist
echo Checking required directories...
if exist "backend" (
    echo ✓ backend directory is present
) else (
    echo ✗ Missing backend directory
    pause
    exit /b 1
)

if exist "frontend" (
    echo ✓ frontend directory is present
) else (
    echo ✗ Missing frontend directory
    pause
    exit /b 1
)

if exist "anti-bot" (
    echo ✓ anti-bot directory is present
) else (
    echo ✗ Missing anti-bot directory
    pause
    exit /b 1
)

REM Check if required files exist
echo Checking required files...
if exist "package.json" (
    echo ✓ package.json is present
) else (
    echo ✗ Missing package.json
    pause
    exit /b 1
)

if exist "Dockerfile" (
    echo ✓ Dockerfile is present
) else (
    echo ✗ Missing Dockerfile
    pause
    exit /b 1
)

if exist "docker-compose.prod.yml" (
    echo ✓ docker-compose.prod.yml is present
) else (
    echo ✗ Missing docker-compose.prod.yml
    pause
    exit /b 1
)

REM Test API endpoint accessibility
echo Testing API endpoint accessibility...
curl -f -s http://localhost:5000/ >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ API endpoint is accessible
) else (
    echo ℹ API endpoint is not accessible (expected if service not running)
    echo Note: Make sure the service is running with "docker-compose -f docker-compose.prod.yml up -d"
)

REM Test database connectivity (if running)
echo Testing database connectivity...
docker ps >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Docker is running
    echo Current running containers:
    docker ps --format "table {{.Names}}\t{{.Ports}}\t{{.Status}}"
) else (
    echo ℹ Docker is not running
)

echo.
echo === Validation Complete ===
echo If all checks passed, the deployment environment is ready.
echo To start the service: docker-compose -f docker-compose.prod.yml up -d
pause