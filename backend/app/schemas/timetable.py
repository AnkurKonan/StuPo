from datetime import time

from pydantic import BaseModel


class TimetableBase(BaseModel):
    day: str
    start_time: time
    end_time: time
    student_class: str
    section: str
    subject_id: int


class TimetableCreate(TimetableBase):
    pass


class TimetableUpdate(BaseModel):
    day: str | None = None
    start_time: time | None = None
    end_time: time | None = None
    student_class: str | None = None
    section: str | None = None
    subject_id: int | None = None


class TimetableResponse(TimetableBase):
    id: int

    model_config = {
        "from_attributes": True
    }
