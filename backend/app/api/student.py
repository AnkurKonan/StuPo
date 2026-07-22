from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_teacher
from app.models.teacher import Teacher

from app.schemas.student import (
    StudentCreate,
    StudentUpdate,
    StudentResponse,
)

from app.services.student_service import (
    create_student,
    get_students,
    get_student,
    update_student,
    delete_student,
)

router = APIRouter(
    prefix="/students",
    tags=["Students"],
)


@router.post("/", response_model=StudentResponse)
def add_student(
    student: StudentCreate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return create_student(
        db,
        student,
        teacher.id,
    )


@router.get("/")
def all_students(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: str | None = None,
    student_class: str | None = None,
    section: str | None = None,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_students(
        db,
        page,
        limit,
        search,
        student_class,
        section,
        teacher.id,
    )


@router.get("/{student_id}", response_model=StudentResponse)
def one_student(
    student_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    student = get_student(
        db,
        student_id,
        teacher.id,
    )

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return student


@router.put("/{student_id}", response_model=StudentResponse)
def edit_student(
    student_id: int,
    data: StudentUpdate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    student = update_student(
        db,
        student_id,
        data,
        teacher.id,
    )

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return student


@router.delete("/{student_id}")
def remove_student(
    student_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    deleted = delete_student(
        db,
        student_id,
        teacher.id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return {
        "message": "Student deleted"
    }
