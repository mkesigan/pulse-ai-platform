import feedparser
from app.models.news_article import NewsArticle
from sqlalchemy import select
from app.db.session import SessionLocal


def collect_news(
        symbol: str
):

    db = SessionLocal()

    try:

        articles = fetch_news(
            symbol
        )

        save_articles(
            db,
            symbol,
            articles
        )

        return articles

    finally:

        db.close()



def fetch_news(symbol: str):

    url = (
        f"https://news.google.com/rss/search?"
        f"q={symbol}"
    )

    feed = feedparser.parse(url)

    articles = []

    for entry in feed.entries[:5]:

        articles.append(
            {
                "title": entry.title,
                "source": entry.link
            }
        )

    return articles


def save_articles(
        db,
        symbol,
        articles
):

    saved = []

    for article in articles:

        item = NewsArticle(
            symbol=symbol,
            title=article["title"],
            content=article["title"],
            source=article["source"]
        )

        db.add(item)

        saved.append(item)

    db.commit()

    return saved




def get_articles(
        db,
        symbol
):

    return db.scalars(
        select(NewsArticle)
        .where(
            NewsArticle.symbol == symbol
        )
    ).all()