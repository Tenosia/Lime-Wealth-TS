# Wealth-Sync

A unified financial dashboard that seamlessly syncs data from multiple stock and crypto exchanges and displays it in a beautifully designed, responsive interface.

Built using the **T3 Stack** (Next.js, TailwindCSS, Prisma), Wealth-Sync offers a full-stack TypeScript experience with blazing-fast performance and type safety from front to back.

## Features

- **Real-Time Market Data**: Pulls live pricing data from multiple sources including Binance and Trading212.
- **Multi-Exchange Support**: View assets from various platforms in one clean UI.
- **Beautifully Crafted UI**: Minimal, modern, and responsive design using TailwindCSS.
- **Powered by the T3 Stack**: Type-safe, scalable architecture with Prisma ORM.
- **Secure Authentication**: Multiple auth providers including credentials, Google, GitHub, Facebook, and Discord.
- **Portfolio Analytics**: Track performance, view allocations, and monitor profit/loss.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Authentication**: NextAuth.js v5 with multiple providers
- **Database**: Prisma ORM with PostgreSQL
- **Styling**: TailwindCSS v4 with shadcn/ui components
- **State Management**: React Hooks + Context
- **UI Components**:
  - shadcn/ui for core components
  - Radix UI for primitive components
  - Sonner for toast notifications
  - Lucide for icons

## Quick Start

1. Clone the repository
2. Install dependencies:
   ```bash
   cd wealth-sync
   yarn install
   ```
3. Set up environment variables (copy `.env.example` to `.env` and fill in values)
4. Set up the database:
   ```bash
   yarn db:push
   ```
5. Start the development server:
   ```bash
   yarn dev
   ```

## Environment Variables

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `AUTH_SECRET`: NextAuth secret key
- `AUTH_DISCORD_ID` / `AUTH_DISCORD_SECRET`: Discord OAuth credentials
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`: GitHub OAuth credentials
- `FACEBOOK_CLIENT_ID` / `FACEBOOK_CLIENT_SECRET`: Facebook OAuth credentials
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: Google OAuth credentials (optional)

## Project Structure

```
wealth-sync/
├── src/
│   ├── app/           # Next.js App Router pages and API routes
│   ├── components/    # React components
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions, constants, and services
│   └── server/        # Server-side code (auth, db)
├── prisma/            # Database schema and migrations
└── public/            # Static assets
```

## Available Scripts

- `yarn dev` - Start development server with Turbopack
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint
- `yarn lint:fix` - Fix ESLint errors
- `yarn format:check` - Check code formatting
- `yarn format:write` - Format code with Prettier
- `yarn db:push` - Push schema changes to database
- `yarn db:studio` - Open Prisma Studio

## Supported Platforms

Currently integrated:
- Trading212
- Binance

Coming soon:
- eToro
- Crypto.com
- Coinbase
- MetaMask
- Interactive Brokers
- Robinhood
- Takion

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run lint and format checks
5. Push to your fork: `git push origin feature/your-feature`
6. Create a Pull Request

### Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Use ESLint and Prettier for code formatting

## License

This project is licensed under the MIT License.
