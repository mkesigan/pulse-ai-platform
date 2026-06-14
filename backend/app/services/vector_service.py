from sqlalchemy import select
from qdrant_client.models import (
    VectorParams,
    Distance,
    PointStruct
)

from app.db.qdrant import client
from app.models.news_article import NewsArticle
from app.services.embedding_service import create_embedding

COLLECTION_NAME = "news_articles"


def create_collection():

    collections = client.get_collections()

    existing = [
        collection.name
        for collection in collections.collections
    ]

    if COLLECTION_NAME not in existing:

        client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=VectorParams(
                size=384,
                distance=Distance.COSINE
            )
        )

        print(
            "Qdrant collection created."
        )


def embed_news_articles(db):

    # Make sure collection exists
    create_collection()

    # Only embed latest 10 articles
    articles = db.scalars(
        select(
            NewsArticle
        )
        .order_by(
            NewsArticle.id.desc()
        )
        .limit(3)
    ).all()

    points = []

    for article in articles:

        text = (
            (article.title or "")
            + " "
            + (article.content or "")
        )

        embedding = create_embedding(
            text
        )

        point = PointStruct(
            id=article.id,
            vector=embedding,
            payload={
                "symbol": article.symbol,
                "title": article.title,
                "content": article.content,
                "source": article.source
            }
        )

        points.append(
            point
        )

    if len(points) == 0:

        print(
            "No articles found to embed."
        )

        return 0

    client.upsert(
        collection_name=COLLECTION_NAME,
        points=points,
        wait=True
    )

    print(
        f"Embedded {len(points)} articles."
    )

    return len(points)


def semantic_search(
        query: str,
        limit: int = 3
):

    create_collection()

    vector = create_embedding(
        query
    )

    results = client.query_points(
        collection_name=COLLECTION_NAME,
        query=vector,
        limit=limit
    ).points

    return [
        item.payload
        for item in results
    ]