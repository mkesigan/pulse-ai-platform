from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db

from app.models.report import Report

router = APIRouter()


@router.get("/")
def list_reports(
        db: Session = Depends(get_db)
):

    return (
        db.query(
            Report
        )
        .order_by(
            Report.id.desc()
        )
        .all()
    )


@router.get("/{report_id}")
def get_report(
        report_id: int,
        db: Session = Depends(get_db)
):

    return (
        db.query(
            Report
        )
        .filter(
            Report.id == report_id
        )
        .first()
    )