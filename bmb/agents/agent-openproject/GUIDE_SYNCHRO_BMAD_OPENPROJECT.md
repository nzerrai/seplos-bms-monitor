# Guide Utilisateur – Synchronisation BMAD ↔ OpenProject

## Objectif
Ce document explique comment utiliser la synchronisation bidirectionnelle entre BMAD et OpenProject pour gérer efficacement backlog, user stories, epics, sprints et issues.

---

## 1. Pré-requis
- Accès à un projet OpenProject avec droits d’écriture.
- Configuration BMAD (_bmad/bmb/config.yaml) renseignée avec l’URL et la clé API OpenProject.
- Scripts de l’agent OpenProject présents dans `bmb/agents/agent-openproject/`.

---

## 2. Export initial BMAD
- Préparez ou exportez vos user stories BMAD dans le fichier :
  `bmb/agents/agent-openproject/user_stories_bmad.json`
- Exemple de contenu :
```
[
  {
    "id": 101,
    "subject": "Connexion utilisateur OpenProject",
    "description": "En tant qu'utilisateur, je veux me connecter à OpenProject pour accéder à mes projets.",
    "status": "Nouveau",
    "type": "User Story"
  }
]
```

---

## 3. Lancer la synchronisation
Dans le dossier de l’agent OpenProject :
```
python3 sync_bidirectionnel.py
```

---

## 4. Fonctionnement
- Les user stories BMAD absentes d’OpenProject sont créées automatiquement dans OpenProject.
- Les user stories OpenProject absentes de BMAD sont ajoutées dans le fichier local.
- Les différences et actions sont affichées sous forme d’alertes dans le terminal.

---

## 5. Exemple de sortie console
```
[SYNC] User story BMAD 'Connexion utilisateur OpenProject' créée dans OpenProject (id=123)
[SYNC] User story OpenProject 'Nouvelle fonctionnalité' exportée dans BMAD.

--- ALERTES DE SYNCHRONISATION ---
[ALERTE] User story BMAD id=101 absente d'OpenProject.
[ALERTE] User story OpenProject id=200 absente de BMAD.
--- FIN ALERTES ---
```

---

## 6. Personnalisation
- Pour synchroniser d’autres entités (epics, sprints, issues), adaptez le script `sync_bidirectionnel.py`.
- Pour automatiser la synchronisation, ajoutez une tâche planifiée (cron, CI/CD).
- Pour une gestion avancée des conflits, ajoutez une règle de priorité ou une validation manuelle dans le script.

---

## 7. Support
Pour toute question ou évolution, contactez l’équipe BMAD ou consultez la documentation technique du projet.
