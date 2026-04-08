import yaml
import requests
from requests.auth import HTTPBasicAuth

with open("config.yaml") as f:
    config = yaml.safe_load(f)

api_url = config["openproject"]["api_url"]
api_key = config["openproject"]["api_key"]

# Récupérer l'id du projet créé précédemment (à adapter si besoin)
project_identifier = "seplos-bms-monitor"


# Récupérer les types disponibles pour le projet
if api_url.endswith("/api/v3"):
    types_url = api_url.replace("/api/v3", f"/api/v3/projects/{project_identifier}/types")
elif "/api/v3" in api_url:
    types_url = api_url.split("/api/v3")[0] + f"/api/v3/projects/{project_identifier}/types"
else:
    types_url = api_url.rstrip("/") + f"/api/v3/projects/{project_identifier}/types"

resp_types = requests.get(types_url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
print("Types URL:", types_url)
print("Types status:", resp_types.status_code)
if not resp_types.ok:
    print(resp_types.text)
    exit(1)
types = resp_types.json()['_embedded']['elements']

# Créer un work package pour chaque type
for t in types:
    type_id = t['id']
    type_name = t['name']
    payload = {
        "subject": f"Test {type_name}",
        "_links": {
            "type": {"href": f"/api/v3/types/{type_id}"},
            "project": {"href": f"/api/v3/projects/{project_identifier}"}
        },
        "description": {"raw": f"Créé automatiquement pour le type {type_name}."}
    }
    # L’endpoint correct est /api/v3/projects/{identifier}/work_packages
    if api_url.endswith("/api/v3"):
        wp_url = api_url.replace("/api/v3", f"/api/v3/projects/{project_identifier}/work_packages")
    elif "/api/v3" in api_url:
        wp_url = api_url.split("/api/v3")[0] + f"/api/v3/projects/{project_identifier}/work_packages"
    else:
        wp_url = api_url.rstrip("/") + f"/api/v3/projects/{project_identifier}/work_packages"
    resp = requests.post(wp_url, auth=HTTPBasicAuth('apikey', api_key), json=payload, verify=False)
    print(f"Type: {type_name} (id={type_id}) -> Status: {resp.status_code}")
    print(resp.json() if resp.ok else resp.text)
