def calculate_risk(
        sentiment_score: float
):

    if sentiment_score >= 0.75:
        return "LOW"

    elif sentiment_score >= 0.25:
        return "MEDIUM"

    elif sentiment_score >= -0.25:
        return "HIGH"

    return "CRITICAL"