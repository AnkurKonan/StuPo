from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.exam import (
    ExamCreate,
    ExamUpdate,
    ExamResponse,
)

from app.services.exam_service import (
    create_exam,
    get_exams,
    get_exam,
    update_exam,
    delete_exam,
)

router = APIRouter(
    prefix="/exams",
    tags=["Exams"],
)


@router.post("/", response_model=ExamResponse)
def add_exam(
    exam: ExamCreate,
    db: Session = Depends(get_db),
):
    return create_exam(
        db,
        exam,
    )


@router.get("/", response_model=list[ExamResponse])
def all_exams(
    db: Session = Depends(get_db),
):
    return get_exams(db)


@router.get("/{exam_id}", response_model=ExamResponse)
def one_exam(
    exam_id: int,
    db: Session = Depends(get_db),
):
    exam = get_exam(
        db,
        exam_id,
    )

    if not exam:
        raise HTTPException(
            status_code=404,
            detail="Exam not found",
        )

    return exam


@router.put("/{exam_id}", response_model=ExamResponse)
def edit_exam(
    exam_id: int,
    data: ExamUpdate,
    db: Session = Depends(get_db),
):
    exam = update_exam(
        db,
        exam_id,
        data,
    )

    if not exam:
        raise HTTPException(
            status_code=404,
            detail="Exam not found",
        )

    return exam


@router.delete("/{exam_id}")
def remove_exam(
    exam_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_exam(
        db,
        exam_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Exam not found",
        )

    return {
        "message": "Exam deleted"
    }
