from pydantic import BaseModel


class DashboardResponse(BaseModel):
    total_students: int
    total_subjects: int
    overall_average: float
    pass_percentage: float
    failed_students: int
    highest_marks: float
    lowest_marks: float
