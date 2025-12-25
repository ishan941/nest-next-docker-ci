# Quick Start Guide

Get the application running in 5 minutes! ⚡

## Prerequisites

Ensure you have these installed:

- [Docker Desktop](https://www.docker.com/products/docker-desktop) (v24+)
- [Node.js](https://nodejs.org/) (v20 LTS) - Optional, for local development
- [Git](https://git-scm.com/)

## 🚀 Option 1: Docker (Recommended)

### Step 1: Clone & Navigate

```bash
git clone <repository-url>
cd devops_prac
```

### Step 2: Start Everything

```bash
docker-compose up
```

That's it! Wait for the services to start (1-2 minutes first time).

### Step 3: Access Applications

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Docs**: http://localhost:4000/api

### Stopping Services

```bash
# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## 💻 Option 2: Local Development

### Backend Setup

```bash
cd backend
npm install
npm run start:dev
```

Backend runs on http://localhost:4000

### Frontend Setup (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:3000

## ✅ Verify Installation

### Check Backend Health

```bash
curl http://localhost:4000/health
```

Expected response:

```json
{
  "status": "ok",
  "timestamp": "2025-12-25T...",
  "service": "backend-api",
  "version": "1.0.0"
}
```

### Check Frontend

Open http://localhost:3000 in your browser. You should see a dashboard with status cards.

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
npm run test           # Unit tests
npm run test:e2e       # E2E tests
npm run test:cov       # Coverage
```

### Frontend Tests

```bash
cd frontend
npm run lint           # Linting
npm run build          # Build test
```

## 🐳 Docker Commands Cheat Sheet

```bash
# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend

# Rebuild after code changes
docker-compose up --build

# Run commands in containers
docker-compose exec backend npm run test
docker-compose exec frontend npm run lint

# Access container shell
docker-compose exec backend sh
```

## 📝 Environment Variables

### Backend (.env in backend/)

```env
NODE_ENV=development
PORT=4000
API_PREFIX=api
CORS_ORIGIN=*
```

### Frontend (.env.local in frontend/)

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Copy from examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

## 🎯 Next Steps

1. **Explore the API**: Visit http://localhost:4000/api for Swagger docs
2. **Make Changes**: Edit files and see hot reload in action
3. **Read Docs**: Check [README.md](README.md) for full documentation
4. **Deploy**: See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for deployment guides

## 🆘 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 4000
lsof -ti:4000 | xargs kill -9
```

### Docker Issues

```bash
# Clean up Docker
docker system prune -a

# Restart Docker Desktop
# macOS: Click Docker icon → Restart
```

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Backend Not Connecting

1. Check if backend is running: `curl http://localhost:4000/health`
2. Check Docker logs: `docker-compose logs backend`
3. Verify environment variables in `backend/.env`

### Frontend Not Loading

1. Check if frontend is running: `curl http://localhost:3000`
2. Check Docker logs: `docker-compose logs frontend`
3. Verify `NEXT_PUBLIC_API_URL` in `frontend/.env.local`

## 📚 Documentation

- [Main README](README.md) - Project overview
- [Backend README](backend/README.md) - Backend documentation
- [Frontend README](frontend/README.md) - Frontend documentation
- [Docker Guide](docs/DOCKER.md) - Docker deep dive
- [Deployment Guide](docs/DEPLOYMENT.md) - Production deployment
- [Environment Variables](docs/ENVIRONMENT.md) - Configuration guide
- [Contributing](CONTRIBUTING.md) - How to contribute

## 🎉 Success!

You now have a fully functional full-stack application running!

Try these API endpoints:

- `GET http://localhost:4000/health` - Health check
- `GET http://localhost:4000/api` - Welcome message
- `GET http://localhost:4000/api/status` - App status

Happy coding! 🚀
