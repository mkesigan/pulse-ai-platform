import time

from app.db.session import SessionLocal

from app.services.news_service import (
    collect_news
)

from app.services.report_service import (
    generate_report,
    save_report
)

from app.services.vector_service import (
    embed_news_articles
)

from app.services.agent_run_service import (
    create_run
)

from app.services.alert_engine import should_alert

from app.services.notification_service import (
    save_notification
)

from app.services.webhook_service import (
    send_discord_alert
)

from sqlalchemy import select

from app.models.watchlist import Watchlist

import traceback

def run_market_agent():

    db = SessionLocal()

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
    print("=" * 50)
    print("WATCHLIST SYMBOLS:", symbols)
    print("=" * 50)

    print("WATCHLIST SYMBOLS:", symbols)

    try:

        for symbol in symbols:

            try:

                start = time.time()

                print(
                    f"Running agent for {symbol}..."
                )

                # Step 1: Collect latest news
                articles = collect_news(
                    symbol
                )

                # Step 2: Embed latest articles into Qdrant
                embedded_count = embed_news_articles(
                    db
                )

                print(
                    f"Embedded {embedded_count} articles."
                )

                # Step 3: Generate AI report text
                content = generate_report(
                    db,
                    symbol
                )

                # Step 4: Save report into database
                report = save_report(
                    db,
                    symbol,
                    content
                )

                # Step 5: Get sentiment score
                score = report.sentiment_score

                print("=" * 50)
                print(f"Sentiment Score : {score}")
                print(f"Should Alert    : {should_alert(score)}")
                print("=" * 50)

                if should_alert(score):

                    message = (
                        f"🚨 PulseAI Alert\n"
                        f"Symbol: {symbol}\n"
                        f"Sentiment Score: {score}"
                    )

                    print("Sending notification...")

                    send_discord_alert(
                        message
                    )

                    save_notification(
                        db=db,
                        symbol=symbol,
                        message=message,
                        status="SENT"
                    )

                    print("Notification pipeline completed.")

                end = time.time()

                # Step 4: Save successful run
                create_run(
                    db=db,
                    symbol=symbol,
                    status="SUCCESS",
                    news_count=len(articles),
                    execution_time=round(
                        end - start,
                        2
                    )
                )

                print(
                    f"{symbol} completed."
                )

            except Exception as symbol_error:

                create_run(
                    db=db,
                    symbol=symbol,
                    status="FAILED",
                    news_count=0,
                    execution_time=0
                )

                print(f"{symbol} failed!")
                traceback.print_exc()

    except Exception as e:

        print(
            f"Scheduler Error: {e}"
        )

    finally:

        db.close()