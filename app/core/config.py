import os
from pathlib import Path
from dotenv import load_dotenv

# Locate the project root
BASE_DIR = Path(__file__).resolve().parents[2]

# Load the project's .env file
load_dotenv(
    dotenv_path=BASE_DIR / ".env",
    override=True
)

def get_env(name: str) -> str:
    check = os.getenv(name)

    # checking proper configured env.
    if not check:
        raise RuntimeError(
            f'Environment keys not configured: {name}'
        )

    return check.strip()

FLAGSMITH_API_URL = os.getenv(
    'FLAGSMITH_API_URL',
    'https://api.flagsmith.com'
).rstrip('/')