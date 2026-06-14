import requests

from app.core.config import settings


def send_discord_alert(
        message: str
):

    payload = {
        "content": message
    }

    requests.post(
        settings.DISCORD_WEBHOOK_URL,
        json=payload,
        timeout=10
    )