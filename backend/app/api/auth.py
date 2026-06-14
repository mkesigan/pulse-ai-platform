from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.schemas.user import UserCreate
from app.db.deps import get_db
from app.models.user import User
from app.services.security import hash_password

from sqlalchemy import select

from app.services.security import verify_password
from app.services.auth_service import create_access_token

router = APIRouter()


@router.post("/register")
def register(
    payload: UserCreate,
    db: Session = Depends(get_db)
):
    user = User(
        email=payload.email,
        password_hash=hash_password(
            payload.password
        )
    )

    db.add(user)

    db.commit()

    db.refresh(user)

    return user


@router.post("/login")
def login(
        payload: UserCreate,
        db: Session = Depends(get_db)
):

    user = db.scalar(
        select(User)
        .where(
            User.email == payload.email
        )
    )

    if not user:
        return {
            "error": "Invalid credentials"
        }

    if not verify_password(
        payload.password,
        user.password_hash
    ):
        return {
            "error": "Invalid credentials"
        }

    token = create_access_token(
        {
            "sub": str(user.id)
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }