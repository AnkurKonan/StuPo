from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.timetable import (
    TimetableCreate,
    TimetableUpdate,
    TimetableResponse,
)

from app.services.timetable_service import (
    create_timetable,
    get_timetables,
    get_timetable,
    update_timetable,
    delete_timetable,
)

router = APIRouter(
    prefix="/timetable",
    tags=["Timetable"],
)


@router.post("/", response_model=TimetableResponse)
def add_timetable(
    data: TimetableCreate,
    db: Session = Depends(get_db),
):
    return create_timetable(
        db,
        data,
    )


@router.get("/")
def all_timetables(
    db: Session = Depends(get_db),
):
    return get_timetables(db)


@router.get("/{timetable_id}", response_model=TimetableResponse)
def one_timetable(
    timetable_id: int,
    db: Session = Depends(get_db),
):
    timetable = get_timetable(
        db,
        timetable_id,
    )

    if not timetable:
        raise HTTPException(
            status_code=404,
            detail="Timetable not found",
        )

    return timetable


@router.put("/{timetable_id}", response_model=TimetableResponse)
def edit_timetable(
    timetable_id: int,
    data: TimetableUpdate,
    db: Session = Depends(get_db),
):
    timetable = update_timetable(
        db,
        timetable_id,
        data,
    )

    if not timetable:
        raise HTTPException(
            status_code=404,
            detail="Timetable not found",
        )

    return timetable


@router.delete("/{timetable_id}")
def remove_timetable(
    timetable_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_timetable(
        db,
        timetable_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Timetable not found",
        )

    return {
        "message": "Timetable deleted"
    }
