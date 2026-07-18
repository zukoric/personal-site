from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import case_studies, resume

app = FastAPI(title="Ricardo Munoz - Personal Site API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume.router)
app.include_router(case_studies.router)
