import os
from datetime import datetime
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from .routes.auth import router as auth_router
from .routes.prices import router as prices_router
from .core.auth import get_current_user


class HealthResponse(BaseModel):
    status: str
    timestamp: str


app = FastAPI(title="Crypto Dashboard API", version="0.1.0")


# CORS configuration
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routers
app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(prices_router, prefix="/prices", tags=["prices"])


@app.get("/health", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse(status="ok", timestamp=datetime.utcnow().isoformat() + "Z")


@app.get("/profile")
async def profile(current_user=Depends(get_current_user)):
    return {
        "id": current_user["id"],
        "email": current_user["email"],
        "full_name": current_user.get("full_name", "")
    }


