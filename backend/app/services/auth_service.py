from sqlalchemy.orm import Session

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
)
from app.models.teacher import Teacher


def register_teacher(db: Session, data):
    existing = db.query(Teacher).filter(
        Teacher.email == data.email
    ).first()

    if existing:
        return None

    teacher = Teacher(
        name=data.name,
        email=data.email,
        password=hash_password(data.password),
    )

    db.add(teacher)
    db.commit()
    db.refresh(teacher)

    return teacher


def login_teacher(db: Session, data):
    teacher = db.query(Teacher).filter(
        Teacher.email == data.email
    ).first()

    if not teacher:
        return None

    if not verify_password(
        data.password,
        teacher.password,
    ):
        return None

    token = create_access_token(
        {
            "sub": str(teacher.id)
        }
    )

    return token
