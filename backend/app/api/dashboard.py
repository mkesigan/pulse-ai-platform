from fastapi import APIRouter

from fastapi import Depends

from sqlalchemy.orm import Session

from sqlalchemy import func

from app.db.deps import get_db

from app.models.report import Report

router = APIRouter()


@router.get("/pulse-score")
def pulse_score(
        db: Session = Depends(get_db)
):

    score = db.query(
        func.avg(
            Report.sentiment_score
        )
    ).scalar()

    return {
        "pulse_score": score
    }