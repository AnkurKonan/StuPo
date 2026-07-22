from datetime import date

from sqlalchemy import Date, String
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.database.database import Base


class Exam(Base):
    __tablename__ = "exams"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    exam_date: Mapped[date] = mapped_column(
        Date,
        nullable=False,
    )

    student_class: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    section: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    exam_results = relationship(
        "ExamResult",
        back_populates="exam",
        cascade="all, delete",
    )
