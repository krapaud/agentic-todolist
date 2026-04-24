---
name: new-adr
description: Crée un nouvel ADR numéroté dans le dossier de la feature active. Usage: /new-adr <TITLE> (ex: /new-adr "Choix de la librairie de cartes")
argument-hint: "<titre de l'ADR>"
---

# New ADR Skill

## Arguments

$ARGUMENTS — titre de l'ADR en langage naturel (ex: `"Choix de la librairie de cartes"`)

## Steps

### 1. Identifier la feature active

Lire `.github/features/` et trouver le dossier de feature avec le numéro le plus élevé,
ou utiliser la feature explicitement fournie en contexte.

### 2. Déterminer le numéro d'ADR

Lire le fichier `brief.md` de la feature active et compter les blocs `### ADR-NNN` existants.
Prochain numéro = dernier + 1, zéro-paddé sur 3 chiffres.
Si aucun ADR n'existe encore, commencer à `001`.

### 3. Construire le bloc ADR

```markdown
### ADR-NNN — <title>

#### Contexte
<Situation technique actuelle. Quelles contraintes s'appliquent ? Quelles exigences non-fonctionnelles ont été confirmées ou supposées ?>

#### Décisions
<Approche choisie et justification. Référencer spec.md si un pattern existant s'applique.>

#### Composants impactés
- `<fichier>` — <ce qui change et pourquoi>

#### Alternatives considérées
- <alternative> — attractive parce que : <raison> / rejetée parce que : <trade-off réel>

#### Dette technique intentionnelle
<Ce que cette approche sacrifie délibérément. Écrire "Aucune" si applicable.>

#### Risques
- <risque> — mitigation : <approche>

#### Conséquences
<Ce qui devient plus facile ou plus difficile suite à cette décision.>

#### Remplace
<ADR-NNN si cet ADR en remplace un autre, sinon "—">
```

### 4. Insérer dans brief.md

Ajouter le bloc dans la section `## ADR + Orientation technique` de `brief.md`.

- Si plusieurs ADR existent déjà, ajouter à la fin de la section
- Ne jamais écraser un ADR existant

### 5. Confirmer

Afficher :
> "ADR-NNN créé dans feat_NNN_<name>/brief.md : <title>"

## Notes

- `NNN` est toujours zéro-paddé sur 3 chiffres : `001`, `002`, `003`...
- Un ADR qui remplace un ancien doit renseigner le champ `#### Remplace` (voir `.github/instructions/compaction.instructions.md`)
- Ce skill crée le squelette — c'est à l'agent `lead` de remplir le contenu
- Ne pas créer de fichier ADR séparé — les ADR vivent dans `brief.md` de la feature
