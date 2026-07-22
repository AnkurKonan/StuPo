from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class Student(Base):
    __tablename__ = "students"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    first_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    last_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    roll_number: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        index=True,
        nullable=False,
    )

    student_class: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    section: Mapped[str] = mapped_column(
        String(10),
        nullable=False,
    )

    teacher_id: Mapped[int] = mapped_column(
        ForeignKey("teachers.id"),
        nullable=False,
    )

    teacher = relationship(
        "Teacher",
        back_populates="students",
    )

    attendance = relationship(
        "Attendance",
        back_populates="student",
        cascade="all, delete-orphan",
    )

    marks = relationship(
        "Mark",
        back_populates="student",
        cascade="all, delete-orphan",
    )

    exam_results = relationship(
        "ExamResult",
        back_populates="student",
        cascade="all, delete-orphan",
    )
