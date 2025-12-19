# AppGen AI

## Overview
An AI-powered application generator that helps users create web apps from natural language descriptions. Users describe their app idea, and the system generates a working HTML/CSS/JavaScript application.

## Tech Stack
- **Frontend**: React 18 with TypeScript, Vite, TailwindCSS
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **AI**: OpenAI via Replit AI Integrations (no API key needed)

## Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (Radix UI + shadcn)
    pages/        # Route pages
    hooks/        # Custom React hooks
    lib/          # Utilities
server/           # Express backend
  routes.ts       # API routes
  storage.ts      # Database operations
  db.ts           # Database connection
  replit_integrations/  # AI integration modules
shared/           # Shared types and schemas
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions
```

## Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Run production build
- `npm run db:push` - Push database schema changes

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `AI_INTEGRATIONS_OPENAI_API_KEY` - OpenAI API key (auto-configured)
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - OpenAI base URL (auto-configured)

## Recent Changes
- Initial setup for Replit environment
- Database provisioned and schema pushed
- OpenAI integration configured via Replit AI Integrations
