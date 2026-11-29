from fastapi import FastAPI, HTTPException
import httpx
from app.integrations.flagsmith import list_features
from app.integrations.flagsmith import (
    evaluate_flags,
    get_projects
)


# Intialize the app method

app = FastAPI()

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "application": "Release Guardian"
    }


@app.get("/api/flags")
def read_flags():
    try:
        return {
            "connected": True,
            "flags": evaluate_flags()
        }

    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail=f"Flag evaluation failed: {error}"
        )


@app.get("/api/flagsmith/features")
def read_features():
    try:
        return {
            "connected": True,
            "features": list_features()
        }

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=error.response.status_code,
            detail="Unable to retrieve Flagsmith features"
        )

@app.get("/api/flagsmith/projects")
def read_projects():
    try:
        return {
            "connected": True,
            "projects": get_projects()
        }

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=error.response.status_code,
            detail="Flagsmith Management API request failed"
        )

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to Flagsmith Management API"
        )