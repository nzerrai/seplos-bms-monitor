import yaml
from openproject_api import OpenProjectAPI

with open('config.yaml', 'r') as f:
    config = yaml.safe_load(f)

api_url = config['openproject']['api_url']
api_key = config['openproject']['api_key']

api = OpenProjectAPI(api_url, api_key)
status, result = api.test_connection()
print(f"Status: {status}")
print(result)
