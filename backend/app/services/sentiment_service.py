def analyze_sentiment(
        text: str
):

    if not text:
        return 0.0

    content = text.lower()

    # Explicit sentiment labels
    if (
        "overall sentiment: positive" in content
        or "overall sentiment is positive" in content
        or "sentiment: positive" in content
    ):
        return 0.8

    if (
        "overall sentiment: negative" in content
        or "overall sentiment is negative" in content
        or "sentiment: negative" in content
    ):
        return -0.8

    if (
        "overall sentiment: neutral" in content
        or "overall sentiment is neutral" in content
        or "sentiment: neutral" in content
    ):
        return 0.0

    # Strong sentiment
    if (
        "strong positive" in content
        or "very positive" in content
        or "overwhelmingly positive" in content
    ):
        return 1.0

    if (
        "strong negative" in content
        or "very negative" in content
        or "overwhelmingly negative" in content
    ):
        return -1.0

    # Soft keyword scoring
    score = 0

    positive_words = [
        "bullish",
        "growth",
        "gain",
        "surge",
        "record high",
        "beat expectations",
        "optimistic"
    ]

    negative_words = [
        "bearish",
        "decline",
        "drop",
        "fall",
        "loss",
        "lawsuit",
        "recession",
        "weakness"
    ]

    for word in positive_words:
        if word in content:
            score += 1

    for word in negative_words:
        if word in content:
            score -= 1

    if score >= 2:
        return 0.8
    elif score == 1:
        return 0.4
    elif score == -1:
        return -0.4
    elif score <= -2:
        return -0.8

    return 0.0