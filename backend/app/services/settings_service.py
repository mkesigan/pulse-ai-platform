from sqlalchemy.orm import Session

from app.models.user_settings import (
    UserSettings
)


def get_settings(
    db: Session,
    user_id: int
):

    settings = (
        db.query(
            UserSettings
        )
        .filter(
            UserSettings.user_id
            == user_id
        )
        .first()
    )

    return settings


def save_settings(
    db: Session,
    user_id: int,
    data
):

    settings = (
        db.query(
            UserSettings
        )
        .filter(
            UserSettings.user_id
            == user_id
        )
        .first()
    )

    if settings:

        settings.default_symbol = (
            data.default_symbol
        )

        settings.ai_model = (
            data.ai_model
        )

        settings.dashboard_refresh = (
            data.dashboard_refresh
        )

        settings.notifications_enabled = (
            data.notifications_enabled
        )

    else:

        settings = UserSettings(

            user_id=user_id,

            default_symbol=
            data.default_symbol,

            ai_model=
            data.ai_model,

            dashboard_refresh=
            data.dashboard_refresh,

            notifications_enabled=
            data.notifications_enabled

        )

        db.add(
            settings
        )

    db.commit()

    db.refresh(
        settings
    )

    return settings