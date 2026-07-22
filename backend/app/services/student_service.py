from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.student import Student


def create_student(
    db: Session,
    data,
    teacher_id: int,
):
    student = Student(
        **data.model_dump(),
        teacher_id=teacher_id,
    )

    db.add(student)
    db.commit()
    db.refresh(student)

    return student


def get_students(
    db: Session,
    page: int = 1,
    limit: int = 10,
    search: str | None = None,
    student_class: str | None = None,
    section: str | None = None,
    teacher_id: int = None,
):
    query = db.query(Student)

    if teacher_id is not None:
        query = query.filter(Student.teacher_id == teacher_id)

    if search:
        query = query.filter(
            or_(
                Student.first_name.ilike(f"%{search}%"),
                Student.last_name.ilike(f"%{search}%"),
                Student.roll_number.ilike(f"%{search}%"),
            )
        )

    if student_class:
        query = query.filter(
            Student.student_class == student_class
        )

    if section:
        query = query.filter(
            Student.section == section
        )

    total = query.count()

    students = (
        query
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "students": students,
    }


def get_student(
    db: Session,
    student_id: int,
    teacher_id: int,
):
    return (
        db.query(Student)
        .filter(
            Student.id == student_id,
            Student.teacher_id == teacher_id,
        )
        .first()
    )


def update_student(
    db: Session,
    student_id: int,
    data,
    teacher_id: int,
):
    student = get_student(
        db,
        student_id,
        teacher_id,
    )

    if not student:
        return None

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(student, key, value)

    db.commit()
    db.refresh(student)

    return student


def delete_student(
    db: Session,
    student_id: int,
    teacher_id: int,
):
    student = get_student(
        db,
        student_id,
        teacher_id,
    )

    if not student:
        return False

    db.delete(student)
    db.commit()

    return True
