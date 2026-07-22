from sqlalchemy import (
    ForeignKey,
    Float,
    String,
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.database.database import Base


class ExamResult(Base):

    __tablename__ = "exam_results"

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

    exam_id: Mapped[int] = mapped_column(
        ForeignKey("exams.id")
    )

    marks_obtained: Mapped[float] = mapped_column(
        Float
    )

    max_marks: Mapped[float] = mapped_column(
        Float
    )

    percentage: Mapped[float] = mapped_column(
        Float
    )

    grade: Mapped[str] = mapped_column(
        String(5)
    )

    student = relationship(
        "Student",
        back_populates="exam_results",
    )

    subject = relationship(
        "Subject",
        back_populates="exam_results",
    )

    exam = relationship(
        "Exam",
        back_populates="exam_results",
    )
