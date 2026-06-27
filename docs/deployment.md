# Deployment

## Docker

```bash
docker build -f docker/Dockerfile -t rsds-frontend .
```

## Helm

```bash
helm upgrade --install rsds-frontend deploy/helm/rsds-frontend \
  --namespace rsds \
  --set image.tag=<semver>
```

## Environments

| Environment | Branch   | Workflow        |
|-------------|----------|-----------------|
| dev         | develop  | cd-dev.yml      |
| staging     | main     | cd-staging.yml  |
| production  | tag v*   | cd-prod.yml     |
