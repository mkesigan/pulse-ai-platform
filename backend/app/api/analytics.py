from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends

from app.db.deps import get_db
from app.models.report import Report

router = APIRouter()


@router.get("/latest-decision")
def latest_decision(
    db: Session = Depends(get_db)
):

    latest = (
        db.query(Report)
        .order_by(
            Report.id.desc()
        )
        .first()
    )

    if latest is None:

        return {
            "symbol": "N/A",
            "recommendation": "N/A",
            "risk_level": "N/A"
        }

    score = latest.sentiment_score

    if score >= 0.7:
        recommendation = "BUY"
        risk = "LOW"

    elif score <= -0.7:
        recommendation = "SELL"
        risk = "CRITICAL"

    else:
        recommendation = "HOLD"
        risk = "MEDIUM"

    return {
        "symbol": latest.symbol,
        "recommendation": recommendation,
        "risk_level": risk
    }


# ------------------------------
# ADD THIS NEW ENDPOINT
# ------------------------------

@router.get("/sentiment-trend")
def sentiment_trend(
    db: Session = Depends(get_db)
):

    reports = (
        db.query(Report)
        .order_by(
            Report.id.asc()
        )
        .all()
    )

    return [
        {
            "symbol": report.symbol,
            "score": report.sentiment_score
        }
        for report in reports
    ]