# Development Guide

## Prerequisites

- Node.js 20+ (see `.nvmrc`)
- pnpm 9+

## Setup

```bash
pnpm install
cp env/.env.development.example .env.local
pnpm dev
```

## Testing

```bash
pnpm test              # unit tests
pnpm test:integration  # integration tests
pnpm test:e2e          # Playwright e2e
```

## Linting

```bash
pnpm lint
pnpm typecheck
```
