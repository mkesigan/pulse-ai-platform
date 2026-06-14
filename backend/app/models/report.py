from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import Float
from sqlalchemy import DateTime

from datetime import datetime

from app.db.base import Base


class Report(Base):

    __tablename__ = "reports"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    symbol = Column(
        String
    )

    summary = Column(
        Text
    )

    sentiment_score = Column(
        Float
    )

    risk_level = Column(
        String
    )

    recommendation = Column(
        String
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )