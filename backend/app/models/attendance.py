import datetime

from sqlalchemy import Boolean, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class Attendance(Base):
    __tablename__ = "attendance"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    student_id: Mapped[int] = mapped_column(
        ForeignKey("students.id")
    )

    attendance_date: Mapped[datetime.date] = mapped_column(
        Date
    )

    present: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
    )

    student = relationship("Student")
