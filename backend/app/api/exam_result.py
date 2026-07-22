from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.core.security import get_current_teacher
from app.models.teacher import Teacher

from app.schemas.exam_result import (
    ExamResultCreate,
    ExamResultUpdate,
    ExamResultResponse,
)

from app.services.exam_result_service import (
    create_exam_result,
    get_exam_results,
    get_exam_result,
    update_exam_result,
    delete_exam_result,
)

router = APIRouter(
    prefix="/exam-results",
    tags=["Exam Results"],
)


@router.post(
    "/",
    response_model=ExamResultResponse,
)
def add_exam_result(
    data: ExamResultCreate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    result = create_exam_result(
        db,
        data,
        teacher.id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return result


@router.get(
    "/",
    response_model=list[ExamResultResponse],
)
def all_exam_results(
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_exam_results(
        db,
        teacher.id,
    )


@router.get(
    "/{result_id}",
    response_model=ExamResultResponse,
)
def one_exam_result(
    result_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    result = get_exam_result(
        db,
        result_id,
        teacher.id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Exam result not found",
        )

    return result


@router.put(
    "/{result_id}",
    response_model=ExamResultResponse,
)
def edit_exam_result(
    result_id: int,
    data: ExamResultUpdate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    result = update_exam_result(
        db,
        result_id,
        data,
        teacher.id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Exam result not found",
        )

    return result


@router.delete(
    "/{result_id}",
)
def remove_exam_result(
    result_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    deleted = delete_exam_result(
        db,
        result_id,
        teacher.id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Exam result not found",
        )

    return {
        "message": "Exam result deleted"
    }
