# Technical Documentation

## Architecture Overview

This is a T3 Stack project built with:
- **Next.js 15** with App Router
- **NextAuth.js v5** for authentication
- **Prisma** for database ORM
- **TailwindCSS v4** for styling
- **TypeScript** for type safety

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/                # API routes
│   │   ├── auth/           # NextAuth endpoints
│   │   └── platforms/      # Platform-specific APIs
│   │       ├── binance/    # Binance integration
│   │       ├── trading212/ # Trading212 integration
│   │       └── connections/# Platform connections
│   ├── auth/               # Auth pages (login, register)
│   ├── dashboard/          # Main dashboard
│   ├── connect/            # Platform connection pages
│   └── ...                 # Other pages
├── components/
│   ├── Dashboard/          # Dashboard components
│   ├── ui/                 # shadcn/ui components
│   └── ...                 # Other components
├── hooks/
│   ├── useFetchPlatformData.tsx    # Portfolio data fetching
│   └── useCalculatePortfolioMetrics.tsx # Portfolio calculations
├── lib/
│   ├── constants/          # App constants and enums
│   ├── contexts/           # React contexts
│   ├── services/           # Platform service classes
│   └── utils/              # Utility functions
└── server/
    ├── auth/               # Auth configuration
    └── db.ts               # Prisma client
```

## Key Concepts

### Platform Services

Platform services (`Trading212Service`, `BinanceService`) handle API communication:

```typescript
const service = new Trading212Service(apiKey);
const portfolio = await service.getPortfolio();
const accountInfo = await service.getAccountInfo();
```

### API Utilities

Shared utilities in `lib/utils/apiUtils.ts`:
- `fetchWithRetry`: Handles rate limiting with exponential backoff
- `getAuthenticatedSession`: Session validation
- `getPlatformConnection`: Retrieve user's platform connections
- Rate limiting helpers

### Custom Hooks

- **useFetchPortfolioData**: Fetches and refreshes portfolio data with cleanup
- **useBinancePortfolioMetrics**: Calculate portfolio metrics for Binance
- **useGenericPortfolioMetrics**: Generic portfolio calculations

## Database Schema

Key models:
- **User**: User accounts with auth providers
- **Account**: OAuth provider accounts
- **Session**: User sessions
- **PlatformConnection**: API keys for connected platforms

## Authentication

Supported providers:
- Credentials (email/password)
- Discord
- Google
- GitHub
- Facebook

## API Routes

### Platform APIs

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/platforms/connections` | GET | Get user's platform connections |
| `/api/platforms/trading212/connect` | POST | Connect Trading212 account |
| `/api/platforms/trading212/portfolio` | GET | Get Trading212 portfolio |
| `/api/platforms/trading212/account` | GET | Get Trading212 account info |
| `/api/platforms/binance/connect` | POST | Connect Binance account |
| `/api/platforms/binance/account` | GET | Get Binance account info |
| `/api/platforms/binance/prices` | GET | Get Binance ticker prices |

## Development

### Prerequisites
- Node.js 18+
- Yarn package manager
- PostgreSQL database

### Setup
1. Install dependencies: `yarn install`
2. Copy `.env.example` to `.env`
3. Configure environment variables
4. Run database setup: `yarn db:push`
5. Start dev server: `yarn dev`

### Scripts
- `yarn dev`: Development server (Turbopack)
- `yarn build`: Production build
- `yarn lint`: ESLint check
- `yarn lint:fix`: Auto-fix lint issues
- `yarn format:write`: Format with Prettier
- `yarn db:studio`: Open Prisma Studio

## Best Practices

### Code Style
- TypeScript strict mode enabled
- ESLint + Prettier for consistency
- Use path aliases (`@/components`, `@/lib`, etc.)

### Performance
- Use `React.memo` for expensive components
- Leverage `useCallback` and `useMemo` appropriately
- API calls use `Promise.all` for parallel fetching
- Rate limiting prevents API abuse

### Security
- API keys stored encrypted in database
- Rate limiting on all API routes
- Session-based authentication
- Read-only API access to exchanges

## Deployment

Optimized for Vercel deployment:
1. Connect repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

For other platforms, see the T3 Stack deployment guides.
