def create_custom_story():
    subject = "Story 45"
    description = "User story personnalisée pour le projet."
    type_id = 2  # User Story
    story_id = create_work_package(subject, description, type_id)
    print(f"User Story créée : {subject} (ID {story_id})")
import requests


# Nouvelle configuration :
import yaml
import os

# Charger la config BMAD globale
BMAD_CONFIG_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../_bmad/bmb/config.yaml'))
LOCAL_CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.yaml')

def load_config():
    config = {}
    # Charger config BMAD si elle existe
    if os.path.exists(BMAD_CONFIG_PATH):
        with open(BMAD_CONFIG_PATH, 'r') as f:
            config.update(yaml.safe_load(f))
    # Surcharger avec config locale si besoin
    if os.path.exists(LOCAL_CONFIG_PATH):
        with open(LOCAL_CONFIG_PATH, 'r') as f:
            config.update(yaml.safe_load(f))
    return config

config = load_config()

api_url = config.get('openproject', {}).get('api_url', '').replace('/users/me', '')
api_key = config.get('openproject', {}).get('api_key', '')

# Permettre de passer le nom ou l'id du projet dynamiquement
import sys
project_id = None
project_name = None
if len(sys.argv) > 1:
    arg = sys.argv[1]
    if arg.isdigit():
        project_id = int(arg)
    else:
        project_name = arg
else:
    # Essayer de lire depuis la config BMAD
    project_id = config.get('openproject', {}).get('project_id')
    project_name = config.get('openproject', {}).get('project_name')

# Si project_name est fourni, il faut le convertir en id via l'API
if project_name and not project_id:
    from openproject_api import OpenProjectAPI
    api = OpenProjectAPI(api_url, api_key)
    # Chercher le projet par nom
    r = requests.get(f"{api_url}/projects", headers={'Authorization': api.headers['Authorization']})
    if r.ok:
        for p in r.json().get('_embedded', {}).get('elements', []):
            if p.get('name') == project_name:
                project_id = p.get('id')
                break
    if not project_id:
        raise Exception(f"Projet '{project_name}' introuvable sur OpenProject.")

if not project_id:
    raise Exception("Aucun project_id défini. Passez-le en argument ou configurez-le dans BMAD ou config locale.")


from requests.auth import HTTPBasicAuth
headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
}

auth = HTTPBasicAuth('apikey', api_key)

def create_work_package(subject, description, type_id, parent_id=None):
    data = {
        "_links": {
            "project": {"href": f"/api/v3/projects/{project_id}"},
            "type": {"href": f"/api/v3/types/{type_id}"}
        },
        "subject": subject,
        "description": {"format": "markdown", "raw": description}
    }
    print("Data:",data)
    # Correction : assure que project_id est bien l'identifiant du projet (ex: 'projet-test-bmb')
    if parent_id:
        data["_links"]["parent"] = {"href": f"/api/v3/work_packages/{parent_id}"}
       
    r = requests.post(f"{api_url}/work_packages", json=data, headers=headers, auth=auth)
    try:
        r.raise_for_status()
    except requests.exceptions.HTTPError as e:
        print(f"Erreur HTTP {r.status_code}: {r.text}")
        try:
            print("Réponse JSON:", r.json())
        except Exception:
            pass
        raise
    return r.json()["id"]

# Types par défaut : 1=Epic, 2=User Story (à adapter selon votre config OpenProject)
types = {"epic": 1, "story": 2}

epics = [
    {"subject": "Graphiques Historiques Multi-Périodes", "stories": [
        ("Sélectionner une période pour visualiser l’historique des batteries", "En tant qu'utilisateur, je veux sélectionner une période (1h, 6h, 24h, 7j, 30j, 1an) pour visualiser l'historique de mes batteries afin de comprendre les patterns de charge/décharge."),
        ("Voir plusieurs graphiques synchronisés", "En tant qu'utilisateur, je veux voir plusieurs graphiques synchronisés (SOC, courant, températures, tensions cellules) pour analyser le comportement global de mon installation."),
        ("Zoomer et naviguer dans le temps sur les graphiques", "En tant qu'utilisateur, je veux zoomer et naviguer dans le temps sur les graphiques pour explorer des événements précis."),
        ("Comparer deux périodes sur le même graphique", "En tant qu'utilisateur, je veux comparer deux périodes sur le même graphique pour mesurer l'impact de mes changements d'habitudes ou d'événements.")
    ]},
    {"subject": "Notifications Email/SMS", "stories": [
        ("Recevoir une alerte email instantanée", "En tant qu'utilisateur, je veux recevoir une alerte email instantanée (<30s) en cas d'alarme critique afin d'être informé même si je ne suis pas devant le dashboard."),
        ("Configurer plusieurs destinataires email", "En tant qu'utilisateur, je veux configurer plusieurs destinataires email pour que toute l'équipe ou ma famille soit informée en cas d'incident."),
        ("Tester l'envoi d'email depuis l'interface", "En tant qu'utilisateur, je veux tester l'envoi d'email depuis l'interface pour valider la configuration SMTP."),
        ("Emails complets", "En tant qu'utilisateur, je veux que les emails contiennent toutes les informations utiles (type d'alarme, valeur, seuil, recommandation, lien dashboard)."),
        ("Éviter le spam en cas de cascade d'alarmes", "En tant qu'utilisateur, je veux éviter le spam en cas de cascade d'alarmes (grouping, cooldown).")
    ]},
    {"subject": "Diagnostic à Distance", "stories": [
        ("Accéder aux historiques clients à distance", "En tant qu'installateur, je veux accéder aux historiques de mes clients à distance pour diagnostiquer les problèmes sans déplacement inutile."),
        ("Exporter/capturer les graphiques", "En tant qu'utilisateur, je veux exporter ou capturer les graphiques pour les partager lors d'un audit ou d'un support technique.")
    ]},
    {"subject": "Intégration Écosystème", "stories": [
        ("Accéder aux données BMS via API REST", "En tant que développeur, je veux accéder aux données BMS via une API REST pour intégrer le monitoring dans Home Assistant ou d'autres outils domotiques."),
        ("API exposant toutes les métriques importantes", "En tant qu'utilisateur avancé, je veux que l'API expose toutes les métriques importantes (SOC, voltage, courant, températures, alarmes).")
    ]},
    {"subject": "Reporting & Compliance", "stories": [
        ("Exporter historiques et alarmes pour rapports de conformité", "En tant que gestionnaire, je veux exporter les historiques et alarmes pour générer des rapports de conformité (audit ISO, maintenance)."),
        ("Conserver l'historique des alarmes et données", "En tant qu'utilisateur, je veux que le système conserve l'historique des alarmes et des données pour analyse longue durée.")
    ]},
    {"subject": "Professionnalisme & Confiance", "stories": [
        ("Interface professionnelle et fiable", "En tant qu'utilisateur B2B, je veux une interface professionnelle et fiable pour crédibiliser le système auprès de mes clients et partenaires."),
        ("Documentation claire pour installation, configuration et dépannage", "En tant qu'utilisateur, je veux une documentation claire pour installer, configurer et dépanner le système.")
    ]}
]

def main():
    # Sprint 1 : Graphiques Historiques Multi-Périodes
    sprint1_epic = epics[0]
    epic_id = create_work_package(sprint1_epic["subject"], sprint1_epic["subject"], types["epic"])
    print(f"Epic créé : {sprint1_epic['subject']} (ID {epic_id})")
    for subject, desc in sprint1_epic["stories"]:
        story_id = create_work_package(subject, desc, types["story"], parent_id=epic_id)
        print(f"  - User Story créée : {subject} (ID {story_id})")

if __name__ == "__main__":
    main()
    create_custom_story()
