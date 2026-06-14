def generate_recommendation(
        sentiment_score: float,
        risk_level: str
):

    if (
        sentiment_score >= 0.7
        and
        risk_level == "LOW"
    ):
        return "BUY"

    if sentiment_score <= -0.7:
        return "SELL"

    return "HOLD"