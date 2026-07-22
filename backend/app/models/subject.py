from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class Subject(Base):
    __tablename__ = "subjects"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String(100)
    )

    teacher_id: Mapped[int] = mapped_column(
        ForeignKey("teachers.id")
    )

    teacher = relationship(
        "Teacher",
        back_populates="subjects",
    )
    marks = relationship(
        "Mark",
        back_populates="subject",
        cascade="all, delete",
    )
    exam_results = relationship(
        "ExamResult",
        back_populates="subject",
        cascade="all, delete",
    )
