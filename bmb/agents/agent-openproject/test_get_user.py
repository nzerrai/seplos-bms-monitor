
import requests
import yaml
import os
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

# Compose the correct endpoint for /users/me
if api_url.endswith("/api/v3"):
    url = api_url + "/users/me"
elif "/api/v3" in api_url:
    url = api_url.split("/api/v3")[0] + "/api/v3/users/me"
else:
    url = api_url.rstrip("/") + "/api/v3/users/me"

response = requests.get(url, auth=HTTPBasicAuth('apikey', api_key), verify=False)
print("Url:", url)
print("Key:", api_key)
print("Status:", response.status_code)
print(response.json() if response.ok else response.text)