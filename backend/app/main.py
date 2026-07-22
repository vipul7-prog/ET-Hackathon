from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

from app.domains.ai.chat_router import router as chat_router
from app.domains.dashboard.dashboard_router import router as dashboard_router
from app.domains.map.map_router import router as map_router
from app.domains.risk.risk_router import router as risk_router
from app.domains.analytics.analytics_router import router as analytics_router
from app.domains.notifications.notification_router import router as notification_router
from app.domains.timeline.timeline_router import router as timeline_router
from app.domains.scenarios.scenario_router import router as scenario_router
from app.domains.recommendations.recommendation_router import router as recommendation_router
from app.domains.reports.report_router import router as report_router

app = FastAPI(
    title="Energy Supply Chain Control Center API",
    description="Backend API for the Palantir Hackathon Prototype",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api/v1/chat", tags=["AI Chat"])
app.include_router(dashboard_router, prefix="/api/v1/dashboard", tags=["Dashboard"])
app.include_router(map_router, prefix="/api/v1/map", tags=["Map"])
app.include_router(risk_router, prefix="/api/v1/risk", tags=["Risk"])
app.include_router(analytics_router, prefix="/api/v1/analytics", tags=["Analytics"])
app.include_router(notification_router, prefix="/api/v1/notifications", tags=["Notifications"])
app.include_router(timeline_router, prefix="/api/v1/timeline", tags=["Timeline"])
app.include_router(scenario_router, prefix="/api/v1/scenarios", tags=["Scenarios"])
app.include_router(recommendation_router, prefix="/api/v1/recommendations", tags=["Recommendations"])
app.include_router(report_router, prefix="/api/v1/reports", tags=["Reports"])

@app.get("/health")
def health_check():
    return {"status": "ok", "environment": settings.app_env}
