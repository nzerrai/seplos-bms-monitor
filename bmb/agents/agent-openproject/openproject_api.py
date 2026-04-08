import requests


class OpenProjectAPI:
    def __init__(self, api_url, api_key, project_id=None, project_name=None):
        self.api_url = api_url.rstrip('/')
        self.api_key = api_key
        self.project_id = project_id
        self.project_name = project_name
        import base64
        self.auth = ('apikey', self.api_key)
        credentials = f"apikey:{self.api_key}".encode('utf-8')
        b64_credentials = base64.b64encode(credentials).decode('utf-8')
        self.headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': f'Basic {b64_credentials}'
        }
        # Si project_name fourni mais pas project_id, le chercher
        if self.project_name and not self.project_id:
            self.project_id = self.get_project_id_by_name(self.project_name)

    def get_project_id_by_name(self, name):
        url = f"{self.api_url}/projects"
        r = requests.get(url, headers=self.headers, auth=self.auth, verify=False)
        if r.ok:
            for p in r.json().get('_embedded', {}).get('elements', []):
                if p.get('name') == name:
                    return p.get('id')
        raise Exception(f"Projet '{name}' introuvable sur OpenProject.")

    def get_current_user(self):
        url = f"{self.api_url}/users/me"
        response = requests.get(url, headers=self.headers, auth=self.auth, verify=False)
        return response.status_code, response.json() if response.ok else response.text

    def test_connection(self):
        url = f"{self.api_url}/projects"
        response = requests.get(url, headers=self.headers, auth=self.auth, verify=False)
        return response.status_code, response.json() if response.ok else response.text

    def create_project(self, name, identifier, description=None):
        url = f"{self.api_url}/projects"
        data = {
            "name": name,
            "identifier": identifier
        }
        if description:
            data["description"] = {"raw": description}
        response = requests.post(url, headers=self.headers, json=data, auth=self.auth, verify=False)
        return response.status_code, response.json() if response.ok else response.text
    def get_project_id(self):
        return self.project_id
