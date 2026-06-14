from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text

from app.db.base import Base


class NewsArticle(Base):

    __tablename__ = "news_articles"

    id = Column(
        Integer,
        primary_key=True
    )

    symbol = Column(
        String,
        nullable=False
    )

    title = Column(
        String,
        nullable=False
    )

    content = Column(
        Text,
        nullable=False
    )

    source = Column(
        String,
        nullable=False
    )

