# Getting Started for Beginners

A step-by-step guide for those new to Docker, NestJS, or Next.js.

## What You'll Learn

By following this guide, you'll understand:

- How to run a full-stack application
- What Docker is and why we use it
- How the frontend and backend communicate
- How to make changes and see them live
- How to deploy to production

## Before You Start

### What is this project?

This is a **full-stack web application** that includes:

- **Backend**: An API server that handles data and business logic (NestJS)
- **Frontend**: A web interface that users interact with (Next.js)
- **Docker**: Technology that packages everything into containers
- **CI/CD**: Automated testing and deployment (GitHub Actions)

### Why use Docker?

Docker solves the "it works on my machine" problem by:

- Packaging your app with all dependencies
- Ensuring it runs the same everywhere
- Making deployment simple
- Isolating services from each other

## Step-by-Step Setup

### Step 1: Install Required Software

#### Install Docker Desktop

1. Visit [Docker Desktop](https://www.docker.com/products/docker-desktop)
2. Download for your operating system
3. Install and launch Docker Desktop
4. Wait for Docker to start (whale icon in system tray)

**Verify installation:**

```bash
docker --version
```

You should see: `Docker version 24.x.x` or higher

#### Install Git (if not already installed)

**macOS:**

```bash
# Using Homebrew
brew install git

# Or download from: https://git-scm.com/
```

**Windows:**
Download from: https://git-scm.com/download/win

**Linux:**

```bash
sudo apt-get install git
```

**Verify installation:**

```bash
git --version
```

### Step 2: Get the Code

Open a terminal and run:

```bash
# Navigate to where you want the project
cd ~/Documents  # or any folder you prefer

# Clone the repository (replace with your repo URL)
git clone <repository-url>

# Enter the project directory
cd devops_prac

# See what's inside
ls
```

You should see folders like `backend`, `frontend`, `docs`, etc.

### Step 3: Start the Application

This is the magic moment! Run one command:

```bash
docker-compose up
```

**What's happening?**

1. Docker reads `docker-compose.yml`
2. Downloads Node.js images (first time only - takes 2-5 minutes)
3. Builds your backend and frontend
4. Starts both services
5. Sets up networking between them

**Wait for these messages:**

```
backend  | 🚀 Application is running on: http://localhost:4000
frontend | Ready in 2.3s
```

### Step 4: See It Working!

Open your web browser and visit:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api

You should see:

- A beautiful dashboard with status cards
- "Backend Health" showing green "ok" status
- An API testing tool

**Try it:**

1. Click "Health Check" button
2. See the response from backend
3. Try other buttons!

### Step 5: Explore the API Documentation

Visit: http://localhost:4000/api

This is Swagger UI - interactive API documentation where you can:

- See all available endpoints
- Try API calls directly in browser
- See request/response formats

**Try it:**

1. Find "GET /api/status"
2. Click "Try it out"
3. Click "Execute"
4. See the response!

### Step 6: View Logs

Logs show what's happening inside your containers.

**See all logs:**

```bash
docker-compose logs -f
```

Press `Ctrl+C` to stop viewing logs.

**See only backend logs:**

```bash
docker-compose logs -f backend
```

**See only frontend logs:**

```bash
docker-compose logs -f frontend
```

### Step 7: Stop the Application

When you're done:

```bash
# Stop services (keeps data)
docker-compose down

# Stop and remove all data
docker-compose down -v
```

## Making Changes

### Editing Backend Code

1. **Open the file** `backend/src/app.service.ts`

2. **Find this code:**

   ```typescript
   getHello(): object {
     return {
       message: 'Welcome to NestJS API',
   ```

3. **Change the message:**

   ```typescript
   message: 'Hello from my awesome API!',
   ```

4. **Save the file**

5. **Wait 2-3 seconds** - backend rebuilds automatically

6. **Test it:**

   ```bash
   curl http://localhost:4000/api
   ```

   You should see your new message!

### Editing Frontend Code

1. **Open the file** `frontend/src/app/page.tsx`

2. **Find this line:**

   ```typescript
   <h1 className="text-5xl font-bold text-white mb-4">
     🚀 Full-Stack Application
   </h1>
   ```

3. **Change the text:**

   ```typescript
   🎉 My Awesome Project
   ```

4. **Save the file**

5. **Check your browser** - it updates automatically!

This is called "Hot Reload" - super useful for development!

## Understanding the Structure

### What's in each folder?

```
devops_prac/
├── backend/           # API server code
│   ├── src/          # Source code
│   └── test/         # Tests
│
├── frontend/          # Web interface code
│   ├── src/          # Source code
│   └── public/       # Static files
│
├── docs/             # Documentation
├── .github/          # CI/CD workflows
└── docker-compose.yml # Docker setup
```

### Key Files

| File                            | What it does                       |
| ------------------------------- | ---------------------------------- |
| `docker-compose.yml`            | Tells Docker how to run everything |
| `backend/src/main.ts`           | Backend entry point                |
| `backend/src/app.controller.ts` | API endpoints                      |
| `frontend/src/app/page.tsx`     | Home page                          |
| `frontend/src/components/`      | Reusable UI components             |

## Common Tasks

### View Running Containers

```bash
docker-compose ps
```

Shows status of your services.

### Restart a Service

```bash
# Restart backend only
docker-compose restart backend

# Restart both
docker-compose restart
```

### Rebuild After Installing Packages

If you add dependencies to `package.json`:

```bash
docker-compose up --build
```

This rebuilds the containers with new packages.

### Access Container Shell

To run commands inside a container:

```bash
# Backend
docker-compose exec backend sh

# Frontend
docker-compose exec frontend sh

# Exit shell
exit
```

### Run Tests

**Backend tests:**

```bash
docker-compose exec backend npm test
```

**Frontend linting:**

```bash
docker-compose exec frontend npm run lint
```

## Troubleshooting

### Port Already in Use

**Problem:** `Port 3000 is already in use`

**Solution:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in docker-compose.yml
ports:
  - "3001:3000"  # Use 3001 instead
```

### Cannot Connect to Backend

**Problem:** Frontend can't reach backend

**Solution:**

1. Check backend is running:
   ```bash
   curl http://localhost:4000/health
   ```
2. Check logs:
   ```bash
   docker-compose logs backend
   ```
3. Restart services:
   ```bash
   docker-compose restart
   ```

### Docker Out of Space

**Problem:** `No space left on device`

**Solution:**

```bash
# Clean up Docker
docker system prune -a

# Remove volumes
docker volume prune
```

### Changes Not Showing

**Problem:** Code changes don't appear

**Solution:**

```bash
# Rebuild containers
docker-compose up --build

# Hard restart
docker-compose down
docker-compose up
```

## Next Steps

### Learn More About:

1. **Docker**

   - Read: [docs/DOCKER.md](docs/DOCKER.md)
   - Official: [Docker Documentation](https://docs.docker.com/)

2. **NestJS (Backend)**

   - Read: [backend/README.md](backend/README.md)
   - Official: [NestJS Documentation](https://docs.nestjs.com/)

3. **Next.js (Frontend)**

   - Read: [frontend/README.md](frontend/README.md)
   - Official: [Next.js Documentation](https://nextjs.org/docs)

4. **Deployment**
   - Read: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

### Experiment!

Try these challenges:

1. **Add a new API endpoint**

   - Edit `backend/src/app.controller.ts`
   - Add a route that returns your name
   - Test it in Swagger

2. **Create a new frontend component**

   - Make a new file in `frontend/src/components/`
   - Display some data
   - Use it in the home page

3. **Customize the styling**

   - Edit `frontend/src/app/globals.css`
   - Change colors and fonts
   - Make it yours!

4. **Add a new page**
   - Create `frontend/src/app/about/page.tsx`
   - Add some content
   - Visit http://localhost:3000/about

## Getting Help

### Check Documentation

1. [QUICKSTART.md](QUICKSTART.md) - Fast setup
2. [README.md](README.md) - Complete overview
3. [SETUP_VERIFICATION.md](SETUP_VERIFICATION.md) - Checklist
4. [docs/](docs/) - Detailed guides

### Debugging Tips

1. **Always check logs first**

   ```bash
   docker-compose logs -f
   ```

2. **Verify services are running**

   ```bash
   docker-compose ps
   ```

3. **Test backend directly**

   ```bash
   curl http://localhost:4000/health
   ```

4. **Restart everything**
   ```bash
   docker-compose down
   docker-compose up
   ```

### Common Questions

**Q: Do I need to know Docker?**
A: No! This guide teaches you as you go.

**Q: Can I use this for my own project?**
A: Yes! Fork it and customize it.

**Q: How do I deploy to production?**
A: See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

**Q: Is this production-ready?**
A: Yes! With proper configuration and security.

**Q: Can I add a database?**
A: Yes! See backend documentation for examples.

## Glossary

**API**: Application Programming Interface - how frontend talks to backend

**Backend**: Server that handles data and business logic

**Container**: A packaged application with all dependencies

**Docker**: Tool for creating and running containers

**Docker Compose**: Tool for managing multiple containers

**Frontend**: User interface that runs in browser

**Hot Reload**: Automatic update when code changes

**Image**: Template for creating containers

**Port**: Number that identifies a service (3000, 4000)

**REST API**: Standard way for services to communicate

**Swagger**: Tool for API documentation

**Volume**: Storage for container data

## Success Checklist

- [ ] Installed Docker Desktop
- [ ] Cloned the repository
- [ ] Started services with `docker-compose up`
- [ ] Accessed frontend at localhost:3000
- [ ] Accessed backend at localhost:4000
- [ ] Viewed API docs at localhost:4000/api
- [ ] Made a code change
- [ ] Saw hot reload in action
- [ ] Checked logs
- [ ] Stopped services

## Congratulations! 🎉

You've successfully:

- Set up a professional full-stack application
- Learned Docker basics
- Made your first code changes
- Understood how services communicate

You're ready to build something amazing!

## What's Next?

1. **Customize**: Make it your own
2. **Learn**: Explore the codebase
3. **Build**: Add new features
4. **Deploy**: Put it online
5. **Share**: Show off your work

**Happy coding!** 🚀

---

Need more help? Check the full documentation or open an issue on GitHub.
