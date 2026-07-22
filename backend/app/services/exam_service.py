from sqlalchemy.orm import Session

from app.models.exam import Exam


def create_exam(db: Session, data):
    exam = Exam(**data.model_dump())

    db.add(exam)
    db.commit()
    db.refresh(exam)

    return exam


def get_exams(db: Session):
    return db.query(Exam).all()


def get_exam(db: Session, exam_id: int):
    return (
        db.query(Exam)
        .filter(Exam.id == exam_id)
        .first()
    )


def update_exam(db: Session, exam_id: int, data):
    exam = get_exam(db, exam_id)

    if not exam:
        return None

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(exam, key, value)

    db.commit()
    db.refresh(exam)

    return exam


def delete_exam(db: Session, exam_id: int):
    exam = get_exam(db, exam_id)

    if not exam:
        return False

    db.delete(exam)
    db.commit()

    return True
