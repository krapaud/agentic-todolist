---
name: log
description: Ajoute une entrée dans la table de log de logs.md de la feature active. Usage: /log <agent> <state> <sprint> <action> (ex: /log pm BRIEF_READY — "Created brief.md with 3 user stories")
argument-hint: "<agent> <state> <sprint> <action>"
---

# Log Skill

## Arguments

$ARGUMENTS — quatre tokens :
1. Le nom de l'agent (ex: `pm`, `lead`, `dev`)
2. L'état courant (ex: `BRIEF_READY`, `IN_PROGRESS`, `IMPL_DONE`, `REVIEW_DONE`, `VALIDATED`)
3. Le sprint concerné, ou `—` si hors sprint (ex: `sprint_001`, `—`)
4. L'action entre guillemets (ex: `"Created brief.md with 3 user stories"`)

Exemple : `pm BRIEF_READY — "Created brief.md with 3 user stories"`

## Steps

### 1. Identifier la feature active

Lire `.github/features/` et trouver le dossier de feature avec le numéro le plus élevé,
ou utiliser la feature explicitement fournie en contexte.

### 2. Lire logs.md

Lire le fichier `.github/features/feat_NNN_<name>/logs.md` dans la feature active.
Localiser la table markdown.

### 3. Construire l'entrée

Formater la nouvelle ligne :

```
| <agent> | <state> | <sprint> | <action> |
```

### 4. Ajouter l'entrée

Insérer la nouvelle ligne à la fin de la table dans `.github/features/feat_NNN_<name>/logs.md`.

### 5. Confirmer

Afficher :
> "Log ajouté dans feat_NNN_<name>/logs.md : <agent> | <state> | <sprint> | <action>"

## Notes

- Pas de colonne timestamp — la traçabilité par SHA git est suffisante
- L'état dans logs.md est l'état **après** l'intervention, pas avant
- `logs.md` est toujours dans le dossier de la feature (`feat_NNN_<name>/`), jamais à la racine
- Si `logs.md` n'existe pas encore (feature créée manuellement), le créer avec l'en-tête de table avant d'ajouter l'entrée
- Ne jamais créer un `logs.md` global hors d'un dossier feature
