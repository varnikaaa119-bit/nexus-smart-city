from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="NEXUS AI Engine",
    description="Urban intelligence and traffic prediction service",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/")
async def root():
    return {
        "success": True,
        "message": "NEXUS AI Engine is running",
        "service": "nexus-ai-engine",
    }


@app.get("/health")
async def health():
    return {
        "success": True,
        "service": "nexus-ai-engine",
        "status": "healthy",
        "model_status": "NOT_TRAINED",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
