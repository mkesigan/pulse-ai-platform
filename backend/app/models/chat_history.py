from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from app.db.base import Base


class ChatHistory(Base):

    __tablename__ = "chat_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    question = Column(
        Text
    )

    answer = Column(
        Text
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )