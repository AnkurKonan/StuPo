from datetime import time

from sqlalchemy import ForeignKey, String, Time
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class Timetable(Base):
    __tablename__ = "timetable"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    day: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    start_time: Mapped[time] = mapped_column(
        Time,
        nullable=False,
    )

    end_time: Mapped[time] = mapped_column(
        Time,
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

    subject_id: Mapped[int] = mapped_column(
        ForeignKey("subjects.id"),
        nullable=False,
    )

    subject = relationship("Subject")
