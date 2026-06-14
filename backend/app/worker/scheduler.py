from apscheduler.schedulers.background import (
    BackgroundScheduler
)

from datetime import datetime

from app.worker.jobs import (
    run_market_agent
)

scheduler = BackgroundScheduler()


def start_scheduler():

    scheduler.add_job(
        run_market_agent,
        trigger="interval",
        hours=1,
        next_run_time=datetime.now(),   
        id="market_agent",
        replace_existing=True
    )

    scheduler.start()

    print(
        "Scheduler Started"
    )