from sqlalchemy.orm import Session

from app.models.mark import Mark
from app.models.student import Student


def calculate_grade(marks, max_marks):

    percentage = (marks / max_marks) * 100

    if percentage >= 90:
        return "A+"

    elif percentage >= 80:
        return "A"

    elif percentage >= 70:
        return "B"

    elif percentage >= 60:
        return "C"

    elif percentage >= 50:
        return "D"

    return "F"


def create_mark(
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

    grade = calculate_grade(
        data.marks,
        data.max_marks,
    )

    mark = Mark(
        student_id=data.student_id,
        subject_id=data.subject_id,
        teacher_id=teacher_id,
        exam_type=data.exam_type,
        marks=data.marks,
        max_marks=data.max_marks,
        grade=grade,
        remarks=data.remarks,
    )

    db.add(mark)
    db.commit()
    db.refresh(mark)

    return mark


def get_marks(
    db: Session,
    teacher_id,
):

    return (
        db.query(Mark)
        .filter(
            Mark.teacher_id == teacher_id,
        )
        .all()
    )


def get_mark(
    db: Session,
    mark_id,
    teacher_id,
):

    return (
        db.query(Mark)
        .filter(
            Mark.id == mark_id,
            Mark.teacher_id == teacher_id,
        )
        .first()
    )


def update_mark(
    db: Session,
    mark_id,
    data,
    teacher_id,
):

    mark = get_mark(
        db,
        mark_id,
        teacher_id,
    )

    if not mark:
        return None

    mark.student_id = data.student_id
    mark.subject_id = data.subject_id
    mark.exam_type = data.exam_type
    mark.marks = data.marks
    mark.max_marks = data.max_marks
    mark.grade = calculate_grade(
        data.marks,
        data.max_marks,
    )
    mark.remarks = data.remarks

    db.commit()
    db.refresh(mark)

    return mark


def delete_mark(
    db: Session,
    mark_id,
    teacher_id,
):

    mark = get_mark(
        db,
        mark_id,
        teacher_id,
    )

    if not mark:
        return False

    db.delete(mark)
    db.commit()

    return True
