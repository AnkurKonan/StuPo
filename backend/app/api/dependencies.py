from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.database.database import get_db
from app.models.teacher import Teacher

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_current_teacher(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
    )

    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
        )

        teacher_id = payload.get("sub")

        if teacher_id is None:
            raise credentials_exception

    except JWTError:
        raise credentials_exception

    teacher = (
        db.query(Teacher)
        .filter(Teacher.id == int(teacher_id))
        .first()
    )

    if teacher is None:
        raise credentials_exception

    return teacher
