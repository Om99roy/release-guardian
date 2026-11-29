import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
from app.integrations.flagsmith import list_features
from app.integrations.flagsmith import (
    evaluate_flags,
    get_projects
)


# Intialize the app method

app = FastAPI(
    title="Release Guardian",
    description="AI-powered release intelligence and feature-flag automation",
    version="0.1.0"
)

#allowed_origins = [
 #   origin.strip().rstrip("/")
  #  for origin in os.getenv(
   #     "ALLOWED_ORIGINS",
    #    "http://localhost:5173," 
     #   "http://localhost:5174"
    #).split(",")
    #if origin.strip()
#]
origins = [
    "https://release-guardian-ui.onrender.com",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
@app.get('/api/health')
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