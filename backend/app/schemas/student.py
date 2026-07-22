from pydantic import BaseModel


class StudentCreate(BaseModel):
    first_name: str
    last_name: str
    roll_number: str
    student_class: str
    section: str


class StudentUpdate(BaseModel):
    first_name: str
    last_name: str
    student_class: str
    section: str


class StudentResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    roll_number: str
    student_class: str
    section: str

    class Config:
        from_attributes = True
