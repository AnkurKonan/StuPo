from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.attendance import (
    AttendanceCreate,
    AttendanceUpdate,
    AttendanceResponse,
)

from app.services.attendance_service import (
    create_attendance,
    get_attendance,
    get_one_attendance,
    update_attendance,
    delete_attendance,
)

router = APIRouter(
    prefix="/attendance",
    tags=["Attendance"],
)


@router.post("/", response_model=AttendanceResponse)
def add_attendance(
    data: AttendanceCreate,
    db: Session = Depends(get_db),
):
    return create_attendance(
        db,
        data,
    )


@router.get("/", response_model=list[AttendanceResponse])
def all_attendance(
    db: Session = Depends(get_db),
):
    return get_attendance(db)


@router.get("/{attendance_id}", response_model=AttendanceResponse)
def one_attendance(
    attendance_id: int,
    db: Session = Depends(get_db),
):
    attendance = get_one_attendance(
        db,
        attendance_id,
    )

    if not attendance:
        raise HTTPException(
            status_code=404,
            detail="Attendance not found",
        )

    return attendance


@router.put("/{attendance_id}", response_model=AttendanceResponse)
def edit_attendance(
    attendance_id: int,
    data: AttendanceUpdate,
    db: Session = Depends(get_db),
):
    attendance = update_attendance(
        db,
        attendance_id,
        data,
    )

    if not attendance:
        raise HTTPException(
            status_code=404,
            detail="Attendance not found",
        )

    return attendance


@router.delete("/{attendance_id}")
def remove_attendance(
    attendance_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_attendance(
        db,
        attendance_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Attendance not found",
        )

    return {
        "message": "Attendance deleted"
    }
