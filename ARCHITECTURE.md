# Architecture & Workflow Diagrams

Visual representations of the project architecture, workflows, and processes.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User / Client                            │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTPS
                             │
                ┌────────────┴────────────┐
                │                         │
                │                         │
┌───────────────▼──────────┐  ┌──────────▼───────────────┐
│   Next.js Frontend       │  │   NestJS Backend         │
│   (Port 3000)           │  │   (Port 4000)            │
│                          │  │                          │
│  • React Components      │  │  • REST API              │
│  • Tailwind CSS         │  │  • TypeScript            │
│  • Server/Client        │  │  • Swagger Docs          │
│  • API Integration      │  │  • Health Checks         │
└───────────────┬──────────┘  └──────────┬───────────────┘
                │                         │
                │  HTTP API Calls         │
                └────────────┬────────────┘
                             │
                             │
              ┌──────────────▼──────────────┐
              │   Docker Network            │
              │   (app-network)             │
              └─────────────────────────────┘
```

## Docker Container Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Docker Host                                   │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                  Docker Compose                            │ │
│  │                                                            │ │
│  │  ┌──────────────────────┐   ┌──────────────────────┐    │ │
│  │  │  Frontend Container  │   │  Backend Container   │    │ │
│  │  │                      │   │                      │    │ │
│  │  │  • Node.js 20       │   │  • Node.js 20        │    │ │
│  │  │  • Next.js App      │   │  • NestJS App        │    │ │
│  │  │  • Port: 3000       │   │  • Port: 4000        │    │ │
│  │  │  • Health Check     │   │  • Health Check      │    │ │
│  │  │  • Non-root User    │   │  • Non-root User     │    │ │
│  │  └──────────┬───────────┘   └──────────┬───────────┘    │ │
│  │             │                           │                │ │
│  │             └───────────┬───────────────┘                │ │
│  │                         │                                │ │
│  │              ┌──────────▼──────────┐                    │ │
│  │              │   Bridge Network    │                    │ │
│  │              │   (app-network)     │                    │ │
│  │              └─────────────────────┘                    │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

## Multi-Stage Docker Build

```
┌─────────────────────────────────────────────────────────────────┐
│                    Production Dockerfile                         │
│                                                                  │
│  Stage 1: Builder                                               │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  • Base: node:20-alpine                                 │    │
│  │  • Copy package files                                   │    │
│  │  • Install ALL dependencies                             │    │
│  │  • Copy source code                                     │    │
│  │  • Build application (npm run build)                    │    │
│  │  • Result: /app/dist directory                          │    │
│  └────────────────────────────────────────────────────────┘    │
│                          │                                      │
│                          │ COPY dist & node_modules             │
│                          ▼                                      │
│  Stage 2: Production                                            │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  • Base: node:20-alpine                                 │    │
│  │  • Create non-root user                                 │    │
│  │  • Install ONLY production dependencies                 │    │
│  │  • Copy built files from builder                        │    │
│  │  • Configure health check                               │    │
│  │  • Set user to non-root                                 │    │
│  │  • Define startup command                               │    │
│  │  • Result: Minimal production image                     │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
│  Benefits:                                                      │
│  • Smaller image size (no dev dependencies)                    │
│  • Faster deployment                                           │
│  • Better security (no build tools)                            │
│  • Clean production environment                                │
└──────────────────────────────────────────────────────────────────┘
```

## CI/CD Pipeline Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                  GitHub Actions CI/CD Pipeline                   │
└─────────────────────────────────────────────────────────────────┘

Trigger: Push to main/develop or Pull Request
                          │
                          ▼
        ┌─────────────────┴─────────────────┐
        │                                   │
        ▼                                   ▼
┌───────────────────┐           ┌───────────────────┐
│  Backend CI       │           │  Frontend CI      │
└───────────────────┘           └───────────────────┘
        │                                   │
        ├─ Checkout Code                   ├─ Checkout Code
        ├─ Setup Node.js                   ├─ Setup Node.js
        ├─ Install Dependencies            ├─ Install Dependencies
        ├─ Run ESLint                      ├─ Run ESLint
        ├─ Run Tests                       ├─ TypeScript Check
        ├─ Test Coverage                   ├─ Build Application
        │                                   │
        ▼                                   ▼
┌───────────────────┐           ┌───────────────────┐
│  Build Docker     │           │  Build Docker     │
└───────────────────┘           └───────────────────┘
        │                                   │
        ├─ Setup Buildx                    ├─ Setup Buildx
        ├─ Login to Registry               ├─ Login to Registry
        ├─ Build Image                     ├─ Build Image
        ├─ Tag Image                       ├─ Tag Image
        ├─ Push to Registry                ├─ Push to Registry
        │                                   │
        ▼                                   ▼
┌───────────────────┐           ┌───────────────────┐
│  Security Scan    │           │  Security Scan    │
└───────────────────┘           └───────────────────┘
        │                                   │
        ├─ Trivy Scan                      ├─ Trivy Scan
        ├─ Generate Report                 ├─ Generate Report
        └─ Upload to Security Tab          ├─ Upload to Security Tab
                                            └─ Lighthouse Test
                │                                   │
                └───────────────┬───────────────────┘
                                │
                                ▼
                        ┌───────────────┐
                        │  Deploy       │
                        │  (Optional)   │
                        └───────────────┘
```

## Development Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    Developer Workflow                            │
└─────────────────────────────────────────────────────────────────┘

1. Start Development Environment
   ┌─────────────────────────────────┐
   │  docker-compose up              │
   └─────────────────────────────────┘
                  │
                  ▼
2. Services Start with Hot Reload
   ┌─────────────┬─────────────┐
   │  Backend    │  Frontend   │
   │  Watches:   │  Watches:   │
   │  src/**/*.ts│  src/**/*   │
   └─────────────┴─────────────┘
                  │
                  ▼
3. Make Code Changes
   ┌─────────────────────────────────┐
   │  Edit files in IDE              │
   └─────────────────────────────────┘
                  │
                  ▼
4. Auto Rebuild & Reload
   ┌─────────────┬─────────────┐
   │  Backend    │  Frontend   │
   │  Rebuilds   │  Refreshes  │
   │  in ~2s     │  in ~1s     │
   └─────────────┴─────────────┘
                  │
                  ▼
5. Test in Browser
   ┌─────────────────────────────────┐
   │  http://localhost:3000          │
   │  http://localhost:4000/api      │
   └─────────────────────────────────┘
                  │
                  ▼
6. Run Tests
   ┌─────────────┬─────────────┐
   │  npm test   │  npm test   │
   │  (Backend)  │  (Frontend) │
   └─────────────┴─────────────┘
                  │
                  ▼
7. Commit & Push
   ┌─────────────────────────────────┐
   │  git add .                      │
   │  git commit -m "feat: ..."     │
   │  git push origin feature/xyz    │
   └─────────────────────────────────┘
                  │
                  ▼
8. CI/CD Runs Automatically
   ┌─────────────────────────────────┐
   │  GitHub Actions Workflows       │
   │  • Tests                        │
   │  • Builds                       │
   │  • Security Scans              │
   └─────────────────────────────────┘
```

## Request Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    API Request Flow                              │
└─────────────────────────────────────────────────────────────────┘

User Browser
    │
    │ 1. Load Page
    ▼
┌──────────────────┐
│  Next.js         │
│  Frontend        │
│  (SSR/CSR)       │
└──────────────────┘
    │
    │ 2. Fetch Data
    │ GET /api/status
    ▼
┌──────────────────┐
│  API Gateway     │
│  (CORS, etc)     │
└──────────────────┘
    │
    │ 3. Route Request
    ▼
┌──────────────────┐
│  Controller      │
│  @Get('status')  │
└──────────────────┘
    │
    │ 4. Business Logic
    ▼
┌──────────────────┐
│  Service         │
│  getStatus()     │
└──────────────────┘
    │
    │ 5. Process Data
    ▼
┌──────────────────┐
│  Response        │
│  { status: ... } │
└──────────────────┘
    │
    │ 6. Return JSON
    ▼
Frontend Updates UI
```

## Deployment Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    Production Deployment                         │
└─────────────────────────────────────────────────────────────────┘

Local Development
    │
    │ 1. Code Complete
    ▼
Git Push to GitHub
    │
    │ 2. Trigger CI/CD
    ▼
GitHub Actions
    │
    ├─ Run Tests
    ├─ Build Docker Images
    ├─ Push to Registry
    └─ Security Scan
    │
    │ 3. Deploy
    ▼
Cloud Platform
    │
    ├─ AWS ECS
    ├─ Google Cloud Run
    ├─ Azure ACI
    ├─ DigitalOcean
    └─ VPS
    │
    │ 4. Health Checks
    ▼
Load Balancer
    │
    │ 5. Route Traffic
    ▼
Production Containers
    │
    ├─ Frontend (Replicas: 2+)
    └─ Backend (Replicas: 2+)
    │
    │ 6. Serve Users
    ▼
End Users
```

## File Structure Hierarchy

```
devops_prac/
│
├── 📄 Core Documentation
│   ├── README.md              ⭐ Main entry point
│   ├── QUICKSTART.md          🚀 5-minute setup
│   ├── PROJECT_SUMMARY.md     📊 Complete overview
│   ├── SETUP_VERIFICATION.md  ✅ Validation checklist
│   ├── CONTRIBUTING.md        🤝 Contribution guide
│   └── LICENSE                📜 MIT License
│
├── 🐳 Docker Configuration
│   ├── docker-compose.yml     🔧 Development
│   └── docker-compose.prod.yml 🏭 Production
│
├── 📚 Documentation
│   └── docs/
│       ├── DOCKER.md          🐳 Docker deep dive
│       ├── DEPLOYMENT.md      🚀 Deploy guide
│       ├── ENVIRONMENT.md     ⚙️  Config guide
│       └── GITHUB_ACTIONS.md  🔄 CI/CD guide
│
├── 🔧 Backend Service
│   └── backend/
│       ├── src/               💻 Source code
│       │   ├── main.ts
│       │   ├── app.*
│       │   └── health/
│       ├── test/              🧪 Tests
│       ├── Dockerfile*        🐳 Images
│       └── package.json       📦 Dependencies
│
├── 🎨 Frontend Service
│   └── frontend/
│       ├── src/               💻 Source code
│       │   ├── app/
│       │   └── components/
│       ├── Dockerfile*        🐳 Images
│       └── package.json       📦 Dependencies
│
└── 🔄 CI/CD Workflows
    └── .github/workflows/
        ├── backend-ci.yml     🔧 Backend pipeline
        ├── frontend-ci.yml    🎨 Frontend pipeline
        └── docker-compose-ci.yml 🧪 Integration tests
```

## Health Check Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    Health Check System                           │
└─────────────────────────────────────────────────────────────────┘

Orchestration Platform (K8s, ECS, etc)
              │
              │ Every 30s
              ▼
┌──────────────────────────────┐
│  HTTP GET /health            │
└──────────────────────────────┘
              │
              ▼
┌──────────────────────────────┐
│  Health Controller           │
│  @Get('health')              │
└──────────────────────────────┘
              │
              ▼
┌──────────────────────────────┐
│  Check Status:               │
│  • Service Running? ✅       │
│  • Dependencies OK? ✅       │
│  • Memory OK? ✅            │
└──────────────────────────────┘
              │
              ▼
        Response Code
        /           \
    200 OK       5xx Error
       │              │
       ▼              ▼
  ✅ Healthy    ❌ Unhealthy
  Keep Running   Restart Container
```

## Development vs Production

```
┌────────────────────┬────────────────────┐
│   Development      │    Production      │
├────────────────────┼────────────────────┤
│ Hot Reload ✅      │ Optimized Build ✅ │
│ Source Maps ✅     │ Minified Code ✅   │
│ Dev Dependencies ✅│ Prod Only ✅       │
│ Verbose Logging ✅ │ Structured Logs ✅ │
│ CORS: * ✅         │ Specific Origin ✅ │
│ No Auth ✅         │ Auth Required ✅   │
│ Single Instance ✅ │ Load Balanced ✅   │
│ Local Network ✅   │ HTTPS/SSL ✅       │
└────────────────────┴────────────────────┘
```

---

These diagrams provide a visual understanding of:

- Overall system architecture
- Docker containerization
- CI/CD pipeline flow
- Development workflow
- Request/response flow
- Deployment process
- File organization

For more details, see the respective documentation files.
