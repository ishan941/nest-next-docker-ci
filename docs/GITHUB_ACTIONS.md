# GitHub Actions CI/CD Guide

Complete guide for the automated CI/CD pipelines.

## Overview

This project includes three GitHub Actions workflows:

1. **Backend CI/CD** - Tests, builds, and deploys backend
2. **Frontend CI/CD** - Tests, builds, and deploys frontend
3. **Docker Compose CI** - Integration tests for full stack

## Workflows Architecture

```
Push to main/develop
        │
        ├─────────────────┬─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
   Backend CI        Frontend CI    Docker Compose CI
        │                 │                 │
        ├─ Lint           ├─ Lint           ├─ Build Both
        ├─ Test           ├─ Type Check     ├─ Start Services
        ├─ Build Docker   ├─ Build          ├─ Integration Test
        ├─ Push Image     ├─ Build Docker   └─ Cleanup
        └─ Security Scan  ├─ Push Image
                          ├─ Security Scan
                          └─ Lighthouse
```

## Setting Up CI/CD

### 1. Required GitHub Secrets

Go to: **Repository → Settings → Secrets and variables → Actions**

Add these secrets:

| Secret Name       | Description         | How to Get                                               |
| ----------------- | ------------------- | -------------------------------------------------------- |
| `DOCKER_USERNAME` | Docker Hub username | Your Docker Hub account                                  |
| `DOCKER_PASSWORD` | Docker Hub token    | [Create token](https://hub.docker.com/settings/security) |

### 2. Optional Secrets (for deployment)

| Secret Name             | Use Case       | Description        |
| ----------------------- | -------------- | ------------------ |
| `AWS_ACCESS_KEY_ID`     | AWS Deployment | AWS IAM access key |
| `AWS_SECRET_ACCESS_KEY` | AWS Deployment | AWS IAM secret key |
| `DEPLOY_HOST`           | VPS Deployment | Server hostname/IP |
| `DEPLOY_USER`           | VPS Deployment | SSH username       |
| `DEPLOY_KEY`            | VPS Deployment | SSH private key    |

### 3. Enable GitHub Actions

1. Go to **Repository → Actions**
2. Enable workflows if prompted
3. Workflows will run automatically on push/PR

## Workflow Details

### Backend CI/CD

**File**: `.github/workflows/backend-ci.yml`

**Triggers**:

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`
- Changes in `backend/` directory

**Jobs**:

1. **Test Job**

   - Runs on Node.js 18.x and 20.x
   - Installs dependencies
   - Runs ESLint
   - Runs unit tests with coverage
   - Runs E2E tests
   - Uploads coverage to Codecov

2. **Build Job** (only on push)

   - Builds Docker image
   - Pushes to Docker Hub
   - Tags: `latest`, `main-<sha>`, branch name

3. **Security Job** (only on push)
   - Scans Docker image with Trivy
   - Uploads results to GitHub Security tab

**Example Run**:

```bash
# Manually trigger workflow
gh workflow run backend-ci.yml

# View workflow runs
gh run list --workflow=backend-ci.yml

# View logs
gh run view <run-id> --log
```

### Frontend CI/CD

**File**: `.github/workflows/frontend-ci.yml`

**Triggers**:

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`
- Changes in `frontend/` directory

**Jobs**:

1. **Test Job**

   - Runs on Node.js 18.x and 20.x
   - Installs dependencies
   - Runs ESLint
   - Type checks with TypeScript
   - Builds application
   - Uploads build artifacts

2. **Build Job** (only on push)

   - Builds Docker image
   - Pushes to Docker Hub
   - Tags: `latest`, `main-<sha>`, branch name

3. **Security Job** (only on push)

   - Scans Docker image with Trivy
   - Uploads results to GitHub Security tab

4. **Lighthouse Job** (only on main)
   - Runs Lighthouse performance tests
   - Generates performance report

### Docker Compose CI

**File**: `.github/workflows/docker-compose-ci.yml`

**Triggers**:

- Push to any branch
- Pull requests

**Jobs**:

1. **Integration Test**
   - Builds both services with Docker Compose
   - Starts all services
   - Waits for services to be ready
   - Tests all endpoints
   - Shows logs on failure
   - Cleans up containers

## Workflow Customization

### Changing Trigger Branches

Edit the `on` section:

```yaml
on:
  push:
    branches: [main, develop, staging] # Add more branches
  pull_request:
    branches: [main, develop]
```

### Adding Environment Variables

Add to the `env` section:

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    env:
      NODE_ENV: production
      API_URL: ${{ secrets.API_URL }}
```

### Matrix Testing

Test on multiple versions:

```yaml
strategy:
  matrix:
    node-version: [18.x, 20.x, 21.x]
    os: [ubuntu-latest, windows-latest, macos-latest]
```

### Adding Deployment Step

Add to backend-ci.yml after build:

```yaml
deploy:
  name: Deploy to Production
  runs-on: ubuntu-latest
  needs: [build, security]
  if: github.ref == 'refs/heads/main'

  steps:
    - name: Deploy to AWS ECS
      uses: aws-actions/amazon-ecs-deploy-task-definition@v1
      with:
        task-definition: task-definition.json
        service: my-service
        cluster: my-cluster
```

## Monitoring Workflows

### GitHub UI

1. Go to **Actions** tab
2. View all workflow runs
3. Click on a run to see details
4. View job logs and artifacts

### GitHub CLI

```bash
# List recent runs
gh run list

# View specific run
gh run view <run-id>

# Watch a run
gh run watch <run-id>

# Download artifacts
gh run download <run-id>
```

### Notifications

Configure notifications:

1. **Profile → Settings → Notifications**
2. Enable **Actions** notifications
3. Choose: All activity, Only failures, or Custom

## Debugging Workflows

### View Logs

```bash
# View all logs
gh run view <run-id> --log

# View specific job logs
gh run view <run-id> --job=<job-id> --log
```

### Enable Debug Logging

Add secrets to repository:

- `ACTIONS_RUNNER_DEBUG` = `true`
- `ACTIONS_STEP_DEBUG` = `true`

### Test Locally with Act

```bash
# Install act
brew install act

# Run workflow locally
act -j test

# Run with secrets
act -j test --secret-file .secrets
```

## Best Practices

### 1. Use Caching

Cache dependencies to speed up builds:

```yaml
- name: Cache dependencies
  uses: actions/cache@v3
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
```

### 2. Fail Fast

Stop on first failure:

```yaml
strategy:
  fail-fast: true
  matrix:
    node-version: [18.x, 20.x]
```

### 3. Use Concurrency

Prevent concurrent runs:

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

### 4. Separate Concerns

- Keep test and deploy in separate jobs
- Use job dependencies (`needs`)
- Run independent jobs in parallel

### 5. Secure Secrets

- Never log secrets
- Use environment secrets for sensitive data
- Limit secret access to specific branches

## Troubleshooting

### Build Fails

1. Check logs in Actions tab
2. Test locally first
3. Verify all secrets are set
4. Check branch protection rules

### Tests Timeout

Increase timeout:

```yaml
jobs:
  test:
    timeout-minutes: 30 # Default is 360
```

### Docker Build Fails

1. Test Docker build locally
2. Check Dockerfile syntax
3. Verify build context
4. Check for network issues

### Deployment Fails

1. Verify deployment credentials
2. Check target environment status
3. Review deployment logs
4. Test deployment process manually

## Security Considerations

### 1. Trivy Scanning

Automatically scans for:

- CVEs (Common Vulnerabilities and Exposures)
- Misconfigurations
- Secrets in images
- License issues

View results in:
**Security → Code scanning alerts**

### 2. Dependabot

Enable Dependabot:

1. **Settings → Security & analysis**
2. Enable **Dependabot alerts**
3. Enable **Dependabot security updates**

### 3. Branch Protection

Configure in **Settings → Branches**:

- Require status checks to pass
- Require pull request reviews
- Require signed commits
- Include administrators

## Performance Optimization

### 1. Build Cache

Use Docker layer caching:

```yaml
- name: Build and push
  uses: docker/build-push-action@v5
  with:
    cache-from: type=registry,ref=user/app:buildcache
    cache-to: type=registry,ref=user/app:buildcache,mode=max
```

### 2. Parallel Jobs

Run independent jobs concurrently:

```yaml
jobs:
  test-backend:
    runs-on: ubuntu-latest

  test-frontend:
    runs-on: ubuntu-latest

  lint:
    runs-on: ubuntu-latest
```

### 3. Skip Unnecessary Runs

Use path filters:

```yaml
on:
  push:
    paths:
      - "backend/**"
      - ".github/workflows/backend-ci.yml"
```

## Cost Management

GitHub Actions pricing:

- **Free tier**: 2,000 minutes/month for private repos
- **Public repos**: Unlimited
- **Additional**: $0.008/minute for Linux runners

Tips to reduce costs:

1. Use path filters to skip unnecessary runs
2. Cancel in-progress runs for abandoned PRs
3. Use caching to reduce build time
4. Self-host runners for high usage

## Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Workflow Syntax](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)
- [Docker Build Action](https://github.com/docker/build-push-action)
- [Trivy Action](https://github.com/aquasecurity/trivy-action)

## Next Steps

1. Set up Docker Hub account and secrets
2. Push code to GitHub
3. Verify workflows run successfully
4. Set up branch protection rules
5. Configure deployment steps
6. Enable security scanning
7. Monitor workflow performance
