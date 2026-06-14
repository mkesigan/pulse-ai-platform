from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.models.notification import Notification

router = APIRouter()


@router.get("/")
def get_notifications(
    db: Session = Depends(
        get_db
    )
):

    return (
        db.query(
            Notification
        )
        .order_by(
            Notification.id.desc()
        )
        .all()
    )


@router.put(
    "/{notification_id}/read"
)
def mark_notification_read(
    notification_id: int,
    db: Session = Depends(
        get_db
    )
):

    notification = (
        db.query(
            Notification
        )
        .filter(
            Notification.id
            == notification_id
        )
        .first()
    )

    if not notification:

        raise HTTPException(
            status_code=404,
            detail="Notification not found."
        )

    notification.is_read = True

    db.commit()

    db.refresh(
        notification
    )

    return notification


@router.put(
    "/read-all"
)
def mark_all_notifications_read(
    db: Session = Depends(
        get_db
    )
):

    notifications = (
        db.query(
            Notification
        ).all()
    )

    for notification in notifications:

        notification.is_read = True

    db.commit()

    return {
        "message":
        "All notifications marked as read."
    }