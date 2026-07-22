import os

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
)

from reportlab.lib.styles import getSampleStyleSheet

from sqlalchemy.orm import Session

from app.models.student import Student
from app.models.mark import Mark


def generate_report(db: Session, student_id: int):

    student = (
        db.query(Student)
        .filter(Student.id == student_id)
        .first()
    )

    if not student:
        return None

    marks = (
        db.query(Mark)
        .filter(Mark.student_id == student.id)
        .all()
    )

    os.makedirs("reports", exist_ok=True)

    filename = f"reports/student_{student.id}.pdf"

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    story.append(
        Paragraph(
            "<b>Student Report Card</b>",
            styles["Title"],
        )
    )

    story.append(
        Paragraph(
            f"Name: {student.first_name} {student.last_name}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"Roll Number: {student.roll_number}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"Class: {student.student_class}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"Section: {student.section}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            "<br/><b>Marks</b>",
            styles["Heading2"],
        )
    )

    total = 0

    for mark in marks:

        story.append(
            Paragraph(
                f"Subject ID : {mark.subject_id} - {mark.marks}",
                styles["Normal"],
            )
        )

        total += mark.marks

    average = total / len(marks) if marks else 0

    story.append(
        Paragraph(
            f"<br/><b>Average : {average:.2f}</b>",
            styles["Heading2"],
        )
    )

    doc.build(story)

    return filename
