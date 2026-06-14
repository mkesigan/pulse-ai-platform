from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.db.deps import get_db
from app.models.alert import Alert

router = APIRouter()

@router.get("/")
def get_alerts(
    db: Session = Depends(get_db)
):
    return (
        db.query(Alert)
        .order_by(
            Alert.created_at.desc()
        )
        .all()
    )