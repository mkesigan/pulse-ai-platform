from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from app.db.base import Base


class Conversation(Base):

    __tablename__ = "conversations"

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