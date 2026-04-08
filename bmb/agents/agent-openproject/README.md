# agent-openproject

Agent BMB pour la gestion des projets, user stories, epics et sprints dans OpenProject.

## Fonctionnalités principales
- Création de projets
- Création d’epics, user stories, tâches, sprints (versions)
- Lien hiérarchique epic → user stories
- Affectation des user stories à un sprint (si versions activées)
- Resynchronisation : vérification de la hiérarchie et des liens

## Scripts disponibles
- `test_get_user.py` : test de connexion et récupération de l’utilisateur
- `test_create_project.py` : création d’un projet
- `test_create_work_packages.py` : création de work packages pour tous les types
- `test_epic_story_sprint.py` : workflow complet epic, user stories, sprint
- `resync_user_stories.py` : vérification et affichage de la hiérarchie epic → user stories

## Configuration
Voir `config.yaml` pour les paramètres d’API :
- `api_url` : URL de l’API OpenProject (ex : http://localhost:8090/api/v3)
- `api_key` : clé API de l’utilisateur

## Pré-requis
- Les types « Epic », « User Story », « Sprint » doivent être créés dans OpenProject (Administration > Types)
- Les versions doivent être activées pour la gestion des sprints

## Exemple de fonctionnement
1. Création d’un epic
2. Création de user stories enfants
3. Création d’un sprint (version)
4. Affectation des user stories au sprint
5. Resynchronisation pour vérifier la structure
