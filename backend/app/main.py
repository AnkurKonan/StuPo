from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import app.models

from app.api.auth import router as auth_router
from app.api.dashboard import router as dashboard_router
from app.api.student import router as student_router
from app.api.subject import router as subject_router
from app.api.mark import router as mark_router
from app.api.attendance import router as attendance_router
from app.api.analytics import router as analytics_router
from app.api.report import router as report_router
from app.api.import_data import router as import_router
from app.api.exam import router as exam_router
from app.api.timetable import router as timetable_router
from app.api.exam_result import router as exam_result_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="StuPo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
        "http://localhost:5177",
        "http://localhost:5178",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5178",
        "http://localhost:5179",
        "https://stu-po.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(student_router)
app.include_router(subject_router)
app.include_router(mark_router)
app.include_router(attendance_router)
app.include_router(analytics_router)
app.include_router(import_router)
app.include_router(report_router)
app.include_router(timetable_router)
app.include_router(exam_router)
app.include_router(exam_result_router)


@app.get("/")
def root():
    return {
        "message": "StuPo Backend Running"
    }
