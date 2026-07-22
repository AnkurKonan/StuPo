from sqlalchemy.orm import Session

from app.models.exam_result import ExamResult
from app.models.student import Student


def create_exam_result(
    db: Session,
    data,
    teacher_id,
):

    student = (
        db.query(Student)
        .filter(
            Student.id == data.student_id,
            Student.teacher_id == teacher_id,
        )
        .first()
    )

    if not student:
        return None

    result = ExamResult(
        **data.model_dump()
    )

    db.add(result)
    db.commit()
    db.refresh(result)

    return result


def get_exam_results(
    db: Session,
    teacher_id,
):

    return (
        db.query(ExamResult)
        .join(Student)
        .filter(
            Student.teacher_id == teacher_id
        )
        .all()
    )


def get_exam_result(
    db: Session,
    result_id,
    teacher_id,
):

    return (
        db.query(ExamResult)
        .join(Student)
        .filter(
            ExamResult.id == result_id,
            Student.teacher_id == teacher_id,
        )
        .first()
    )


def update_exam_result(
    db: Session,
    result_id,
    data,
    teacher_id,
):

    result = get_exam_result(
        db,
        result_id,
        teacher_id,
    )

    if not result:
        return None

    for key, value in data.model_dump().items():
        setattr(result, key, value)

    db.commit()
    db.refresh(result)

    return result


def delete_exam_result(
    db: Session,
    result_id,
    teacher_id,
):

    result = get_exam_result(
        db,
        result_id,
        teacher_id,
    )

    if not result:
        return False

    db.delete(result)
    db.commit()

    return True
