from sqlalchemy.orm import Session

from app.models.notification import Notification


def save_notification(
        db: Session,
        symbol: str,
        message: str,
        status: str
):

    print("=== SAVING NOTIFICATION ===")
    print(f"Symbol: {symbol}")
    print(f"Message: {message}")

    notification = Notification(
        symbol=symbol,
        message=message,
        status=status
    )

    db.add(
        notification
    )

    db.commit()

    db.refresh(
        notification
    )

    print("=== NOTIFICATION SAVED ===")

    return notification




def mark_notification_read(
    db,
    notification_id: int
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

    if notification:

        notification.is_read = True

        db.commit()

        db.refresh(
            notification
        )

    return notification


def mark_all_notifications_read(
    db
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