from sqlalchemy.orm import Session

from app.models.agent_run import AgentRun


def create_run(
        db: Session,
        symbol: str,
        status: str,
        news_count: int,
        execution_time: float
):

    run = AgentRun(
        symbol=symbol,
        status=status,
        news_count=news_count,
        execution_time=execution_time
    )

    db.add(run)

    db.commit()

    db.refresh(run)

    return run