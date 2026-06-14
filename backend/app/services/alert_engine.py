def should_alert(
        sentiment_score: float
):

    if sentiment_score >= 0.80:
        return True

    if sentiment_score <= -0.80:
        return True

    return False