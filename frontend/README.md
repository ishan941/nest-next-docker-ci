# Next.js Frontend

Modern Next.js 14 application with TypeScript and Tailwind CSS.

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ API integration with backend
- ✅ Responsive design
- ✅ Client and server components
- ✅ ESLint and Prettier configuration
- ✅ Docker support

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
└── components/          # React components
    ├── StatusCard.tsx
    └── ApiDemo.tsx
```

## Running the Application

### Development
```bash
npm install
npm run dev
```

Visit http://localhost:3000

### Production
```bash
npm run build
npm run start
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Features Explained

### Status Dashboard
- Real-time health checks from backend
- Application metrics display
- Error handling and loading states

### API Testing Tool
- Interactive endpoint testing
- Response visualization
- Error handling

### Responsive Design
- Mobile-first approach
- Tailwind CSS utilities
- Dark theme

## Docker

### Build
```bash
docker build -t frontend:latest .
```

### Run
```bash
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=http://backend:4000 frontend:latest
```

## Linting and Formatting

```bash
# Lint
npm run lint

# Format
npm run format
```

## Production Optimizations

1. **Standalone Output**: Minimal production build
2. **Image Optimization**: Next.js automatic image optimization
3. **Code Splitting**: Automatic by Next.js
4. **Compression**: Enabled by default
5. **Caching**: Static assets cached automatically
