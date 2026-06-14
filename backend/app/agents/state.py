from typing import TypedDict


class MarketState(TypedDict):

    symbol: str

    articles_count: int

    report: str

    sentiment_score: float

    risk_level: str

    recommendation: str

    alert_created: bool