# Deployment Guide

Complete guide for deploying the application to various platforms.

## Table of Contents

- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Deployment Platforms](#deployment-platforms)
- [AWS Deployment](#aws-deployment)
- [Google Cloud Deployment](#google-cloud-deployment)
- [DigitalOcean Deployment](#digitalocean-deployment)
- [Azure Deployment](#azure-deployment)
- [Manual VPS Deployment](#manual-vps-deployment)
- [Monitoring and Logging](#monitoring-and-logging)
- [Rollback Procedures](#rollback-procedures)

## Pre-Deployment Checklist

### Security

- [ ] Change all default secrets and passwords
- [ ] Configure CORS to allow only your domain
- [ ] Enable HTTPS/SSL certificates
- [ ] Set up firewall rules
- [ ] Configure rate limiting
- [ ] Review and update dependencies
- [ ] Scan Docker images for vulnerabilities

### Configuration

- [ ] Set `NODE_ENV=production`
- [ ] Configure environment variables
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring and alerts
- [ ] Configure auto-scaling (if needed)

### Testing

- [ ] Run all tests locally
- [ ] Test Docker builds
- [ ] Perform load testing
- [ ] Test database migrations
- [ ] Verify health check endpoints

### Documentation

- [ ] Update README with deployment URLs
- [ ] Document environment variables
- [ ] Create runbooks for common issues
- [ ] Document rollback procedures

## Deployment Platforms

### Quick Comparison

| Platform                  | Difficulty | Cost | Best For                   |
| ------------------------- | ---------- | ---- | -------------------------- |
| DigitalOcean App Platform | Easy       | $$   | Small-medium apps          |
| AWS ECS                   | Medium     | $$$  | Enterprise apps            |
| Google Cloud Run          | Easy       | $$   | Serverless deployment      |
| Azure Container Instances | Easy       | $$   | Microsoft ecosystem        |
| Manual VPS                | Hard       | $    | Full control, custom setup |

## AWS Deployment

### Using AWS ECS (Elastic Container Service)

#### 1. Prerequisites

```bash
# Install AWS CLI
brew install awscli  # macOS
# or
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Configure AWS CLI
aws configure
```

#### 2. Push Images to ECR

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# Create repositories
aws ecr create-repository --repository-name nestjs-backend
aws ecr create-repository --repository-name nextjs-frontend

# Tag and push images
docker tag nestjs-backend-prod:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/nestjs-backend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/nestjs-backend:latest

docker tag nextjs-frontend-prod:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/nextjs-frontend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/nextjs-frontend:latest
```

#### 3. Create ECS Task Definition

```json
{
  "family": "fullstack-app",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "containerDefinitions": [
    {
      "name": "backend",
      "image": "<account-id>.dkr.ecr.us-east-1.amazonaws.com/nestjs-backend:latest",
      "portMappings": [
        {
          "containerPort": 4000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "NODE_ENV", "value": "production" },
        { "name": "PORT", "value": "4000" }
      ],
      "healthCheck": {
        "command": [
          "CMD-SHELL",
          "curl -f http://localhost:4000/health || exit 1"
        ],
        "interval": 30,
        "timeout": 5,
        "retries": 3
      }
    },
    {
      "name": "frontend",
      "image": "<account-id>.dkr.ecr.us-east-1.amazonaws.com/nextjs-frontend:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "NEXT_PUBLIC_API_URL", "value": "https://api.yourdomain.com" }
      ]
    }
  ]
}
```

#### 4. Create ECS Service

```bash
# Create cluster
aws ecs create-cluster --cluster-name fullstack-cluster

# Create service
aws ecs create-service \
  --cluster fullstack-cluster \
  --service-name fullstack-service \
  --task-definition fullstack-app \
  --desired-count 2 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx],assignPublicIp=ENABLED}"
```

#### 5. Set Up Application Load Balancer

```bash
# Create load balancer
aws elbv2 create-load-balancer \
  --name fullstack-alb \
  --subnets subnet-xxx subnet-yyy \
  --security-groups sg-xxx

# Create target groups and listeners
# (Use AWS Console for easier configuration)
```

### Cost Estimation (AWS)

- **ECS Fargate**: ~$30-100/month (depending on usage)
- **Load Balancer**: ~$20/month
- **ECR Storage**: ~$1/month
- **Data Transfer**: Variable
- **Total**: ~$50-150/month

## Google Cloud Deployment

### Using Cloud Run

#### 1. Prerequisites

```bash
# Install gcloud CLI
curl https://sdk.cloud.google.com | bash

# Login and set project
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

#### 2. Build and Push Images

```bash
# Configure Docker for GCR
gcloud auth configure-docker

# Tag images
docker tag nestjs-backend-prod:latest gcr.io/YOUR_PROJECT_ID/nestjs-backend
docker tag nextjs-frontend-prod:latest gcr.io/YOUR_PROJECT_ID/nextjs-frontend

# Push images
docker push gcr.io/YOUR_PROJECT_ID/nestjs-backend
docker push gcr.io/YOUR_PROJECT_ID/nextjs-frontend
```

#### 3. Deploy to Cloud Run

```bash
# Deploy backend
gcloud run deploy backend \
  --image gcr.io/YOUR_PROJECT_ID/nestjs-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production,PORT=4000

# Deploy frontend
gcloud run deploy frontend \
  --image gcr.io/YOUR_PROJECT_ID/nextjs-frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NEXT_PUBLIC_API_URL=https://backend-xxx.run.app
```

### Cost Estimation (Google Cloud Run)

- **Cloud Run**: Pay per use (~$5-30/month for small apps)
- **Container Registry**: ~$1/month
- **Total**: ~$6-50/month

## DigitalOcean Deployment

### Using App Platform

#### 1. Via GitHub (Recommended)

1. Push code to GitHub
2. Go to DigitalOcean App Platform
3. Connect GitHub repository
4. Configure services:
   - **Backend**: Dockerfile path: `backend/Dockerfile`
   - **Frontend**: Dockerfile path: `frontend/Dockerfile`
5. Set environment variables
6. Deploy

#### 2. Via doctl CLI

```bash
# Install doctl
brew install doctl

# Login
doctl auth init

# Create app spec
cat > app.yaml << EOF
name: fullstack-app
services:
  - name: backend
    dockerfile_path: backend/Dockerfile
    github:
      repo: your-username/your-repo
      branch: main
    envs:
      - key: NODE_ENV
        value: production
    http_port: 4000

  - name: frontend
    dockerfile_path: frontend/Dockerfile
    github:
      repo: your-username/your-repo
      branch: main
    envs:
      - key: NEXT_PUBLIC_API_URL
        value: ${backend.PUBLIC_URL}
    http_port: 3000
EOF

# Deploy
doctl apps create --spec app.yaml
```

### Cost Estimation (DigitalOcean)

- **Basic Plan**: $5/month per service
- **Professional**: $12/month per service
- **Total**: $10-50/month

## Azure Deployment

### Using Azure Container Instances

#### 1. Prerequisites

```bash
# Install Azure CLI
brew install azure-cli

# Login
az login
```

#### 2. Create Resource Group

```bash
az group create --name fullstack-rg --location eastus
```

#### 3. Create Container Registry

```bash
# Create ACR
az acr create --resource-group fullstack-rg --name fullstackacr --sku Basic

# Login to ACR
az acr login --name fullstackacr

# Tag and push images
docker tag nestjs-backend-prod:latest fullstackacr.azurecr.io/nestjs-backend:latest
docker push fullstackacr.azurecr.io/nestjs-backend:latest

docker tag nextjs-frontend-prod:latest fullstackacr.azurecr.io/nextjs-frontend:latest
docker push fullstackacr.azurecr.io/nextjs-frontend:latest
```

#### 4. Deploy Container Instances

```bash
# Deploy backend
az container create \
  --resource-group fullstack-rg \
  --name backend \
  --image fullstackacr.azurecr.io/nestjs-backend:latest \
  --cpu 1 --memory 1 \
  --registry-login-server fullstackacr.azurecr.io \
  --registry-username <username> \
  --registry-password <password> \
  --dns-name-label backend-api \
  --ports 4000 \
  --environment-variables NODE_ENV=production PORT=4000

# Deploy frontend
az container create \
  --resource-group fullstack-rg \
  --name frontend \
  --image fullstackacr.azurecr.io/nextjs-frontend:latest \
  --cpu 1 --memory 1 \
  --registry-login-server fullstackacr.azurecr.io \
  --registry-username <username> \
  --registry-password <password> \
  --dns-name-label frontend-app \
  --ports 3000 \
  --environment-variables NEXT_PUBLIC_API_URL=http://backend-api.eastus.azurecontainer.io:4000
```

## Manual VPS Deployment

### Using Any Linux VPS (Ubuntu)

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Add user to docker group
sudo usermod -aG docker $USER
```

#### 2. Deploy Application

```bash
# Clone repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# Create environment file
cp .env.example .env
nano .env  # Edit with your values

# Start services
docker-compose -f docker-compose.prod.yml up -d

# Check status
docker-compose -f docker-compose.prod.yml ps
```

#### 3. Set Up Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt install nginx -y

# Create config
sudo nano /etc/nginx/sites-available/fullstack-app
```

```nginx
# Backend
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/fullstack-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 4. Set Up SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get certificates
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com

# Auto-renewal is set up automatically
```

## Monitoring and Logging

### Application Monitoring

#### Using PM2 (for VPS deployments)

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start docker-compose -f docker-compose.prod.yml up -- --name fullstack-app

# Monitor
pm2 status
pm2 logs
pm2 monit
```

#### Using Cloud Provider Monitoring

- **AWS**: CloudWatch
- **Google Cloud**: Cloud Logging
- **Azure**: Azure Monitor
- **DigitalOcean**: Built-in monitoring

### Log Aggregation

#### Using Loki + Grafana

```yaml
# Add to docker-compose.prod.yml
loki:
  image: grafana/loki:latest
  ports:
    - "3100:3100"

grafana:
  image: grafana/grafana:latest
  ports:
    - "3001:3000"
```

## Rollback Procedures

### Docker-based Rollback

```bash
# Tag previous version
docker tag yourusername/nestjs-backend:v1.0.0 yourusername/nestjs-backend:previous

# Rollback
docker pull yourusername/nestjs-backend:previous
docker-compose -f docker-compose.prod.yml up -d backend
```

### Git-based Rollback

```bash
# Find previous commit
git log --oneline

# Revert to previous version
git revert <commit-hash>
git push

# Redeploy
docker-compose -f docker-compose.prod.yml up -d --build
```

## Best Practices

1. **Use CI/CD**: Automate deployments with GitHub Actions
2. **Blue-Green Deployment**: Deploy to staging first
3. **Database Backups**: Automated daily backups
4. **Monitoring**: Set up alerts for errors and downtime
5. **Secrets Management**: Use platform-specific secret managers
6. **Auto-scaling**: Configure based on traffic patterns
7. **CDN**: Use CloudFlare or similar for frontend
8. **Rate Limiting**: Protect APIs from abuse
9. **Regular Updates**: Keep dependencies updated
10. **Disaster Recovery**: Document and test recovery procedures

## Support and Troubleshooting

### Common Issues

**Container fails to start**

- Check logs: `docker-compose logs -f`
- Verify environment variables
- Check resource limits

**502 Bad Gateway**

- Backend not responding
- Check backend health: `curl http://localhost:4000/health`
- Restart backend service

**Database connection issues**

- Verify connection string
- Check network configuration
- Ensure database is running

For more help, check:

- [Docker Documentation](docs/DOCKER.md)
- [Environment Variables](docs/ENVIRONMENT.md)
- Project README.md
