# Docker Guide

Complete guide for using Docker with this project.

## Table of Contents

- [Understanding Docker in This Project](#understanding-docker-in-this-project)
- [Development Workflow](#development-workflow)
- [Production Deployment](#production-deployment)
- [Docker Commands Reference](#docker-commands-reference)
- [Troubleshooting](#troubleshooting)

## Understanding Docker in This Project

### Docker Architecture

```
┌─────────────────────────────────────────┐
│         Docker Compose                  │
├─────────────────┬───────────────────────┤
│   Frontend      │      Backend          │
│   Container     │      Container        │
│   (Next.js)     │      (NestJS)         │
│   Port: 3000    │      Port: 4000       │
└─────────────────┴───────────────────────┘
         │                   │
         └───────┬───────────┘
                 │
        ┌────────▼────────┐
        │   app-network   │
        │  (Bridge)       │
        └─────────────────┘
```

### Dockerfile Types

**Development Dockerfiles** (`Dockerfile.dev`)

- Use Node.js alpine image
- Mount source code as volumes
- Enable hot reload
- Install all dependencies (including dev)
- Faster iteration for development

**Production Dockerfiles** (`Dockerfile`)

- Multi-stage builds for smaller images
- Only production dependencies
- Optimized layers for caching
- Security hardening
- Health checks included

## Development Workflow

### Quick Start

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Build and start
docker-compose up --build

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Last 100 lines
docker-compose logs --tail=100 backend
```

### Accessing Services

```bash
# Backend API
curl http://localhost:4000/health

# Frontend
open http://localhost:3000

# API Documentation
open http://localhost:4000/api
```

### Rebuilding After Changes

#### When to rebuild:

- `package.json` changes
- Dockerfile changes
- Build configuration changes

```bash
# Rebuild specific service
docker-compose up -d --build backend

# Rebuild all services
docker-compose up -d --build

# Force recreation
docker-compose up -d --force-recreate
```

### Development with Hot Reload

Both services support hot reload:

**Backend**:

- NestJS watches for file changes
- Changes reflect immediately

**Frontend**:

- Next.js Fast Refresh enabled
- Changes reflect in browser

### Executing Commands in Containers

```bash
# Backend
docker-compose exec backend npm run test
docker-compose exec backend npm run lint

# Frontend
docker-compose exec frontend npm run build
docker-compose exec frontend npm run lint

# Shell access
docker-compose exec backend sh
docker-compose exec frontend sh
```

## Production Deployment

### Building Production Images

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Build with no cache
docker-compose -f docker-compose.prod.yml build --no-cache

# Build specific service
docker-compose -f docker-compose.prod.yml build backend
```

### Running Production Locally

```bash
# Start production stack
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop production stack
docker-compose -f docker-compose.prod.yml down
```

### Tagging and Pushing Images

```bash
# Login to Docker Hub
docker login

# Tag images
docker tag nestjs-backend-prod yourusername/nestjs-backend:latest
docker tag nextjs-frontend-prod yourusername/nextjs-frontend:latest

# Push to registry
docker push yourusername/nestjs-backend:latest
docker push yourusername/nextjs-frontend:latest

# Tag with version
docker tag nestjs-backend-prod yourusername/nestjs-backend:1.0.0
docker push yourusername/nestjs-backend:1.0.0
```

### Environment Variables for Production

Create a `.env` file in the root directory:

```env
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

Start with environment file:

```bash
docker-compose -f docker-compose.prod.yml --env-file .env up -d
```

## Docker Commands Reference

### Container Management

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# Stop container
docker stop <container-id>

# Remove container
docker rm <container-id>

# Remove all stopped containers
docker container prune
```

### Image Management

```bash
# List images
docker images

# Remove image
docker rmi <image-id>

# Remove unused images
docker image prune

# Remove all unused images
docker image prune -a
```

### Volume Management

```bash
# List volumes
docker volume ls

# Remove volume
docker volume rm <volume-name>

# Remove unused volumes
docker volume prune
```

### Network Management

```bash
# List networks
docker network ls

# Inspect network
docker network inspect app-network

# Remove unused networks
docker network prune
```

### System Cleanup

```bash
# Remove all unused data
docker system prune

# Remove everything (including volumes)
docker system prune -a --volumes

# Show disk usage
docker system df
```

### Inspecting Containers

```bash
# Container details
docker inspect <container-id>

# Container stats
docker stats

# Container processes
docker top <container-id>

# Container logs
docker logs <container-id>
docker logs -f <container-id>  # Follow
docker logs --tail 50 <container-id>  # Last 50 lines
```

## Advanced Usage

### Multi-Stage Build Optimization

The production Dockerfiles use multi-stage builds:

1. **Builder Stage**: Compiles source code
2. **Production Stage**: Only includes runtime dependencies

Benefits:

- Smaller final image size
- Faster deployment
- Better security (no build tools in production)

### Layer Caching

Optimize build times by ordering Dockerfile instructions:

```dockerfile
# 1. Copy package files first (changes less frequently)
COPY package*.json ./

# 2. Install dependencies (cached if package.json unchanged)
RUN npm ci

# 3. Copy source code (changes frequently)
COPY . .
```

### Health Checks

Health checks are configured for production:

```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:4000/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

Monitor health:

```bash
docker ps  # Shows health status
docker inspect <container-id> | grep Health -A 10
```

### Resource Limits

Production compose file includes resource limits:

```yaml
deploy:
  resources:
    limits:
      cpus: "1.0"
      memory: 512M
    reservations:
      cpus: "0.5"
      memory: 256M
```

### Scaling Services

```bash
# Scale backend to 3 instances
docker-compose -f docker-compose.prod.yml up -d --scale backend=3

# Scale both services
docker-compose -f docker-compose.prod.yml up -d --scale backend=3 --scale frontend=2
```

## Troubleshooting

### Container Won't Start

```bash
# Check logs
docker-compose logs backend

# Check if port is in use
lsof -i :4000

# Restart service
docker-compose restart backend
```

### Build Failures

```bash
# Clear build cache
docker builder prune

# Build with no cache
docker-compose build --no-cache

# Check Dockerfile syntax
docker build --dry-run -f backend/Dockerfile backend/
```

### Network Issues

```bash
# Inspect network
docker network inspect app-network

# Recreate network
docker-compose down
docker network prune
docker-compose up
```

### Volume Permission Issues

```bash
# Fix permissions (Linux/Mac)
sudo chown -R $USER:$USER ./backend
sudo chown -R $USER:$USER ./frontend

# On Windows, ensure Docker has access to the drive
```

### Out of Disk Space

```bash
# Check Docker disk usage
docker system df

# Clean up
docker system prune -a --volumes

# Remove specific items
docker volume prune
docker image prune -a
```

### Container Exiting Immediately

```bash
# Check exit code
docker ps -a

# View logs
docker logs <container-id>

# Run with interactive shell
docker run -it <image-name> sh
```

### Debugging Inside Container

```bash
# Access container shell
docker-compose exec backend sh

# Run commands
cd /app
ls -la
npm --version
node --version

# Check environment variables
env | grep NODE
```

## Best Practices

### Development

1. Use `.dockerignore` to exclude unnecessary files
2. Mount source code as volumes for hot reload
3. Use named volumes for node_modules
4. Don't commit `.env` files

### Production

1. Use multi-stage builds
2. Run as non-root user
3. Use specific image tags (not `latest`)
4. Enable health checks
5. Set resource limits
6. Use secrets for sensitive data
7. Scan images for vulnerabilities
8. Keep images updated

### Performance

1. Minimize layers in Dockerfile
2. Order instructions from least to most frequently changing
3. Use `.dockerignore` effectively
4. Combine RUN commands when possible
5. Use build cache efficiently

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Dockerfile Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Docker Security](https://docs.docker.com/engine/security/)
