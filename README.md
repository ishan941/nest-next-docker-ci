# Full-Stack Application: NestJS + Next.js

A production-ready full-stack application with NestJS backend and Next.js frontend, fully containerized with Docker and automated CI/CD using GitHub Actions.

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Production Deployment](#production-deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)

## 🏗️ Architecture Overview

```
┌─────────────────┐      ┌─────────────────┐
│   Next.js       │─────▶│   NestJS        │
│   Frontend      │      │   Backend API   │
│   (Port 3000)   │      │   (Port 4000)   │
└─────────────────┘      └─────────────────┘
         │                        │
         └────────────┬───────────┘
                      │
              ┌───────▼────────┐
              │   PostgreSQL   │
              │   (Optional)   │
              └────────────────┘
```

## 🚀 Tech Stack

### Backend (NestJS)

- **Framework**: NestJS 10.x
- **Language**: TypeScript 5.x
- **Runtime**: Node.js 20 LTS
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI

### Frontend (Next.js)

- **Framework**: Next.js 14.x (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **HTTP Client**: Fetch API

### DevOps

- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint, Prettier
- **Testing**: Jest

## 📁 Project Structure

```
.
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── main.ts         # Application entry point
│   │   ├── app.module.ts   # Root module
│   │   ├── app.controller.ts
│   │   ├── app.service.ts
│   │   └── health/         # Health check module
│   ├── test/
│   ├── Dockerfile          # Production Dockerfile
│   ├── Dockerfile.dev      # Development Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # Next.js frontend application
│   ├── src/
│   │   ├── app/           # App router pages
│   │   │   ├── page.tsx   # Home page
│   │   │   └── layout.tsx # Root layout
│   │   └── components/    # React components
│   ├── public/
│   ├── Dockerfile         # Production Dockerfile
│   ├── Dockerfile.dev     # Development Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.ts
│
├── .github/
│   └── workflows/
│       ├── backend-ci.yml     # Backend CI/CD
│       └── frontend-ci.yml    # Frontend CI/CD
│
├── docker-compose.yml         # Local development setup
├── docker-compose.prod.yml    # Production setup
├── .gitignore
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- **Docker Desktop**: v24.0 or higher
- **Node.js**: v20 LTS (for local development)
- **Git**: Latest version

### Quick Start with Docker (Recommended)

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd devops_prac
   ```

2. **Start all services**

   ```bash
   docker-compose up --build
   ```

3. **Access the applications**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000
   - API Documentation: http://localhost:4000/api

### Local Development (Without Docker)

#### Backend Setup

```bash
cd backend
npm install
npm run start:dev
```

#### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 💻 Development

### Running Tests

**Backend**

```bash
cd backend
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:cov          # Coverage report
```

**Frontend**

```bash
cd frontend
npm run test
npm run test:watch
```

### Code Quality

**Linting**

```bash
# Backend
cd backend && npm run lint

# Frontend
cd frontend && npm run lint
```

**Formatting**

```bash
# Format all files
npm run format
```

### Hot Reload

Both applications support hot reload in development mode:

- **Backend**: NestJS watches for file changes automatically
- **Frontend**: Next.js Fast Refresh is enabled by default

## 🐳 Docker Commands

### Development

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Rebuild images
docker-compose up --build

# Stop all services
docker-compose down

# View logs
docker-compose logs -f [service-name]
```

### Production

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.prod.yml up -d

# Scale services
docker-compose -f docker-compose.prod.yml up -d --scale backend=3
```

## 🚀 Production Deployment

### Building Production Images

```bash
# Backend
cd backend
docker build -t backend-prod:latest .

# Frontend
cd frontend
docker build -t frontend-prod:latest .
```

### Environment Configuration

Create `.env` files for each service:

**Backend (.env)**

```env
NODE_ENV=production
PORT=4000
API_PREFIX=api/v1
CORS_ORIGIN=https://yourdomain.com
```

**Frontend (.env.production)**

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

### Deployment Options

1. **Docker Swarm**

   ```bash
   docker stack deploy -c docker-compose.prod.yml myapp
   ```

2. **Kubernetes**

   - See `docs/kubernetes/` for manifests

3. **Cloud Platforms**
   - AWS ECS/EKS
   - Google Cloud Run/GKE
   - Azure Container Instances/AKS
   - DigitalOcean App Platform

## 🔄 CI/CD Pipeline

### GitHub Actions Workflows

The project includes automated workflows for:

1. **Backend CI** (`.github/workflows/backend-ci.yml`)

   - Linting and code quality checks
   - Unit and integration tests
   - Docker image build and push
   - Security scanning

2. **Frontend CI** (`.github/workflows/frontend-ci.yml`)
   - Linting and type checking
   - Unit tests
   - Build optimization
   - Docker image build and push

### Triggering Workflows

- **Push to main**: Full CI/CD pipeline
- **Pull requests**: Tests and linting only
- **Manual**: Deployment workflows

### Setting Up Secrets

Required GitHub Secrets:

```
DOCKER_USERNAME
DOCKER_PASSWORD
```

## 🔐 Environment Variables

### Backend Variables

| Variable      | Description      | Default       | Required |
| ------------- | ---------------- | ------------- | -------- |
| `NODE_ENV`    | Environment mode | `development` | No       |
| `PORT`        | Server port      | `4000`        | No       |
| `API_PREFIX`  | API route prefix | `api`         | No       |
| `CORS_ORIGIN` | Allowed origins  | `*`           | No       |

### Frontend Variables

| Variable              | Description     | Default                 | Required |
| --------------------- | --------------- | ----------------------- | -------- |
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:4000` | Yes      |

## 📚 API Documentation

### Health Check

- **GET** `/health` - Service health status

### API Endpoints

- **GET** `/api` - Welcome message
- **GET** `/api/status` - Application status

Full API documentation available at: http://localhost:4000/api (Swagger UI)

## 🧪 Testing Strategy

### Backend Testing

- **Unit Tests**: Test individual components and services
- **Integration Tests**: Test API endpoints
- **E2E Tests**: Test complete user workflows

### Frontend Testing

- **Component Tests**: Test React components
- **Integration Tests**: Test page interactions
- **E2E Tests**: Cypress/Playwright tests

## 🛠️ Troubleshooting

### Common Issues

**Port Already in Use**

```bash
# Find and kill process using port
lsof -ti:3000 | xargs kill -9
lsof -ti:4000 | xargs kill -9
```

**Docker Build Issues**

```bash
# Clear Docker cache
docker system prune -a

# Remove all containers and volumes
docker-compose down -v
```

**Module Not Found**

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📖 Additional Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)
- [Docker Guide](docs/DOCKER.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Contributing Guidelines](CONTRIBUTING.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- NestJS team for the amazing framework
- Next.js team for the excellent React framework
- Docker community for containerization best practices
