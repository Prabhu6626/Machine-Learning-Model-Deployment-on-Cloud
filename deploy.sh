#!/bin/bash

# Deployment script for ML Model API
# Usage: ./deploy.sh [environment]

set -e

ENVIRONMENT=${1:-production}
BRANCH=${2:-main}

echo "==================================="
echo "ML Model API Deployment"
echo "Environment: $ENVIRONMENT"
echo "Branch: $BRANCH"
echo "==================================="

# Pull latest code
echo "Pulling latest code from $BRANCH..."
git fetch origin
git checkout $BRANCH
git pull origin $BRANCH

# Install dependencies
echo "Installing dependencies..."
npm ci

# Build
echo "Building application..."
npm run build

# Run tests
echo "Running tests..."
npm run test:api || true

# Backup current version
if [ -d ".next" ]; then
  echo "Backing up previous build..."
  tar -czf ".next.backup.$(date +%s).tar.gz" .next
fi

# Restart service
echo "Restarting service..."
if command -v pm2 &> /dev/null; then
  pm2 restart ml-api || pm2 start npm --name ml-api -- start
elif command -v systemctl &> /dev/null; then
  sudo systemctl restart ml-api
fi

# Health check
echo "Running health checks..."
sleep 5
HEALTH=$(curl -s http://localhost:3000/api/health)
if echo $HEALTH | grep -q "healthy"; then
  echo "✓ Deployment successful!"
else
  echo "✗ Health check failed"
  exit 1
fi

echo "Deployment complete!"
