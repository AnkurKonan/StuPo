import pandas as pd
from sqlalchemy.orm import Session

from app.models.student import Student


def import_students(db: Session, filename: str):

    df = pd.read_excel(filename)

    added = 0

    for _, row in df.iterrows():

        student = Student(
            first_name=row["first_name"],
            last_name=row["last_name"],
            roll_number=str(row["roll_number"]),
            student_class=row["student_class"],
            section=row["section"],
        )

        db.add(student)
        added += 1

    db.commit()

    return {
        "message": f"{added} students imported successfully."
    }
