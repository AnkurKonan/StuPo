from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_teacher
from app.models.teacher import Teacher

from app.services.analytics_service import (
    get_marks_chart,
)

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"],
)


@router.get("/marks")
def marks_chart(
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_marks_chart(
        db,
        teacher.id,
    )
