from typing import Optional
from pydantic import BaseModel

class Experience(BaseModel):
    company: str
    company_url: Optional[str] = None
    location: Optional[str] = None
    job_title: str
    start_date: str
    end_date: Optional[str] = None
    bullets: list[str]

class SkillGroup(BaseModel):
    category: str
    skills: list[str]

class Education(BaseModel):
    school: str
    degree: str
    start_date: str
    end_date: Optional[str] = None

class Resume(BaseModel):
    name: str
    location: str
    email: str
    phone: str
    linkedin_url: str
    summary: str
    experience: list[Experience]
    skills: list[SkillGroup]
    education: list[Education]

class CaseStudy(BaseModel):
    slug: str
    title: str
    summary: str
    tags: list[str]
    company: Optional[str] = None
    date_range: Optional[str] = None
    body: str