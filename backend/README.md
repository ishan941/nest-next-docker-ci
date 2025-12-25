# NestJS Backend API

Production-ready NestJS backend with TypeScript, Swagger documentation, and health checks.

## Features

- ✅ TypeScript for type safety
- ✅ Swagger/OpenAPI documentation
- ✅ Request validation with class-validator
- ✅ Health check endpoints (liveness and readiness probes)
- ✅ CORS configuration
- ✅ Global exception handling
- ✅ Jest testing setup
- ✅ ESLint and Prettier configuration
- ✅ Docker support

## Project Structure

```
src/
├── main.ts              # Application entry point
├── app.module.ts        # Root module
├── app.controller.ts    # Root controller
├── app.service.ts       # Root service
└── health/             # Health check module
    ├── health.module.ts
    └── health.controller.ts
```

## API Endpoints

### Health Checks
- `GET /health` - General health check
- `GET /health/live` - Liveness probe (for Kubernetes)
- `GET /health/ready` - Readiness probe (for Kubernetes)

### Application
- `GET /api` - Welcome message
- `GET /api/status` - Application status and metrics

## Running the Application

### Development
```bash
npm install
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

### Testing
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=4000
API_PREFIX=api
CORS_ORIGIN=*
```

## API Documentation

Once the application is running, access Swagger UI at:
```
http://localhost:4000/api
```

## Docker

### Build
```bash
docker build -t backend:latest .
```

### Run
```bash
docker run -p 4000:4000 backend:latest
```

## Linting and Formatting

```bash
# Lint
npm run lint

# Format
npm run format
```

## Production Considerations

1. **Security**: Use Helmet middleware for security headers
2. **Rate Limiting**: Implement rate limiting for API endpoints
3. **Logging**: Use structured logging (e.g., Winston, Pino)
4. **Database**: Add database module (TypeORM, Prisma)
5. **Authentication**: Implement JWT authentication
6. **Caching**: Add Redis for caching
7. **Monitoring**: Integrate APM tools (New Relic, DataDog)
