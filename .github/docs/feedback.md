# feedback.md — Patterns à renforcer et erreurs à éviter

> Propriétaire : tous les agents. Mis à jour après chaque feature CLOSED.

---

## Reinforce

### [REINFORCE] — Pipeline complet sans saut d'état
Respecter chaque checkpoint humain (BRIEF_READY, ROADMAP_READY, IMPL_DONE) garantit une qualité détectable à chaque étape. Sur feat_001, aucun arc n'a été court-circuité et la review NEEDS_REVISION→APPROVED s'est résolue en une passe.
*(Récurrence : feat_001)*

### [REINFORCE] — Tests livrés en même temps que le code
7 tests backend + 18 tests frontend livrés dans le même sprint que l'implémentation. Évite toute dérive entre code et spécification. Patterns RTL (`data-testid`, `role="alert"`) à reproduire.
*(Récurrence : feat_001)*

### [REINFORCE] — Conformité domain.md vérifiable dans le code
Codes couleurs, tri, statut par défaut — tous directement lisibles dans le code sans lecture de doc. Permet une validation fonctionnelle rapide et sans ambiguïté.
*(Récurrence : feat_001)*

### [REINFORCE] — Patterns feedback.md intégrés dès la phase lead (ADR)
Sur feat_001, les 4 patterns AVOID de feedback.md ont été anticipés et tracés dans l'ADR avant toute ligne de code. Résultat : 0 re-travail en code review sur ces points. Lire feedback.md en phase lead, pas seulement en phase dev.
*(Récurrence : feat_001)*

---

### [AVOID] — `.gitignore` absent au démarrage
Un `.gitignore` (excluant au minimum `.env`, `node_modules/`, `dist/`) doit être créé en TASK-01 infra, pas découvert lors de la code review. C'est un finding CRITICAL évitable en amont.
*(Récurrence : feat_001)*

### [AVOID] — Variables d'env Vite bake-at-build-time non anticipées au backlog
`VITE_API_URL` est résolu au build (`npm run build`), pas au runtime. Le Dockerfile frontend doit déclarer `ARG VITE_API_URL` + `docker-compose.yml` doit passer `build.args`. À inclure dans la checklist TASK-03 (Init frontend).
*(Récurrence : feat_001)*

### [AVOID] — Fallbacks credentials hardcodés dans app.module.ts
Des valeurs de credentials hardcodées identiques à `.env` génèrent une confusion sur la source de vérité. Préférer le fail-fast (pas de fallback) pour forcer la configuration explicite.
*(Récurrence : feat_001)*

### [AVOID] — Choix sécurité (CORS, credentials) non tracés dans l'ADR dès la phase lead
`app.enableCors()` sans `origin` est une dette permissive qui devrait être documentée dans l'ADR, pas laissée comme MINOR dans la code review. Le lead doit prendre ces décisions explicitement.
*(Récurrence : feat_001)*

### [AVOID] — AC de test sans distinction service/controller pour NestJS
Écrire "test titre manquant → 400" sans préciser si cela cible le controller ou le service crée un gap documentaire : `ValidationPipe` intercède avant le service, le cas n'est pas testable en test unitaire pur. Préciser le niveau de test ciblé dans l'AC (service vs controller vs e2e).
*(Récurrence : feat_001)*

### [AVOID] — `synchronize: true` TypeORM non statué dans l'ADR
Option à risque (auto-migration schéma en prod) non documentée dans l'ADR, détectée seulement en code review. À inclure dans la checklist ADR de toute feature utilisant TypeORM.
*(Récurrence : feat_001)*

---

## Guide de mise à jour

Après chaque feature CLOSED, ajouter les observations pertinentes :

```markdown
### [REINFORCE|AVOID] — <pattern court>
<Description actionnable — ce qui s'est passé et la règle pour les futures features.>
*(Récurrence : feat_NNN si déjà vu ailleurs)*
```

**Reinforce** : approche validée, pattern qui a évité un problème.
**Avoid** : erreur commise, hypothèse fausse, approche rejetée après coup.
