from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.teacher import (
    TeacherCreate,
    TeacherLogin,
    TeacherResponse,
    Token,
)
from app.services.auth_service import (
    register_teacher,
    login_teacher,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=TeacherResponse,
)
def register(
    teacher: TeacherCreate,
    db: Session = Depends(get_db),
):
    user = register_teacher(db, teacher)

    if not user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists",
        )

    return user


@router.post(
    "/login",
    response_model=Token,
)
def login(
    teacher: TeacherLogin,
    db: Session = Depends(get_db),
):
    token = login_teacher(db, teacher)

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials",
        )

    return {
        "access_token": token,
        "token_type": "bearer",
    }
