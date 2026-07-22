from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_teacher
from app.models.teacher import Teacher

from app.schemas.subject import (
    SubjectCreate,
    SubjectUpdate,
    SubjectResponse,
)

from app.services.subject_service import (
    create_subject,
    get_subjects,
    update_subject,
    delete_subject,
)

router = APIRouter(
    prefix="/subjects",
    tags=["Subjects"],
)


@router.post("/", response_model=SubjectResponse)
def add_subject(
    subject: SubjectCreate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return create_subject(
        db,
        subject,
        teacher.id,
    )


@router.get("/")
def all_subjects(
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_subjects(
        db,
        teacher.id,
    )


@router.put("/{subject_id}")
def edit_subject(
    subject_id: int,
    data: SubjectUpdate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    subject = update_subject(
        db,
        subject_id,
        data,
        teacher.id,
    )

    if not subject:
        raise HTTPException(
            status_code=404,
            detail="Subject not found",
        )

    return subject


@router.delete("/{subject_id}")
def remove_subject(
    subject_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    if not delete_subject(
        db,
        subject_id,
        teacher.id,
    ):
        raise HTTPException(
            status_code=404,
            detail="Subject not found",
        )

    return {
        "message": "Deleted"
    }
