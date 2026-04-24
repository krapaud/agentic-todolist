# Instructions projet

## Projet

Voir `.github/docs/spec.md` pour les décisions architecturales.

## Lecture obligatoire au démarrage — MANDATORY

Avant toute intervention, lire dans cet ordre :

1. `.github/docs/domain.md` — règles métier et invariants
2. `.github/docs/feedback.md` — patterns à renforcer et erreurs à éviter
3. `.github/docs/spec.md` — décisions architecturales

**Après lecture de `feedback.md`, écrire obligatoirement en début de première réponse :**
> Feedback.md : [liste des patterns Avoid/Reinforce qui s'appliquent à cette session | "vide — aucune contrainte"]

Cette ligne est un signal visible que la lecture a eu lieu. Ne pas omettre, même si feedback.md est vide.

## Workflow

Les règles de workflow sont dans `.github/instructions/workflow.instructions.md` — appliquées automatiquement à toutes les requêtes par VS Code (`applyTo: '**'`).

## Agents

| Agent  | Quand invoquer |
|--------|----------------|
| `pm`   | Nouvelle feature OU validation fonctionnelle (après `VALIDATED`) |
| `lead` | Après `BRIEF_READY` OU après quality gate humain (`IMPL_DONE`) OU après `REVIEW_DONE APPROVED` |
| `dev`  | Après `ROADMAP_READY` OU après `NEEDS_REVISION` |

## Features actives

Vérifier `.github/features/` pour le travail en cours.
Consulter `logs.md` de la feature active pour l'état courant.
