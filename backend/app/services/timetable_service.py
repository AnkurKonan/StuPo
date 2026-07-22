from sqlalchemy.orm import Session

from app.models.timetable import Timetable


def create_timetable(db: Session, data):
    timetable = Timetable(**data.model_dump())

    db.add(timetable)
    db.commit()
    db.refresh(timetable)

    return timetable


def get_timetables(db: Session):
    return db.query(Timetable).all()


def get_timetable(db: Session, timetable_id: int):
    return (
        db.query(Timetable)
        .filter(Timetable.id == timetable_id)
        .first()
    )


def update_timetable(
    db: Session,
    timetable_id: int,
    data,
):
    timetable = get_timetable(
        db,
        timetable_id,
    )

    if not timetable:
        return None

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(timetable, key, value)

    db.commit()
    db.refresh(timetable)

    return timetable


def delete_timetable(
    db: Session,
    timetable_id: int,
):
    timetable = get_timetable(
        db,
        timetable_id,
    )

    if not timetable:
        return False

    db.delete(timetable)
    db.commit()

    return True
