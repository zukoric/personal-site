from fastapi import APIRouter
from app.content_loader import load_resume

router = APIRouter()


@router.get("/api/resume")
async def read_resume():
    return load_resume()