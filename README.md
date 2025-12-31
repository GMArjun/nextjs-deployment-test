# Platform Admin GXS Capital

A monorepo containing the frontend application for GXS Capital platform administration.

## What's Inside

- **WCA UI Portal** (`apps/wca-ui-portal`) - Unified portal for admin dashboard and document upload interface
- **API Client** (`packages/api-client`) - Shared API client for backend communication
- **UI System** (`packages/ui-system`) - Shared components and design system

## Tech Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS
- Turbo (monorepo build system)

## Getting Started

```bash
# Install dependencies
npm install

# Start the application
npm run dev
```

## Available Commands

```bash
# Development
npm run dev              # Start wca-ui-portal (port 3000)

# Building
npm run build           # Build all packages

# Code Quality
npm run lint             # Run linting
npm run type-check       # TypeScript checking
npm run format           # Format code
npm run check-all        # Run all quality checks
npm run fix-all          # Fix linting and formatting
```

## Docker & CI/CD

### Docker Commands

```bash
# Build and start the application
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

### Jenkins CI/CD

Jenkins automatically reads the Jenkinsfile from your repository and runs the appropriate pipeline:

- **Jenkinsfile** - Non-production environments (DEV, QA, STAGE)
- **Jenkinsfile-prod** - Production environment

## Project Structure

```
platform-admin-gxs-capital/
├── apps/
│   └── wca-ui-portal/          # Unified admin and upload portal
├── packages/
│   ├── api-client/             # Shared API client
│   └── ui-system/              # Shared components
├── Jenkinsfile                 # CI/CD pipeline (non-prod)
├── Jenkinsfile-prod            # CI/CD pipeline (prod)
├── docker-compose.yml          # Docker orchestration
├── package.json                # Root configuration
└── turbo.json                  # Monorepo configuration
```

## Development

The application uses shared packages for consistent components and API communication:

- **UI System** (`@gxs-capital/ui-system`) - Shared components and design system (see `packages/ui-system/USAGE.md`)
- **API Client** (`@gxs-capital/api-client`) - Shared API client for backend communication (see `packages/api-client/USAGE.md`)

### Adding Components

1. Create components in `packages/ui-system/src/`
2. Export from `packages/ui-system/src/index.ts`
3. Build the package: `npm run build --filter=@gxs-capital/ui-system`
4. See `packages/ui-system/USAGE.md` for detailed guide

### Adding API Modules

1. Create API modules in `packages/api-client/src/api/`
2. Export from `packages/api-client/src/index.ts`
3. Build the package: `npm run build --filter=@gxs-capital/api-client`
4. See `packages/api-client/USAGE.md` for detailed guide

### Adding Pages

1. Create pages in `apps/wca-ui-portal/src/app/` directory following Next.js App Router conventions
2. Use shared components from `@gxs-capital/ui-system`
3. Use shared API client from `@gxs-capital/api-client`

## Access Points

- **WCA UI Portal**: http://localhost:3000
