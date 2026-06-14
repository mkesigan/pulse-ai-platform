from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.schemas.news import NewsRequest
from fastapi import Query

from app.services.news_service import (
    fetch_news,
    save_articles,
    get_articles
)

router = APIRouter()


@router.post("/collect")
def collect_news(
    payload: NewsRequest,
    db: Session = Depends(get_db)
):

    articles = fetch_news(
        payload.symbol
    )

    return save_articles(
        db,
        payload.symbol,
        articles
    )


@router.get("/")
def list_news(
        symbol: str,
        db: Session = Depends(get_db)
):

    return get_articles(
        db,
        symbol
    )