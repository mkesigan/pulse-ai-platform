from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Boolean
from sqlalchemy import ForeignKey

from app.db.base import Base


class UserSettings(Base):

    __tablename__ = "user_settings"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True
    )

    default_symbol = Column(
        String,
        default="NVDA"
    )

    ai_model = Column(
        String,
        default="llama3-8b-8192"
    )

    dashboard_refresh = Column(
        Integer,
        default=30
    )

    notifications_enabled = Column(
        Boolean,
        default=True
    )