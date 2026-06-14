from fastapi import APIRouter

from app.services.vector_service import create_collection
from sqlalchemy.orm import Session

from fastapi import Depends

from app.db.deps import get_db

from fastapi import Query

from app.services.rag_service import ask_rag

from app.services.vector_service import (
    semantic_search
)

from app.services.vector_service import (
    embed_news_articles
)

router = APIRouter()


@router.post("/create-collection")
def create_qdrant_collection():

    create_collection()

    return {
        "message": "collection created"
    }

@router.post("/embed-news")
def embed_news(
        db: Session = Depends(get_db)
):

    count = embed_news_articles(
        db
    )

    return {
        "embedded": count
    }


@router.get("/search")
def search_news(
        query: str
):

    return semantic_search(
        query
    )


@router.get("/ask")
def ask(
        question: str
):

    return ask_rag(
        question
    )