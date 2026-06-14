from app.models.alert import Alert


def create_alert(
        db,
        symbol,
        score
):

    if score >= 0.8:

        message = (
            f"{symbol} has strong positive sentiment"
        )

        severity = "HIGH"

    elif score <= -0.8:

        message = (
            f"{symbol} has strong negative sentiment"
        )

        severity = "HIGH"

    else:

        return None

    alert = Alert(
        symbol=symbol,
        message=message,
        severity=severity
    )

    db.add(alert)

    db.commit()

    db.refresh(alert)

    return alert