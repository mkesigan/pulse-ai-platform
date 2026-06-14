from fastapi import APIRouter

from app.agents.graph import graph

router = APIRouter()


@router.post("/run")
def run_agent(
        symbol: str
):

    result = graph.invoke(
        {
            "symbol": symbol
        }
    )

    return result

