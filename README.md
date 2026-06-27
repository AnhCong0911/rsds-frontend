# rsds-frontend

Enterprise frontend application for the RSDS platform, built with Next.js 14+ (App Router), TypeScript, and pnpm.

## Quick Start

```bash
pnpm install
cp env/.env.development.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Repository Structure

```
src/app/          App Router pages and layouts
src/components/   Shared React components
src/lib/api/      API client utilities
tests/            Unit, integration, and e2e tests
docker/           Production and dev Dockerfiles
deploy/helm/      Kubernetes Helm chart
env/              Environment variable examples
docs/             Architecture and runbooks
```

## Related Repositories

- [rsds-backend](../rsds-backend) — Go microservices
- [rsds-operation](../rsds-operation) — Infrastructure and GitOps

## License

Proprietary — RSDS Platform Team
