from sqlalchemy import func

from app.models.student import Student
from app.models.mark import Mark


def get_marks_chart(
    db,
    teacher_id,
):

    rows = (

        db.query(

            Student.student_class,

            func.avg(Mark.marks),

        )

        .join(Mark)

        .filter(

            Student.teacher_id == teacher_id

        )

        .group_by(

            Student.student_class

        )

        .all()

    )

    return [

        {

            "class": r[0],

            "marks": float(r[1]),

        }

        for r in rows

    ]
