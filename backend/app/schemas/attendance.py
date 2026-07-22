import datetime

from pydantic import BaseModel


class AttendanceBase(BaseModel):
    student_id: int
    date: datetime.date
    present: bool


class AttendanceCreate(AttendanceBase):
    pass


class AttendanceUpdate(BaseModel):
    student_id: int | None = None
    date: datetime.date | None = None
    present: bool | None = None


class AttendanceResponse(AttendanceBase):
    id: int

    model_config = {
        "from_attributes": True
    }
