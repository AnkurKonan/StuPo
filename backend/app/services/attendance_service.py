from sqlalchemy.orm import Session

from app.models.attendance import Attendance


def create_attendance(db: Session, data):
    attendance = Attendance(**data.model_dump())

    db.add(attendance)
    db.commit()
    db.refresh(attendance)

    return attendance


def get_attendance(db: Session):
    return db.query(Attendance).all()


def get_one_attendance(db: Session, attendance_id: int):
    return (
        db.query(Attendance)
        .filter(Attendance.id == attendance_id)
        .first()
    )


def update_attendance(
    db: Session,
    attendance_id: int,
    data,
):
    attendance = get_one_attendance(
        db,
        attendance_id,
    )

    if not attendance:
        return None

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(attendance, key, value)

    db.commit()
    db.refresh(attendance)

    return attendance


def delete_attendance(
    db: Session,
    attendance_id: int,
):
    attendance = get_one_attendance(
        db,
        attendance_id,
    )

    if not attendance:
        return False

    db.delete(attendance)
    db.commit()

    return True
