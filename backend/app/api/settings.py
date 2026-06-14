from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.services.current_user import get_current_user

from app.models.user import User

from app.schemas.user_settings import (
    UserSettingsCreate
)

from app.services.settings_service import (
    get_settings,
    save_settings
)

router = APIRouter()


@router.get("/")
def get_user_settings(

    db: Session =
    Depends(get_db),

    current_user: User =
    Depends(get_current_user)

):

    return get_settings(
        db,
        current_user.id
    )


@router.post("/")
def update_settings(

    data:
    UserSettingsCreate,

    db: Session =
    Depends(get_db),

    current_user: User =
    Depends(get_current_user)

):

    return save_settings(

        db,

        current_user.id,

        data

    )