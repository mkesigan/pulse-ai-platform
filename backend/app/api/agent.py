from fastapi import APIRouter

from app.worker.market_worker import (
    run_market_analysis
)

router = APIRouter()


@router.post("/run")
def run_agent():

    return run_market_analysis()