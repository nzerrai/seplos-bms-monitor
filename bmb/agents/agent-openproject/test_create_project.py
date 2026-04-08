
import requests
import yaml
import requests
from requests.auth import HTTPBasicAuth


import os
config_path = os.path.join(os.path.dirname(__file__), 'config.yaml')
with open(config_path) as f:
    config = yaml.safe_load(f)

api_url = config["openproject"]["api_url"]
api_key = config["openproject"]["api_key"]

# Compose the correct endpoint for /projects
if api_url.endswith("/api/v3"):
    url = api_url + "/projects"
elif "/api/v3" in api_url:
    url = api_url.split("/api/v3")[0] + "/api/v3/projects"
else:
    url = api_url.rstrip("/") + "/api/v3/projects"

payload = {
    "name": "seplos-bms-monitor 5",
    "identifier": "seplos-bms-monitor-5",
    "description": {"raw": "Projet créé via l’agent BMB (id 5)."}
}

response = requests.post(url, auth=HTTPBasicAuth('apikey', api_key), json=payload, verify=False)
print("Url:", url)
print("Status:", response.status_code)
print(response.json() if response.ok else response.text)
