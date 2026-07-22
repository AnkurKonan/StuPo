from pydantic import BaseModel


class MarkCreate(BaseModel):
    student_id: int
    subject_id: int
    exam_type: str
    marks: float
    max_marks: float
    remarks: str = ""


class MarkUpdate(BaseModel):
    student_id: int
    subject_id: int
    exam_type: str
    marks: float
    max_marks: float
    remarks: str = ""


class MarkResponse(BaseModel):
    id: int
    student_id: int
    subject_id: int
    teacher_id: int
    exam_type: str
    marks: float
    max_marks: float
    grade: str
    remarks: str

    class Config:
        from_attributes = True
