# Frontend Architecture

RSDS frontend is a Next.js 14+ application using the App Router pattern.

## Layers

- **Presentation**: React components in `src/components`
- **Pages/Routes**: App Router in `src/app`
- **API Client**: Typed fetch wrapper in `src/lib/api`
- **Deployment**: Containerized via Docker, deployed with Helm to Kubernetes

## Data Flow

Browser → Next.js SSR/CSR → Backend API (rsds-backend) via REST.

## Related Repositories

- `rsds-backend`: API services
- `rsds-operation`: Infrastructure and GitOps
