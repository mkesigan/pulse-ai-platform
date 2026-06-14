from app.db.session import SessionLocal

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

from app.services.sentiment_service import (
    analyze_sentiment
)

from app.services.alert_service import (
    create_alert
)

from app.services.agent_run_service import (
    create_run
)

from app.services.risk_service import (
    calculate_risk
)

from app.services.decision_service import (
    generate_recommendation
)


# ==================================================
# Node 1 : Collect News
# ==================================================

def collect_news_node(state):

    db = SessionLocal()

    try:

        articles = fetch_news(
            state["symbol"]
        )

        save_articles(
            db,
            state["symbol"],
            articles
        )

        state["articles_count"] = len(
            articles
        )

        return state

    finally:

        db.close()


# ==================================================
# Node 2 : Create Embeddings
# ==================================================

def embed_news_node(state):

    db = SessionLocal()

    try:

        embed_news_articles(
            db
        )

        return state

    finally:

        db.close()


# ==================================================
# Node 3 : Generate AI Report
# ==================================================

def report_node(state):

    db = SessionLocal()

    try:

        report_data = generate_report(
            db,
            state["symbol"]
        )

        save_report(
            db,
            state["symbol"],
            report_data
        )

        state["report"] = (
            report_data["summary"]
        )

        state["sentiment_score"] = (
            report_data["sentiment_score"]
        )

        state["risk_level"] = (
            report_data["risk_level"]
        )

        state["recommendation"] = (
            report_data["recommendation"]
        )

        return state

    finally:

        db.close()

        
# ==================================================
# Node 4 : Sentiment Analysis
# ==================================================

def sentiment_node(state):

    score = analyze_sentiment(
        state["report"]
    )

    state["sentiment_score"] = score

    return state


# ==================================================
# Node 5 : Risk Analysis
# ==================================================

def risk_node(state):

    risk = calculate_risk(
        state["sentiment_score"]
    )

    state["risk_level"] = risk

    return state


# ==================================================
# Node 6 : Investment Recommendation
# ==================================================

def decision_node(state):

    recommendation = generate_recommendation(
        state["sentiment_score"],
        state["risk_level"]
    )

    state["recommendation"] = recommendation

    return state


# ==================================================
# Node 7 : Create Alert + Log Agent Run
# ==================================================

def alert_node(state):

    db = SessionLocal()

    try:

        alert = create_alert(
            db,
            state["symbol"],
            state["sentiment_score"]
        )

        create_run(
            db=db,
            symbol=state["symbol"],
            status="SUCCESS",
            news_count=state.get(
                "articles_count",
                0
            ),
            execution_time=0.0
        )

        state["alert_created"] = (
            alert is not None
        )

        return state

    finally:

        db.close()