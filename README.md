# Release Guardian 🛡️

**AI-powered release intelligence and feature-flag automation.**

Ship boldly. Release safely.

Release Guardian is an AI-powered release management system designed to help developers identify risky code changes, manage feature-flagged releases, and respond to application failures through Flagsmith.

## The Problem

Software releases can introduce unexpected bugs, performance degradation, and production incidents. Developers often need to coordinate code changes, feature flags, monitoring, and rollback operations manually.

Release Guardian aims to simplify this process through an AI agent with human-supervised release controls.

## Current Features

- FastAPI backend.
- Flagsmith Python SDK integration.
- Feature flag evaluation.
- Flagsmith Management API authentication.
- Project information retrieval.
- Feature flag inventory and inspection.

## Planned Features

- AI-powered release risk analysis.
- Automated feature-flag configuration.
- Human approval workflow.
- Progressive feature rollout.
- Application health monitoring.
- Intelligent rollback recommendations.
- Release history and audit logging.

## Technology Stack

| Component          | Technology                         |
| ------------------ | ---------------------------------- |
| Backend            | Python, FastAPI                    |
| Feature Management | Flagsmith                          |
| HTTP Client        | HTTPX                              |
| Configuration      | python-dotenv                      |
| AI Agent           | Planned                            |
| Frontend           | Planned: React, Vite, Tailwind CSS |

## Getting Started

### 1. Clone the repository

```bash
/github.comgit clone https://YOUR_USERNAME/release-guardian.git
cd release-guardian
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Copy `.env.example` to `.env` and provide your own Flagsmith credentials.

Never commit your `.env` file.

### 5. Start the application

```bash
python -m uvicorn app.main:app --reload --port 8000
```

### 6. Open API documentation

[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

## Project Status

Currently under active development as part of the Toggle Wars Flagsmith Hackathon.

## Hackathon Track

Track 02 — AI Agents and Feature Flags.

## License

License to be selected before public release.
