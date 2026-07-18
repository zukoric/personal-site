from pathlib import Path

import frontmatter
import yaml

from app.models import CaseStudy, Resume

CONTENT_DIR = Path(__file__).parent / "content"


def load_resume() -> Resume:
    with open(CONTENT_DIR / "resume.yaml") as f:
        data = yaml.safe_load(f)
    return Resume(**data)


def load_case_studies() -> list[CaseStudy]:
    case_studies = []
    for path in sorted((CONTENT_DIR / "case_studies").glob("*.md")):
        post = frontmatter.load(path)
        case_studies.append(CaseStudy(**post.metadata, body=post.content))
    return case_studies
