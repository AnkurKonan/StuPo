from pydantic import BaseModel


class ExamResultCreate(BaseModel):

    student_id: int
    subject_id: int
    exam_id: int

    marks_obtained: float
    max_marks: float

    percentage: float
    grade: str


class ExamResultUpdate(BaseModel):

    marks_obtained: float
    max_marks: float

    percentage: float
    grade: str


class ExamResultResponse(BaseModel):

    id: int

    student_id: int
    subject_id: int
    exam_id: int

    marks_obtained: float
    max_marks: float

    percentage: float
    grade: str

    class Config:
        from_attributes = True
