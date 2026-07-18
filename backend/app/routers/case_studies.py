from fastapi import APIRouter, HTTPException

from app.content_loader import load_case_studies

router = APIRouter()


@router.get("/api/case-studies")
async def read_case_studies():
    return load_case_studies()


@router.get("/api/case-studies/{slug}")
async def read_case_study(slug: str):
    for case_study in load_case_studies():
        if case_study.slug == slug:
            return case_study
    raise HTTPException(status_code=404, detail="Case study not found")
