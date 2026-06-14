from fastapi import FastAPI

from app.api.auth import router as auth_router
from app.api.health import router as health_router
from app.api.users import router as users_router
from app.api.watchlists import router as watchlist_router
from app.api.news import router as news_router
from app.api.rag import router as rag_router
from app.api.reports import router as report_router
from app.api.agent_v2 import router as agent_v2_router

from fastapi.middleware.cors import CORSMiddleware

from app.api.analytics import (
    router as analytics_router
)

from app.api.agent import (
    router as agent_router
)

from app.api.intelligence import (
    router as intelligence_router
)

from app.worker.scheduler import (
    start_scheduler
)

from app.api.agent_run import (
    router as agent_runs_router
)

from app.api.alerts import (
    router as alerts_router
)

from app.api.dashboard import (
    router as dashboard_router
)

from app.api.notifications import (
    router as notifications_router
)


from app.api.agent_v3 import (
    router as agent_v3_router
)


from app.api.conversations import (
    router as conversations_router
)

from app.api import settings


app = FastAPI(
    title="PulseAI"
)


@app.on_event("startup")
async def startup_event():

    start_scheduler()
    

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth_router,
    prefix="/api/v1/auth",
    tags=["Auth"]
)

app.include_router(
    health_router,
    prefix="/api/v1/health",
    tags=["Health"]
)

app.include_router(
    users_router,
    prefix="/api/v1/users",
    tags=["Users"]
)

app.include_router(
    watchlist_router,
    prefix="/api/v1/watchlists",
    tags=["Watchlists"]
)


app.include_router(
    news_router,
    prefix="/api/v1/news",
    tags=["News"]
)

app.include_router(
    rag_router,
    prefix="/api/v1/rag",
    tags=["RAG"]
)


app.include_router(
    report_router,
    prefix="/api/v1/reports",
    tags=["Reports"]
)


app.include_router(
    agent_router,
    prefix="/api/v1/agent",
    tags=["Agent"]
)



app.include_router(
    dashboard_router,
    prefix="/api/v1/dashboard",
    tags=["Dashboard"]
)


app.include_router(
    alerts_router,
    prefix="/api/v1/alerts",
    tags=["Alerts"]
)

app.include_router(
    agent_v2_router,
    prefix="/api/v2/agent",
    tags=["Agent V2"]
)

app.include_router(
    analytics_router,
    prefix="/api/v1/analytics",
    tags=["Analytics"]
)

app.include_router(
    intelligence_router,
    prefix="/api/v1/intelligence",
    tags=["Intelligence"]
)


app.include_router(
    agent_runs_router,
    prefix="/api/v1/agent-runs",
    tags=["Agent Runs"]
)


app.include_router(
    notifications_router,
    prefix="/api/v1/notifications",
    tags=["Notifications"]
)

app.include_router(
    agent_v3_router,
    prefix="/api/v3/agent",
    tags=["Agent V3"]
)

app.include_router(
    conversations_router,
    prefix="/api/v1/conversations",
    tags=["Conversations"]
)

app.include_router(

    settings.router,

    prefix="/api/v1/settings",

    tags=["Settings"]

)