# Synchronisation bidirectionnelle BMAD ↔ OpenProject (squelette)
import json
import yaml
import requests
import os
from requests.auth import HTTPBasicAuth
from datetime import datetime

# --- Config ---
BMAD_EXPORT = "user_stories_bmad.json"  # Export local BMAD
BMAD_CONFIG_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../_bmad/bmb/config.yaml'))
LOCAL_CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.yaml')

# --- Charger la config BMAD + locale ---
def load_config():
    config = {}
    if os.path.exists(BMAD_CONFIG_PATH):
        with open(BMAD_CONFIG_PATH, 'r') as f:
            config.update(yaml.safe_load(f))
    if os.path.exists(LOCAL_CONFIG_PATH):
        with open(LOCAL_CONFIG_PATH, 'r') as f:
            config.update(yaml.safe_load(f))
    return config
config = load_config()

api_url = config.get('openproject', {}).get('api_url', '')
api_key = config.get('openproject', {}).get('api_key', '')
project_id = config.get('openproject', {}).get('project_id')

# --- Charger les user stories BMAD ---
def load_bmad_stories():
    if not os.path.exists(BMAD_EXPORT):
        return []
    with open(BMAD_EXPORT, 'r') as f:
        return json.load(f)

# --- Récupérer les user stories OpenProject ---
def load_op_stories():
    url = f"{api_url}/projects/{project_id}/work_packages"
    resp = requests.get(url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
    if not resp.ok:
        print("Erreur API OpenProject:", resp.status_code, resp.text)
        return []
    return resp.json().get('_embedded', {}).get('elements', [])

# --- Comparer et synchroniser ---

def create_op_story(story):
    url = f"{api_url}/projects/{project_id}/work_packages"
    payload = {
        "subject": story["subject"],
        "description": {"raw": story.get("description", "")},
        "_links": {
            "type": {"href": f"/api/v3/types/2"},  # 2 = User Story (à adapter si besoin)
            "project": {"href": f"/api/v3/projects/{project_id}"}
        }
    }
    resp = requests.post(url, auth=HTTPBasicAuth('apikey', api_key), json=payload, verify=False)
    if resp.ok:
        print(f"[SYNC] User story BMAD '{story['subject']}' créée dans OpenProject (id={resp.json().get('id')})")
    else:
        print(f"[ERREUR] Création user story '{story['subject']}' : {resp.status_code} {resp.text}")

def export_op_story(story):
    # Ajoute la story OpenProject manquante dans BMAD à l'export local
    bmad_stories = load_bmad_stories()
    bmad_stories.append({
        "id": story["id"],
        "subject": story["subject"],
        "description": story.get("description", {}).get("raw", ""),
        "status": story.get("status", {}).get("name", ""),
        "type": story.get("_links", {}).get("type", {}).get("title", "User Story")
    })
    with open(BMAD_EXPORT, 'w') as f:
        json.dump(bmad_stories, f, indent=2, ensure_ascii=False)
    print(f"[SYNC] User story OpenProject '{story['subject']}' exportée dans BMAD.")

def sync_bidirectionnel():
    bmad_stories = load_bmad_stories()
    op_stories = load_op_stories()
    bmad_map = {str(s['id']): s for s in bmad_stories}
    op_map = {str(s['id']): s for s in op_stories}
    alerts = []

    # 1. Détecter les différences et générer des alertes
    for sid, bmad_story in bmad_map.items():
        op_story = op_map.get(str(sid))
        if not op_story:
            alerts.append(f"[ALERTE] User story BMAD id={sid} absente d'OpenProject.")
            create_op_story(bmad_story)
        elif bmad_story.get('subject') != op_story.get('subject'):
            alerts.append(f"[ALERTE] Différence de sujet pour id={sid}: BMAD='{bmad_story.get('subject')}' vs OP='{op_story.get('subject')}'")
    for sid, op_story in op_map.items():
        if sid not in bmad_map:
            alerts.append(f"[ALERTE] User story OpenProject id={sid} absente de BMAD.")
            export_op_story(op_story)

    # 2. Afficher les alertes
    if alerts:
        print("\n--- ALERTES DE SYNCHRONISATION ---")
        for a in alerts:
            print(a)
        print("--- FIN ALERTES ---\n")
    else:
        print("Aucune différence détectée.")

if __name__ == "__main__":
    sync_bidirectionnel()
