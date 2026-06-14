from sqlalchemy import (
    select,
    desc
)

from app.models.news_article import (
    NewsArticle
)

from app.services.llm_service import (
    llm
)

from app.models.report import (
    Report
)

from app.services.sentiment_service import (
    analyze_sentiment
)

from app.services.alert_service import (
    create_alert
)


from app.services.risk_service import (
    calculate_risk
)

from app.services.decision_service import (
    generate_recommendation
)


def generate_report(
        db,
        symbol
):

    articles = db.scalars(

        select(
            NewsArticle
        )
        .where(
            NewsArticle.symbol == symbol
        )
        .order_by(
            desc(
                NewsArticle.id
            )
        )
        .limit(3)

    ).all()

    context = "\n\n".join(

        [
            article.title
            for article in articles
        ]

    )

    prompt = f"""
You are an expert financial analyst.

Analyze the following market news headlines:

{context}

Respond in exactly this format:

Summary:
<2-3 sentence summary>

Overall Sentiment:
Positive, Neutral, or Negative

Market Impact:
<brief explanation>
"""

    try:

        response = llm.invoke(
            prompt
        )

        summary = response.content

        sentiment_score = analyze_sentiment(
            summary
        )

        create_alert(
            db,
            symbol,
            sentiment_score
        )

        risk_level = calculate_risk(
            sentiment_score
        )

        recommendation = generate_recommendation(
            sentiment_score,
            risk_level
        )

        return {

            "summary": summary,

            "sentiment_score":
            sentiment_score,

            "risk_level":
            risk_level,

            "recommendation":
            recommendation

        }

    except Exception as e:

        print(
            f"Groq Error: {e}"
        )

        return {

            "summary":
            "AI report generation failed because the LLM quota was exceeded.",

            "sentiment_score":
            0.0,

            "risk_level":
            "UNKNOWN",

            "recommendation":
            "HOLD"

        }


from app.models.report import Report


def save_report(
        db,
        symbol,
        report_data
):

    report = Report(

        symbol=symbol,

        summary=
        report_data["summary"],

        sentiment_score=
        report_data["sentiment_score"],

        risk_level=
        report_data["risk_level"],

        recommendation=
        report_data["recommendation"]

    )

    db.add(
        report
    )

    db.commit()

    db.refresh(
        report
    )

    return report