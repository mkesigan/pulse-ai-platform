from jose import jwt

from fastapi import Depends
from fastapi import HTTPException
from fastapi.security import HTTPBearer

from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.deps import get_db
from app.models.user import User

security = HTTPBearer()


def get_current_user(
        credentials=Depends(security),
        db: Session = Depends(get_db)
):

    token = credentials.credentials

    try:

        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[
                settings.ALGORITHM
            ]
        )

        user_id = payload.get(
            "sub"
        )

        if user_id is None:

            raise HTTPException(
                status_code=401,
                detail="Invalid Token"
            )

        user = (
            db.query(User)
            .filter(
                User.id == int(user_id)
            )
            .first()
        )

        if user is None:

            raise HTTPException(
                status_code=404,
                detail="User not found"
            )

        return user

    except Exception as e:

        print(
            "JWT ERROR:",
            e
        )

        raise HTTPException(
            status_code=401,
            detail="Invalid Token"
        )