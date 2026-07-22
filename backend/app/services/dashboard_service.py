from sqlalchemy import func

from app.models.student import Student
from app.models.subject import Subject
from app.models.mark import Mark
from app.models.attendance import Attendance
from sqlalchemy import Integer


def get_dashboard(
    db,
    teacher_id,
):

    total_students = (
        db.query(Student)
        .filter(Student.teacher_id == teacher_id)
        .count()
    )

    total_subjects = (
        db.query(Subject)
        .filter(Subject.teacher_id == teacher_id)
        .count()
    )

    average_marks = (
        db.query(func.avg(Mark.marks))
        .join(Student)
        .filter(Student.teacher_id == teacher_id)
        .scalar()
        or 0
    )

    attendance = (
        db.query(func.avg(Attendance.present.cast(Integer)))
        .join(Student)
        .filter(Student.teacher_id == teacher_id)
        .scalar()
        or 0
    )

    attendance *= 100

    return {

        "total_students": total_students,

        "total_subjects": total_subjects,

        "average_marks": round(
            average_marks,
            2,
        ),

        "attendance": round(
            attendance,
            2,
        ),

    }
