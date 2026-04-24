# Feature 001 — initial-todolist

## User Stories + Acceptance Criteria

### US-01 — Infrastructure Docker Compose
**As a** développeur
**I want to** lancer l'ensemble de l'application (frontend, backend, base de données) avec une seule commande
**So that** je peux travailler et tester l'application sans configuration manuelle

**Priority:** High
**Rationale:** Toute l'équipe doit pouvoir démarrer localement sans friction. C'est le prérequis de toutes les autres stories.

**Acceptance Criteria**
- [ ] `docker compose up --build` démarre les trois services sans erreur
- [ ] Le frontend est accessible sur http://localhost:5174
- [ ] Le backend répond sur http://localhost:3000
- [ ] La base de données PostgreSQL est accessible sur localhost:5432
- [ ] Un `.gitignore` est présent à la racine, excluant au minimum `.env`, `node_modules/`, `dist/`
- [ ] Les variables d'environnement sensibles sont dans un `.env` (non commité) et documentées dans un `.env.example`

---

### US-02 — API CRUD des tâches (backend NestJS)
**As a** utilisateur de l'application
**I want to** créer, lire, modifier et supprimer des tâches via une API REST
**So that** mes données sont persistées et accessibles depuis n'importe quel client

**Priority:** High
**Rationale:** Cœur fonctionnel du projet. Sans API, le frontend n'a rien à afficher.

**Acceptance Criteria**
- [ ] `POST /tasks` crée une tâche avec titre (obligatoire), description, date d'échéance, statut initial `À faire`
- [ ] `GET /tasks` retourne toutes les tâches triées par date d'échéance croissante (les plus proches en premier)
- [ ] `PATCH /tasks/:id` met à jour n'importe quel champ d'une tâche existante
- [ ] `DELETE /tasks/:id` supprime une tâche existante
- [ ] Le titre manquant à la création retourne une erreur 400
- [ ] La date d'échéance par défaut est la date du jour si non fournie
- [ ] Le statut est une valeur parmi : `À faire`, `En cours`, `Terminé`
- [ ] Les données sont persistées en base PostgreSQL (survive à un redémarrage des conteneurs)

---

### US-03 — Interface utilisateur React (frontend Vite)
**As a** utilisateur
**I want to** gérer ma liste de tâches depuis un navigateur web
**So that** je peux consulter, ajouter, modifier et supprimer des tâches sans compétence technique

**Priority:** High
**Rationale:** C'est la surface visible du produit. Tous les critères UX du domain.md s'appliquent ici.

**Acceptance Criteria**
- [ ] La vue principale affiche toutes les tâches sous forme de liste ou de cartes, triées par date d'échéance
- [ ] Chaque tâche affiche son titre, son statut (avec code couleur) et sa date d'échéance
- [ ] Le statut `À faire` est affiché en gris, `En cours` en bleu, `Terminé` en vert
- [ ] Un bouton "Ajouter une tâche" en haut de page ouvre un formulaire de création
- [ ] Le formulaire valide que le titre est renseigné avant soumission
- [ ] Le changement de statut est possible directement depuis la liste (action rapide), sans ouvrir le formulaire complet
- [ ] La suppression d'une tâche affiche une fenêtre de confirmation avant de supprimer
- [ ] L'interface est accessible sans authentification

---

### US-04 — Tests automatisés (backend + frontend)
**As a** développeur
**I want to** exécuter une suite de tests automatisés
**So that** je peux valider les comportements critiques et détecter les régressions

**Priority:** Medium
**Rationale:** Pattern REINFORCE issu de feat_001 : tests livrés en même temps que le code, dans le même sprint.

**Acceptance Criteria**
- [ ] `docker compose exec backend npm run test` passe sans erreur
- [ ] Les endpoints CRUD du backend ont au moins un test unitaire chacun (création avec titre manquant, lecture, mise à jour, suppression)
- [ ] Le frontend a des tests couvrant : affichage de la liste, ouverture du formulaire, soumission, confirmation de suppression
- [ ] Les tests frontend utilisent les patterns RTL (`data-testid`, `role="alert"`)

---

## Story Map

| Ordre | Story | Priorité | Justification |
|-------|-------|----------|---------------|
| 1 | US-01 Infrastructure Docker Compose | High | Prérequis technique — rien ne fonctionne sans ça |
| 2 | US-02 API CRUD backend | High | Cœur métier — toutes les autres stories en dépendent |
| 3 | US-03 Interface React frontend | High | Surface utilisateur — dépend de US-02 |
| 4 | US-04 Tests automatisés | Medium | Livrés en même temps que le code (pattern REINFORCE) |

## Open Questions

- Le backend doit-il implémenter une logique de pagination pour `GET /tasks`, ou la liste complète est suffisante pour cette première version ?
- Les tests d'intégration (appels API réels) sont-ils dans le scope, ou uniquement les tests unitaires ?

---

## ADR + Orientation technique

### Contexte

Projet greenfield — aucune base de code existante. Stack définie dans `spec.md` : React (Vite) + NestJS + PostgreSQL + Docker Compose. NFRs confirmées : pas d'authentification, persistance obligatoire, accessibilité universelle (URL directe). Open questions du brief résolues par scope MVP : pas de pagination (`GET /tasks` retourne la liste complète), tests unitaires uniquement (pas de tests d'intégration dans ce sprint).

### Décisions

1. **ORM** : TypeORM avec `TypeOrmModule.forRootAsync` — intégration native NestJS, chargement strict des env vars sans fallback (fail-fast).
2. **Validation** : `ValidationPipe` global avec `class-validator` + DTOs explicites par endpoint (`CreateTaskDto`, `UpdateTaskDto`).
3. **CORS** : `app.enableCors({ origin: process.env.CORS_ORIGIN })` avec validation au démarrage — si `CORS_ORIGIN` est absent, le serveur refuse de démarrer. Décision explicite pour éviter le mode permissif (`*`). Tracé ici conformément au pattern [AVOID] de `feedback.md`.
4. **Variables d'env Vite bake-at-build-time** : `VITE_API_URL` est résolu au moment du `npm run build`, pas au runtime. Le `Dockerfile` frontend déclare `ARG VITE_API_URL` + `ENV VITE_API_URL=$VITE_API_URL` avant `npm run build`. Le `docker-compose.yml` passe `build.args: { VITE_API_URL }`. Tracé conformément au pattern [AVOID] de `feedback.md`.
5. **Credentials DB** : aucun fallback dans `AppModule` — si `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` ou `DB_NAME` sont absents, le processus échoue au démarrage. Tracé conformément au pattern [AVOID] de `feedback.md`.
6. **Pagination** : hors scope MVP — `GET /tasks` retourne la liste complète triée par `dueDate ASC`.
7. **Tests** : unitaires uniquement — pas de tests d'intégration (appels API réels) dans ce sprint.

### Composants impactés

- `.gitignore` — créé en TASK-01 (excluant `.env`, `node_modules/`, `dist/`)
- `.env.example` — documente toutes les variables requises
- `docker-compose.yml` — orchestre les 3 services ; passe `build.args: { VITE_API_URL }` au service `frontend`
- `backend/` — projet NestJS : `TasksModule` (controller, service, entity, DTOs), `AppModule` (TypeORM), `main.ts` (CORS + ValidationPipe)
- `backend/Dockerfile` — build NestJS
- `frontend/` — projet React/Vite : vue liste, formulaire création, action rapide statut, modale suppression
- `frontend/Dockerfile` — déclare `ARG VITE_API_URL` + `ENV VITE_API_URL=$VITE_API_URL` avant `npm run build`

### Alternatives considérées

- **Prisma** (à la place de TypeORM) — attractive parce que : typings générés, migrations déclaratives / rejetée parce que : TypeORM est le standard NestJS natif, complexité inutile pour ce scope MVP.
- **Vite proxy dev** (à la place de `VITE_API_URL`) — attractive parce que : évite la gestion d'env vars en développement / rejetée parce que : le Dockerfile de prod ne peut pas utiliser le proxy Vite dev ; `VITE_API_URL` est la bonne abstraction build/prod.
- **CORS wildcard (`*`)** — attractive parce que : zéro config / rejetée parce que : dette de sécurité documentée dans `feedback.md` [AVOID].

### Dette technique intentionnelle

- **Pas de pagination** : `GET /tasks` retourne la liste complète. Acceptable pour MVP ; à adresser si le volume de tâches devient significatif.
- **Tests unitaires uniquement** : pas de tests d'intégration (appels API réels). À adresser dans une feature dédiée.

### Risques

- **`VITE_API_URL` absent du `.env`** — le build Docker frontend produit un frontend appelant `undefined` ; mitigation : `.env.example` documenté, erreur visible au build.
- **Volume de données sans pagination** — mitigation : acceptable pour MVP, limite documentée dans cette ADR.

### Conséquences

- Plus facile : onboarding en une commande (`docker compose up --build`), configuration explicite et traçable, tests livrés dans le même sprint.
- Plus difficile : toute modification de `VITE_API_URL` requiert un rebuild de l'image frontend.
