from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.deps import get_db
from app.models.agent_run import AgentRun

router = APIRouter()


@router.get("/")
def get_agent_runs(
    db: Session = Depends(get_db)
):
    return (
        db.query(
            AgentRun
        )
        .order_by(
            AgentRun.id.desc()
        )
        .all()
    )