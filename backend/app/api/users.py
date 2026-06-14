from fastapi import APIRouter
from fastapi import Depends

from app.services.current_user import get_current_user

router = APIRouter()


@router.get("/me")
def me(
    current_user=Depends(
        get_current_user
    )
):
    return current_user