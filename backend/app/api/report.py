from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.report_service import generate_report

router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


@router.get("/{student_id}")
def report(
    student_id: int,
    db: Session = Depends(get_db),
):

    file = generate_report(
        db,
        student_id,
    )

    if not file:
        raise HTTPException(
            status_code=404,
            detail="Student not found",
        )

    return FileResponse(
        file,
        filename=f"student_{student_id}.pdf",
        media_type="application/pdf",
    )
