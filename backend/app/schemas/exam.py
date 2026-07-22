from datetime import date

from pydantic import BaseModel


class ExamBase(BaseModel):
    name: str
    exam_date: date
    student_class: str
    section: str


class ExamCreate(ExamBase):
    pass


class ExamUpdate(BaseModel):
    name: str | None = None
    exam_date: date | None = None
    student_class: str | None = None
    section: str | None = None


class ExamResponse(ExamBase):
    id: int

    model_config = {
        "from_attributes": True
    }
