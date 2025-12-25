# Contributing to Full-Stack Application

Thank you for considering contributing to this project! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Submitting Changes](#submitting-changes)
- [Reporting Bugs](#reporting-bugs)
- [Feature Requests](#feature-requests)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all. Please be respectful and constructive in your interactions.

### Expected Behavior

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Gracefully accept constructive criticism
- Focus on what is best for the community

## Getting Started

### Prerequisites

- Node.js 20 LTS
- Docker Desktop
- Git
- Code editor (VS Code recommended)

### Setup Development Environment

1. **Fork the repository**

   ```bash
   # Click 'Fork' on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/your-repo.git
   cd your-repo
   ```

2. **Add upstream remote**

   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/your-repo.git
   ```

3. **Install dependencies**

   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

4. **Start development environment**
   ```bash
   # From project root
   docker-compose up
   ```

## Development Workflow

### Branch Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Critical production fixes

### Creating a Feature Branch

```bash
# Update your local repository
git checkout develop
git pull upstream develop

# Create feature branch
git checkout -b feature/your-feature-name

# Make your changes...

# Commit changes
git add .
git commit -m "feat: add amazing feature"

# Push to your fork
git push origin feature/your-feature-name
```

### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**

```bash
feat(backend): add user authentication endpoint
fix(frontend): resolve responsive layout issue on mobile
docs: update deployment guide with AWS instructions
test(backend): add unit tests for user service
```

## Coding Standards

### TypeScript

- Use TypeScript strict mode
- Prefer interfaces over types
- Use explicit return types for functions
- Avoid `any` type unless absolutely necessary

```typescript
// Good
interface User {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): Promise<User> {
  // implementation
}

// Avoid
function getUser(id: any): any {
  // implementation
}
```

### Backend (NestJS)

- Follow NestJS conventions and best practices
- Use dependency injection
- Create DTOs for request/response validation
- Write unit tests for services
- Write e2e tests for controllers

```typescript
// Example: User Service
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  async findOne(id: string): Promise<User> {
    return this.userRepository.findOne({ where: { id } });
  }
}
```

### Frontend (Next.js)

- Use functional components with hooks
- Implement proper error boundaries
- Use semantic HTML
- Follow accessibility best practices (WCAG 2.1)
- Optimize images with Next.js Image component

```typescript
// Example: User Profile Component
interface UserProfileProps {
  userId: string;
}

export default function UserProfile({ userId }: UserProfileProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId);
  }, [userId]);

  // implementation
}
```

### Code Style

#### Backend

```bash
# Run linter
cd backend
npm run lint

# Fix linting issues
npm run lint -- --fix

# Format code
npm run format
```

#### Frontend

```bash
# Run linter
cd frontend
npm run lint

# Fix linting issues
npm run lint -- --fix

# Format code
npm run format
```

### Testing Requirements

All new features must include tests:

**Backend:**

- Unit tests for services (coverage > 80%)
- E2E tests for API endpoints
- Integration tests for database operations

**Frontend:**

- Component unit tests
- Integration tests for pages
- E2E tests for critical user flows

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## Submitting Changes

### Pull Request Process

1. **Ensure your code passes all checks**

   ```bash
   # Lint
   npm run lint

   # Tests
   npm run test
   npm run test:e2e

   # Build
   npm run build
   ```

2. **Update documentation**

   - Update README.md if needed
   - Add/update comments in code
   - Update API documentation

3. **Create Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select base: `develop`, compare: `your-feature-branch`
   - Fill out the PR template

### Pull Request Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Unit tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests pass
```

### Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be credited

### After Your PR is Merged

```bash
# Update your local repository
git checkout develop
git pull upstream develop

# Delete feature branch
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

## Reporting Bugs

### Before Submitting

1. Check existing issues
2. Verify it's reproducible
3. Collect relevant information

### Bug Report Template

```markdown
**Describe the bug**
Clear and concise description

**To Reproduce**
Steps to reproduce:

1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen

**Screenshots**
If applicable

**Environment:**

- OS: [e.g., macOS 12.0]
- Browser: [e.g., Chrome 96]
- Node version: [e.g., 20.0.0]
- Docker version: [e.g., 24.0.0]

**Additional context**
Any other relevant information
```

## Feature Requests

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
Clear description of the problem

**Describe the solution you'd like**
Clear description of desired behavior

**Describe alternatives you've considered**
Alternative solutions or features

**Additional context**
Mockups, examples, etc.
```

## Development Tips

### Backend Development

```bash
# Watch mode for development
npm run start:dev

# Debug mode
npm run start:debug

# Access Swagger docs
open http://localhost:4000/api
```

### Frontend Development

```bash
# Development server
npm run dev

# Type check
npx tsc --noEmit

# Analyze bundle
npm run build
```

### Docker Development

```bash
# Rebuild after dependency changes
docker-compose up --build

# View logs
docker-compose logs -f backend

# Access container shell
docker-compose exec backend sh
```

## Questions?

- Check existing documentation
- Search closed issues
- Open a discussion on GitHub
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be:

- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in project documentation

Thank you for contributing! 🎉
