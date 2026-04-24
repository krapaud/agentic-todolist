---
name: ask-human
description: Pose une question bloquante à l'humain et logue l'état AWAITING_INPUT. Usage: /ask-human <CONTEXT> <QUESTION> (ex: /ask-human "Clarification scope" "Faut-il inclure les résidences en location ?"). Distinct de ask-feedback (rétrospective post-feature).
argument-hint: "<context> <question>"
---

# Ask Human Skill

## Quand utiliser ce skill

| Situation | Utiliser ask-human ? |
|---|---|
| pm clarifie les exigences avant d'écrire brief.md | ✅ Oui |
| archi découvre une ambiguïté sur une NFR en cours de planning | ✅ Oui |
| dev rencontre un cas non couvert par l'ADR en cours de sprint | ✅ Oui |
| archi et dev sont en désaccord non résolu (→ utiliser ESCALATED à la place) | ❌ Non — logguer ESCALATED |
| feedback post-feature (→ utiliser ask-feedback à la place) | ❌ Non — utiliser ask-feedback |

## Arguments

$ARGUMENTS — deux tokens :
1. Le sujet court (ex: `"Clarification scope"`, `"Ambiguïté NFR"`, `"Cas non couvert ADR"`)
2. La question précise à poser (entre guillemets)

## Steps

### 1. Lire le contexte actif

Lire `brief.md` et `logs.md` de la feature active pour avoir le contexte complet.

### 2. Poser la question via vscode/askQuestions

**MANDATORY: call the `vscode/askQuestions` tool** pour interagir avec l'humain.

Construire la question ainsi :

- **Titre** : `🔶 Question bloquante — <sujet>`
- **Contexte** (dans la question) : 2-3 phrases maximum expliquant où l'agent en est et pourquoi il est bloqué
- **Question** : formulée de manière à ce qu'une réponse courte soit possible
- **Choix proposés** : toujours au moins 2 choix numérotés + l'option "Autre (préciser)"
- **Impact si non répondu** : ce qui ne peut pas avancer

**Règle** : toujours proposer au moins 2 choix numérotés + l'option "Autre". L'humain répond par le numéro (ex: `1`) et ajoute une remarque s'il le souhaite.

### 3. Logger AWAITING_INPUT

```
/log <agent> AWAITING_INPUT <sprint|—> "<sujet> — <résumé de la question en une ligne>"
```

### 4. S'arrêter

Ne pas continuer. Ne pas supposer une réponse. Ne pas passer à l'étape suivante.

Attendre la réponse retournée par `vscode/askQuestions` avant de reprendre.

### 5. Après réception de la réponse humaine

Quand l'humain répond et re-invoke l'agent :

1. Consigner la réponse dans `brief.md` section `## Open Questions` (pm) ou dans `impl.md` note sous la tâche concernée (dev/archi)
2. Logger la reprise :
   ```
   /log <agent> <état_précédent_à_AWAITING_INPUT> <sprint|—> "Reprise après clarification : <résumé de la réponse>"
   ```
3. Continuer le travail interrompu

## Notes

- Une seule question à la fois — ne pas bundler plusieurs questions dans un seul ask-human
- Formuler la question de sorte qu'une réponse par numéro + remarque optionnelle suffise
- Les choix numérotés sont **obligatoires** — ils économisent un aller-retour et structurent la réponse
- L'état `AWAITING_INPUT` est toujours temporaire : il est remplacé par l'état précédent à la reprise
