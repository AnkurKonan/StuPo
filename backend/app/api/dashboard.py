from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_teacher
from app.models.teacher import Teacher

from app.services.dashboard_service import get_dashboard

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get("/")
def dashboard(
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_dashboard(
        db,
        teacher.id,
    )
