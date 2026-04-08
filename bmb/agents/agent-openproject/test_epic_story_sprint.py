
import yaml
import os
import sys
import requests
from requests.auth import HTTPBasicAuth

# Charger la config BMAD + locale
BMAD_CONFIG_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../_bmad/bmb/config.yaml'))
LOCAL_CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.yaml')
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

# Permettre de passer le projet cible dynamiquement
project_id = None
project_name = None
if len(sys.argv) > 1:
    arg = sys.argv[1]
    if arg.isdigit():
        project_id = int(arg)
    else:
        project_name = arg
else:
    project_id = config.get('openproject', {}).get('project_id')
    project_name = config.get('openproject', {}).get('project_name')

# Résoudre l'id du projet si on a le nom
def get_project_id_by_name(name):
    url = f"{api_url}/projects"
    r = requests.get(url, headers={'Authorization': f'Basic apikey:{api_key}'})
    if r.ok:
        for p in r.json().get('_embedded', {}).get('elements', []):
            if p.get('name') == name:
                return p.get('id')
    raise Exception(f"Projet '{name}' introuvable sur OpenProject.")

if project_name and not project_id:
    project_id = get_project_id_by_name(project_name)
if not project_id:
    raise Exception("Aucun project_id défini. Passez-le en argument ou configurez-le dans BMAD ou config locale.")

# Helper pour construire les URLs
base_url = api_url.split("/api/v3")[0] + "/api/v3"

def get_type_id(type_name):
    url = f"{base_url}/projects/{project_id}/types"
    resp = requests.get(url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
    for t in resp.json()['_embedded']['elements']:
        if t['name'].lower() == type_name.lower():
            return t['id']
    return None

def create_work_package(subject, type_id, parent_id=None, version_id=None):
    url = f"{base_url}/projects/{project_id}/work_packages"
    payload = {
        "subject": subject,
        "_links": {
            "type": {"href": f"/api/v3/types/{type_id}"},
            "project": {"href": f"/api/v3/projects/{project_id}"}
        }
    }
    if parent_id:
        payload["_links"]["parent"] = {"href": f"/api/v3/work_packages/{parent_id}"}
    if version_id:
        payload["_links"]["version"] = {"href": f"/api/v3/versions/{version_id}"}
    resp = requests.post(url, auth=HTTPBasicAuth('apikey', api_key), json=payload, verify=False)
    print(f"Create {subject} (type {type_id}) -> Status: {resp.status_code}")
    print(resp.json() if resp.ok else resp.text)
    return resp.json()["id"] if resp.ok else None

def create_version(name):
    url = f"{base_url}/projects/{project_id}/versions"
    payload = {"name": name}
    resp = requests.post(url, auth=HTTPBasicAuth('apikey', api_key), json=payload, verify=False)
    print(f"Create version {name} -> Status: {resp.status_code}")
    print(resp.json() if resp.ok else resp.text)
    return resp.json()["id"] if resp.ok else None

# 1. Créer un epic
id_epic = create_work_package("Epic Fonctionnalité X", get_type_id("Epic"))
# 2. Créer un sprint (version)
id_sprint = create_version("Sprint 1")
# 3. Créer des user stories enfants de l’epic et assignées au sprint
for i in range(1, 4):
    create_work_package(f"User Story {i}", get_type_id("User Story") or get_type_id("Task"), parent_id=id_epic, version_id=id_sprint)
