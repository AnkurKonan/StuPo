from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_teacher

from app.models.teacher import Teacher

from app.schemas.mark import (
    MarkCreate,
    MarkUpdate,
    MarkResponse,
)

from app.services.mark_service import (
    create_mark,
    get_marks,
    get_mark,
    update_mark,
    delete_mark,
)

router = APIRouter(
    prefix="/marks",
    tags=["Marks"],
)


@router.post("/", response_model=MarkResponse)
def add_mark(
    data: MarkCreate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    mark = create_mark(
        db,
        data,
        teacher.id,
    )

    if not mark:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return mark


@router.get("/", response_model=list[MarkResponse])
def all_marks(
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    return get_marks(
        db,
        teacher.id,
    )


@router.get("/{mark_id}", response_model=MarkResponse)
def one_mark(
    mark_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    mark = get_mark(
        db,
        mark_id,
        teacher.id,
    )

    if not mark:
        raise HTTPException(
            status_code=404,
            detail="Mark not found",
        )

    return mark


@router.put("/{mark_id}", response_model=MarkResponse)
def edit_mark(
    mark_id: int,
    data: MarkUpdate,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    mark = update_mark(
        db,
        mark_id,
        data,
        teacher.id,
    )

    if not mark:
        raise HTTPException(
            status_code=404,
            detail="Mark not found",
        )

    return mark


@router.delete("/{mark_id}")
def remove_mark(
    mark_id: int,
    db: Session = Depends(get_db),
    teacher: Teacher = Depends(get_current_teacher),
):
    deleted = delete_mark(
        db,
        mark_id,
        teacher.id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Mark not found",
        )

    return {
        "message": "Mark deleted"
    }
