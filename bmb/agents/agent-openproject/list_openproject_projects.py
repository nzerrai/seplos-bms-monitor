import requests
import yaml
from requests.auth import HTTPBasicAuth

# Charger la configuration
with open('config.yaml', 'r') as f:
    config = yaml.safe_load(f)

api_url = config['openproject']['api_url'].replace('/users/me', '')
api_key = config['openproject']['api_key']

headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
}
auth = HTTPBasicAuth('apikey', api_key)

# Lister tous les projets et afficher leurs identifiants
r = requests.get(f"{api_url}/projects", headers=headers, auth=auth)
r.raise_for_status()
projects = r.json()['_embedded']['elements']
print("Identifiants des projets disponibles :")
for p in projects:
    print(f"Nom: {p['name']}, Identifiant: {p['identifier']}, ID: {p['id']}")
