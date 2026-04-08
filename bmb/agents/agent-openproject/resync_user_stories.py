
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

def get_project_id_by_name_or_create(name):
    url = f"{api_url}/projects"
    r = requests.get(url, headers={'Authorization': f'Basic apikey:{api_key}'})
    if r.ok:
        for p in r.json().get('_embedded', {}).get('elements', []):
            if p.get('name') == name:
                return p.get('id')
    # Si le projet n'existe pas, le créer
    print(f"Projet '{name}' introuvable. Création en cours...")
    create_url = f"{api_url}/projects"
    payload = {"name": name, "identifier": name.lower().replace(' ', '-')}
    create_resp = requests.post(
        create_url,
        json=payload,
        auth=HTTPBasicAuth('apikey', api_key),
        headers={'Content-Type': 'application/json'}
    )
    if create_resp.ok:
        new_proj = create_resp.json()
        print(f"Projet '{name}' créé avec l'ID {new_proj.get('id')}")
        return new_proj.get('id')
    elif create_resp.status_code == 422 and 'identifiant a déjà été pris' in create_resp.text.lower():
        print(f"Projet '{name}' existe déjà. Recherche de l'ID...")
        # Recherche l'ID du projet existant
        url = f"{api_url}/projects"
        r = requests.get(url, headers={'Authorization': f'Basic apikey:{api_key}'})
        if r.ok:
            print("Liste des projets trouvés :")
            for p in r.json().get('_embedded', {}).get('elements', []):
                print(f"  - id={p.get('id')} | name='{p.get('name')}' | identifier='{p.get('identifier')}'")
            for p in r.json().get('_embedded', {}).get('elements', []):
                if p.get('name') == name or p.get('identifier') == name.lower().replace(' ', '-'):
                    print(f"Projet existant trouvé avec l'ID {p.get('id')}")
                    return p.get('id')
            print("Aucun projet correspondant trouvé. (nom/identifiant)")
        raise Exception(f"Projet '{name}' existe déjà mais impossible de retrouver son ID.")
    else:
        raise Exception(f"Impossible de créer le projet '{name}': {create_resp.status_code} {create_resp.text}")

if project_name and not project_id:
    project_id = get_project_id_by_name_or_create(project_name)
if not project_id:
    raise Exception("Aucun project_id défini. Passez-le en argument ou configurez-le dans BMAD ou config locale.")

base_url = api_url.split("/api/v3")[0] + "/api/v3"

# 1. Récupérer tous les epics (type Epic ou Task parent)
def get_epics():
    # Filtre parent vide (tous les work packages sans parent, donc les epics racines)
    url = f"{base_url}/projects/{project_id}/work_packages"
    resp = requests.get(url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
    print("DEBUG get_epics response:", resp.status_code, resp.text)
    data = resp.json() if resp.ok else {}
    if '_embedded' not in data:
        return []
    return [wp for wp in data['_embedded']['elements'] if wp['_links']['type']['title'].lower() in ["epic", "user story", "task"]]

# 2. Pour chaque epic, récupérer ses user stories enfants
def get_children(epic_id):
    url = f"{base_url}/work_packages/{epic_id}/children"
    resp = requests.get(url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
    return resp.json()['_embedded']['elements'] if resp.ok else []

# 3. Afficher la hiérarchie et détecter les incohérences
def resync():
    epics = get_epics()
    for epic in epics:
        print(f"Epic: {epic['subject']} (id={epic['id']})")
        children = get_children(epic['id'])
        if not children:
            print("  Aucun enfant (user story) trouvé.")
        for child in children:
            print(f"  - User Story: {child['subject']} (id={child['id']})")

if __name__ == "__main__":
    resync()
