# spec.md — Décisions architecturales et patterns

> Propriétaire : lead. Mis à jour après chaque feature CLOSED.

## Stack

| Couche | Technologie |
|---|---|
| Frontend | React (Vite) |
| Backend | NestJS |
| Base de données | PostgreSQL |
| Orchestration | Docker Compose |

## Commandes

```bash
# Lancer l'application en local
docker compose up --build
# Lancer les tests
docker compose exec backend npm run test
```

## Accès

- Frontend : http://localhost:5174
- Backend : http://localhost:3000
- Base de données : localhost:5432

---

## Patterns architecturaux consolidés

### Fail-fast au démarrage (NestJS)

Toute variable d'environnement requise (DB credentials, `CORS_ORIGIN`) doit être validée **avant** que l'application soit disponible. Utiliser un helper `requireEnv(key)` qui lève une erreur si la valeur est absente. **Aucun fallback** autorisé — la confusion sur la source de vérité est plus coûteuse que l'échec au démarrage.

```typescript
function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
}
```

### CORS explicite (NestJS)

Toujours configurer CORS avec une `origin` explicite. `app.enableCors()` sans `origin` est interdit (mode permissif `*`).

```typescript
app.enableCors({ origin: process.env.CORS_ORIGIN });
```

### `VITE_API_URL` bake-at-build-time (Frontend)

Les variables `VITE_*` sont résolues au moment du `npm run build`, pas au runtime. Le `Dockerfile` frontend doit déclarer `ARG VITE_API_URL` + `ENV VITE_API_URL=$VITE_API_URL` **avant** `npm run build`. Le `docker-compose.yml` doit passer `build.args: { VITE_API_URL }`.

### ValidationPipe global (NestJS)

Configurer `ValidationPipe` globalement avec `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`. Toute route expose un DTO explicite.

### `synchronize: true` — développement local uniquement

`TypeOrmModule` avec `synchronize: true` est acceptable en développement local uniquement. **À désactiver avant tout déploiement non-local** — risque de modification implicite du schéma et perte de données.

### Tests — conventions

- Tests unitaires : livrés dans le même sprint que le code
- Frontend : patterns RTL (`data-testid`, `role="alert"`) obligatoires
- Backend : mocks repository, sans dépendance à une vraie DB
- Tests d'intégration (appels API réels) : hors scope MVP, feature dédiée
