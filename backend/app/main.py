from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import screen_time, reflections, challenges

app = FastAPI(
    title="Rawda API",
    description="Digital Detox for Ramadan API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(screen_time.router, prefix="/api", tags=["screen-time"])
app.include_router(reflections.router, prefix="/api", tags=["reflections"])
app.include_router(challenges.router, prefix="/api", tags=["challenges"])

@app.get("/")
async def root():
    return {"message": "Rawda API - Digital Detox for Ramadan"}
