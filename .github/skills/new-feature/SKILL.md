---
name: new-feature
description: Crée la structure d'une nouvelle feature (dossier, brief.md, impl.md, logs.md). Incrémente automatiquement le numéro de feature. Usage: /new-feature <FEATURE_NAME> (ex: /new-feature "category-management")
argument-hint: "<feature-name en kebab-case>"
---

# New Feature Skill

## Arguments

$ARGUMENTS — nom de la feature en kebab-case (ex: `"category-management"`)

## Steps

### 1. Déterminer le numéro de feature

Lire `.github/features/` pour lister les dossiers existants.
Trouver le numéro le plus élevé (ex: `feat_002_*` → prochain est `003`).
Si aucune feature n'existe encore, commencer à `001`.

### 2. Créer le dossier de feature

```
.github/features/feat_NNN_<name>/
```

Où `NNN` est zéro-paddé sur 3 chiffres et `<name>` est $ARGUMENTS.

### 3. Créer brief.md

```markdown
# Feature NNN — <name>

## User Stories + Acceptance Criteria
> À remplir par pm après clarification des exigences.

## ADR + Orientation technique
> À remplir par archi.
```

### 4. Créer impl.md

```markdown
# impl — <name>

## Backlog
> À remplir par archi.

## Code Review
> À remplir par lead.

## Validation technique
> À remplir par archi.

## Validation fonctionnelle + Rétrospective
> À remplir par pm.
```

### 5. Créer logs.md

```markdown
| Agent | State | Action |
| --- | --- | --- |
```

### 6. Confirmer

Afficher la structure créée et le numéro de feature :
```
✅ Feature créée : feat_NNN_<name>
   .github/features/feat_NNN_<name>/
     brief.md
     impl.md
     logs.md
```

## Notes

- `NNN` est toujours zéro-paddé sur 3 chiffres : `001`, `002`, `003`...
- Il n'y a plus de notion de sprint — tout le backlog est dans `impl.md` à la racine de la feature
