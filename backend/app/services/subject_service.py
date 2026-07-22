from sqlalchemy.orm import Session

from app.models.subject import Subject


def create_subject(db: Session, data, teacher_id: int):
    subject = Subject(
        name=data.name,
        teacher_id=teacher_id,
    )

    db.add(subject)
    db.commit()
    db.refresh(subject)

    return subject


def get_subjects(db: Session, teacher_id: int):
    return (
        db.query(Subject)
        .filter(Subject.teacher_id == teacher_id)
        .all()
    )


def get_subject(db: Session, subject_id: int, teacher_id: int):
    return (
        db.query(Subject)
        .filter(
            Subject.id == subject_id,
            Subject.teacher_id == teacher_id,
        )
        .first()
    )


def update_subject(db: Session, subject_id: int, data, teacher_id: int):
    subject = get_subject(
        db,
        subject_id,
        teacher_id,
    )

    if not subject:
        return None

    subject.name = data.name

    db.commit()
    db.refresh(subject)

    return subject


def delete_subject(db: Session, subject_id: int, teacher_id: int):
    subject = get_subject(
        db,
        subject_id,
        teacher_id,
    )

    if not subject:
        return False

    db.delete(subject)
    db.commit()

    return True
