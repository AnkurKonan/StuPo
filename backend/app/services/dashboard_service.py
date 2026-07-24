from sqlalchemy import func

from app.models.student import Student
from app.models.subject import Subject
from app.models.mark import Mark


def get_dashboard(db, teacher_id):

    total_students = (
        db.query(Student)
        .filter(Student.teacher_id == teacher_id)
        .count()
    )

    total_subjects = (
        db.query(Subject)
        .count()
    )

    total_classes = (
        db.query(Student.student_class)
        .filter(Student.teacher_id == teacher_id)
        .distinct()
        .count()
    )

    total_sections = (
        db.query(Student.section)
        .filter(Student.teacher_id == teacher_id)
        .distinct()
        .count()
    )

    average_marks = (
        db.query(func.avg(Mark.marks))
        .scalar()
        or 0
    )

    return {
        "total_students": total_students,
        "total_subjects": total_subjects,
        "total_classes": total_classes,
        "total_sections": total_sections,
        "average_marks": round(average_marks, 2),
    }
