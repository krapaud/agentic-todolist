# domain.md — Règles métier et invariants

> Propriétaire : pm. Ne pas modifier sans validation pm.

Name : Todolist

## Présentation du Projet

L'objectif est de développer une application web de gestion de tâches simple et collaborative. L'outil doit permettre à n'importe quel utilisateur accédant à l'URL de gérer une liste commune de tâches sans barrière technique (pas d'inscription).

## Modèle de Donnée

Chaque "Tâche" est définie par les attributs suivants :

| Champ | Type | Description |
| :--- | :--- | :--- |
| **Titre** | Texte | Court résumé de l'action (ex: "Acheter du pain"). |
| **Description** | Texte | Détails additionnels sur la tâche. |
| **Date d'échéance** | Date | Date limite pour réaliser la tâche. |
| **Statut** | Énumération | Trois états possibles : `À faire`, `En cours`, `Terminé`. |

## Fonctionnalités Attendues (Le CRUD)

### Création d'une tâche (Create)

* L'utilisateur doit pouvoir ouvrir un formulaire de création.
* **Validation :** Le titre est obligatoire. La date d'échéance par défaut est la date du jour. Le statut initial est toujours `À faire`.

### Consultation de la liste (Read)

* Affichage de toutes les tâches sous forme de liste ou de cartes.
* Chaque tâche doit afficher son titre, son statut (avec un code couleur distinctif) et sa date d'échéance.

### Mise à jour (Update)

* L'utilisateur peut modifier n'importe quel champ d'une tâche existante.
* **Action rapide :** Possibilité de changer le statut directement depuis la liste sans ouvrir le formulaire complet.

### Suppression (Delete)

* L'utilisateur peut supprimer une tâche. 
* Ajouter une fenêtre de confirmation pour éviter les erreurs.

## Interface Utilisateur (UI)

L'interface doit rester minimaliste pour se concentrer sur le code :

* **Vue principale :** Un bouton "Ajouter une tâche" en haut, suivi de la liste des tâches.
* **Code couleur des statuts :**
    * `À faire` : Gris.
    * `En cours` : Bleu.
    * `Terminé` : Vert.

## Règles de Gestion & Contraintes

* **Accessibilité :** Aucune authentification n'est requise. Toute personne ayant le lien peut lire, modifier ou supprimer.
* **Persistance :** Les données doivent être sauvegardées
* **Tri :** Par défaut, les tâches sont triées par date d'échéance (les plus proches en premier).
