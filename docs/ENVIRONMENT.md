# Environment Configuration Guide

This document explains all environment variables used in the project.

## Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Application
NODE_ENV=development              # Environment: development, production, test
PORT=4000                         # Server port
API_PREFIX=api                    # API route prefix (e.g., /api/*)

# CORS
CORS_ORIGIN=*                     # Allowed origins (* for all, or specific URLs)

# Database (PostgreSQL example)
# DATABASE_HOST=localhost
# DATABASE_PORT=5432
# DATABASE_USER=postgres
# DATABASE_PASSWORD=secretpassword
# DATABASE_NAME=myapp_db
# DATABASE_SSL=false

# JWT Authentication (if implemented)
# JWT_SECRET=your-super-secret-key-change-in-production
# JWT_EXPIRES_IN=1d

# Redis Cache (if implemented)
# REDIS_HOST=localhost
# REDIS_PORT=6379
# REDIS_PASSWORD=
# REDIS_TTL=3600

# External APIs
# EXTERNAL_API_KEY=your-api-key
# EXTERNAL_API_URL=https://api.example.com

# Logging
# LOG_LEVEL=info                  # Logging level: error, warn, info, debug
# LOG_FILE=logs/app.log           # Log file path

# Rate Limiting
# RATE_LIMIT_TTL=60               # Time window in seconds
# RATE_LIMIT_MAX=100              # Max requests per window

# Email (if implemented)
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASSWORD=your-password
# EMAIL_FROM=noreply@yourapp.com
```

## Frontend Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Application Settings
NEXT_PUBLIC_APP_NAME=My Full-Stack App
NEXT_PUBLIC_APP_VERSION=1.0.0

# Feature Flags
# NEXT_PUBLIC_ENABLE_ANALYTICS=true
# NEXT_PUBLIC_ENABLE_PWA=false

# Analytics (if implemented)
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
# NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/xxx

# Third-party Services
# NEXT_PUBLIC_STRIPE_KEY=pk_test_xxx
# NEXT_PUBLIC_MAPBOX_TOKEN=pk.xxx
```

## Docker Compose Environment Variables

Create a `.env` file in the root directory for Docker Compose:

```env
# Application
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com

# Frontend
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Docker Registry (for deployment)
DOCKER_USERNAME=yourusername
DOCKER_PASSWORD=yourpassword

# Database (if using)
# POSTGRES_USER=postgres
# POSTGRES_PASSWORD=secretpassword
# POSTGRES_DB=myapp_db
```

## GitHub Secrets

Configure these secrets in your GitHub repository:
Settings → Secrets and variables → Actions → New repository secret

### Required Secrets

| Secret Name       | Description                  | Example        |
| ----------------- | ---------------------------- | -------------- |
| `DOCKER_USERNAME` | Docker Hub username          | `myusername`   |
| `DOCKER_PASSWORD` | Docker Hub password or token | `dckr_pat_xxx` |

### Optional Secrets (for deployment)

| Secret Name             | Description                    |
| ----------------------- | ------------------------------ |
| `AWS_ACCESS_KEY_ID`     | AWS access key for deployment  |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key                 |
| `DEPLOY_HOST`           | Server hostname for deployment |
| `DEPLOY_USER`           | SSH user for deployment        |
| `DEPLOY_KEY`            | SSH private key for deployment |

## Environment-Specific Configuration

### Development

- Use `.env.example` files as templates
- Never commit actual `.env` files to Git
- Use `localhost` for inter-service communication

### Production

- Use environment variables or secrets management
- Never use `*` for CORS_ORIGIN
- Enable SSL/TLS for all connections
- Use strong, randomly generated secrets
- Consider using services like:
  - AWS Secrets Manager
  - HashiCorp Vault
  - Azure Key Vault
  - Google Secret Manager

## Loading Environment Variables

### Backend (NestJS)

Environment variables are loaded automatically via `process.env`:

```typescript
const port = process.env.PORT || 4000;
```

For better organization, use `@nestjs/config`:

```bash
npm install @nestjs/config
```

### Frontend (Next.js)

- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Other variables are only available server-side
- Variables are embedded at build time

## Validation

### Backend Validation Example

```typescript
// src/config/env.validation.ts
import { plainToClass } from "class-transformer";
import { IsString, IsNumber, validateSync } from "class-validator";

class EnvironmentVariables {
  @IsNumber()
  PORT: number;

  @IsString()
  NODE_ENV: string;

  @IsString()
  DATABASE_URL: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validatedConfig;
}
```

## Security Best Practices

1. **Never commit secrets to Git**

   - Add `.env` to `.gitignore`
   - Use `.env.example` for templates

2. **Rotate secrets regularly**

   - Change production secrets periodically
   - Rotate immediately if compromised

3. **Use different secrets per environment**

   - Development, staging, and production should have different secrets

4. **Limit secret access**

   - Use role-based access control
   - Only give access to necessary team members

5. **Monitor secret usage**
   - Log secret access (not the secret itself)
   - Alert on suspicious activity

## Troubleshooting

### Variables Not Loading

- Ensure `.env` file is in the correct directory
- Restart the application after changing variables
- Check file permissions
- Verify variable names (case-sensitive)

### Build-Time vs Runtime

- Next.js: Most variables are embedded at build time
- Rebuild when changing public variables
- Server variables can be changed without rebuild

### Docker Issues

- Use `docker-compose config` to verify variable substitution
- Pass variables via `environment:` or `env_file:` in docker-compose.yml
- For build-time variables, use `ARG` in Dockerfile
