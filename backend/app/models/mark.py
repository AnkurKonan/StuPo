from datetime import datetime

from sqlalchemy import (
    ForeignKey,
    Float,
    String,
    DateTime,
)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.database.database import Base


class Mark(Base):
    __tablename__ = "marks"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    student_id: Mapped[int] = mapped_column(
        ForeignKey("students.id")
    )

    subject_id: Mapped[int] = mapped_column(
        ForeignKey("subjects.id")
    )

    teacher_id: Mapped[int] = mapped_column(
        ForeignKey("teachers.id")
    )

    exam_type: Mapped[str] = mapped_column(
        String,
    )

    marks: Mapped[float] = mapped_column(
        Float,
    )

    max_marks: Mapped[float] = mapped_column(
        Float,
    )

    grade: Mapped[str] = mapped_column(
        String,
    )

    remarks: Mapped[str] = mapped_column(
        String,
        default="",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
    )

    student = relationship(
        "Student",
        back_populates="marks",
    )

    subject = relationship(
        "Subject",
        back_populates="marks",
    )

    teacher = relationship(
        "Teacher",
    )
