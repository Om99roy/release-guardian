# Release Guardian Frontend

React + Vite + Tailwind CSS 4 dashboard for the Toggle Wars Track 02 project.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Release Guardian FastAPI backend running on `http://127.0.0.1:8000`

## Setup

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

The Vite development server proxies `/api/*` requests to the FastAPI backend at `http://127.0.0.1:8000`, so the browser does not need Flagsmith credentials and CORS configuration is not required for local development.

## Live API endpoints used

- `GET /api/health`
- `GET /api/flagsmith/projects`
- `GET /api/flagsmith/features`
- `GET /api/flags`

The Feature Flags page combines the Management API feature inventory with the Python SDK's effective evaluation. Project-level `default_enabled` and effective Development SDK state are displayed separately.

## Frontend-only previews

Release drafts are stored in component state only. Risk Analyzer prepares a UI preview but does not call an AI model. Incidents and Activity show empty states until the corresponding backend integrations are implemented.

No Flagsmith secrets belong in frontend environment files. The Management API token and SDK key must remain on the backend.
