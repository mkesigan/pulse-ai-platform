from sqlalchemy import select

from app.db.session import SessionLocal

from app.models.watchlist import Watchlist

from app.services.news_service import (
    fetch_news,
    save_articles
)

from app.services.vector_service import (
    embed_news_articles
)

from app.services.report_service import (
    generate_report,
    save_report
)


def run_market_analysis():

    db = SessionLocal()

    try:

        watchlists = db.scalars(
            select(Watchlist)
        ).all()

        symbols = list(
            set(
                [
                    item.symbol
                    for item in watchlists
                ]
            )
        )

        for symbol in symbols:

            articles = fetch_news(
                symbol
            )

            save_articles(
                db,
                symbol,
                articles
            )

            embed_news_articles(
                db
            )

            report = generate_report(
                db,
                symbol
            )

            save_report(
                db,
                symbol,
                report
            )

        return {
            "processed": len(symbols)
        }

    finally:

        db.close()