import os
import shutil

from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.import_service import import_students

router = APIRouter(
    prefix="/import",
    tags=["Import"],
)

UPLOAD_FOLDER = "uploads"


@router.post("/students")
async def upload_students(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):

    os.makedirs(
        UPLOAD_FOLDER,
        exist_ok=True,
    )

    filepath = os.path.join(
        UPLOAD_FOLDER,
        file.filename,
    )

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer,
        )

    return import_students(
        db,
        filepath,
    )
