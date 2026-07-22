from datetime import date

from pydantic import BaseModel


class AssignmentBase(BaseModel):
    title: str
    description: str
    due_date: date
    student_class: str
    section: str
    subject_id: int


class AssignmentCreate(AssignmentBase):
    pass


class AssignmentUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    due_date: date | None = None
    student_class: str | None = None
    section: str | None = None
    subject_id: int | None = None


class AssignmentResponse(AssignmentBase):
    id: int

    model_config = {
        "from_attributes": True
    }
