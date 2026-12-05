"""FastAPI app: JSON API under /api, device photos under /images."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .db import SEED_DIR, init_db
from .routes import api

app = FastAPI(title="Take Ownership")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api, prefix="/api")

# The image field is a path relative to seed/, e.g. "images/macbook-air-m1.jpg".
app.mount("/images", StaticFiles(directory=SEED_DIR / "images"), name="images")


@app.on_event("startup")
def _startup():
    init_db()
