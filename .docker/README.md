# Docker Setup Guide

This directory contains Docker-related configurations for the Lumen Payment Dashboard.

## Quick Start

### Development Environment

```bash
docker-compose -f docker-compose.dev.yml up
```

### Production Environment

```bash
docker-compose up -d --build
```

## Services

- **frontend**: Vue.js application served by Nginx
- **backend**: Node.js/Express API server
- **postgres**: PostgreSQL database
- **redis**: Redis cache and session store

## Environment Variables

Create a `.env` file in the root directory:

```env
# Frontend
VITE_API_URL=http://localhost:3000/api

# Backend
NODE_ENV=production
PORT=3000

# Database
POSTGRES_DB=lumen
POSTGRES_USER=lumen_user
POSTGRES_PASSWORD=your_secure_password

# Redis
REDIS_URL=redis://redis:6379
```

## Useful Commands

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f [service_name]

# Stop services
docker-compose down

# Remove volumes (clean data)
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build [service_name]

# Execute command in container
docker-compose exec [service_name] [command]

# View running containers
docker-compose ps
```

## Health Checks

All services include health checks. Check status:

```bash
docker-compose ps
```

## Troubleshooting

### Port conflicts
If ports are already in use, modify ports in `docker-compose.yml`:

```yaml
ports:
  - "3001:3000"  # Change 3000 to 3001
```

### Permission issues
On Linux, you may need to adjust permissions:

```bash
sudo chown -R $USER:$USER .
```

### Clean rebuild
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```
