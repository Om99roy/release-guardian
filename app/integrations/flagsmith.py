import httpx
from flagsmith import Flagsmith

from app.core.config import(
    get_env,
    FLAGSMITH_API_URL
)

def evaluate_flags():
    env_key = get_env(
        'FLAGSMITH_ENVIRONMENT_KEY'
    )

    client = Flagsmith(environment_key=env_key)
    flags = client.get_environment_flags()

    # check for flags enabled..

    return {
        "show_demo_button": flags.is_feature_enabled(
            "show_demo_button"
        ),
        "new_payment_flow": flags.is_feature_enabled(
            "new_payment_flow"
        )
    }

# Verify the API management..
def get_projects():
    api_key = get_env('FLAGSMITH_API_KEY')
    headers = {
        'Authorization': f'Api-Key {api_key}',
        'content-type': 'application/json'
    }

    response = httpx.get(
        f"{FLAGSMITH_API_URL}/api/v1/projects/",
        headers=headers,
        timeout=15
    )

    response.raise_for_status()
    data = response.json()

    # check for instance results
    if isinstance(data, dict):
        data = data.get("results", [])

    return [
        {
            "id": project.get("id"),
            "name": project.get("name")
        }
        for project in data
    ]

def list_features():
    """List all feature flags in our Flagsmith project."""

    api_key = get_env("FLAGSMITH_API_KEY")
    project_id = get_env("FLAGSMITH_PROJECT_ID")

    headers = {
        "Authorization": f"Api-Key {api_key}",
        "Content-Type": "application/json"
    }

    response = httpx.get(
        f"{FLAGSMITH_API_URL}/api/v1/projects/{project_id}/features/",
        headers=headers,
        timeout=15
    )

    response.raise_for_status()

    data = response.json()

    if isinstance(data, dict):
        data = data.get("results", [])

    return data